// 
import property1 from "@/assets/new-house-3.jpg";
import propertyA1 from "@/assets/new-house-3-1.jpg";
import propertyA2 from "@/assets/new-house-3-5.jpg";
import propertyA3 from "@/assets/new-house-3-3.jpg";

import propertyb from "@/assets/new-house-4.jpg";
import propertyb1 from "@/assets/new-house4-1.jpg";
import propertyb2 from "@/assets/new-house4-2.jpg";
import propertyb3 from "@/assets/new-house4-3.jpg";

import propertyc from "@/assets/new-house5.jpg";
import propertyc1 from "@/assets/new-house5-1.jpg";
import propertyc2 from "@/assets/new-house5-2.jpg";
import propertyc3 from "@/assets/new-house-5-3.jpg";

import propertyd from "@/assets/new-home1.jpg";
import propertyd1 from "@/assets/new-home-2.jpg";
import propertyd3 from "@/assets/new-home-3.jpg";
import propertyd4 from "@/assets/new-home-4.jpg";

import propertye from "@/assets/aprtmnet2.jpg";
import propertye1 from "@/assets/aprtmnet2-1.jpg";
import propertye2 from "@/assets/aprtmnet2-3.jpg";
import propertye3 from "@/assets/aprtmnet2-5.jpg";

import propertyf from "@/assets/aprtmnet4.jpg";
import propertyf1 from "@/assets/aprtmnet4-1.jpg";
import propertyf2 from "@/assets/aprtmnet4-5.jpg";
import propertyf3 from "@/assets/aprtmnet2.jpg";





import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

/**
 * Property Type Definition
 * Defines the structure for all property listings
 */
export interface Property {
  id: string;
  title: string;
  description: string;
  price: string;
  numericPrice: number;
  location: string;
  fullAddress: string;
  beds: number;
  baths: number;
  area: string;
  propertyType: "apartment" | "house" | "commercial" | "landplot";
  listingType: "sale" | "rent";
  featured?: boolean;
  images: string[];
  amenities: string[];
  agentId: string;
  listedDate: string;
}

/**
 * All Property Listings
 * Centralized data source for property information
 */
export const properties: Property[] = [
  {
    id: "1",
    title: "Modern DHA Apartment",
    description: "Welcome to this stunning modern apartment in the heart of DHA Phase 8, Karachi. This beautifully designed residence offers the perfect blend of contemporary luxury and urban convenience. The open-concept living space features floor-to-ceiling windows that flood the home with natural light and provide breathtaking views of the city. The gourmet kitchen is equipped with top-of-the-line imported appliances, custom cabinetry, and elegant marble countertops. Located in a prestigious building with world-class amenities, you'll enjoy 24/7 security service, a state-of-the-art fitness center, and a rooftop terrace.",
    price: "PKR 125,000,000",
    numericPrice: 125000000,
    location: "DHA Phase 8, Karachi",
    fullAddress: "Street 12, DHA Phase 8, Karachi",
    beds: 3,
    baths: 2,
    area: "1,800 sqft",
    propertyType: "apartment",
    listingType: "sale",
    featured: true,
    images:[propertye,propertye1,propertye2,propertye3],
    // images: [property1, propertyA1, propertyA2, propertyA3],
    amenities: [
      "Swimming Pool",
      "Garden",
      "Central Air Conditioning",
      "Modern Kitchen",
      "Hardwood Floors",
      "Walk-in Closet",
      "Balcony",
      "Elevator Access",
      "2 Parking Spaces",
      "High-Speed WiFi",
      "24/7 Security",
      "Gym Access"
    ],
    agentId: "1",
    listedDate: "2025-11-28"
  },
  {
    id: "2",
    title: "Elegant DHA Villa",
    description: "This spacious villa in DHA Phase 5, Lahore, offers elegant living with 4 bedrooms and 3 bathrooms. Perfect for families seeking comfort and luxury in a prime location. The property features a beautiful garden, modern amenities, and excellent connectivity to major landmarks.",
    price: "PKR 250,000/month",
    numericPrice: 250000,
    location: "DHA Phase 5, Lahore",
    fullAddress: "Block Y, DHA Phase 5, Lahore",
    beds: 4,
    baths: 3,
    area: "2,800 sqft",
    propertyType: "house",
    listingType: "rent",
    featured: false,
    images: [propertyb, propertyb1, propertyb2, propertyb3],
    amenities: [
      "Private Garden",
      "Servant Quarter",
      "Central Heating",
      "Modern Kitchen",
      "Marble Flooring",
      "3 Parking Spaces",
      "Security System",
      "Backup Generator"
    ],
    agentId: "2",
    listedDate: "2025-11-25"
  },
  {
    id: "3",
    title: "Luxury F-7 Penthouse",
    description: "Experience ultimate luxury in this stunning F-7 penthouse. Located in the heart of Islamabad's most prestigious sector, this property offers panoramic city views, premium finishes, and world-class amenities. Perfect for those seeking an upscale lifestyle.",
    price: "PKR 650,000,000",
    numericPrice: 650000000,
    location: "F-7 Markaz, Islamabad",
    fullAddress: "F-7 Markaz, Blue Area, Islamabad",
    beds: 3,
    baths: 3,
    area: "3,500 sqft",
    propertyType: "apartment",
    listingType: "sale",
    featured: true,
    images: [propertyc, propertyc1, propertyc2, propertyc3],
    amenities: [
      "Rooftop Terrace",
      "Jacuzzi",
      "Smart Home System",
      "Premium Kitchen",
      "Italian Marble",
      "2 Parking Spaces",
      "Concierge Service",
      "Infinity Pool"
    ],
    agentId: "3",
    listedDate: "2025-11-27"
  },
  {
    id: "4",
    title: "Cozy Clifton Studio",
    description: "Perfect studio apartment for young professionals in Clifton, Karachi. Modern design, fully furnished, and close to all amenities including restaurants, shopping centers, and the beach.",
    price: "PKR 150,000/month",
    numericPrice: 150000,
    location: "Clifton Block 5, Karachi",
    fullAddress: "Clifton Block 5, Karachi",
    beds: 1,
    baths: 1,
    area: "650 sqft",
    propertyType: "apartment",
    listingType: "rent",
    featured: false,
    images:[propertyf,propertyf1,propertyf2,propertyf3],
    // images: [propertyd, propertyd1, propertyd3, propertyd4],
    amenities: [
      "Fully Furnished",
      "WiFi Included",
      "Modern Kitchen",
      "Gym Access",
      "1 Parking Space",
      "Security"
    ],
    agentId: "1",
    listedDate: "2025-11-26"
  },
  {
    id: "5",
    title: "Family Home Bahria Town",
    description: "Spacious family home in the secure community of Bahria Town Phase 4, Rawalpindi. This property offers excellent value with 4 bedrooms, modern amenities, and access to community facilities.",
    price: "PKR 180,000,000",
    numericPrice: 180000000,
    location: "Bahria Town Phase 4, Rawalpindi",
    fullAddress: "Bahria Town Phase 4, Rawalpindi",
    beds: 4,
    baths: 2,
    area: "2,200 sqft",
    propertyType: "house",
    listingType: "sale",
    featured: false,
    images: [property5, property2, property3, property6],
    amenities: [
      "Community Park",
      "24/7 Security",
      "Backup Power",
      "Modern Kitchen",
      "Garden",
      "3 Parking Spaces"
    ],
    agentId: "2",
    listedDate: "2025-11-24"
  },
  {
    id: "6",
    title: "Sea View Apartment",
    description: "Breathtaking sea view apartment in Karachi's most sought-after location. Wake up to stunning ocean views every morning. Modern amenities and excellent connectivity.",
    price: "PKR 350,000/month",
    numericPrice: 350000,
    location: "Sea View, Karachi",
    fullAddress: "Sea View Apartments, Karachi",
    beds: 2,
    baths: 2,
    area: "1,400 sqft",
    propertyType: "apartment",
    listingType: "rent",
    featured: false,
    images: [property6, property1, property4, property5],
    amenities: [
      "Ocean View",
      "Swimming Pool",
      "Gym",
      "2 Parking Spaces",
      "Security",
      "Backup Generator"
    ],
    agentId: "3",
    listedDate: "2025-11-29"
  },
  {
    id: "7",
    title: "Commercial Gulberg Office",
    description: "Premium commercial office space in Gulberg III, Lahore's prime business district. Ideal for corporate offices, perfect location with excellent accessibility and modern infrastructure.",
    price: "PKR 230,000,000",
    numericPrice: 230000000,
    location: "Gulberg III, Lahore",
    fullAddress: "Main Boulevard, Gulberg III, Lahore",
    beds: 0,
    baths: 2,
    area: "3,000 sqft",
    propertyType: "commercial",
    listingType: "sale",
    featured: false,
    images: [property1, property3, property5, property2],
    amenities: [
      "Central Location",
      "Elevator",
      "Parking",
      "High-Speed Internet",
      "Security System",
      "Conference Rooms"
    ],
    agentId: "1",
    listedDate: "2025-11-23"
  },
  {
    id: "8",
    title: "Wapda Town Plot",
    description: "Excellent investment opportunity! Residential plot in Wapda Town Phase 1, Multan. Prime location with all utilities available and excellent appreciation potential.",
    price: "PKR 85,000,000",
    numericPrice: 85000000,
    location: "Wapda Town Phase 1, Multan",
    fullAddress: "Wapda Town Phase 1, Multan",
    beds: 0,
    baths: 0,
    area: "5,000 sqft",
    propertyType: "landplot",
    listingType: "sale",
    featured: false,
    images: [property2, property4, property6, property3],
    amenities: [
      "Utilities Available",
      "Gated Community",
      "Park Nearby",
      "Main Road Access"
    ],
    agentId: "2",
    listedDate: "2025-11-22"
  },
  {
    id: "9",
    title: "Margalla Hills Cottage",
    description: "Charming cottage nestled in the serene Margalla Hills, Islamabad. Perfect retreat from city life while still being conveniently located. Beautiful natural surroundings.",
    price: "PKR 220,000/month",
    numericPrice: 220000,
    location: "Margalla Hills, Islamabad",
    fullAddress: "Margalla Hills, Islamabad",
    beds: 3,
    baths: 2,
    area: "1,800 sqft",
    propertyType: "house",
    listingType: "rent",
    featured: false,
    images: [property3, property5, property1, property4],
    amenities: [
      "Mountain View",
      "Garden",
      "Fireplace",
      "2 Parking Spaces",
      "Hiking Trails Access"
    ],
    agentId: "3",
    listedDate: "2025-11-21"
  },
  {
    id: "10",
    title: "Johar Town Modern House",
    description: "Beautifully designed modern house in Johar Town, Lahore. Features 5 spacious bedrooms, contemporary architecture, and premium finishes throughout. Perfect for large families.",
    price: "PKR 145,000,000",
    numericPrice: 145000000,
    location: "Johar Town, Lahore",
    fullAddress: "Block H, Johar Town, Lahore",
    beds: 5,
    baths: 4,
    area: "3,200 sqft",
    propertyType: "house",
    listingType: "sale",
    featured: true,
    images: [property4, property2, property6, property1],
    amenities: [
      "Modern Architecture",
      "Servant Quarter",
      "Terrace",
      "4 Parking Spaces",
      "Solar Panels",
      "Security System"
    ],
    agentId: "1",
    listedDate: "2025-11-20"
  },
  {
    id: "11",
    title: "Blue Area Office Space",
    description: "Premium office space in Islamabad's Blue Area business district. High visibility, modern infrastructure, and excellent connectivity. Perfect for growing businesses.",
    price: "PKR 420,000/month",
    numericPrice: 420000,
    location: "Blue Area, Islamabad",
    fullAddress: "Jinnah Avenue, Blue Area, Islamabad",
    beds: 0,
    baths: 3,
    area: "2,500 sqft",
    propertyType: "commercial",
    listingType: "rent",
    featured: false,
    images: [property5, property3, property2, property4],
    amenities: [
      "Prime Location",
      "Modern Facilities",
      "High-Speed Internet",
      "Conference Rooms",
      "Parking Available",
      "24/7 Access"
    ],
    agentId: "2",
    listedDate: "2025-11-19"
  },
  {
    id: "12",
    title: "Bahria Town Residential Plot",
    description: "Prime residential plot in Bahria Town Phase 7, Rawalpindi. Excellent location with all modern amenities nearby. Perfect for building your dream home.",
    price: "PKR 95,000,000",
    numericPrice: 95000000,
    location: "Bahria Town Phase 7, Rawalpindi",
    fullAddress: "Bahria Town Phase 7, Rawalpindi",
    beds: 0,
    baths: 0,
    area: "7,500 sqft",
    propertyType: "landplot",
    listingType: "sale",
    featured: false,
    images: [property6, property1, property3, property5],
    amenities: [
      "Gated Community",
      "All Utilities",
      "Park Facing",
      "Corner Plot",
      "Wide Road"
    ],
    agentId: "3",
    listedDate: "2025-11-18"
  },
  {
    id: "13",
    title: "Gulshan-e-Iqbal Apartment",
    description: "Well-maintained apartment in Gulshan-e-Iqbal, Karachi. Perfect for families, close to schools, markets, and mosques. Good value for money.",
    price: "PKR 85,000,000",
    numericPrice: 85000000,
    location: "Gulshan-e-Iqbal, Karachi",
    fullAddress: "Block 13-D, Gulshan-e-Iqbal, Karachi",
    beds: 3,
    baths: 2,
    area: "1,500 sqft",
    propertyType: "apartment",
    listingType: "sale",
    featured: false,
    images: [property1, property4, property5, property2],
    amenities: [
      "Elevator",
      "Parking",
      "Backup Generator",
      "Security",
      "Nearby Amenities"
    ],
    agentId: "1",
    listedDate: "2025-11-17"
  },
  {
    id: "14",
    title: "Canal Road Commercial Plaza",
    description: "Multi-story commercial plaza on Canal Road, Faisalabad. Excellent investment opportunity with high rental yield potential. Prime commercial location.",
    price: "PKR 320,000,000",
    numericPrice: 320000000,
    location: "Canal Road, Faisalabad",
    fullAddress: "Canal Road, Faisalabad",
    beds: 0,
    baths: 5,
    area: "4,800 sqft",
    propertyType: "commercial",
    listingType: "sale",
    featured: true,
    images: [property2, property5, property3, property6],
    amenities: [
      "Prime Location",
      "Multiple Floors",
      "Elevator",
      "Ample Parking",
      "High Visibility",
      "Modern Infrastructure"
    ],
    agentId: "2",
    listedDate: "2025-11-16"
  },
  {
    id: "15",
    title: "Model Town Family House",
    description: "Beautiful family house in Model Town, Lahore. Classic architecture with modern amenities. Large rooms, well-maintained property in a prestigious neighborhood.",
    price: "PKR 190,000,000",
    numericPrice: 190000000,
    location: "Model Town, Lahore",
    fullAddress: "Block C, Model Town, Lahore",
    beds: 4,
    baths: 3,
    area: "2,600 sqft",
    propertyType: "house",
    listingType: "sale",
    featured: false,
    images: [property3, property1, property4, property2],
    amenities: [
      "Prestigious Location",
      "Garden",
      "Servant Quarter",
      "3 Parking Spaces",
      "Central Heating/Cooling"
    ],
    agentId: "3",
    listedDate: "2025-11-15"
  },
  {
    id: "16",
    title: "Defence Luxury Apartment",
    description: "Luxury apartment in Defence Phase 6, Karachi. High-end finishes, modern amenities, and excellent security. Perfect for those seeking upscale living.",
    price: "PKR 280,000/month",
    numericPrice: 280000,
    location: "Defence Phase 6, Karachi",
    fullAddress: "Defence Phase 6, Karachi",
    beds: 3,
    baths: 2,
    area: "1,900 sqft",
    propertyType: "apartment",
    listingType: "rent",
    featured: false,
    images: [property4, property6, property2, property3],
    amenities: [
      "Luxury Finishes",
      "Swimming Pool",
      "Gym",
      "2 Parking Spaces",
      "24/7 Security",
      "Elevator"
    ],
    agentId: "1",
    listedDate: "2025-11-14"
  },
  {
    id: "17",
    title: "E-11 Commercial Plot",
    description: "Prime commercial plot in E-11 Markaz, Islamabad. Excellent location for retail or office development. High appreciation potential in a rapidly developing area.",
    price: "PKR 110,000,000",
    numericPrice: 110000000,
    location: "E-11 Markaz, Islamabad",
    fullAddress: "E-11 Markaz, Islamabad",
    beds: 0,
    baths: 0,
    area: "6,000 sqft",
    propertyType: "landplot",
    listingType: "sale",
    featured: true,
    images: [property5, property2, property4, property1],
    amenities: [
      "Main Road Location",
      "Commercial Zone",
      "All Utilities",
      "High Traffic Area"
    ],
    agentId: "2",
    listedDate: "2025-11-13"
  },
  {
    id: "18",
    title: "Hayatabad Bungalow",
    description: "Spacious bungalow in Hayatabad Phase 4, Peshawar. Traditional yet modern design with large rooms and beautiful outdoor space. Perfect for families.",
    price: "PKR 165,000,000",
    numericPrice: 165000000,
    location: "Hayatabad Phase 4, Peshawar",
    fullAddress: "Hayatabad Phase 4, Peshawar",
    beds: 4,
    baths: 3,
    area: "2,900 sqft",
    propertyType: "house",
    listingType: "sale",
    featured: false,
    images: [property6, property3, property1, property5],
    amenities: [
      "Large Garden",
      "Traditional Design",
      "Servant Quarter",
      "4 Parking Spaces",
      "Security"
    ],
    agentId: "3",
    listedDate: "2025-11-12"
  },
  {
    id: "19",
    title: "Saddar Shopping Complex",
    description: "Busy shopping complex in Saddar, Karachi. High foot traffic area, excellent for retail business. Multiple shops available for rent.",
    price: "PKR 550,000/month",
    numericPrice: 550000,
    location: "Saddar, Karachi",
    fullAddress: "Saddar Town, Karachi",
    beds: 0,
    baths: 4,
    area: "3,800 sqft",
    propertyType: "commercial",
    listingType: "rent",
    featured: false,
    images: [property1, property5, property2, property4],
    amenities: [
      "High Foot Traffic",
      "Multiple Units",
      "Central Location",
      "Parking Available",
      "Security"
    ],
    agentId: "1",
    listedDate: "2025-11-11"
  },
  {
    id: "20",
    title: "Zamzama Penthouse",
    description: "Stunning penthouse on Zamzama Boulevard, Karachi. Luxury living in the heart of the city's entertainment district. Premium finishes and breathtaking views.",
    price: "PKR 380,000/month",
    numericPrice: 380000,
    location: "Zamzama Boulevard, Karachi",
    fullAddress: "Zamzama Boulevard, Karachi",
    beds: 4,
    baths: 3,
    area: "2,400 sqft",
    propertyType: "apartment",
    listingType: "rent",
    featured: true,
    images: [property2, property4, property6, property3],
    amenities: [
      "Penthouse",
      "City Views",
      "Modern Kitchen",
      "2 Parking Spaces",
      "Security",
      "Rooftop Access"
    ],
    agentId: "2",
    listedDate: "2025-11-10"
  }
];

/**
 * Helper function to get a property by ID
 */
export const getPropertyById = (id: string): Property | undefined => {
  return properties.find(property => property.id === id);
};

/**
 * Helper function to get featured properties
 */
export const getFeaturedProperties = (): Property[] => {
  return properties.filter(property => property.featured);
};

/**
 * Helper function to filter properties
 */
export const filterProperties = (filters: {
  propertyTypes?: string[];
  listingTypes?: string[];
  priceRange?: [number, number];
  bedrooms?: number;
  bathrooms?: number;
  location?: string;
}): Property[] => {
  return properties.filter(property => {
    // Filter by property type
    if (filters.propertyTypes && filters.propertyTypes.length > 0) {
      if (!filters.propertyTypes.includes(property.propertyType)) return false;
    }

    // Filter by listing type
    if (filters.listingTypes && filters.listingTypes.length > 0) {
      if (!filters.listingTypes.includes(property.listingType)) return false;
    }

    // Filter by price range
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      if (property.numericPrice < min || property.numericPrice > max) return false;
    }

    // Filter by bedrooms
    if (filters.bedrooms && filters.bedrooms > 0) {
      if (property.beds < filters.bedrooms) return false;
    }

    // Filter by bathrooms
    if (filters.bathrooms && filters.bathrooms > 0) {
      if (property.baths < filters.bathrooms) return false;
    }

    // Filter by location
    if (filters.location && filters.location.trim()) {
      const query = filters.location.toLowerCase();
      if (!property.location.toLowerCase().includes(query)) return false;
    }

    return true;
  });
};
