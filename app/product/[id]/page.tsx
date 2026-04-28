'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ShoppingCart, Heart, ChevronLeft, ChevronRight, Star, Share2, 
  Check, Shield, Truck, RotateCcw, Zap, MessageCircle, Sparkles,
  Minus, Plus, Eye
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { mockProducts } from '@/lib/data'
import { useStore, Product } from '@/lib/store'

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 })
  const [showZoom, setShowZoom] = useState(false)
  const [is360View, setIs360View] = useState(false)
  const { products: storeProducts, addToCart, toggleWishlist, wishlist, setProducts } = useStore()
  
  const products = storeProducts.length > 0 ? storeProducts : mockProducts

  useEffect(() => {
    if (storeProducts.length === 0) {
      setProducts(mockProducts)
    }
  }, [])

  useEffect(() => {
    if (params.id) {
      const found = products.find(p => p.id === params.id)
      if (found) setProduct(found)
    }
  }, [params.id, products])

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const isInWishlist = wishlist.some(p => p.id === product.id)
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPosition({ x, y })
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-8 text-sm text-gray-500">
            <Link href="/" className="hover:text-accent">الرئيسية</Link>
            <ChevronLeft className="w-4 h-4" />
            <Link href={`/category/${product.category}`} className="hover:text-accent">التصنيفات</Link>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-accent">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div 
                className="relative aspect-square bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden mb-4 cursor-zoom-in"
                onMouseEnter={() => setShowZoom(true)}
                onMouseLeave={() => setShowZoom(false)}
                onMouseMove={handleImageMove}
              >
                <Image
                  src={product.images[selectedImage] || product.image}
                  alt={product.name}
                  fill
                  className="object-contain"
                />
                
                {showZoom && (
                  <div 
                    className="absolute w-48 h-48 bg-white rounded-lg overflow-hidden border-2 border-accent pointer-events-none hidden xl:block"
                    style={{
                      left: `${zoomPosition.x}%`,
                      top: `${zoomPosition.y}%`,
                      transform: 'translate(-50%, -50%)',
                      backgroundImage: `url(${product.images[selectedImage] || product.image})`,
                      backgroundSize: '200%',
                      backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    }}
                  />
                )}
                
                {product.isNew && (
                  <div className="absolute top-4 left-4 px-4 py-1 bg-accent text-white text-sm font-medium rounded-full flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    جديد
                  </div>
                )}
                
                {discount > 0 && (
                  <div className="absolute top-4 right-4 px-4 py-1 bg-error text-white text-sm font-bold rounded-full">
                    -{discount}%
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-accent' : 'border-transparent'
                    }`}
                  >
                    <Image src={img} alt="" width={80} height={80} className="object-cover" />
                  </button>
                ))}
                
                <button
                  onClick={() => setIs360View(!is360View)}
                  className={`w-20 h-20 rounded-xl flex flex-col items-center justify-center border-2 transition-colors ${
                    is360View ? 'border-accent' : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <RotateCcw className="w-6 h-6" />
                  <span className="text-xs mt-1">360°</span>
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <span className="text-gray-500">({product.reviews} تقييم)</span>
                <span className="text-gray-300">|</span>
                <button className="text-accent flex items-center gap-1">
                  <Share2 className="w-5 h-5" />
                  مشاركة
                </button>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-bold text-accent">{product.price} ر.س</span>
                {product.originalPrice && (
                  <>
                    <span className="text-2xl text-gray-400 line-through">{product.originalPrice} ر.س</span>
                    <span className="px-3 py-1 bg-error text-white text-sm font-medium rounded-full">
                      توفير {discount}%
                    </span>
                  </>
                )}
              </div>

              <div className="mb-8">
                {product.stock > 0 ? (
                  <div className="flex items-center gap-2 text-success">
                    <Check className="w-5 h-5" />
                    <span>متوفر في المخزون ({product.stock} متاح)</span>
                  </div>
                ) : (
                  <div className="text-error">غير متوفر حالياً</div>
                )}
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-gray-500">الكمية:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-xl bg-surface-light dark:bg-surface-dark flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 rounded-xl bg-surface-light dark:bg-surface-dark flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className="flex-1 h-14 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ShoppingCart className="w-6 h-6" />
                  إضافة للسلة
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${
                    isInWishlist 
                      ? 'bg-error text-white' 
                      : 'bg-surface-light dark:bg-surface-dark text-gray-600 hover:text-error'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${isInWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-surface-light dark:bg-surface-dark rounded-xl text-center">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <span className="text-sm">ضمان ذهبي عام</span>
                </div>
                <div className="p-4 bg-surface-light dark:bg-surface-dark rounded-xl text-center">
                  <Truck className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <span className="text-sm">توصيل مجاني</span>
                </div>
                <div className="p-4 bg-surface-light dark:bg-surface-dark rounded-xl text-center">
                  <RotateCcw className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <span className="text-sm">إرجاع 14 يوم</span>
                </div>
              </div>

              <div className="border-t pt-8">
                <h3 className="text-lg font-semibold mb-4">المواصفات</h3>
                <div className="space-y-3">
                  {product.specs && Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                      <span className="text-gray-500">{key}</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {relatedProducts.length > 0 && (
            <section className="mt-20">
              <h2 className="text-2xl font-bold mb-8">قد يعجبك أيضاً</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}

          <section className="mt-20 p-8 bg-surface-light dark:bg-surface-dark rounded-2xl">
            <div className="flex items-center gap-2 mb-6">
              <MessageCircle className="w-6 h-6" />
              <h2 className="text-2xl font-bold">اسأل عن المنتج</h2>
            </div>
            <p className="text-gray-500 mb-6">
              لديك سؤال؟ مساعدنا الذكي بالذكاء الاصطناعي يمكنه الإجابة فوراً!
            </p>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="ما هو أفضل هاتف للتصوير؟"
                className="flex-1 h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
              />
              <button className="h-12 px-6 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors">
                اسأل
              </button>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}