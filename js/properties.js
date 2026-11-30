// ─────────────────────────────────────────────
//  PS PROPERTIES & CONSTRUCTION
//  PROPERTY DATABASE
//
//  Edit this file whenever you want to:
//  - Add a new property
//  - Change property price
//  - Change location
//  - Change photos
//  - Change property details
//
//  IMPORTANT:
//  Set isSample: false when adding a real listing.
//
//  PROPERTY TYPES:
//  flat, house, land, room
//
//  STATUS:
//  sale, rent
//
//  The first 4 properties appear on the Home page.
// ─────────────────────────────────────────────


const PROPERTIES = [

  // =========================================================
  // PROPERTY 01
  // =========================================================

  {
    id: "prop-001",

    title: "3BHK Luxury Apartment",

    type: "flat",

    status: "sale",

    location: "[CITY]",

    price: "₹45,00,000",

    area: "1,200 sq ft",

    bedrooms: 3,

    bathrooms: 2,

    image: "images/prop-001.jpg",

    description:
      "Spacious 3BHK apartment with modern interiors, covered parking, good natural light and 24/7 security. Located in a convenient residential area.",

    features: [
      "3 Bedrooms",
      "2 Bathrooms",
      "Covered Parking",
      "Modern Interiors",
      "24/7 Security"
    ],

    isSample: true
  },


  // =========================================================
  // PROPERTY 02
  // =========================================================

  {
    id: "prop-002",

    title: "Independent House with Garden",

    type: "house",

    status: "sale",

    location: "[CITY]",

    price: "₹85,00,000",

    area: "2,400 sq ft",

    bedrooms: 4,

    bathrooms: 3,

    image: "images/prop-002.jpg",

    description:
      "Beautiful independent house with a private garden, modular kitchen, spacious rooms and ample natural light. Suitable for a family looking for a comfortable home.",

    features: [
      "4 Bedrooms",
      "3 Bathrooms",
      "Private Garden",
      "Modular Kitchen",
      "Parking Space",
      "Independent Property"
    ],

    isSample: true
  },


  // =========================================================
  // PROPERTY 03
  // =========================================================

  {
    id: "prop-003",

    title: "Residential Plot",

    type: "land",

    status: "sale",

    location: "[CITY]",

    price: "₹22,00,000",

    area: "1,800 sq ft",

    bedrooms: null,

    bathrooms: null,

    image: "images/prop-003.jpg",

    description:
      "Prime residential plot in a developing locality. Suitable for building a residential property and future investment.",

    features: [
      "Residential Plot",
      "1,800 sq ft",
      "Developing Locality",
      "Road Access",
      "Suitable for Construction",
      "Investment Opportunity"
    ],

    isSample: true
  },


  // =========================================================
  // PROPERTY 04
  // =========================================================

  {
    id: "prop-004",

    title: "2BHK Flat for Rent",

    type: "flat",

    status: "rent",

    location: "[CITY]",

    price: "₹12,000/month",

    area: "950 sq ft",

    bedrooms: 2,

    bathrooms: 2,

    image: "images/prop-004.jpg",

    description:
      "Well-maintained 2BHK flat available for rent. Furnished option may be available. Conveniently located close to schools, markets and daily necessities.",

    features: [
      "2 Bedrooms",
      "2 Bathrooms",
      "950 sq ft",
      "Parking",
      "Good Location",
      "Furnished Option"
    ],

    isSample: true
  }

];


// ─────────────────────────────────────────────
//  PROPERTY DATABASE NOTES
// ─────────────────────────────────────────────
//
//  To add a REAL property, copy this structure:
//
//  {
//    id: "prop-005",
//    title: "Property Name",
//    type: "house",
//    status: "sale",
//    location: "Rajpur Road, Dehradun",
//    price: "₹1,25,00,000",
//    area: "2,500 sq ft",
//    bedrooms: 4,
//    bathrooms: 3,
//    image: "images/prop-005.jpg",
//    description: "Property description here.",
//
//    features: [
//      "4 Bedrooms",
//      "3 Bathrooms",
//      "Parking",
//      "Garden"
//    ],
//
//    isSample: false
//  },
//
// ─────────────────────────────────────────────
//
//  IMPORTANT:
//  1. Every property MUST have a unique id.
//  2. Image path must be correct.
//  3. Use status "sale" or "rent".
//  4. Use type "flat", "house", "land" or "room".
//  5. Use bedrooms: null and bathrooms: null for land.
//  6. Use isSample: false for your actual listings.
//
// ─────────────────────────────────────────────