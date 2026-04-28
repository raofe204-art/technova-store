'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, ChevronLeft, ChevronRight, Smartphone, Laptop, Watch, Headphones, Sparkles, Zap, ArrowLeft, ArrowRight, Star, Clock } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import AIChatWidget from '@/components/AIChatWidget'
import { mockProducts, categories, reviews } from '@/lib/data'
import { useStore } from '@/lib/store'
import Link from 'next/link'

const categoryIcons: Record<string, any> = {
  phones: Smartphone,
  laptops: Laptop,
  accessories: Headphones,
  smart: Watch,
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 })
  const { products: storeProducts, setProducts } = useStore()
  
  const products = storeProducts.length > 0 ? storeProducts : mockProducts

  useEffect(() => {
    if (storeProducts.length === 0) {
      setProducts(mockProducts)
    }
  }, [])

  useEffect(() => {
    const flashEnd = new Date('2024-12-31T23:59:59')
    const interval = setInterval(() => {
      const now = new Date()
      const diff = flashEnd.getTime() - now.getTime()
      if (diff > 0) {
        setTimeLeft({
          hours: Math.floor(diff / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        })
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const featuredProducts = products.filter(p => p.isFeatured)
  const newProducts = products.filter(p => p.isNew)
  const flashProducts = products.filter(p => p.isFlashDeal)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length)
  }

  useEffect(() => {
    const autoSlide = setInterval(nextSlide, 5000)
    return () => clearInterval(autoSlide)
  }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />
      
      <main>
        <section className="relative min-h-screen flex items-center gradient-bg overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-32 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <span className="text-white">أحدث التقنيات 2024</span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                  اكتشف عالمة
                  <br />
                  <span className="text-accent">التقنية الحديثة</span>
                </h1>
                
                <p className="text-xl text-gray-300 mb-8 max-w-lg">
                  متجرك الأول لأحدث الهواتف وال أجهزة الذكية. 
                  تسوق الآن واستمتع بتوصيل سريع �� ضمان ذهبي.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Link 
                    href="#products" 
                    className="px-8 py-4 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-all hover:scale-105 flex items-center gap-2"
                  >
                    تسوق الآن
                    <ArrowLeft className="w-5 h-5" />
                  </Link>
                  <Link 
                    href="#categories" 
                    className="px-8 py-4 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition-all flex items-center gap-2 border border-white/20"
                  >
                    استكشف التصنيفات
                  </Link>
                </div>
                
                <div className="flex items-center gap-8 mt-12">
                  <div>
                    <div className="text-3xl font-bold text-white">+5000</div>
                    <div className="text-gray-400">عميل سعيد</div>
                  </div>
                  <div className="w-px h-12 bg-white/20" />
                  <div>
                    <div className="text-3xl font-bold text-white">+200</div>
                    <div className="text-gray-400">منتج</div>
                  </div>
                  <div className="w-px h-12 bg-white/20" />
                  <div>
                    <div className="text-3xl font-bold text-white">4.9</div>
                    <div className="text-gray-400">تقييم</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative aspect-square">
                  <img 
                    src={featuredProducts[currentSlide]?.image || featuredProducts[0]?.image}
                    alt="Featured"
                    className="w-full h-full object-contain animate-float"
                  />
                </div>
                <button 
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <ChevronLeft className="w-6 h-6 text-primary" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <ChevronRight className="w-6 h-6 text-primary" />
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="categories" className="py-20 bg-surface-light dark:bg-surface-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">تصفح حسب القسم</h2>
              <p className="text-gray-500">اختر الفئة التي تبحث عنها</p>
            </motion.div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((category, i) => {
                const Icon = categoryIcons[category.id] || Smartphone
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link href={`/category/${category.id}`}>
                      <div className="group p-6 bg-white dark:bg-black rounded-2xl card-hover text-center">
                        <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${category.color} flex items-center justify-center`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">{category.name}</h3>
                        <p className="text-sm text-gray-500">{category.nameEn}</p>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="products" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between mb-12"
            >
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2">المنتجات الرائجة</h2>
                <p className="text-gray-500">الأكثر مبيعاً هذا الأسبوع</p>
              </div>
              <Link href="/products?sort=popular" className="hidden sm:flex items-center gap-2 text-accent hover:underline">
                عرض الكل
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-surface-light dark:bg-surface-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between mb-12"
            >
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2">وصل حديثاً</h2>
                <p className="text-gray-500">اطلع على أحدث الإضافات</p>
              </div>
              <Link href="/products?sort=new" className="hidden sm:flex items-center gap-2 text-accent hover:underline">
                عرض الكل
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="deals" className="py-20 bg-gradient-to-r from-accent to-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-6">
                <Zap className="w-5 h-5 text-white" />
                <span className="text-white font-semibold">Flash Deals</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">عروض محدودة!</h2>
              <p className="text-white/80 mb-8">خصومات تصل إلى 50% على تشكيلة مختارة</p>
              
              <div className="flex justify-center gap-4">
                <div className="bg-white rounded-2xl p-4 text-center">
                  <div className="text-3xl font-bold text-accent">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-sm text-gray-500">ساعة</div>
                </div>
                <div className="bg-white rounded-2xl p-4 text-center">
                  <div className="text-3xl font-bold text-accent">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-sm text-gray-500">دقيقة</div>
                </div>
                <div className="bg-white rounded-2xl p-4 text-center">
                  <div className="text-3xl font-bold text-accent">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-sm text-gray-500">ثانية</div>
                </div>
              </div>
            </motion.div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {flashProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">آراء عملائنا</h2>
              <p className="text-gray-500">ماذا يقولون عن تجربتهم</p>
            </motion.div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-surface-light dark:bg-surface-dark rounded-2xl"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">&quot;{review.comment}&quot;</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{review.name}</span>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-surface-light dark:bg-surface-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-primary dark:bg-black rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">اشترك في النشرة البريدية</h2>
              <p className="text-gray-400 mb-8">احصل على آخر العروض والأخبار قبل الجميع</p>
              
              <form className="max-w-md mx-auto flex gap-2">
                <input 
                  type="email" 
                  placeholder="بريدك الإلكتروني"
                  className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                />
                <button type="submit" className="h-12 px-6 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center gap-2">
                  اشترك
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      <AIChatWidget />
    </div>
  )
}