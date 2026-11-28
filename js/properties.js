// ─────────────────────────────────────────────
//  PROPERTY DATA — Edit this file to add/update listings
//  Set isSample: false when adding real listings
//
//  TO ADD A PROPERTY:
//  1. Put the photo in the images folder (example: prop-005.jpg)
//  2. Copy the block below, paste it just under "const PROPERTIES = ["
//     and remove the // marks
//  3. Change the values. Every id must be different.
//
//  {
//    id: 'prop-005',
//    title: 'Property name',
//    type: 'flat',            // flat, house, land or room
//    status: 'sale',          // sale or rent
//    location: 'Area, Dehradun',
//    price: '₹35,00,000',     // for rent: '₹15,000/month'
//    area: '1,100 sq ft',
//    bedrooms: 2,             // null for land
//    bathrooms: 2,            // null for land
//    image: 'images/prop-005.jpg',
//    description: 'Short description.',
//    isSample: false,
//  },
//
//  The first 4 properties in this list show on the Home page.
// ─────────────────────────────────────────────

const PROPERTIES = [
  {
    id: 'prop-001',
    title: '3BHK Luxury Apartment',
    type: 'flat',
    status: 'sale',
    location: '[CITY]',
    price: '₹45,00,000',
    area: '1,200 sq ft',
    bedrooms: 3,
    bathrooms: 2,
    image: 'images/prop-001.jpg',
    description: 'Spacious 3BHK apartment with modern interiors, covered parking, and 24/7 security. Located in a prime residential area.',
    isSample: true,
  },
  {
    id: 'prop-002',
    title: 'Independent House with Garden',
    type: 'house',
    status: 'sale',
    location: '[CITY]',
    price: '₹85,00,000',
    area: '2,400 sq ft',
    bedrooms: 4,
    bathrooms: 3,
    image: 'images/prop-002.jpg',
    description: 'Beautiful independent house with a private garden, modular kitchen, and ample natural light. Ready to move in.',
    isSample: true,
  },
  {
    id: 'prop-003',
    title: 'Residential Plot',
    type: 'land',
    status: 'sale',
    location: '[CITY]',
    price: '₹22,00,000',
    area: '1,800 sq ft',
    bedrooms: null,
    bathrooms: null,
    image: 'images/prop-003.jpg',
    description: 'Prime residential plot in a developing locality. Clear title, all approvals in place. Ideal for construction.',
    isSample: true,
  },
  {
    id: 'prop-004',
    title: '2BHK Flat for Rent',
    type: 'flat',
    status: 'rent',
    location: '[CITY]',
    price: '₹12,000/month',
    area: '950 sq ft',
    bedrooms: 2,
    bathrooms: 2,
    image: 'images/prop-004.jpg',
    description: 'Well-maintained 2BHK flat available for rent. Fully furnished option available. Close to schools and markets.',
    isSample: true,
  },
];