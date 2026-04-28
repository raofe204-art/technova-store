import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Product {
  id: string
  name: string
  nameEn: string
  price: number
  originalPrice?: number
  description: string
  descriptionEn: string
  category: string
  image: string
  images: string[]
  specs?: Record<string, string>
  stock: number
  rating: number
  reviews: number
  isNew?: boolean
  isFeatured?: boolean
  isFlashDeal?: boolean
  flashEnds?: string
}

export interface CartItem extends Product {
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  customer: {
    name: string
    email: string
    phone: string
    address: string
  }
  paymentMethod: 'cash' | 'online'
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  createdAt: string
}

interface StoreState {
  darkMode: boolean
  cart: CartItem[]
  wishlist: Product[]
  orders: Order[]
  products: Product[]
  siteSettings: SiteSettings
  
  toggleDarkMode: () => void
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleWishlist: (product: Product) => void
  addOrder: (order: Order) => void
  setProducts: (products: Product[]) => void
  addProduct: (product: Product) => void
  updateProduct: (id: string, data: Partial<Product>) => void
  deleteProduct: (id: string) => void
  updateSiteSettings: (settings: Partial<SiteSettings>) => void
}

export interface SiteSettings {
  siteName: string
  siteNameEn: string
  siteDescription: string
  contactEmail: string
  contactPhone: string
  address: string
  socialMedia: {
    twitter?: string
    instagram?: string
    facebook?: string
  }
  featuredCategories: string[]
  flashSaleEnd?: string
  noticeText?: string
  noticeActive: boolean
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      darkMode: false,
      cart: [],
      wishlist: [],
      orders: [],
      products: [],
      siteSettings: {
        siteName: 'TechNova Store',
        siteNameEn: 'TechNova Store',
        siteDescription: 'متجرك الأول لأحدث الهواتف والأجهزة الذكية',
        contactEmail: 'admin@technova.store',
        contactPhone: '+966501234567',
        address: 'الرياض، المملكة العربية السعودية',
        socialMedia: {},
        featuredCategories: ['phones', 'laptops', 'accessories', 'smart'],
        noticeActive: false,
      },
      
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      
      addToCart: (product) => set((state) => {
        const existing = state.cart.find(item => item.id === product.id)
        if (existing) {
          return {
            cart: state.cart.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] }
      }),
      
      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter(item => item.id !== productId)
      })),
      
      updateQuantity: (productId, quantity) => set((state) => ({
        cart: state.cart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      })),
      
      clearCart: () => set({ cart: [] }),
      
      toggleWishlist: (product) => set((state) => {
        const exists = state.wishlist.find(p => p.id === product.id)
        if (exists) {
          return { wishlist: state.wishlist.filter(p => p.id !== product.id) }
        }
        return { wishlist: [...state.wishlist, product] }
      }),
      
      addOrder: (order) => set((state) => ({
        orders: [...state.orders, order]
      })),
      
      setProducts: (products) => set({ products }),
      
      addProduct: (product) => set((state) => ({
        products: [...state.products, product]
      })),
      
      updateProduct: (id, data) => set((state) => ({
        products: state.products.map(p =>
          p.id === id ? { ...p, ...data } : p
        )
      })),
      
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),
      
      updateSiteSettings: (settings) => set((state) => ({
        siteSettings: { ...state.siteSettings, ...settings }
      })),
    }),
    {
      name: 'technova-storage',
    }
  )
)