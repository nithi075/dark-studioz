export const site = {
  name: "Dark Studioz",
  tagline: "Every Capture Have’s Life",
  founder: "", // optional: add founder name here
  studio: "", // TODO: add studio address (shown in footer/contact when filled)
  phones: ["+91 83445 63100"],
  whatsapp: "918344563100",
  whatsappMessage: "Hi Dark Studioz! I’d like to know more about your photography & film services.",
  email: "darkstudioz123@gmail.com",
  instagram: "https://www.instagram.com/_dark_studioz/",
  instagramHandle: "@_dark_studioz",
  url: (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, ""), // your live domain, set VITE_SITE_URL in .env
  // Formspree: create a form at formspree.io and paste its URL here (https://formspree.io/f/xxxx) or set VITE_FORMSPREE_ENDPOINT.
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || "",
  locations: ["Tamil Nadu"],
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/packages", label: "Packages" },
  { to: "/contact", label: "Contact" },
];

// PLACEHOLDERS: replace with real client reviews (set placeholder:false). Photo is optional.
export const testimonials = [
  { couple: "Client Name", location: "Event / Location", quote: "Placeholder testimonial: replace this with a real review from one of your clients.", photo: "", placeholder: true },
  { couple: "Client Name", location: "Event / Location", quote: "Placeholder testimonial: a short, heartfelt line about how the photographs and films made them feel.", photo: "", placeholder: true },
  { couple: "Client Name", location: "Event / Location", quote: "Placeholder testimonial: mention the team, the experience and the memories they treasure.", photo: "", placeholder: true },
];

export const services = [
  { title: "Event & Wedding Photography", text: "Coverage for weddings, celebrations and special occasions across Tamil Nadu." },
  { title: "Candid & Cultural Storytelling", text: "Unposed, honest moments and a respectful eye for every tradition, from family functions to grand ceremonies." },
  { title: "Films & Cinematography", text: "Cinematic, documentary-style films that preserve every sound and sentiment." },
  { title: "Portraits, Pre-Wedding & Fine-Art", text: "Intimate portrait, couple, family and fine-art sessions in iconic landscapes and historic locations." },
];

export const portfolioCategories = ["All", "Wedding", "Pre-Wedding", "Bridal", "Portrait"]; // every category here must have at least one photo; add more (e.g. "Events", "Maternity") when you have photos

// NOTE: story titles/text below are PLACEHOLDERS written from what the photos show. Edit freely: slug becomes the URL (/portfolio/<slug>).
// couple/date can be left "" and will be hidden on the story page. heroPos = focal point of the cover on wide banners (CSS object-position).
export const stories = [
  { slug: "pre-wedding-couple-stories", title: "The Beauty of Together: Pre-Wedding Couple Stories", couple: "", location: "Tamil Nadu", date: "", category: "Pre-Wedding", tags: ["Pre-wedding shoot", "Couple portraits", "South Indian weddings"], img: "/images/img10.jpg", heroPos: "50% 70%", story: "Quiet, unposed moments between two people at ease: misty woodland, an old stone wall, a shared laugh. Replace this paragraph with the real story of the shoot.", gallery: ["/images/img09.jpg","/images/img18.jpg","/images/img14.jpg"] },
  { slug: "bridal-half-saree-portraits", title: "Heritage Bridal & Half-Saree Portraits", couple: "", location: "Tamil Nadu", date: "", category: "Bridal", tags: ["Bridal portraits", "Half-saree", "Temple jewellery"], img: "/images/img16.jpg", heroPos: "50% 40%", story: "Temple jewellery, jasmine and silk, photographed in soft evening light among old trees and a sun-lit temple gate. Replace this paragraph with the real story of the shoot.", gallery: ["/images/img15.jpg","/images/img17.jpg","/images/img19.jpg","/images/img02.jpg","/images/img01.jpg","/images/img08.jpg"] },
  { slug: "saree-street-and-shoreline-portraits", title: "Saree, Streets & Shoreline: Portrait Sessions", couple: "", location: "Tamil Nadu", date: "", category: "Portrait", tags: ["Fashion portraits", "Saree", "Location shoot"], img: "/images/img05.jpg", heroPos: "50% 40%", story: "A black lace saree against raw brick and earth, a formal look on a covered bridge, and a white dress by a fishing boat at the shore. Replace this paragraph with the real story of the sessions.", gallery: ["/images/img03.jpg","/images/img04.jpg","/images/img06.jpg","/images/img07.jpg","/images/img11.jpg","/images/img12.jpg","/images/img13.jpg"] },
];

// Portfolio photographs (category must match portfolioCategories). Story covers are added automatically, so they are not listed here.
export const gallery = [
  { src: "/images/img09.jpg", category: "Pre-Wedding", alt: "Couple hugging in a misty woodland" },
  { src: "/images/img18.jpg", category: "Pre-Wedding", alt: "Couple standing back to back against a pale sky" },
  { src: "/images/img14.jpg", category: "Wedding", alt: "Newly married couple in garlands sitting close" },
  { src: "/images/img15.jpg", category: "Bridal", alt: "Woman in a cream half-saree with a navy dupatta beside old trees" },
  { src: "/images/img17.jpg", category: "Bridal", alt: "Close-up of eyes framed by a gold maang tikka" },
  { src: "/images/img19.jpg", category: "Bridal", alt: "Bride in a pink saree and sparkling jewellery under a warm halo of light" },
  { src: "/images/img02.jpg", category: "Portrait", alt: "Woman in a green silk saree at a temple gate at sunset" },
  { src: "/images/img01.jpg", category: "Portrait", alt: "Woman in a green saree looking back over her shoulder in golden light" },
  { src: "/images/img08.jpg", category: "Portrait", alt: "Smiling woman in a red saree with green bangles in a paddy field" },
  { src: "/images/img03.jpg", category: "Portrait", alt: "Woman in a black lace saree posing against a brick wall" },
  { src: "/images/img04.jpg", category: "Portrait", alt: "Black and white portrait of a woman in a lace saree against a bright sky" },
  { src: "/images/img06.jpg", category: "Portrait", alt: "Smiling woman in a white shirt and loose tie on a covered bridge" },
  { src: "/images/img07.jpg", category: "Portrait", alt: "Woman walking down a covered bridge in a white shirt and black trousers" },
  { src: "/images/img11.jpg", category: "Portrait", alt: "Woman in a brown dress sitting on a green railing" },
  { src: "/images/img12.jpg", category: "Portrait", alt: "Woman in a white dress leaning on a fishing boat on the beach" },
  { src: "/images/img13.jpg", category: "Portrait", alt: "Woman in a white dress sitting in a fishing boat by the sea" },
];

// Items for the portfolio grid: story covers + gallery photographs
export const portfolioItems = [
  ...stories.map((s) => ({ src: s.img, category: s.category, alt: s.title })),
  ...gallery,
];

// FILMS: three self-hosted videos in public/videos (plain MP4, plays on click). To use YouTube/Vimeo instead, drop `src` and set provider: "youtube" | "vimeo" + id (e.g. youtube.com/watch?v=<id>).
// Entries with neither `src` nor `id` show a "coming soon" state; no video is loaded. poster = thumbnail shown before play.
export const films = [
  { title: "Film 1", subtitle: "Add title & client name · 0:27", src: "/videos/film-1.mp4", poster: "/images/film-1.jpg" },
  { title: "Film 2", subtitle: "Add title & client name · 0:24", src: "/videos/film-2.mp4", poster: "/images/film-2.jpg" },
  { title: "Film 3", subtitle: "Add title & client name · 0:56", src: "/videos/film-3.mp4", poster: "/images/film-3.jpg" },
];

export const homeFaqs = [
  { q: "What kinds of photography do you do?", a: "We shoot weddings, pre-wedding and engagement sessions, family and portrait sessions, events and more. Tell us what you have in mind and we’ll plan coverage around it." },
  { q: "Which areas do you cover?", a: "We photograph across Tamil Nadu. Message us your location and date and we’ll confirm availability and any travel details." },
  { q: "How far in advance should we book?", a: "For weddings and large events we recommend booking 6–12 months ahead, especially for peak season (November–February). For portrait and smaller sessions, message us and we’ll check dates." },
  { q: "Do you offer both photography and films, or just one?", a: "We offer both as a team: candid photography and cinematic, documentary-style films. They can be booked together or independently." },
  { q: "What is “candid” photography, and how is it different from traditional?", a: "Candid photography focuses on genuine, unposed moments (quiet glances, laughter, tears) as they naturally unfold, rather than staged portraits and formal lineups. We work unobtrusively so you can stay present in the moment." },
  { q: "Do you photograph cultural and regional traditions?", a: "Yes. If your event spans multiple ceremonies or cultural rituals, we plan coverage around each one specifically." },
  { q: "How do we check availability or get a quote?", a: "The fastest way is WhatsApp: message us directly at +91 83445 63100 with your event type, date and location, and we’ll get back to you with availability and package details." },
];

export const included = [
  "High-resolution, professionally edited images with a personalised online gallery",
  "Candid and traditional photography coverage across your events",
  "Cinematic films with storytelling camera work and curated or personalised music",
  "Family portraits, candid emotions, and full event coverage",
  "Premium-quality photo albums",
  "Flexible hours tailored to your event schedule",
];

export const addOns = [
  "Additional photographers or videographers for larger events",
  "Drone coverage",
  "Extra albums, or larger album formats",
  "LED TV or LED wall display at your event",
  "Live mixing unit & YouTube live streaming",
  "Coverage for additional events, pre-event shoots, or ceremonies",
  "Extended hours or multi-day, multi-location coverage",
];

export const quoteDetails = [
  "Your event date and location(s)",
  "Number of events/ceremonies to be covered",
  "Approximate guest count",
  "Photography, films, or both",
  "Any specific add-ons you’re considering (drone, albums, live streaming, etc.)",
];

export const packageFaqs = [
  { q: "Why don’t you list fixed package prices?", a: "Every event is genuinely different: a single portrait session and a multi-day wedding need completely different coverage. Rather than fitting you into a generic tier, we build a package around what you actually need, so you’re not paying for coverage you don’t need or missing coverage you do." },
  { q: "How do we get a quote?", a: "Message us on WhatsApp or email with your event type, date, location, number of events, and whether you’re looking for photography, films, or both. We’ll respond with a tailored package and pricing, usually within 24 hours." },
  { q: "Can we mix and match: photography only, or films only?", a: "Yes. Many clients book both, but photography and films can be booked independently depending on what you need." },
  { q: "How far in advance should we book?", a: "We recommend booking 6–12 months ahead for weddings and large events, especially in peak season (November–February). For smaller sessions, message us to check dates." },
  { q: "Which areas do you cover?", a: "We photograph across Tamil Nadu. Message us your location and date and we’ll confirm availability and any travel details." },
  { q: "What’s the advance payment to book our date?", a: "A 50% advance is required to reserve your date, adjusted against your final balance." },
  { q: "What do we receive, and when?", a: "Highlights are shared within 1 week, full edited galleries within 3–4 weeks, and albums within 4–7 weeks of your selections." },
  { q: "Do you provide RAW files?", a: "No. We deliver high-resolution edited images only, as part of every package." },
];

export const aboutStats = [
  { big: "CANDID STORYTELLING", small: "Honest emotions and unscripted moments, preserved naturally" },
  { big: "CINEMATIC FILMS", small: "Documentary-style films that keep every sound and sentiment" },
  { big: "ACROSS TAMIL NADU", small: "Unobtrusive, candid storytelling wherever your story takes place" },
  { big: "FULL-SERVICE", small: "Fine-art photography, high-end films & portraiture" },
];

// Home hero slideshow (3-4 images, crossfade). Replace with your own best photographs.
export const heroSlides = [
  { src: "/images/img12.jpg", pos: "50% 42%" },
  { src: "/images/img02.jpg", pos: "50% 25%" },
  { src: "/images/img07.jpg", pos: "50% 55%" },
  { src: "/images/img15.jpg", pos: "50% 55%" },
];

export const eventTypes = ["Wedding", "Pre-Wedding", "Engagement", "Birthday & Family", "Maternity & Baby", "Portrait", "Corporate & Product", "Other"]; // edit freely

// PACKAGES: placeholders. startingFrom: "" shows "Price on request"; fill e.g. "₹ 1,00,000" when you decide.
export const packages = [
  { name: "Photography", startingFrom: "", popular: false, summary: "Candid and traditional photography for your event or session.", features: ["Candid & traditional coverage", "Professionally edited high-resolution images", "Personalised online gallery"] },
  { name: "Photography + Films", startingFrom: "", popular: true, summary: "Our most booked combination: stills and a cinematic film.", features: ["Everything in Photography", "Cinematic film", "Premium-quality photo album"] },
  { name: "Multi-day Coverage", startingFrom: "", popular: false, summary: "Coverage built around multiple events and locations.", features: ["Multi-day, multi-location coverage", "Additional photographers or videographers", "Coverage across multiple locations in Tamil Nadu"] },
];

// Instagram grid: 6 photographs from public/images (static). Replace with your latest Instagram photos.
export const instagramPosts = [
  { src: "/images/img02.jpg", alt: "Woman in a green silk saree at a temple gate at sunset" },
  { src: "/images/img05.jpg", alt: "Woman in a black lace saree striking a dance pose" },
  { src: "/images/img08.jpg", alt: "Smiling woman in a red saree in a paddy field" },
  { src: "/images/img10.jpg", alt: "Couple sitting against a stone wall" },
  { src: "/images/img13.jpg", alt: "Woman in a white dress sitting in a fishing boat" },
  { src: "/images/img16.jpg", alt: "Woman in a cream half-saree with temple jewellery" },
];

// SEO text per page (unique titles + descriptions)
export const seo = {
  
  about: { title: "About Us", description: "Meet the Dark Studioz team of wedding photographers and cinematographers, and our candid, unobtrusive approach." },
  portfolio: { title: "Portfolio", description: "Browse Dark Studioz wedding, pre-wedding, candid and engagement photographs, wedding stories and films." },
  packages: { title: "Wedding Photography & Film Packages", description: "Wedding photography and film packages from Dark Studioz, built around your celebration." },
  contact: { title: "Contact & Enquiries", description: "Check availability or request a quote from Dark Studioz by email or WhatsApp." },
  privacy: { title: "Privacy Policy", description: "How Dark Studioz handles the information you share through this website." },
  notFound: { title: "Page not found", description: "This page could not be found." },
};
