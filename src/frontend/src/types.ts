export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "chicken" | "sides" | "combos";
  image?: string;
  badge?: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  image: string;
  mapUrl: string;
}
