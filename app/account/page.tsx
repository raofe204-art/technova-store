'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  User, Mail, Lock, Phone, MapPin, Heart, ShoppingBag, 
  LogIn, LogOut, ChevronLeft, Star, Edit, Trash2,
  Package, Truck, CreditCard, Gift
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useStore } from '@/lib/store'

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [activeTab, setActiveTab] = useState('orders')
  const router = useRouter()
  const { wishlist, orders, cart } = useStore()

  const tabs = [
    { id: 'orders', name: 'طلباتي', icon: Package },
    { id: 'wishlist', name: 'قائمة الأمنيات', icon: Heart },
    { id: 'settings', name: 'الإعدادات', icon: User },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {!isLogin ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto"
            >
              <h1 className="text-3xl font-bold text-center mb-8">إنشاء حساب</h1>
              
              <form className="space-y-4">
                <div>
                  <label className="block mb-2 font-medium">الاسم الكامل</label>
                  <input
                    type="text"
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    placeholder="أدخل اسمك"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium">البريد الإلكتروني</label>
                  <input
                    type="email"
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium">كلمة المرور</label>
                  <input
                    type="password"
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium">تأكيد كلمة المرور</label>
                  <input
                    type="password"
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    placeholder="••••••••"
                  />
                </div>
                
                <button className="w-full h-12 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors">
                  إنشاء حساب
                </button>
              </form>
              
              <p className="text-center mt-8 text-gray-500">
                لديك حساب بالفعل؟{' '}
                <button onClick={() => setIsLogin(true)} className="text-accent hover:underline">
                 تسجيل الدخول
                </button>
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-3xl font-bold mb-8">حسابي</h1>
              
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-64 space-y-2">
                  {tabs.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                        activeTab === tab.id
                          ? 'bg-accent text-white'
                          : 'bg-surface-light dark:bg-surface-dark hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      {tab.name}
                    </button>
                  ))}
                </div>

                <div className="flex-1">
                  {activeTab === 'orders' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                    >
                      <h2 className="text-xl font-semibold mb-6">طلباتي</h2>
                      
                      {orders.length === 0 ? (
                        <div className="text-center py-12">
                          <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                          <p className="text-gray-500 mb-4">لا توجد طلبات حالياً</p>
                          <Link href="/" className="text-accent hover:underline">
                            تسوق الآن
                          </Link>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {orders.map(order => (
                            <div key={order.id} className="p-4 bg-white dark:bg-black rounded-xl">
                              <div className="flex items-center justify-between mb-3">
                                <span className="font-semibold">طلب #{order.id}</span>
                                <span className={`px-3 py-1 rounded-full text-sm ${
                                  order.status === 'delivered' 
                                    ? 'bg-success/10 text-success'
                                    : order.status === 'shipped'
                                    ? 'bg-blue-100 text-blue-600'
                                    : 'bg-yellow-100 text-yellow-600'
                                }`}>
                                  {order.status === 'delivered' ? 'تم التسليم' : 
                                   order.status === 'shipped' ? 'في الطريق' : 'قيد المعالجة'}
                                </span>
                              </div>
                              <div className="text-sm text-gray-500">
                                {order.items.length} منتجات - {order.total} ر.س
                              </div>
                              <div className="text-sm text-gray-400 mt-1">
                                {order.createdAt}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'wishlist' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                    >
                      <h2 className="text-xl font-semibold mb-6">قائمة الأمنيات</h2>
                      
                      {wishlist.length === 0 ? (
                        <div className="text-center py-12">
                          <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                          <p className="text-gray-500 mb-4">قائمة الأمنيات فارغة</p>
                          <Link href="/" className="text-accent hover:underline">
                            تصفح المنتجات
                          </Link>
                        </div>
                      ) : (
                        <div className="grid sm:grid-cols-2 gap-4">
                          {wishlist.map(product => (
                            <div key={product.id} className="flex gap-3 p-3 bg-white dark:bg-black rounded-xl">
                              <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg" />
                              <div>
                                <Link href={`/product/${product.id}`} className="font-medium hover:text-accent">
                                  {product.name}
                                </Link>
                                <div className="text-accent font-bold">{product.price} ر.س</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'settings' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                    >
                      <h2 className="text-xl font-semibold mb-6">الإعدادات</h2>
                      
                      <form className="space-y-4">
                        <div>
                          <label className="block mb-2 font-medium">الاسم</label>
                          <input
                            type="text"
                            defaultValue="أحمد محمد"
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 font-medium">البريد الإلكتروني</label>
                          <input
                            type="email"
                            defaultValue="ahmed@example.com"
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 font-medium">رقم الهاتف</label>
                          <input
                            type="tel"
                            defaultValue="+966 55 123 4567"
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 font-medium">العنوان</label>
                          <textarea
                            defaultValue="الرياض، المملكة العربية السعودية"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                            rows={3}
                          />
                        </div>
                        
                        <button className="px-6 py-3 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors">
                          حفظ التغييرات
                        </button>
                      </form>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  )
}