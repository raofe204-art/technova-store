'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, Edit, Trash2, Search, Upload, DollarSign, Package,
  ShoppingCart, Users, TrendingUp, BarChart3, Save, X, Image as ImageIcon,
  MoreVertical, Eye, EyeOff, Settings, Bell, Tag, Star, ToggleLeft, ToggleRight, Lock, LogIn
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useStore, Product, SiteSettings } from '@/lib/store'
import { mockProducts, categories } from '@/lib/data'

interface Tab {
  id: string
  name: string
  icon: any
}

const tabs: Tab[] = [
  { id: 'dashboard', name: 'لوحة القياس', icon: BarChart3 },
  { id: 'products', name: 'المنتجات', icon: Package },
  { id: 'orders', name: 'الطلبات', icon: ShoppingCart },
  { id: 'settings', name: 'الإعدادات', icon: Settings },
  { id: 'notifications', name: 'الإشعارات', icon: Bell },
]

export default function AdminPage() {
  const router = useRouter()
  const { products: storeProducts, setProducts, addProduct, updateProduct, deleteProduct, siteSettings, updateSiteSettings } = useStore()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [activeTab, setActiveTab] = useState('dashboard')
  const [products, setProductsLocal] = useState<Product[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    price: 0,
    originalPrice: 0,
    description: '',
    descriptionEn: '',
    category: 'phones',
    image: '',
    images: [''],
    stock: 0,
    specs: '',
    isNew: false,
    isFeatured: false,
    isFlashDeal: false,
  })
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setLoginError('')
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      })
      const data = await res.json()
      if (data.success) {
        setIsLoggedIn(true)
      } else {
        setLoginError(data.message || 'اسم المستخدم أو كلمة المرور غير صحيحة')
      }
    } catch {
      setLoginError('حدث خطأ في الاتصال بالخادم')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const savedLogin = localStorage.getItem('adminLoggedIn')
    if (savedLogin === 'true') {
      setIsLoggedIn(true)
    }
  }, [])

  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem('adminLoggedIn', 'true')
    }
  }, [isLoggedIn])

  useEffect(() => {
    if (storeProducts.length > 0) {
      setProductsLocal(storeProducts)
    } else {
      setProductsLocal(mockProducts)
      setProducts(mockProducts)
    }
  }, [storeProducts])

  useEffect(() => {
    setSettingsForm(siteSettings)
  }, [siteSettings])

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const specsObj = formData.specs ? JSON.parse(formData.specs) : {}
    
    if (editingProduct) {
      const updated = { ...editingProduct, ...formData, specs: specsObj, images: formData.images.filter(Boolean) }
      setProductsLocal(products.map(p => p.id === editingProduct.id ? updated : p))
      updateProduct(editingProduct.id, updated)
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: formData.name,
        nameEn: formData.nameEn,
        price: formData.price,
        originalPrice: formData.originalPrice || undefined,
        description: formData.description,
        descriptionEn: formData.descriptionEn,
        category: formData.category,
        image: formData.image,
        images: formData.images.filter(Boolean),
        stock: formData.stock,
        rating: 0,
        reviews: 0,
        specs: specsObj,
        isNew: formData.isNew,
        isFeatured: formData.isFeatured,
        isFlashDeal: formData.isFlashDeal,
      }
      setProductsLocal([...products, newProduct])
      addProduct(newProduct)
    }
    setShowModal(false)
    setEditingProduct(null)
    setFormData({
      name: '', nameEn: '', price: 0, originalPrice: 0,
      description: '', descriptionEn: '', category: 'phones',
      image: '', images: [''], stock: 0, specs: '',
      isNew: false, isFeatured: false, isFlashDeal: false,
    })
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      nameEn: product.nameEn,
      price: product.price,
      originalPrice: product.originalPrice || 0,
      description: product.description,
      descriptionEn: product.descriptionEn,
      category: product.category,
      image: product.image,
      images: product.images?.length ? product.images : [product.image],
      stock: product.stock,
      specs: JSON.stringify(product.specs || {}),
      isNew: product.isNew || false,
      isFeatured: product.isFeatured || false,
      isFlashDeal: product.isFlashDeal || false,
    })
    setShowModal(true)
  }

  const handleDelete = (id: string) => {
    setProductsLocal(products.filter(p => p.id !== id))
    deleteProduct(id)
    setShowDeleteConfirm(null)
  }

  const handleSettingsSave = () => {
    updateSiteSettings(settingsForm)
    alert('تم حفظ الإعدادات بنجاح!')
  }

  const toggleCategory = (catId: string) => {
    const cats = settingsForm.featuredCategories.includes(catId)
      ? settingsForm.featuredCategories.filter(c => c !== catId)
      : [...settingsForm.featuredCategories, catId]
    setSettingsForm({ ...settingsForm, featuredCategories: cats })
  }

  const stats = [
    { label: 'إجمالي المنتجات', value: products.length, change: '+12%', icon: Package },
    { label: 'إجمالي المبيعات', value: '45,200 ر.س', change: '+8%', icon: DollarSign },
    { label: 'الطلبات الجديدة', value: '23', change: '+15%', icon: ShoppingCart },
    { label: 'العملاء', value: '1,234', change: '+5%', icon: Users },
  ]

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 max-w-md w-full"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-2xl font-bold">تسجيل دخول</h1>
            <p className="text-gray-500">لوحة تحكم الأدمن</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block mb-2 font-medium">اسم المستخدم</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                required
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">كلمة المرور</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                required
              />
            </div>
            {loginError && (
              <p className="text-error text-sm">{loginError}</p>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogIn className="w-5 h-5" />
              {isLoading ? 'جاري التحقق...' : 'دخول'}
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h1 className="text-3xl font-bold mb-2">لوحة التحكم</h1>
              <p className="text-gray-500">إدارة المتجر والمنتجات</p>
            </div>
            <Link href="/" className="px-4 py-2 bg-surface-light dark:bg-surface-dark rounded-xl hover:bg-accent hover:text-white transition-colors inline-flex items-center gap-2">
              <Eye className="w-5 h-5" />
              عرض المتجر
            </Link>
            <button 
              onClick={() => { localStorage.removeItem('adminLoggedIn'); setIsLoggedIn(false) }}
              className="px-4 py-2 bg-error/10 text-error rounded-xl hover:bg-error hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <LogIn className="w-5 h-5 rotate-180" />
              خروج
            </button>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-surface-light dark:bg-surface-dark rounded-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-success text-sm">+{stat.change}</span>
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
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
              {activeTab === 'dashboard' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-6 bg-surface-light dark:bg-surface-dark rounded-2xl"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                            <stat.icon className="w-6 h-6 text-accent" />
                          </div>
                          <span className="text-success text-sm">{stat.change}</span>
                        </div>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-gray-500 text-sm">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-4">المنتجات المميزة</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {products.filter(p => p.isFeatured).slice(0, 4).map(p => (
                        <div key={p.id} className="flex items-center gap-3 p-3 bg-white dark:bg-black rounded-xl">
                          <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{p.name}</div>
                            <div className="text-accent font-bold">{p.price} ر.س</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'products' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                >
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="البحث عن منتج..."
                        className="w-full h-12 pr-12 pl-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <button
                      onClick={() => { setEditingProduct(null); setShowModal(true); }}
                      className="h-12 px-6 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      إضافة منتج
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="text-right py-3 px-4">المنتج</th>
                          <th className="text-right py-3 px-4">السعر</th>
                          <th className="text-right py-3 px-4">المخزون</th>
                          <th className="text-right py-3 px-4">الحالة</th>
                          <th className="text-right py-3 px-4">إجراءات</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map(product => (
                          <tr key={product.id} className="border-b border-gray-100 dark:border-gray-800">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <img src={product.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                                <div>
                                  <div className="font-medium">{product.name}</div>
                                  <div className="text-sm text-gray-500">{product.category}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div>{product.price} ر.س</div>
                              {product.originalPrice && (
                                <div className="text-sm text-gray-400 line-through">{product.originalPrice} ر.س</div>
                              )}
                            </td>
                            <td className="py-4 px-4">{product.stock}</td>
                            <td className="py-4 px-4">
                              {product.stock > 0 ? (
                                <span className="px-3 py-1 bg-success/10 text-success text-sm rounded-full">متوفر</span>
                              ) : (
                                <span className="px-3 py-1 bg-error/10 text-error text-sm rounded-full">نفذ</span>
                              )}
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleEdit(product)}
                                  className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                                >
                                  <Edit className="w-5 h-5" />
                                </button>
                                <button
                                  onClick={() => handleDelete(product.id)}
                                  className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center hover:bg-error hover:text-white transition-colors"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
              {activeTab === 'orders' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                >
                  <h2 className="text-xl font-semibold mb-6">الطلبات</h2>
                  <div className="text-center py-12 text-gray-500">
                    <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-30" />
                    <p>لا توجد طلبات حالياً</p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                      <Settings className="w-6 h-6" />
                      إعدادات الموقع
                    </h2>
                    <div className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block mb-2 font-medium">اسم المتجر</label>
                          <input
                            type="text"
                            value={settingsForm.siteName}
                            onChange={(e) => setSettingsForm({ ...settingsForm, siteName: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 font-medium">اسم المتجر (English)</label>
                          <input
                            type="text"
                            value={settingsForm.siteNameEn}
                            onChange={(e) => setSettingsForm({ ...settingsForm, siteNameEn: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block mb-2 font-medium">وصف الموقع</label>
                        <textarea
                          value={settingsForm.siteDescription}
                          onChange={(e) => setSettingsForm({ ...settingsForm, siteDescription: e.target.value })}
                          rows={2}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block mb-2 font-medium">البريد الإلكتروني</label>
                          <input
                            type="email"
                            value={settingsForm.contactEmail}
                            onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                        </div>
                        <div>
                          <label className="block mb-2 font-medium">رقم الهاتف</label>
                          <input
                            type="tel"
                            value={settingsForm.contactPhone}
                            onChange={(e) => setSettingsForm({ ...settingsForm, contactPhone: e.target.value })}
                            className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block mb-2 font-medium">العنوان</label>
                        <input
                          type="text"
                          value={settingsForm.address}
                          onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                          className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6">
                    <h2 className="text-xl font-semibold mb-6">التصنيفات المعروضة</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      {categories.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => toggleCategory(cat.id)}
                          className={`p-4 rounded-xl border-2 transition-colors flex items-center gap-2 ${
                            settingsForm.featuredCategories.includes(cat.id)
                              ? 'border-accent bg-accent/10'
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          {settingsForm.featuredCategories.includes(cat.id) ? (
                            <ToggleRight className="w-5 h-5 text-accent" />
                          ) : (
                            <ToggleLeft className="w-5 h-5 text-gray-400" />
                          )}
                          <span className="font-medium">{cat.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSettingsSave}
                    className="w-full h-12 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center justify-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    حفظ الإعدادات
                  </button>
                </motion.div>
              )}

              {activeTab === 'notifications' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6"
                >
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <Bell className="w-6 h-6" />
                    الإشعارات والعروض
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white dark:bg-black rounded-xl">
                      <div>
                        <div className="font-medium">إشعار الموقع</div>
                        <div className="text-sm text-gray-500">اعرض إشعاراً في أعلى الموقع</div>
                      </div>
                      <button
                        onClick={() => setSettingsForm({ ...settingsForm, noticeActive: !settingsForm.noticeActive })}
                        className={`w-12 h-8 rounded-full transition-colors ${
                          settingsForm.noticeActive ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                          settingsForm.noticeActive ? 'translate-x-4' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                    {settingsForm.noticeActive && (
                      <div>
                        <label className="block mb-2 font-medium">نص الإشعار</label>
                        <input
                          type="text"
                          value={settingsForm.noticeText || ''}
                          onChange={(e) => setSettingsForm({ ...settingsForm, noticeText: e.target.value })}
                          placeholder="خصم 50% على كل المنتجات!"
                          className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-surface-dark rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {editingProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}
              </h2>
              <button onClick={() => setShowModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium">الاسم (عربي)</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium">الاسم (English)</label>
                  <input
                    type="text"
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium">السعر</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium">السعر قبل الخصم</label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">التصنيف</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                >
                  <option value="phones">هواتف</option>
                  <option value="laptops">لابتوبات</option>
                  <option value="accessories">إكسسوارات</option>
                  <option value="smart">أجهزة ذكية</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">رابط الصورة</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <label className="flex items-center gap-2 p-3 bg-white dark:bg-black rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isNew}
                    onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                    className="w-5 h-5"
                  />
                  <Star className={`w-5 h-5 ${formData.isNew ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
                  <span>جديد</span>
                </label>
                <label className="flex items-center gap-2 p-3 bg-white dark:bg-black rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-5 h-5"
                  />
                  <Tag className={`w-5 h-5 ${formData.isFeatured ? 'text-accent fill-current' : 'text-gray-400'}`} />
                  <span>مميز</span>
                </label>
                <label className="flex items-center gap-2 p-3 bg-white dark:bg-black rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFlashDeal}
                    onChange={(e) => setFormData({ ...formData, isFlashDeal: e.target.checked })}
                    className="w-5 h-5"
                  />
                  <span className="w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs rounded">%</span>
                  <span>عرض</span>
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium">المخزون</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium">المواصفات (JSON)</label>
                  <input
                    type="text"
                    value={formData.specs}
                    onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                    placeholder='{"الشاشة": "6.7 بوصة"}'
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">الوصف (عربي)</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">الوصف (English)</label>
                <textarea
                  value={formData.descriptionEn}
                  onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 h-12 bg-accent text-white rounded-xl font-semibold hover:bg-secondary transition-colors flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  {editingProduct ? 'تحديث' : 'إضافة'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 h-12 bg-gray-200 dark:bg-gray-700 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
      
      <Footer />
    </div>
  )
}
