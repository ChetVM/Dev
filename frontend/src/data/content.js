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
  tagline: "Delivering Trust Across India Since 25 Years",
  hq: "Chandrapur, Maharashtra, India",
  phone: "+91 9923888616",
  phoneAlt: "+91 8329512878",
  whatsapp: "+91 9923888616",
  email: "contact@pramaniklogistics.in",
  address: "Pramanik Logistics, Chandrapur, Maharashtra 442401, India",
  owners: ["Vikas Mohitkar", "Subhash Paunkar"],
  since: 25,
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
  { value: 25, suffix: "+", label: "Years of Experience" },
  { value: "Pan India", suffix: "", label: "Transportation Reach", isText: true },
  { value: 100, suffix: "+", label: "Trusted Transport Partners" },
  { value: "Reliable", suffix: "", label: "On-Time Deliveries", isText: true },
];

export const SERVICES = [
  { icon: Package, title: "Paper Transportation", desc: "Our 25-year core specialty — safe, timely dispatch of paper from Ballarpur Paper Mill to customers across India." },
  { icon: Truck, title: "Full Truck Load (FTL)", desc: "Dedicated trucks for high-volume shipments delivered point-to-point without intermediate stops." },
  { icon: Container, title: "Part Load Transportation", desc: "Cost-effective shared loading for small-to-mid consignments across our PAN India network." },
  { icon: Factory, title: "Industrial Logistics", desc: "Specialised movement of industrial raw materials and finished goods for factories and plants." },
  { icon: ShieldCheck, title: "Truck Arrangement", desc: "The right vehicle for your consignment — arranged from our verified fleet on demand." },
  { icon: Network, title: "Transport Aggregation", desc: "Access to 100+ trusted transport partners with market-best pricing and end-to-end coordination." },
  { icon: Wheat, title: "Pan India Transportation", desc: "Deliveries to every state and major town in India through long-standing partner relationships." },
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
  { icon: Clock, title: "25 Years of Experience", desc: "Two and a half decades of moving paper and industrial goods across India with an unbroken track record." },
  { icon: Network, title: "Trusted Transport Network", desc: "Long-standing relationships with verified, experienced fleet operators throughout the country." },
  { icon: ShieldCheck, title: "Safe Transportation", desc: "Careful handling and route discipline that keep consignments damage-free from pickup to delivery." },
  { icon: Headphones, title: "Transparent Communication", desc: "Clear pricing, honest ETAs and regular updates — no surprises during transit." },
  { icon: PhoneCall, title: "Dedicated Support", desc: "A committed coordination desk that stays with your shipment from inquiry to unloading." },
  { icon: MapPin, title: "Reliable Delivery", desc: "Consistent on-time performance for repeat customers across Ballarpur paper and industrial sectors." },
  { icon: Wallet, title: "Professional Coordination", desc: "Experienced operations team handles documentation, loading and driver briefing end-to-end." },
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
  { step: "01", title: "Requirement Discussion", desc: "Share pickup, delivery, goods and timeline — over call, WhatsApp or the quote form." },
  { step: "02", title: "Truck Arrangement", desc: "Our team matches the right vehicle from our trusted partner network at the best price." },
  { step: "03", title: "Safe Pickup", desc: "The truck arrives on schedule; goods are loaded and secured with proper handling." },
  { step: "04", title: "On-Time Delivery", desc: "Coordinated transit with regular updates ensures on-time, damage-free final delivery." },
];

export const TIMELINE = [
  { year: "1999", title: "Founded in Chandrapur", desc: "Vikas Mohitkar and Subhash Paunkar establish Pramanik Logistics with a focus on paper transportation." },
  { year: "2005", title: "Ballarpur Paper Mill Partnership", desc: "Long-term partnership begins for dispatch of paper across Maharashtra and neighbouring states." },
  { year: "2012", title: "Pan India Network", desc: "Expanded transport partner network to cover every major state and industrial town in India." },
  { year: "2018", title: "Industrial Logistics Expansion", desc: "Added FTL, part-load and industrial goods movement for manufacturing and packaging clients." },
  { year: "2024", title: "100+ Trusted Partners", desc: "Crossed 100 verified transport partners — reinforcing on-time delivery across every corner of India." },
];

export const TESTIMONIALS = [
  { name: "Rajesh Sharma", role: "Procurement Head", company: "Regional Paper Distributor", industry: "Paper Trade", quote: "Pramanik has been our trusted transport partner for Ballarpur paper for over a decade. On-time delivery and honest pricing — every single dispatch." },
  { name: "Suresh Patel", role: "Operations Manager", company: "Shree Cement Works", industry: "Cement", quote: "We move thousands of tonnes every month. Pramanik&rsquo;s coordination and trusted network keep our project sites supplied without delays." },
  { name: "Anita Deshmukh", role: "Founder", company: "Vidarbha Agro Traders", industry: "Agriculture", quote: "From cotton bales to grains, every consignment reaches safely. Their team genuinely understands the urgency of agricultural goods." },
  { name: "Vikram Singh", role: "Site Engineer", company: "Mahalakshmi Constructions", industry: "Construction", quote: "Sand, aggregates, TMT bars — they arrange the right truck quickly every single time. We always get realistic rates and zero excuses." },
  { name: "Priya Iyer", role: "Supply Chain Lead", company: "Sundar Retail Mart", industry: "Retail", quote: "Their 24×7 desk has saved us multiple times. PTL services across our regional warehouses are dependable and well-tracked." },
  { name: "Aman Verma", role: "Plant Manager", company: "Pioneer Auto Components", industry: "Manufacturing", quote: "We needed a partner who could scale with us. Pramanik’s aggregator model means we never run short of capacity at month-end." },
  { name: "Neha Joshi", role: "Logistics Coordinator", company: "Apex Engineering Works", industry: "Manufacturing", quote: "Heavy machinery moves used to be stressful — Pramanik’s trailer arrangement and route planning made it effortless." },
  { name: "Mohammed Khan", role: "Distribution Head", company: "Nova Pharma Distributors", industry: "Pharmaceutical", quote: "Reliable, professional and transparent in pricing. Their teams communicate clearly at every stage of the journey." },
];

export const FAQS = [
  { q: "How long has Pramanik Logistics been operating?", a: "Over 25 years. We are based in Chandrapur, Maharashtra, and have been supplying paper from Ballarpur Paper Mill to customers across India through our trusted transport network." },
  { q: "Do you specialise in paper transportation?", a: "Yes — paper transportation from Ballarpur Paper Mill is our core specialty. We also arrange FTL, part-load and industrial goods movement across India." },
  { q: "Do you provide logistics services across India?", a: "Yes. We operate PAN India through our long-standing transport partner network and arrange trucks for every state and major town in India." },
  { q: "Do you own the trucks?", a: "No. Pramanik Logistics is a transport aggregator. We arrange the most suitable truck for your consignment through our trusted, verified partner network." },
  { q: "How can I request a quote?", a: "Fill the Quote Request form on this website, call us on +91 9923888616 / +91 8329512878, or reach out on WhatsApp. Our team typically responds within a few hours." },
  { q: "What are your delivery timelines?", a: "Timelines depend on the route, distance and truck type. We share a realistic ETA along with the quote and proactively manage transit updates." },
  { q: "What are the payment terms?", a: "We offer flexible terms — advance, on-loading, on-delivery or credit options for regular corporate customers, depending on the engagement." },
  { q: "What types of goods do you transport?", a: "Paper, industrial goods, machinery, steel, cement, agricultural produce, construction material and containerised freight." },
  { q: "Will I get tracking updates?", a: "Yes. Our coordination desk shares regular status updates and proactively informs you of any change in ETA." },
  { q: "Can you handle bulk and recurring shipments?", a: "Absolutely. We design dedicated vehicle plans and route contracts for high-volume, recurring paper and industrial movements with predictable pricing." },
];

export const TRUCK_OPTIONS = [
  "Pickup", "Tata Ace", "14 Feet", "17 Feet", "20 Feet", "22 Feet",
  "Container", "Trailer", "Open Body Truck", "Closed Body Truck", "Not Sure",
];
