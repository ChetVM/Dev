from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'info@pramaniklogistics.com')

if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY


# Create the main app
app = FastAPI(title="Pramanik Logistics API", version="1.0.0")
api_router = APIRouter(prefix="/api")


# ============== Models ==============
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class QuoteRequestCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    company_name: Optional[str] = Field(None, max_length=160)
    mobile: str = Field(..., min_length=6, max_length=20)
    email: Optional[EmailStr] = None
    pickup_location: str = Field(..., min_length=1, max_length=200)
    delivery_location: str = Field(..., min_length=1, max_length=200)
    goods_type: str = Field(..., min_length=1, max_length=200)
    weight: Optional[str] = Field(None, max_length=80)
    truck_type: Optional[str] = Field(None, max_length=80)
    message: Optional[str] = Field(None, max_length=2000)


class QuoteRequest(QuoteRequestCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str = "new"
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    mobile: Optional[str] = Field(None, max_length=20)
    subject: Optional[str] = Field(None, max_length=160)
    message: str = Field(..., min_length=1, max_length=2000)


class ContactMessage(ContactMessageCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ============== Helpers ==============
def _build_quote_email_html(q: QuoteRequest) -> str:
    rows = [
        ("Name", q.name),
        ("Company", q.company_name or "—"),
        ("Mobile", q.mobile),
        ("Email", q.email or "—"),
        ("Pickup", q.pickup_location),
        ("Delivery", q.delivery_location),
        ("Goods Type", q.goods_type),
        ("Weight", q.weight or "—"),
        ("Truck Type", q.truck_type or "—"),
        ("Message", q.message or "—"),
        ("Submitted At", q.created_at.isoformat()),
        ("Quote ID", q.id),
    ]
    table_rows = "".join(
        f'<tr><td style="padding:8px 12px;border-bottom:1px solid #E2E8F0;color:#475569;font-weight:600;width:160px;">{k}</td>'
        f'<td style="padding:8px 12px;border-bottom:1px solid #E2E8F0;color:#0F172A;">{v}</td></tr>'
        for k, v in rows
    )
    return f"""
    <div style="font-family:Arial,sans-serif;background:#F8FAFC;padding:24px;">
      <table style="max-width:640px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0;">
        <tr>
          <td style="background:#0052CC;padding:24px;color:#FFFFFF;">
            <h1 style="margin:0;font-size:22px;">New Quote Request</h1>
            <p style="margin:4px 0 0;opacity:.9;">Pramanik Logistics — Delivering Trust Across India</p>
          </td>
        </tr>
        <tr><td style="padding:16px 24px;"><table style="width:100%;border-collapse:collapse;">{table_rows}</table></td></tr>
        <tr><td style="padding:16px 24px;background:#F8FAFC;color:#64748B;font-size:12px;">This email was generated automatically by the Pramanik Logistics website.</td></tr>
      </table>
    </div>
    """


async def _send_quote_email(q: QuoteRequest) -> bool:
    if not RESEND_API_KEY:
        logger.info("RESEND_API_KEY not configured; skipping email send.")
        return False
    params = {
        "from": SENDER_EMAIL,
        "to": [ADMIN_EMAIL],
        "subject": f"New Quote Request — {q.name} ({q.pickup_location} → {q.delivery_location})",
        "html": _build_quote_email_html(q),
    }
    try:
        await asyncio.to_thread(resend.Emails.send, params)
        return True
    except Exception as e:
        logger.error(f"Failed to send quote email: {e}")
        return False


# ============== Routes ==============
@api_router.get("/")
async def root():
    return {"message": "Pramanik Logistics API", "status": "ok"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "pramanik-logistics", "time": datetime.now(timezone.utc).isoformat()}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/quotes", response_model=QuoteRequest, status_code=201)
async def create_quote(payload: QuoteRequestCreate):
    quote = QuoteRequest(**payload.model_dump())
    email_sent = await _send_quote_email(quote)
    quote.email_sent = email_sent

    doc = quote.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.quote_requests.insert_one(doc)
    return quote


@api_router.get("/quotes", response_model=List[QuoteRequest])
async def list_quotes(limit: int = 100):
    items = await db.quote_requests.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for item in items:
        if isinstance(item.get('created_at'), str):
            item['created_at'] = datetime.fromisoformat(item['created_at'])
    return items


@api_router.post("/contact", response_model=ContactMessage, status_code=201)
async def create_contact_message(payload: ContactMessageCreate):
    msg = ContactMessage(**payload.model_dump())
    doc = msg.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return msg


# Register router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
