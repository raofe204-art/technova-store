'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Trash2, ShoppingCart, Tag, ArrowRight } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useStore } from '@/lib/store'

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useStore()
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = appliedCoupon === 'TECH50' ? subtotal * 0.5 : appliedCoupon === 'TECH20' ? subtotal * 0.2 : 0
  const shipping = subtotal > 500 ? 0 : 30
  const total = subtotal - discount + shipping

  const applyCoupon = () => {
    if (coupon === 'TECH50' || coupon === 'TECH20') {
      setAppliedCoupon(coupon)
      setCoupon('')
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-bold mb-8">سلتك</h1>
            
            {cart.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingCart className="w-20 h-20 mx-auto mb-6 text-gray-300" />
                <h2 className="text-xl font-semibold mb-4">سلتك فارغة</h2>
                <p className="text-gray-500 mb-8">أضف منتجات لتبدأ التسوق</p>
                <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors">
                  تسوق الآن
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                      <span className="font-semibold">{cart.length} منتجات</span>
                      <button onClick={clearCart} className="text-error text-sm hover:underline">
                        إفراغ السلة
                      </button>
                    </div>
                    
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                      {cart.map(item => (
                        <div key={item.id} className="p-4 flex gap-4">
                          <Link href={`/product/${item.id}`}>
                            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                          </Link>
                          <div className="flex-1">
                            <Link href={`/product/${item.id}`}>
                              <h3 className="font-semibold hover:text-accent">{item.name}</h3>
                            </Link>
                            <p className="text-accent font-bold mt-1">{item.price} ر.س</p>
                            <div className="flex items-center gap-4 mt-3">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                  className="w-8 h-8 rounded-lg bg-white dark:bg-black flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700"
                                >
                                  -
                                </button>
                                <span className="w-8 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-8 rounded-lg bg-white dark:bg-black flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-error hover:underline text-sm"
                              >
                                حذف
                              </button>
                            </div>
                          </div>
                          <div className="text-left">
                            <div className="font-semibold">{(item.price * item.quantity).toLocaleString()} ر.س</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 sticky top-24">
                    <h2 className="text-xl font-semibold mb-6">ملخص الطلب</h2>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-gray-500">المجموع</span>
                        <span>{subtotal.toLocaleString()} ر.س</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-success">
                          <span>الخصم</span>
                          <span>-{discount.toLocaleString()} ر.س</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-500">الشحن</span>
                        <span>{shipping === 0 ? 'مجاني' : `${shipping} ر.س`}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg pt-3 border-t">
                        <span>الإجمالي</span>
                        <span className="text-accent">{total.toLocaleString()} ر.س</span>
                      </div>
                    </div>

                    {!appliedCoupon ? (
                      <div className="mb-6">
                        <label className="block text-sm mb-2">كوبون الخصم</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={coupon}
                            onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                            placeholder="أدخل الكوبون"
                            className="flex-1 h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                          <button
                            onClick={applyCoupon}
                            className="h-12 px-4 bg-secondary text-white rounded-xl hover:bg-primary transition-colors"
                          >
                            تطبيق
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">جرب: TECH20 أو TECH50</p>
                      </div>
                    ) : (
                      <div className="mb-6 p-3 bg-success/10 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Tag className="w-5 h-5 text-success" />
                          <span className="text-success font-medium">{appliedCoupon}</span>
                        </div>
                        <button onClick={() => setAppliedCoupon('')} className="text-error">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    )}

                    <Link
                      href="/checkout"
                      className="block w-full h-14 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center justify-center gap-2"
                    >
                      إتمام الشراء
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}