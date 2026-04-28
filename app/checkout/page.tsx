'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { CreditCard, Banknote, Smartphone, Shield, ArrowRight, CheckCircle, MapPin, Mail, Phone, User } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useStore } from '@/lib/store'

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, addOrder, clearCart } = useStore()
  const [step, setStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'online'>('cash')
  const [loading, setLoading] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
  })

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 500 ? 0 : 30
  const total = subtotal + shipping

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      const order = {
        id: Date.now().toString(),
        items: cart,
        total: total,
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
        },
        paymentMethod,
        status: 'pending' as const,
        createdAt: new Date().toLocaleDateString('ar-SA'),
      }
      
      addOrder(order)
      clearCart()
      setLoading(false)
      setOrderComplete(true)
    }, 1500)
  }

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-white dark:bg-black">
        <Header />
        <main className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center py-20">
            <Shield className="w-20 h-20 mx-auto mb-6 text-gray-300" />
            <h2 className="text-2xl font-bold mb-4">سلتك فارغة</h2>
            <p className="text-gray-500 mb-8">أضف منتجات للمتابعة</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-semibold">
              تسوق الآن
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-white dark:bg-black">
        <Header />
        <main className="pt-24 pb-20">
          <div className="max-w-md mx-auto px-4 sm:px-6 text-center py-20">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-24 h-24 bg-success rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold mb-4">تم تأكيد طلبك!</h2>
            <p className="text-gray-500 mb-4">
              شكراً لطلبك! سنرسل لك تأكيد عبر البريد الإلكتروني.
            </p>
            <p className="text-gray-500 mb-8">
              رقم الطلب: #{Date.now().toString().slice(-6)}
            </p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-semibold">
              العودة للرئيسية
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">إتمام الشراء</h1>
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 1 ? 'bg-accent text-white' : 'bg-gray-200'
              }`}>1</div>
              <div className="w-8 h-1 bg-gray-200" />
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 2 ? 'bg-accent text-white' : 'bg-gray-200'
              }`}>2</div>
              <div className="w-8 h-1 bg-gray-200" />
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 3 ? 'bg-accent text-white' : 'bg-gray-200'
              }`}>3</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                >
                  <h2 className="text-xl font-semibold mb-6">معلومات الشحن</h2>
                  
                  <form className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-2 font-medium">الاسم بالكامل</label>
                        <div className="relative">
                          <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full h-12 pr-12 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                            placeholder="أحمد محمد"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block mb-2 font-medium">رقم الهاتف</label>
                        <div className="relative">
                          <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full h-12 pr-12 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                            placeholder="+966 55 123 4567"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block mb-2 font-medium">البريد الإلكتروني</label>
                      <div className="relative">
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full h-12 pr-12 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          placeholder="email@example.com"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block mb-2 font-medium">العنوان</label>
                      <div className="relative">
                        <MapPin className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                        <textarea
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full px-12 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          placeholder="الرياض، المملكة العربية السعودية"
                          rows={3}
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      disabled={!formData.name || !formData.phone || !formData.email || !formData.address}
                      className="w-full h-12 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      التالي
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                >
                  <h2 className="text-xl font-semibold mb-6">طريقة الدفع</h2>
                  
                  <div className="space-y-3 mb-6">
                    <button
                      onClick={() => setPaymentMethod('cash')}
                      className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-colors ${
                        paymentMethod === 'cash' 
                          ? 'border-accent bg-accent/5' 
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                        <Banknote className="w-6 h-6 text-success" />
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">نقداً عند الاستلام</div>
                        <div className="text-sm text-gray-500">ادفع عند استلام طلبك</div>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setPaymentMethod('online')}
                      className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-colors ${
                        paymentMethod === 'online' 
                          ? 'border-accent bg-accent/5' 
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-accent" />
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">دفع إلكتروني</div>
                        <div className="text-sm text-gray-500">فيزا، ماستركارد، مدى</div>
                      </div>
                    </button>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-1 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                      السابق
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="flex-1 h-12 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center justify-center gap-2"
                    >
                      التالي
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                >
                  <h2 className="text-xl font-semibold mb-6">تأكيد الطلب</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-500">الاسم</span>
                      <span>{formData.name}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-500">الهاتف</span>
                      <span>{formData.phone}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-500">العنوان</span>
                      <span>{formData.address}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-gray-500">طريقة الدفع</span>
                      <span>{paymentMethod === 'cash' ? 'نقداً عند الاستلام' : 'دفع إلكتروني'}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-accent/10 rounded-xl mb-6">
                    <p className="text-sm">
                      <Shield className="w-5 h-5 inline ml-2 text-accent" />
                      طلبك آمن ومحمي. سنرسل لك تأكيد عبر البريد الإلكتروني.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                      السابق
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 h-12 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Shield className="w-5 h-5" />
                          تأكيد الطلب ({total.toLocaleString()} ر.س)
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </div>

            <div>
              <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 sticky top-24">
                <h3 className="font-semibold mb-4">ملخص الطلب ({cart.length})</h3>
                
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <div className="font-medium text-sm">{item.name}</div>
                        <div className="text-sm text-gray-500">الكمية: {item.quantity}</div>
                      </div>
                      <div className="font-semibold">{(item.price * item.quantity).toLocaleString()} ر.س</div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-3 border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">المجموع</span>
                    <span>{subtotal.toLocaleString()} ر.س</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">الشحن</span>
                    <span>{shipping === 0 ? 'مجاني' : `${shipping} ر.س`}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>الإجمالي</span>
                    <span className="text-accent">{total.toLocaleString()} ر.س</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}