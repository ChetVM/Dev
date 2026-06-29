// Centralized content for Pramanik Logistics
import {
  Truck,
  Package,
  Factory,
  Wrench,
  Wheat,
  HardHat,
  Container,
  Zap,
  ShieldCheck,
  MapPin,
  Wallet,
  Network,
  Headphones,
  Clock,
  PhoneCall,
} from "lucide-react";

export const COMPANY = {
  name: "Pramanik Logistics",
  short: "Pramanik",
  tagline: "Delivering Trust Across India",
  hq: "Chandrapur, Maharashtra, India",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "info@pramaniklogistics.com",
  address: "Pramanik Logistics, Main Road, Chandrapur, Maharashtra 442401, India",
};

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "Industries", href: "#industries" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 5000, suffix: "+", label: "Successful Deliveries" },
  { value: 100, suffix: "+", label: "Transport Partners" },
  { value: 28, suffix: "+", label: "States Covered" },
  { value: 24, suffix: "×7", label: "Customer Support", isText: true },
];

export const SERVICES = [
  { icon: Truck, title: "Full Truck Load (FTL)", desc: "Dedicated trucks for high-volume shipments delivered directly without intermediate stops." },
  { icon: Package, title: "Part Truck Load (PTL)", desc: "Cost-effective shared loading for small-to-mid consignments across PAN India routes." },
  { icon: Factory, title: "Industrial Transportation", desc: "Specialised movement of industrial raw materials and finished goods for factories." },
  { icon: Wrench, title: "Machinery Transportation", desc: "Heavy machinery moves on flatbeds, low-beds and trailers with end-to-end coordination." },
  { icon: Wheat, title: "Agricultural Goods", desc: "Timely transport of grains, produce and farm inputs with care for perishability." },
  { icon: HardHat, title: "Construction Material", desc: "Steel, cement, bricks and aggregates moved reliably to project sites on schedule." },
  { icon: Container, title: "Container Transportation", desc: "20ft/40ft container movement between ICDs, ports and inland project locations." },
  { icon: Zap, title: "Express Delivery", desc: "Time-critical priority lanes for urgent deliveries with active route monitoring." },
  { icon: ShieldCheck, title: "Dedicated Vehicle Arrangement", desc: "Reserved trucks under exclusive use for recurring routes and project assignments." },
];

export const TRUCKS = [
  { name: "Pickup", capacity: "Up to 750 kg", length: "7 ft" },
  { name: "Tata Ace", capacity: "Up to 1.0 ton", length: "8 ft" },
  { name: "14 Feet", capacity: "4 — 6 tons", length: "14 ft" },
  { name: "17 Feet", capacity: "5 — 7 tons", length: "17 ft" },
  { name: "20 Feet", capacity: "9 — 10 tons", length: "20 ft" },
  { name: "22 Feet", capacity: "10 — 12 tons", length: "22 ft" },
  { name: "Container", capacity: "16 — 25 tons", length: "20/32 ft" },
  { name: "Trailer", capacity: "20 — 28 tons", length: "32/40 ft" },
  { name: "Open Body Truck", capacity: "Variable", length: "Multiple" },
  { name: "Closed Body Truck", capacity: "Variable", length: "Multiple" },
];

export const WHY_US = [
  { icon: MapPin, title: "PAN India Coverage", desc: "Active partner network across 28+ states and union territories." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Best market rates negotiated through our transport aggregation model." },
  { icon: Network, title: "Trusted Transport Network", desc: "Verified, experienced fleet partners with proven on-road history." },
  { icon: Headphones, title: "24×7 Customer Support", desc: "Always-on coordination, status updates and exception handling." },
  { icon: Clock, title: "On-Time Delivery", desc: "Strict SLA monitoring with proactive ETA management and alerts." },
  { icon: ShieldCheck, title: "Safe Transportation", desc: "Secure handling and route discipline for damage-free deliveries." },
  { icon: PhoneCall, title: "Quick Response", desc: "Quote turnaround within hours and instant assistance on call." },
];

export const INDUSTRIES = [
  { name: "Steel", img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=900&q=80" },
  { name: "Cement", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80" },
  { name: "Agriculture", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80" },
  { name: "Retail", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=80" },
  { name: "Manufacturing", img: "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?w=900&q=80" },
  { name: "Automobile", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&q=80" },
  { name: "Electronics", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80" },
  { name: "Pharmaceutical", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900&q=80" },
];

export const PROCESS = [
  { step: "01", title: "Customer Sends Inquiry", desc: "Share pickup, delivery, goods and timeline via form or call." },
  { step: "02", title: "We Arrange Best Truck", desc: "Our team matches the right truck and partner at the best price." },
  { step: "03", title: "Goods Pickup", desc: "Truck arrives on schedule; goods are loaded with proper handling." },
  { step: "04", title: "Safe Delivery", desc: "Live coordination ensures on-time, damage-free final delivery." },
];

export const TESTIMONIALS = [
  { name: "Rajesh Sharma", role: "Procurement Head", company: "Bharat Steel Industries Pvt. Ltd.", industry: "Steel", quote: "Pramanik Logistics has been our go-to partner for moving steel coils across India. Their on-time delivery and competitive pricing are unmatched." },
  { name: "Suresh Patel", role: "Operations Manager", company: "Shree Cement Works", industry: "Cement", quote: "We move thousands of tonnes of cement every month. Pramanik’s coordination and trusted network keep our project sites supplied without delays." },
  { name: "Anita Deshmukh", role: "Founder", company: "Vidarbha Agro Traders", industry: "Agriculture", quote: "From cotton bales to grains, every consignment reaches safely. Their team genuinely understands the urgency of agricultural goods." },
  { name: "Vikram Singh", role: "Site Engineer", company: "Mahalakshmi Constructions", industry: "Construction", quote: "Sand, aggregates, TMT bars — they arrange the right truck quickly every single time. We always get realistic rates and zero excuses." },
  { name: "Priya Iyer", role: "Supply Chain Lead", company: "Sundar Retail Mart", industry: "Retail", quote: "Their 24×7 desk has saved us multiple times. PTL services across our regional warehouses are dependable and well-tracked." },
  { name: "Aman Verma", role: "Plant Manager", company: "Pioneer Auto Components", industry: "Manufacturing", quote: "We needed a partner who could scale with us. Pramanik’s aggregator model means we never run short of capacity at month-end." },
  { name: "Neha Joshi", role: "Logistics Coordinator", company: "Apex Engineering Works", industry: "Manufacturing", quote: "Heavy machinery moves used to be stressful — Pramanik’s trailer arrangement and route planning made it effortless." },
  { name: "Mohammed Khan", role: "Distribution Head", company: "Nova Pharma Distributors", industry: "Pharmaceutical", quote: "Reliable, professional and transparent in pricing. Their teams communicate clearly at every stage of the journey." },
];

export const FAQS = [
  { q: "Do you provide logistics services across India?", a: "Yes. We operate PAN India through our verified transport partner network and arrange trucks for every state and union territory in India." },
  { q: "Do you own the trucks?", a: "No. Pramanik Logistics is a transport aggregator. We arrange the most suitable truck for your consignment through our trusted partner network." },
  { q: "How can I request a quote?", a: "Fill the Quote Request form on this website, call us, or share details on WhatsApp. Our team typically responds within a few hours." },
  { q: "What are your delivery timelines?", a: "Timelines depend on the route, distance and truck type. We share a realistic ETA along with the quote and proactively manage transit." },
  { q: "What are the payment terms?", a: "We offer flexible terms — advance, on-loading, on-delivery or credit options for verified corporate customers, depending on the engagement." },
  { q: "What types of goods do you transport?", a: "Industrial goods, machinery, steel, cement, agricultural produce, construction material, containers, retail consignments and more." },
  { q: "Are the goods insured and safe in transit?", a: "Transit insurance can be arranged on request. All partners are verified for documentation and on-road safety practices." },
  { q: "Will I get tracking updates?", a: "Yes. Our coordination desk shares regular status updates and proactively informs you of any change in ETA." },
  { q: "Is customer support available 24×7?", a: "Yes. Our customer support and dispatch desk operate round the clock, including weekends and holidays." },
  { q: "Can you handle bulk and recurring shipments?", a: "Absolutely. We design dedicated vehicle plans and route contracts for high-volume, recurring movements with predictable pricing." },
];

export const TRUCK_OPTIONS = [
  "Pickup", "Tata Ace", "14 Feet", "17 Feet", "20 Feet", "22 Feet",
  "Container", "Trailer", "Open Body Truck", "Closed Body Truck", "Not Sure",
];
