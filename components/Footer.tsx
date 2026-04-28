import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Zap, Send } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary dark:bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-accent">Tech</span>
                <span>Nova</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              متجرك الأول للتقنية والأجهزة الذكية. نقدم أفضل المنتجات بأسعار منافسة وجودة عالية.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">روابط سريعة</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-accent transition-colors">الرئيسية</Link></li>
              <li><Link href="/#products" className="text-gray-400 hover:text-accent transition-colors">المنتجات</Link></li>
              <li><Link href="/#categories" className="text-gray-400 hover:text-accent transition-colors">التصنيفات</Link></li>
              <li><Link href="/account" className="text-gray-400 hover:text-accent transition-colors">حسابي</Link></li>
              <li><Link href="/admin" className="text-gray-400 hover:text-accent transition-colors">لوحة التحكم</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">خدمة العملاء</h3>
            <ul className="space-y-3">
              <li><Link href="/#faq" className="text-gray-400 hover:text-accent transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link href="/shipping" className="text-gray-400 hover:text-accent transition-colors">سياسة الشحن</Link></li>
              <li><Link href="/returns" className="text-gray-400 hover:text-accent transition-colors">سياسة الإرجاع</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-accent transition-colors">سياسة الخصوصية</Link></li>
              <li><Link href="/terms" className="text-gray-400 hover:text-accent transition-colors">الشروط والأحكام</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">اتصل بنا</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-accent" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-accent" />
                <span>+966 55 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-accent" />
                <span>info@technova.store</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400">© 2024 TechNova Store. جميع الحقوق محفوظة.</p>
            <div className="flex gap-4">
              <img src="/visa.png" alt="Visa" className="h-8 opacity-70" />
              <img src="/mastercard.png" alt="Mastercard" className="h-8 opacity-70" />
              <img src="/mada.png" alt="Mada" className="h-8 opacity-70" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}