/**
 * RAJU GUPSHUP BUSINESS DATA & MENU
 * 
 * NOTE: Unverified business information (exact stall address, hours, phone, dietary tags)
 * is maintained in clearly identified editable data fields until confirmed by the business owner.
 */

export interface MenuItem {
  id: string;
  name: string;
  category: 'paninis' | 'classic' | 'sweet';
  description: string;
  price: number;
  isFeatured?: boolean;
}

export interface BusinessData {
  name: string;
  tagline: string;
  locationArea: string;
  // Editable fields with verification status:
  addressField: {
    value: string;
    isConfirmed: boolean;
    landmark: string;
  };
  hoursField: {
    value: string;
    days: string;
    isConfirmed: boolean;
  };
  phoneField: {
    value: string;
    isConfirmed: boolean;
  };
  directionsUrl: string;
  disclaimer: string;
}

export const RAJU_DATA: BusinessData = {
  name: "Raju Gupshup",
  tagline: "Pet bhare, mann nahi.",
  locationArea: "Churchgate, Mumbai",
  addressField: {
    // Editable business data: Update when exact stall number/pin is verified
    value: "Near Churchgate Station, Mumbai 400020",
    isConfirmed: false,
    landmark: "Station East exit area"
  },
  hoursField: {
    // Editable business data
    value: "10:30 AM – 9:30 PM",
    days: "Monday – Saturday",
    isConfirmed: false
  },
  phoneField: {
    // Editable business data
    value: "Counter enquiry available at stall",
    isConfirmed: false
  },
  // Direct verified Google Maps Churchgate Station location
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Churchgate+Station+Mumbai",
  disclaimer: "Menu items, prices, and hours are provisional development data pending final merchant verification."
};

// All items are unique. Cheese Panini is the featured item and does not duplicate in the grid!
export const FEATURED_ITEM: MenuItem = {
  id: "cheese-panini",
  name: "Cheese Panini",
  category: "paninis",
  description: "Toasted panini bread layered with cheese, sliced vegetables, and green chutney.",
  price: 150,
  isFeatured: true
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "bombay-masala-toast",
    name: "Bombay Masala Toast",
    category: "classic",
    description: "Toasted sandwich with spiced potato masala, sliced vegetables, and mint-coriander chutney.",
    price: 90
  },
  {
    id: "paneer-tikka-panini",
    name: "Paneer Tikka Panini",
    category: "paninis",
    description: "Pressed panini with spiced paneer cubes, capsicum, and cheese.",
    price: 160
  },
  {
    id: "classic-veg-toast",
    name: "Classic Vegetable Toast",
    category: "classic",
    description: "Toasted bread layered with cucumber, tomato, and sandwich masala.",
    price: 80
  },
  {
    id: "cheese-chilli-toast",
    name: "Cheese Chilli Toast",
    category: "classic",
    description: "Toasted bread topped with cheese and green chillies.",
    price: 110
  },
  {
    id: "chocolate-panini",
    name: "Chocolate Panini",
    category: "sweet",
    description: "Warm pressed panini with sweet chocolate filling.",
    price: 120
  }
];
