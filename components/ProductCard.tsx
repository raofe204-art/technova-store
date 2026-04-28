'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart, Eye, Star, Sparkles, Zap } from 'lucide-react'
import { useStore, Product } from '@/lib/store'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const { addToCart, toggleWishlist, wishlist } = useStore()
  
  const isInWishlist = wishlist.some(p => p.id === product.id)
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div 
      className="group bg-white dark:bg-surface-dark rounded-2xl overflow-hidden card-hover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square bg-gray-100 dark:bg-gray-800 overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 skeleton" />
          )}
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'} ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          
          {product.isNew && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-accent text-white text-sm font-medium rounded-full flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              جديد
            </div>
          )}
          
          {discount > 0 && (
            <div className="absolute top-3 right-3 px-3 py-1 bg-error text-white text-sm font-bold rounded-full">
              -{discount}%
            </div>
          )}
          
          <div className={`absolute inset-x-0 bottom-0 p-4 flex gap-2 justify-center transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}>
            <button
              onClick={(e) => { e.preventDefault(); addToCart(product); }}
              className="flex-1 h-11 bg-accent text-white rounded-xl flex items-center justify-center gap-2 hover:bg-secondary transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
             إضافة للسلة
            </button>
            <button
              onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                isInWishlist 
                  ? 'bg-error text-white' 
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-error hover:text-white'
              }`}
            >
              <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold mb-1 line-clamp-1 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-accent">{product.price} ر.س</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">{product.originalPrice} ر.س</span>
          )}
        </div>
        
        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-sm text-error mt-2">متبقي {product.stock} فقط!</p>
        )}
        
        {product.stock === 0 && (
          <p className="text-sm text-gray-500 mt-2">غير متوفر</p>
        )}
      </div>
    </div>
  )
}