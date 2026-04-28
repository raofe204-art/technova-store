'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, User, Moon, Sun, Menu, X, Heart, Zap } from 'lucide-react'
import { useStore } from '@/lib/store'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const { cart, wishlist, darkMode } = useStore()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.length > 1) {
      const aiSuggestions = [
        `آيفون ${query} - أفضل سعر`,
        `Samsung ${query} - جديد`,
        `${query} - خصم 50%`,
      ]
      setSuggestions(aiSuggestions)
    } else {
      setSuggestions([])
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 dark:bg-black/95 backdrop-blur-lg shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold hidden sm:block">
              <span className="text-accent">Tech</span>
              <span className="dark:text-white text-primary">Nova</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-accent transition-colors">الرئيسية</Link>
            <Link href="/#categories" className="hover:text-accent transition-colors">التصنيفات</Link>
            <Link href="/#products" className="hover:text-accent transition-colors">المنتجات</Link>
            <Link href="/#deals" className="hover:text-accent transition-colors">العروض</Link>
          </nav>

          <div className="flex items-center gap-3">
            <div className={`relative transition-all duration-300 ${
              searchOpen ? 'w-64 sm:w-80' : 'w-10 sm:w-12'
            }`}>
              {searchOpen ? (
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="ابحث عن منتج..."
                    className="w-full h-10 pl-10 pr-4 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent transition-colors"
                    autoFocus
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <button 
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-4 h-4 text-gray-400 hover:text-accent" />
                  </button>
                  {suggestions.length > 0 && (
                    <div className="search-suggestions mt-2 py-2">
                      {suggestions.map((suggestion, i) => (
                        <button
                          key={i}
                          onClick={() => { setSearchQuery(suggestion); setSuggestions([]); }}
                          className="w-full px-4 py-2 text-right hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setSearchOpen(true)}
                  className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center hover:bg-accent hover:text-white transition-all"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            <Link 
              href="/wishlist" 
              className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center hover:text-accent transition-colors relative"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <ThemeToggle />

            <Link 
              href="/cart" 
              className="w-10 h-10 rounded-full bg-accent flex items-center justify-center relative hover:scale-105 transition-transform"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-error text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center md:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-black border-t dark:border-gray-800">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" className="block py-2 hover:text-accent">الرئيسية</Link>
            <Link href="/#categories" className="block py-2 hover:text-accent">التصنيفات</Link>
            <Link href="/#products" className="block py-2 hover:text-accent">المنتجات</Link>
            <Link href="/#deals" className="block py-2 hover:text-accent">العروض</Link>
            <Link href="/account" className="block py-2 hover:text-accent">حسابي</Link>
          </div>
        </div>
      )}
    </header>
  )
}