export const salonInfo = {
  name: "Premier Salon",
  tagline: "Where Beauty Meets Elegance",
  address: "42 Galle Road, Colombo 03, Sri Lanka",
  phone: "+94 11 234 5678",
  mobile: "+94 77 890 1234",
  email: "hello@premiersalon.lk",
  hours: {
    weekdays: "Mon – Fri: 9:00 AM – 7:00 PM",
    saturday: "Saturday: 9:00 AM – 8:00 PM",
    sunday: "Sunday: 10:00 AM – 5:00 PM",
  },
  socials: {
    instagram: "#", // TODO: add real Instagram URL
    facebook: "#",  // TODO: add real Facebook URL
    whatsapp: "#",  // TODO: add real WhatsApp link (e.g. https://wa.me/94778901234)
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.9264983573!2d79.8512!3d6.9147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPremier+Salon+Colombo!5e0!3m2!1sen!2slk!4v1600000000000",
};

export const services = [
  // Hair
  {
    id: 1,
    category: "Hair",
    name: "Signature Haircut & Style",
    description: "Precision cut tailored to your face shape, finished with a professional blowout.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=400&fit=crop&q=80",
    featured: true,
  },
  {
    id: 2,
    category: "Hair",
    name: "Full Hair Colour",
    description: "Global colour application using premium ammonia-free dyes for vibrant, long-lasting results.",
    price: 8500,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop&q=80",
    featured: true,
  },
  {
    id: 3,
    category: "Hair",
    name: "Highlights & Balayage",
    description: "Hand-painted balayage or foil highlights for natural sun-kissed dimension.",
    price: 12000,
    // woman with balayage/highlighted hair in salon
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 4,
    category: "Hair",
    name: "Keratin Smoothing Treatment",
    description: "Brazilian keratin treatment that eliminates frizz and leaves hair silky-smooth for months.",
    price: 18000,
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 5,
    category: "Hair",
    name: "Deep Conditioning Treatment",
    description: "Intensive moisture mask to restore strength, shine, and softness to damaged hair.",
    price: 4500,
    // woman getting hair washed/conditioned at salon
    image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 6,
    category: "Hair",
    name: "Bridal Hair Styling",
    description: "Elegant updo or half-up style with detailed pinning, curls, or waves for your special day.",
    price: 15000,
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&h=400&fit=crop&q=80",
    featured: true,
  },
  // Nails
  {
    id: 7,
    category: "Nails",
    name: "Classic Manicure",
    description: "Shaping, cuticle care, hand massage, and a flawless polish application.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 8,
    category: "Nails",
    name: "Luxury Pedicure",
    description: "Exfoliating scrub, callus removal, extended foot massage, and polish finish.",
    price: 2800,
    image: "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 9,
    category: "Nails",
    name: "Gel Manicure",
    description: "Long-lasting gel polish that stays chip-free for up to three weeks.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&h=400&fit=crop&q=80",
    featured: true,
  },
  {
    id: 10,
    category: "Nails",
    name: "Nail Art Design",
    description: "Custom nail art from minimalist linework to intricate hand-painted designs.",
    price: 5000,
    // decorated nails with colourful nail art designs
    image: "https://images.unsplash.com/photo-1610992015179-81b36474f64f?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  // Facials
  {
    id: 11,
    category: "Facials",
    name: "Classic Glow Facial",
    description: "Deep cleanse, exfoliation, steam, and a hydrating mask for an instant glow.",
    price: 5500,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop&q=80",
    featured: true,
  },
  {
    id: 12,
    category: "Facials",
    name: "Anti-Ageing Facial",
    description: "Collagen-boosting treatment with peptide serum and facial massage techniques.",
    price: 8000,
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 13,
    category: "Facials",
    name: "Brightening Vitamin C Facial",
    description: "Targets pigmentation and uneven tone with a high-potency Vitamin C infusion.",
    price: 7500,
    image: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  // Waxing
  {
    id: 14,
    category: "Waxing",
    name: "Full Leg Wax",
    description: "Smooth, long-lasting hair removal from ankle to upper thigh using warm wax.",
    price: 3500,
    // woman's smooth legs / leg waxing spa context
    image: "https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 15,
    category: "Waxing",
    name: "Eyebrow Shaping & Wax",
    description: "Precision eyebrow shaping to frame and define your face beautifully.",
    price: 800,
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  {
    id: 16,
    category: "Waxing",
    name: "Full Body Wax",
    description: "Complete body hair removal treatment from chin to toes, using gentle warm wax.",
    price: 12000,
    // spa/wellness treatment - appropriate for waxing service
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
  // Bridal
  {
    id: 17,
    category: "Bridal",
    name: "Bridal Package – Classic",
    description: "Bridal makeup, hair styling, manicure, and pedicure for the perfect wedding day look.",
    price: 45000,
    // bride in wedding dress — bridal package
    image: "https://images.unsplash.com/photo-1511405889574-b84b4f83fd47?w=600&h=400&fit=crop&q=80",
    featured: true,
  },
  {
    id: 18,
    category: "Bridal",
    name: "Bridal Package – Premium",
    description: "Full bridal transformation including airbrush makeup, hair, nails, facial, and trial session.",
    price: 75000,
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&h=400&fit=crop&q=80",
    featured: false,
  },
];

export const mensServices = [
  {
    id: 1,
    name: "Gentleman's Haircut",
    description: "Classic or modern cut with wash, cut, and style using premium products.",
    price: 1500,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Beard Trim & Shape",
    description: "Precise beard sculpting, lining, and grooming with hot towel finish.",
    price: 1000,
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Haircut & Beard Combo",
    description: "Full haircut plus beard trim — the complete grooming session.",
    price: 2200,
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 4,
    name: "Classic Hot Shave",
    description: "Traditional straight-razor shave with pre-shave oil, hot towels, and post-shave balm.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 5,
    name: "Men's Facial",
    description: "Deep-cleansing facial designed for men's skin — removes buildup and reduces oiliness.",
    price: 4500,
    // man receiving facial/skincare treatment
    image: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 6,
    name: "Men's Hair Colour",
    description: "Natural-looking hair colour or grey coverage using premium dyes.",
    price: 5000,
    // man in barber chair receiving hair colour / dye treatment
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 7,
    name: "Scalp Treatment",
    description: "Targeted scalp therapy to combat dryness, dandruff, or hair thinning.",
    price: 3500,
    // person getting hair washed / scalp treatment at salon
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 8,
    name: "Kids' Haircut (Under 12)",
    description: "Gentle, fun haircut for children with patient, experienced stylists.",
    price: 1000,
    // young child in barber/salon chair getting a haircut
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&h=400&fit=crop&q=80",
  },
];

export const womensServices = [
  {
    id: 1,
    name: "Women's Haircut & Blowdry",
    description: "Expert cut tailored to your hair type and face shape, finished with a sleek blowout.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Full Hair Colour",
    description: "Global colour with premium ammonia-free dye in any shade you desire.",
    price: 8500,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Balayage & Highlights",
    description: "Dimensional colour with hand-painted balayage or precision foil highlights.",
    price: 12000,
    // woman with balayage/highlighted hair
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 4,
    name: "Keratin Treatment",
    description: "Transform frizzy hair into silky-smooth locks for 3–5 months.",
    price: 18000,
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 5,
    name: "Classic Manicure",
    description: "Shape, buff, cuticle care, hand massage and your choice of polish.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 6,
    name: "Gel Nails",
    description: "Long-lasting gel polish with chip-free finish for up to three weeks.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 7,
    name: "Luxury Pedicure",
    description: "Exfoliating scrub, extended foot massage, callus removal, and polish.",
    price: 2800,
    image: "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 8,
    name: "Glow Facial",
    description: "Cleanse, exfoliate, steam, and hydrating mask for instant radiance.",
    price: 5500,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 9,
    name: "Eyebrow Threading & Tint",
    description: "Precise threading to shape brows, followed by tint for fuller definition.",
    price: 1200,
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 10,
    name: "Full Body Wax",
    description: "Head-to-toe waxing using gentle warm wax, leaving skin perfectly smooth.",
    price: 12000,
    // spa/wellness treatment for waxing
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 11,
    name: "Bridal Makeup",
    description: "Full bridal glam with airbrush or HD makeup, customised to your style.",
    price: 25000,
    // bride with glamour makeup — bridal makeup service
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 12,
    name: "Lash Extensions",
    description: "Classic, hybrid, or volume lash extensions applied by a certified technician.",
    price: 8000,
    // close-up of eye with lash extensions
    image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=600&h=400&fit=crop&q=80",
  },
];

export const products = [
  // Hair Care
  {
    id: 1,
    category: "Hair Care",
    name: "Argan Oil Repair Shampoo",
    description: "Sulphate-free shampoo enriched with pure Argan oil for frizz control and shine.",
    price: 2800,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 2,
    category: "Hair Care",
    name: "Keratin Conditioner",
    description: "Intensive keratin conditioner to smooth, detangle, and strengthen hair fibers.",
    price: 3200,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 3,
    category: "Hair Care",
    name: "Hydrating Hair Mask",
    description: "Deep moisture treatment with coconut and shea butter, leaving hair silky-soft.",
    price: 4500,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 4,
    category: "Hair Care",
    name: "Heat Protection Spray",
    description: "Lightweight spray that shields hair from up to 230°C heat styling damage.",
    price: 2200,
    // hair styling tools / heat protection products
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&h=400&fit=crop&q=80",
  },
  // Skin Care
  {
    id: 5,
    category: "Skin Care",
    name: "Vitamin C Brightening Serum",
    description: "20% stabilised Vitamin C serum that fades dark spots and evens skin tone.",
    price: 6500,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 6,
    category: "Skin Care",
    name: "Hyaluronic Acid Moisturiser",
    description: "Ultra-hydrating cream with triple-weight hyaluronic acid for plump, bouncy skin.",
    price: 5800,
    image: "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 7,
    category: "Skin Care",
    name: "Rose Water Toner",
    description: "Pure distilled rose water toner that refreshes, tones, and calms sensitive skin.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 8,
    category: "Skin Care",
    name: "SPF 50 Sunscreen",
    description: "Lightweight, non-greasy broad-spectrum sunscreen suitable for all skin types.",
    price: 3500,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=400&fit=crop&q=80",
  },
  // Nail Products
  {
    id: 9,
    category: "Nail Products",
    name: "Gel Polish Collection",
    description: "Professional-grade gel polish in 48 shades — long-lasting, mirror shine finish.",
    price: 1500,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 10,
    category: "Nail Products",
    name: "Cuticle Oil",
    description: "Nourishing blend of jojoba and vitamin E oil to soften and condition cuticles.",
    price: 900,
    image: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&h=400&fit=crop&q=80",
  },
  {
    id: 11,
    category: "Nail Products",
    name: "Nail Strengthener Base Coat",
    description: "Fortifying base coat with calcium and biotin to prevent breakage and peeling.",
    price: 1200,
    // nail polish / nail care product close-up
    image: "https://images.unsplash.com/photo-1519415510236-718bdefedaac?w=600&h=400&fit=crop&q=80",
  },
  // Styling
  {
    id: 12,
    category: "Styling",
    name: "Volumising Mousse",
    description: "Alcohol-free styling mousse for long-lasting volume and bouncy curls.",
    price: 2000,
    // hair styling product (distinct from Heat Protection Spray)
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&h=400&fit=crop&q=80",
  },
];

export const serviceCategories = ["All", "Hair", "Nails", "Facials", "Waxing", "Bridal"];
export const productCategories = ["All", "Hair Care", "Skin Care", "Nail Products", "Styling"];

export const serviceDropdownOptions = [
  "Signature Haircut & Style",
  "Full Hair Colour",
  "Highlights & Balayage",
  "Keratin Smoothing Treatment",
  "Deep Conditioning Treatment",
  "Bridal Hair Styling",
  "Classic Manicure",
  "Luxury Pedicure",
  "Gel Manicure",
  "Nail Art Design",
  "Classic Glow Facial",
  "Anti-Ageing Facial",
  "Brightening Vitamin C Facial",
  "Full Leg Wax",
  "Eyebrow Shaping & Wax",
  "Full Body Wax",
  "Bridal Package – Classic",
  "Bridal Package – Premium",
  "Gentleman's Haircut",
  "Beard Trim & Shape",
  "Haircut & Beard Combo",
  "Classic Hot Shave",
  "Men's Facial",
  "Lash Extensions",
  "Other / Consultation",
];
