// The SQLite schema stores these as plain strings (SQLite has no enums), so the
// allowed values live here instead of in @prisma/client.
export type Role = "SUPER_ADMIN" | "ADMIN" | "MANAGER" | "CASHIER" | "WAITER" | "KITCHEN" | "VENDOR_ADMIN" | "VENDOR_MANAGER" | "VENDOR_STAFF"
export type OrderType = "DINE_IN" | "TAKEAWAY" | "DELIVERY"
export type OrderStatus = "PENDING" | "PREPARING" | "READY" | "SERVED" | "COMPLETED" | "CANCELLED"
export type TableStatus = "AVAILABLE" | "OCCUPIED" | "RESERVED" | "CLEANING"
export type ItemStatus = "PENDING" | "PREPARING" | "READY" | "SERVED" | "CANCELLED"
export type PaymentMethod = "CASH" | "CARD" | "MOBILE" | "SPLIT"
export type DiscountType = "PERCENTAGE" | "FIXED"

export interface StaffSession {
  id: string
  name: string
  role: Role
}

export interface CartItem {
  menuItemId: string
  name: string
  price: number
  quantity: number
  variant?: string
  variantPriceAdj?: number
  notes?: string
}

export interface OrderSummary {
  subtotal: number
  taxAmount: number
  discount: number
  discountType?: DiscountType
  total: number
}

declare module "next-auth" {
  interface User {
    id: string
    name: string
    role: Role
    tenantId?: string
    branchId?: string
  }
  interface Session {
    user: {
      id: string
      name: string
      role: Role
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    staffId: string
    role: Role
  }
}
