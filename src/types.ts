/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  description: string;
  volume: string; // e.g. "200ml / 6.8 fl. oz."
  image: string;
  benefits: string[];
  ingredients: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BookingService {
  id: string;
  name: string;
  category: "Styling" | "Treatments" | "Cut & Color";
  duration: string;
  price: number;
  deposit: number;
  description: string;
}

export interface UgcPost {
  id: string;
  username: string;
  hairType: string;
  caption: string;
  likes: number;
  image: string;
}
