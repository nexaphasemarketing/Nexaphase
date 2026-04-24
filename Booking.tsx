
export interface Package {
  id: string;
  name: string;
  price: string;
  popular?: boolean;
  features: string[];
  duration?: string;
  deliverables?: string;
}

export interface ServiceCategory {
  title: string;
  description: string;
  packages: Package[];
}

export const SERVICES_DATA: ServiceCategory[] = [
  {
    title: "Portrait / Lifestyle / Couple",
    description: "Capturing your essence in stunning detail and cinematic style.",
    packages: [
      {
        id: "p1",
        name: "Bronze Package",
        price: "R1,000",
        features: [
          "30 min - 1 hour session",
          "1 location",
          "1 outfit",
          "20 fully edited high-res digital images",
          "Online gallery for viewing and downloading",
          "Images delivered within 7 working days",
          "Print release included"
        ]
      },
      {
        id: "p2",
        name: "Silver Package",
        price: "R2,000",
        popular: true,
        features: [
          "1-2 hour session",
          "1-2 locations",
          "2 outfit changes",
          "45 fully edited high-res digital images",
          "Online gallery for viewing and downloading",
          "3 sneak peek images within 48 hours",
          "Images delivered within 7 working days",
          "Print release included",
          "1x A4 professional print"
        ]
      },
      {
        id: "p3",
        name: "Gold Package",
        price: "R3,500",
        features: [
          "1-3 hour session",
          "2-3 locations",
          "3 outfit changes",
          "65+ fully edited high-res digital images",
          "Online gallery for viewing and downloading",
          "5 sneak peek images within 24 hours",
          "Images delivered within 5 working days",
          "Print release included",
          "3x A4 professional prints",
          "1x A3 canvas print",
          "Behind-the-scenes video clips for social media"
        ]
      }
    ]
  },
  {
    title: "Events / Birthday Parties",
    description: "Professional coverage for your special milestones.",
    packages: [
      {
        id: "e1",
        name: "Basic Coverage",
        price: "R1,500",
        features: [
          "2 hours of coverage",
          "50 fully edited images",
          "Online gallery",
          "Delivered within 10 working days"
        ]
      },
      {
        id: "e2",
        name: "Standard Coverage",
        price: "R2,500",
        popular: true,
        features: [
          "4 hours of coverage",
          "100+ fully edited images",
          "Online gallery",
          "10 sneak peeks within 48 hours",
          "Delivered within 10 working days"
        ]
      },
      {
        id: "e3",
        name: "Full Coverage",
        price: "R4,500",
        features: [
          "6+ hours of coverage",
          "200+ fully edited images",
          "Online gallery",
          "20 sneak peeks within 24 hours",
          "Event highlight slideshow video",
          "Delivered within 7 working days",
          "Second shooter included (if available)"
        ]
      }
    ]
  },
  {
    title: "Maternity",
    description: "Celebrating the beauty of motherhood.",
    packages: [
      {
        id: "m1",
        name: "Bloom Package",
        price: "R1,500",
        features: [
          "45-minute session",
          "1 location (studio or outdoor)",
          "1 outfit/look",
          "25 fully edited digital images",
          "Online gallery",
          "Delivered within 7 working days"
        ]
      },
      {
        id: "m2",
        name: "Glow Package",
        price: "R2,500",
        popular: true,
        features: [
          "1.5-hour session",
          "1-2 locations",
          "2-3 outfit changes (including fabric draping)",
          "40 fully edited digital images",
          "Online gallery",
          "5 sneak peeks within 48 hours",
          "Partner/sibling included",
          "2x A4 prints",
          "Delivered within 7 working days"
        ]
      },
      {
        id: "m3",
        name: "Radiance Package",
        price: "R4,000",
        features: [
          "2-hour session",
          "Multiple locations or studio setups",
          "Unlimited outfit changes",
          "50+ fully edited digital images",
          "Online gallery",
          "10 sneak peeks within 24 hours",
          "Partner/family included",
          "5x A4 prints + 1x A3 canvas",
          "Mini bump-to-baby video montage",
          "Delivered within 5 working days"
        ]
      }
    ]
  },
  {
    title: "Weddings",
    description: "Your love story, told through a cinematic lens.",
    packages: [
      {
        id: "w1",
        name: "Essentials",
        price: "R7,000",
        features: [
          "6 hours of coverage",
          "Getting ready + ceremony + group photos + 1 hour reception",
          "200+ fully edited digital images",
          "Online gallery",
          "Delivered within 3 weeks"
        ]
      },
      {
        id: "w2",
        name: "Classic",
        price: "R12,000",
        popular: true,
        features: [
          "10 hours of coverage",
          "Full day: getting ready through first dance",
          "400+ fully edited digital images",
          "Online gallery",
          "Engagement shoot included (1 hour, 15 images)",
          "20 sneak peeks within 48 hours",
          "Delivered within 3 weeks",
          "Print release"
        ]
      },
      {
        id: "w3",
        name: "Premium",
        price: "R20,000+",
        features: [
          "Full day coverage (unlimited hours)",
          "Second shooter included",
          "600+ fully edited digital images",
          "Engagement shoot included",
          "Online gallery",
          "30 sneak peeks within 24 hours",
          "Custom wedding album (30 pages)",
          "Delivered within 2 weeks",
          "Pre-wedding venue walkthrough"
        ]
      }
    ]
  },
  {
    title: "AI Photography Content",
    description: "Cutting edge AI-generated imagery for brands.",
    packages: [
      {
        id: "ai1",
        name: "Starter AI Content",
        price: "R800",
        features: [
          "10 AI-generated branded images",
          "Formatted for Instagram & Facebook",
          "High-resolution files",
          "2 revision rounds",
          "Delivered within 3 working days"
        ]
      },
      {
        id: "ai2",
        name: "Growth AI Content",
        price: "R1,600",
        popular: true,
        features: [
          "25 AI-generated branded images",
          "3 short AI promo videos (10–20 sec)",
          "Formatted for all social platforms",
          "Caption suggestions included",
          "3 revision rounds",
          "Delivered within 5 working days"
        ]
      },
      {
        id: "ai3",
        name: "Premium AI Brand Kit",
        price: "R3,500",
        features: [
          "50 AI-generated branded images",
          "5 short AI promo videos",
          "1 full brand video (60 sec)",
          "Content calendar included",
          "Formatted for all platforms",
          "5 revision rounds",
          "Priority delivery within 5 working days"
        ]
      }
    ]
  },
  {
    title: "AI Product & Video",
    description: "E-commerce and marketing video content powered by AI.",
    packages: [
      {
        id: "aip1",
        name: "Product Launch Pack",
        price: "R800",
        features: [
          "10 AI product images",
          "White background + lifestyle shots",
          "E-commerce ready formatting",
          "Delivered within 3 working days"
        ]
      },
      {
        id: "aiv1",
        name: "AI Social Video Pack",
        price: "R2,500",
        features: [
          "5 short AI promo videos (15–30 sec)",
          "Formatted for Reels, TikTok & Shorts",
          "Delivered within 5 working days"
        ]
      },
      {
        id: "aih1",
        name: "AI Headshot Package",
        price: "R800",
        features: [
          "3 professional AI-enhanced headshots",
          "Background replacement",
          "LinkedIn & CV ready format",
          "Delivered within 48 hours"
        ]
      }
    ]
  }
];

export const PORTFOLIO_ITEMS = [
  { id: 1, type: "Photography", category: "Portrait", url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80", title: "Sunset Portraits" },
  { id: 2, type: "Videography", category: "Wedding", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80", title: "Eternal Vows" },
  { id: 3, type: "Photography", category: "Maternity", url: "https://images.unsplash.com/photo-1579403124614-197f69d8187b?auto=format&fit=crop&q=80", title: "Glow & Bloom" },
  { id: 4, type: "Photography", category: "Portrait", url: "https://images.unsplash.com/photo-1502164980785-f8aa41d53611?auto=format&fit=crop&q=80", title: "Urban Essence" },
  { id: 5, type: "Photography", category: "Wedding", url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80", title: "Boho Wedding" },
  { id: 6, type: "Photography", category: "AI Content", url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80", title: "Cyber-Branding" },
  { id: 7, type: "Videography", category: "Corporate", url: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80", title: "Future Tech Vision" },
  { id: 8, type: "Photography", category: "Event", url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80", title: "Gala Night" },
  { id: 9, type: "Photography", category: "Portrait", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80", title: "Modern Professional" },
];

export const TESTIMONIALS = [
  {
    name: "Lerato Mokoena",
    role: "Bride",
    text: "Nexaphase captured our wedding day so perfectly. The photos are cinematic and feel so premium!",
    stars: 5
  },
  {
    name: "Thabo Smith",
    role: "CEO, TechSA",
    text: "Their AI-generated content saved us weeks of production. The quality is indistinguishable from real photography.",
    stars: 5
  },
  {
    name: "Sarah Jenkins",
    role: "Lifestyle Blogger",
    text: "The Silver Package is worth every cent. My portraits came out stunning!",
    stars: 5
  }
];
