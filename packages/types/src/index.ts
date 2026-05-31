// User & Auth
export type UserRole = 'customer' | 'stylist' | 'admin';

export interface User {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  loyalty_points: number;
  referral_code: string;
  referred_by?: string;
  created_at: Date;
  updated_at: Date;
}

// Services
export type ServiceCategory = 'bridal' | 'natural_hair' | 'facial' | 'makeup';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration_min: number;
  price: number;
  image_url?: string;
  is_active: boolean;
  created_at: Date;
}

// Stylists
export interface Stylist {
  id: string;
  user_id: string;
  bio?: string;
  specialties: ServiceCategory[];
  avg_rating: number;
  commission_rate: number;
  working_hours: Record<string, [string, string]>;
  location_id?: string;
  is_active: boolean;
  user?: User;
}

// Appointments
export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export type PaymentMethod = 'card' | 'cash' | 'gift_card' | 'loyalty_points';

export interface Appointment {
  id: string;
  customer_id: string;
  stylist_id: string;
  service_id: string;
  location_id?: string;
  scheduled_at: Date;
  duration_min: number;
  status: AppointmentStatus;
  amount_paid: number;
  deposit_paid?: number;
  payment_method?: PaymentMethod;
  addon_ids?: string[];
  notes?: string;
  stylist_notes?: string;
  promotion_id?: string;
  created_at: Date;
  updated_at: Date;
  customer?: User;
  stylist?: Stylist;
  service?: Service;
}

// Reviews
export interface Review {
  id: string;
  appointment_id: string;
  customer_id: string;
  stylist_id: string;
  rating: number;
  comment?: string;
  before_photo_url?: string;
  after_photo_url?: string;
  is_visible: boolean;
  created_at: Date;
  customer?: User;
}

// Products
export type ProductCategory = 'hair_care' | 'skincare' | 'makeup_tools' | 'accessories';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  cost_price?: number;
  stock_qty: number;
  low_stock_threshold: number;
  image_urls: string[];
  is_active: boolean;
  created_at: Date;
}

// Orders
export type OrderStatus = 'placed' | 'processing' | 'dispatched' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customer_id: string;
  total_amount: number;
  discount_amount?: number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  delivery_address: string;
  promotion_id?: string;
  tracking_number?: string;
  created_at: Date;
  updated_at: Date;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  product?: Product;
}

// Promotions
export type PromotionType = 'percentage' | 'fixed_amount';
export type PromotionTarget = 'bookings' | 'products' | 'both';

export interface Promotion {
  id: string;
  code: string;
  type: PromotionType;
  value: number;
  applies_to: PromotionTarget;
  min_order_value?: number;
  max_uses?: number;
  uses_count: number;
  valid_from: Date;
  valid_until: Date;
  is_active: boolean;
}

// Loyalty
export type LoyaltyTransactionType =
  | 'earned_booking'
  | 'earned_purchase'
  | 'redeemed'
  | 'referral_bonus'
  | 'manual_adjustment';

export interface LoyaltyTransaction {
  id: string;
  user_id: string;
  points: number;
  type: LoyaltyTransactionType;
  reference_id?: string;
  note?: string;
  created_at: Date;
}

// Locations
export interface Location {
  id: string;
  name: string;
  address: string;
  phone?: string;
  maps_url?: string;
  is_active: boolean;
}

// Gift Cards
export interface GiftCard {
  id: string;
  code: string;
  amount: number;
  balance: number;
  purchased_by: string;
  sent_to_email: string;
  is_active: boolean;
  expires_at?: Date;
  created_at: Date;
}

// API response wrapper
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
