export type Review = {
  user: string;
  rating: number;
  comment?: string;
  text?: string;
};

export type ProductType = {
  id: number;
  name: string;
  price: number;
  category: string;
  image?: string;
  images?: string[];
  description?: string;
  highlights?: string[];
  specifications?: Record<string, string>;
  reviews?: Review[];
};

export const products: ProductType[] = [
  {
    id: 1,
    name: "Rose Dhoop",
    price: 199,
    category: "Dhoop",
    image: "/images/product1.jpg",
    images: [
      "/images/product1.jpg",
      "/images/product2.jpg",
      "/images/product3.jpg",
    ],
    description: "Premium rose fragrance dhoop for pooja & meditation.",
    highlights: [
      "Long-lasting fragrance",
      "Made with natural ingredients",
      "Perfect for puja & meditation",
    ],
    specifications: {
      weight: "100g",
      fragrance: "Rose",
      type: "Dhoop Sticks",
    },
    reviews: [
      {
        user: "Amit Sharma",
        rating: 5,
        comment: "Bahut hi acchi fragrance hai, long lasting 👍",
      },
      {
        user: "Neha Verma",
        rating: 4,
        comment: "Packaging aur quality dono achchi thi.",
      },
    ],
  },
  {
    id: 2,
    name: "Lavender Dhoop",
    price: 249,
    category: "Dhoop",
    image: "/images/product2.jpg",
    images: [
      "/images/product1.jpg",
      "/images/product2.jpg",
      "/images/product3.jpg",
    ],
    description: "Relaxing lavender incense cones for calm evenings.",
    highlights: ["Relaxing aroma", "Handmade cones", "Perfect for meditation"],
    specifications: {
      weight: "100g",
      fragrance: "Lavender",
      type: "Dhoop Cones",
    },
    reviews: [
      {
        user: "Rohit Singh",
        rating: 5,
        comment: "Shandar fragrance, room me shanti ho gayi.",
      },
      {
        user: "Pooja Mehta",
        rating: 4,
        comment: "Good, thoda strong smell hai but nice.",
      },
    ],
  },
  {
    id: 3,
    name: "Havan Samagri",
    price: 299,
    category: "Dhoop",
    image: "/images/product3.jpg",
    images: [
      "/images/product1.jpg",
      "/images/product2.jpg",
      "/images/product3.jpg",
    ],
    description: "Traditional havan samagri for rituals and puja.",
    highlights: [
      "Pure natural ingredients",
      "Traditional blend",
      "Essential for havan",
    ],
    specifications: {
      weight: "250g",
      fragrance: "Herbal mix",
      type: "Havan Samagri",
    },
    reviews: [
      {
        user: "Deepak Yadav",
        rating: 5,
        comment: "Pure samagri hai, havan ke liye perfect.",
      },
      { user: "Suman Gupta", rating: 4, comment: "Good quality, sahi laga." },
    ],
  },
  {
    id: 4,
    name: "Sandalwood Dhoop",
    price: 349,
    category: "Dhoop",
    image: "/images/product4.jpg",
    images: [
      "/images/product1.jpg",
      "/images/product2.jpg",
      "/images/product3.jpg",
    ],
    description: "Sacred sandalwood aroma for peace and devotion.",
    highlights: ["Calming effect", "Sacred sandalwood", "Perfect for temples"],
    specifications: {
      weight: "120g",
      fragrance: "Sandalwood",
      type: "Dhoop Sticks",
    },
    reviews: [
      {
        user: "Vikas Kumar",
        rating: 5,
        comment: "Sandalwood ki khushboo amazing hai.",
      },
      {
        user: "Nisha Jain",
        rating: 4,
        comment: "Nice product, thoda mehenga hai.",
      },
    ],
  },
  {
    id: 5,
    name: "Jasmine Incense",
    price: 199,
    category: "Dhoop",
    image: "/images/product5.jpeg",
    images: [
      "/images/product6.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Sweet jasmine fragrance for fresh mornings.",
    highlights: ["Fresh aroma", "Mood uplifting", "Made with jasmine extracts"],
    specifications: {
      weight: "90g",
      fragrance: "Jasmine",
      type: "Incense Sticks",
    },
    reviews: [
      {
        user: "Arjun Patel",
        rating: 5,
        comment: "Mornings fresh ho jaati hai isse.",
      },
      {
        user: "Shweta Rao",
        rating: 4,
        comment: "Fragrance acchi hai, stick size thoda chhota.",
      },
    ],
  },
  {
    id: 6,
    name: "Camphor Tablets",
    price: 99,
    category: "Dhoop",
    image: "/images/product6.jpeg",
    images: [
      "/images/product9.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Pure camphor for rituals & purification.",
    highlights: ["100% pure camphor", "Air purifying", "Easy to burn"],
    specifications: {
      weight: "50g",
      fragrance: "Camphor",
      type: "Tablets",
    },
    reviews: [
      {
        user: "Manoj Kumar",
        rating: 5,
        comment: "Bilkul shuddh kapoor hai, best product.",
      },
      {
        user: "Rekha Sharma",
        rating: 4,
        comment: "Good quality, packing better ho sakta tha.",
      },
    ],
  },
  {
    id: 7,
    name: "Tulsi Dhoop",
    price: 229,
    category: "Dhoop",
    image: "/images/product7.jpeg",
    images: [
      "/images/product6.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Tulsi aroma that energizes your environment.",
    highlights: ["Tulsi extracts", "Energizing aroma", "Good for evening puja"],
    specifications: {
      weight: "100g",
      fragrance: "Tulsi",
      type: "Dhoop Sticks",
    },
    reviews: [
      {
        user: "Rajesh Tiwari",
        rating: 5,
        comment: "Tulsi ki khushboo bilkul asli hai.",
      },
      {
        user: "Kavita Bansal",
        rating: 4,
        comment: "Refreshing, good for pooja room.",
      },
    ],
  },
  {
    id: 8,
    name: "Premium Pooja Kit",
    price: 499,
    category: "Dhoop",
    image: "/images/product8.jpeg",
    images: [
      "/images/product6.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Complete pooja kit for home rituals.",
    highlights: ["All-in-one kit", "High quality items", "Perfect gift set"],
    specifications: {
      weight: "500g",
      fragrance: "Mixed",
      type: "Pooja Kit",
    },
    reviews: [
      {
        user: "Anil Agarwal",
        rating: 5,
        comment: "Sab kuch ek hi box me, very convenient.",
      },
      { user: "Priya Sharma", rating: 4, comment: "Value for money product." },
    ],
  },
  {
    id: 9,
    name: "Hawan Essentials Pack",
    price: 399,
    category: "Dhoop",
    image: "/images/product9.jpeg",
    images: [
      "/images/product6.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Essentials pack for havan and rituals.",
    highlights: ["Complete set", "Easy to use", "Best for small havan"],
    specifications: {
      weight: "400g",
      fragrance: "Mixed herbs",
      type: "Havan Kit",
    },
    reviews: [
      {
        user: "Suresh Gupta",
        rating: 5,
        comment: "Best pack for small puja at home.",
      },
      {
        user: "Meena Rani",
        rating: 4,
        comment: "Good but thoda aur items hote to better.",
      },
    ],
  },
  {
    id: 10,
    name: "Premium Dhoop Pack",
    price: 299,
    category: "Dhoop",
    image: "/images/product10.jpeg",
    images: [
      "/images/product6.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Premium mix of dhoop sticks and cones.",
    highlights: ["Variety pack", "Strong aroma", "Best for gifting"],
    specifications: {
      weight: "200g",
      fragrance: "Mixed",
      type: "Dhoop Pack",
    },
    reviews: [
      {
        user: "Vivek Saxena",
        rating: 5,
        comment: "Variety bahut achchi lagi.",
      },
      {
        user: "Sonali Roy",
        rating: 4,
        comment: "Good for trying different fragrances.",
      },
    ],
  },
  {
    id: 11,
    name: "Spiritual Dhoop Mix",
    price: 259,
    category: "Dhoop",
    image: "/images/product11.jpg",
    images: [
      "/images/product6.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Blend of fragrances for spiritual atmosphere.",
    highlights: ["Spiritual blend", "Positive vibes", "Refreshing smell"],
    specifications: {
      weight: "180g",
      fragrance: "Mixed",
      type: "Dhoop Sticks",
    },
    reviews: [
      {
        user: "Aditya Joshi",
        rating: 5,
        comment: "Smell bahut hi divine hai.",
      },
      {
        user: "Rina Patel",
        rating: 4,
        comment: "Good fragrance, sticks aur lambe hote to best.",
      },
    ],
  },
  {
    id: 12,
    name: "Daily Pooja Kit",
    price: 199,
    category: "Dhoop",
    image: "/images/product12.jpeg",
    images: [
      "/images/product6.jpeg",
      "/images/product7.jpeg",
      "/images/product8.jpeg",
    ],
    description: "Affordable daily pooja kit for small rituals.",
    highlights: ["Budget-friendly", "Essential items included", "Easy to use"],
    specifications: {
      weight: "300g",
      fragrance: "Mixed",
      type: "Pooja Kit",
    },
    reviews: [
      {
        user: "Harshita Goyal",
        rating: 5,
        comment: "Roz ki pooja ke liye perfect hai.",
      },
      {
        user: "Ravi Malhotra",
        rating: 4,
        comment: "Good kit, affordable price.",
      },
    ],
  },
];
