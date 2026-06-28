/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, BookingService, UgcPost } from "./types";

// Import custom generated images
// Note: Since these are static paths, we can hardcode them here.
export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Hydrating Curl Soufflé",
    subtitle: "Dense Hydration & High Porosity Curl Definition",
    price: 48,
    description: "A decadent, botanically-rich curl defining cream designed for high porosity 4a-4c coils. Instantly locks in deep hydration, offering pristine structural curl definition, natural elasticity, and a soft-touch matte finish with zero crunch.",
    volume: "250ml / 8.5 fl. oz.",
    image: "/src/assets/images/ayri_curl_souffle_1782628399637.jpg",
    benefits: [
      "98% organic, cold-pressed botanical oils",
      "Locks moisture for up to 72 hours",
      "Provides weightless definition for dense 4c hair",
      "Cruelty-free, sulfate-free, silicone-free"
    ],
    ingredients: [
      "Pure Aloe Vera Gel",
      "Organic Shea Butter",
      "Whipped Mongongo Oil",
      "Marshmallow Root Extract",
      "Hydrolyzed Silk Protein"
    ]
  },
  {
    id: "prod-2",
    name: "Growth & Scalp Vitality Elixir",
    subtitle: "Active Botanical Oil Concentrate",
    price: 62,
    description: "An ultra-premium, fast-absorbing clinical oil blend of cold-pressed Mongongo, Argan, and Baobab oils. Fortified with essential vitamins and adaptogenic herbs to stimulate blood flow, soothe dry scalp, and reinforce follicle strength.",
    volume: "100ml / 3.4 fl. oz.",
    image: "/src/assets/images/ayri_vitality_elixir_1782628412549.jpg",
    benefits: [
      "Deep hair shaft penetration without heavy buildup",
      "Reduces breakage by 93% on styling",
      "Intense soothing action for dry, tight scalps",
      "Equipped with gold-finished dropper for precise application"
    ],
    ingredients: [
      "Cold-Pressed Mongongo Oil",
      "Organic Argan Oil",
      "Baobab Seed Extract",
      "Rosemary Leaf Essential Oil",
      "Vitamin E Tocopherol"
    ]
  },
  {
    id: "prod-3",
    name: "Silken Moisture Leave-In Milk",
    subtitle: "Detangling & Thermal Defense Veil",
    price: 42,
    description: "An elegant, lightweight moisturizing milk that instantly melts into dense coils to smooth the cuticle. Fortified with Bamboo extract and Aloe Vera to offer ultimate slip, easy detangling, and full thermal protection up to 450°F.",
    volume: "300ml / 10.1 fl. oz.",
    image: "/src/assets/images/ayri_leave_in_milk_1782628422861.jpg",
    benefits: [
      "Provides extraordinary slip for painless detangling",
      "Guards curls against heat damage during blowouts",
      "Enriched with panthenol for internal strand recovery",
      "Delicate fragrance of sweet sandalwood and white tea"
    ],
    ingredients: [
      "Bamboo Shoot Extract",
      "Fresh Aloe Leaf Juice",
      "Sweet Almond Oil",
      "Pro-Vitamin B5 (Panthenol)",
      "Sandalwood Essential Oil"
    ]
  },
  {
    id: "prod-4",
    name: "Restorative Manuka Honey Wash",
    subtitle: "Low-Foam Intense Elasticity Shampoo",
    price: 38,
    description: "A sulfate-free, moisture-replenishing cream shampoo infused with premium active Manuka Honey. Gently purifies the scalp of product buildup while infusing intense elasticity and softening dry, brittle strands.",
    volume: "250ml / 8.5 fl. oz.",
    image: "/src/assets/images/ayri_manuka_wash_1782628433089.jpg",
    benefits: [
      "Low-foam cream formula prevents natural oil depletion",
      "Premium Manuka Honey natural humectant properties",
      "Purifies scalp gently with zero residue",
      "Increases natural coil elasticity and bounce"
    ],
    ingredients: [
      "Active Manuka Honey (UMF 15+)",
      "Cold-pressed Avocado Oil",
      "Decyl Glucoside (Gentle Coconut Surfactant)",
      "Marshmallow Root",
      "Ylang Ylang Flower Oil"
    ]
  }
];

export const SERVICES: BookingService[] = [
  {
    id: "serv-1",
    name: "Bespoke Silk Press Experience",
    category: "Styling",
    duration: "120 Min",
    price: 175,
    deposit: 50,
    description: "A premium signature service beginning with a clarifying botanical cleanse, custom deep-steam conditioning under our micro-mist dome, tailored trim, blow-dry, and flawless, glass-like thermal silkening that preserves hair integrity."
  },
  {
    id: "serv-2",
    name: "Signature Coil Definition & Steam",
    category: "Styling",
    duration: "90 Min",
    price: 150,
    deposit: 40,
    description: "An organic deep moisture treatment followed by precise finger-coiling, twist-out, or premium wash-and-go styling highlighting your natural 4a-4c textures. Dried gently with modern diffuser technology."
  },
  {
    id: "serv-3",
    name: "The Lady Ayri Crown Treatment",
    category: "Treatments",
    duration: "150 Min",
    price: 220,
    deposit: 75,
    description: "The ultimate restorative luxury. High-frequency scalp detox, warm herbal oil infusion, intensive Manuka moisture steam therapy, precise split-end dust, and your choice of pristine protective crown flat-twists or luxury braids."
  },
  {
    id: "serv-4",
    name: "Micro-Mist Scalp Therapy & Cut",
    category: "Treatments",
    duration: "100 Min",
    price: 185,
    deposit: 60,
    description: "Specifically for scalps needing revitalization. Peppermint-infused clay detox, high-frequency stimulation to support hair density, steam rinse, followed by a bespoke dry curl-by-curl haircut to shape your beautiful halo."
  },
  {
    id: "serv-5",
    name: "Bespoke Moisture-Lock Glaze & Cut",
    category: "Cut & Color",
    duration: "135 Min",
    price: 240,
    deposit: 80,
    description: "A customized non-damaging organic gloss/glaze to enhance deep rich undertones or add celestial shine to your natural coils, combined with our signature couture dry curl shaping."
  }
];

export const UGC_POSTS: UgcPost[] = [
  {
    id: "ugc-1",
    username: "@iman.coils",
    hairType: "Type 4C Twists",
    caption: "Obsessed with how hydrated and defined my protective twists look with the Scalp Vitality Elixir and Curl Soufflé! Zero frizz, just pristine luster and incredible moisture retention. 🤎✨ #LadyAyri #Type4Hair",
    likes: 1240,
    image: "/src/assets/images/protective_twists_style_1782627968264.jpg"
  },
  {
    id: "ugc-2",
    username: "@sasha_curls",
    hairType: "Type 4A/4B Curls",
    caption: "After my Bespoke Silk Press at the salon, my hair feels like actual silk! The bounce, the movement, the shine! Best experience ever. If you're in the city, Lady Ayri is the ONLY answer.",
    likes: 895,
    image: "/src/assets/images/natural_coils_showcase_1782627856785.jpg"
  },
  {
    id: "ugc-3",
    username: "@nia_naturals",
    hairType: "Type 4C Coils",
    caption: "Used the Scalp Vitality Elixir for 3 weeks and look at this growth and shine. Dry scalp is completely gone. 🤎 My crown feels appreciated.",
    likes: 1563,
    image: "/src/assets/images/luxury_salon_portrait_1782624624187.jpg" // High end generated beauty portrait representing flawless natural hair
  },
  {
    id: "ugc-4",
    username: "@solange_beauty",
    hairType: "Type 4B/4C Curls",
    caption: "Wash day made simple. The Manuka Wash and Curl Soufflé is the golden combination. Unparalleled hydration that actually lasts. Clean, organic, high-end care. 🙌🏽",
    likes: 1102,
    image: "/src/assets/images/natural_afro_cloud_showcase_1782628279794.jpg"
  }
];
