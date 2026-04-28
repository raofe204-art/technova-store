'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, Sparkles, Loader } from 'lucide-react'
import { mockProducts } from '@/lib/data'
import { useStore } from '@/lib/store'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'مرحباً! أنا مساعد TechNova الذكي بالذكاء الاصطناعي. كيف يمكنني مساعدتك اليوم؟' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEnd = useRef<HTMLDivElement>(null)
  const { products: storeProducts } = useStore()
  
  const products = storeProducts.length > 0 ? storeProducts : mockProducts

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const getAIResponse = (query: string): string => {
    const q = query.toLowerCase()
    
    if (q.includes('iphone') || q.includes('آيفون')) {
      const iphones = products.filter(p => p.name.toLowerCase().includes('iphone'))
      if (iphones.length > 0) {
        return `ننصحك بـ ${iphones[0].name} بسعر ${iphones[0].price} ر.س`
      }
    }
    
    if (q.includes('سامسونج') || q.includes('samsung') || q.includes(' galaxy')) {
      const samsung = products.filter(p => p.name.toLowerCase().includes('samsung') || p.name.toLowerCase().includes('galaxy'))
      if (samsung.length > 0) {
        return `منتجات سامسونج المتاحة: ${samsung.map(p => p.name).join(', ')}`
      }
    }
    
    if (q.includes('كمبيوتر') || q.includes('لابتوب') || q.includes('laptop')) {
      return 'لدينا تشكيلة رائعة من اللابتوبات! أفضل العروض:\n' + 
        products.filter(p => p.category === 'laptops').map(p => `- ${p.name}: ${p.price} ر.س`).join('\n')
    }
    
    if (q.includes('سعر') || q.includes('price') || q.includes('كم')) {
      return 'أسعارنا تنافسية جداً! إليك بعض الأمثلة:\n' +
        products.slice(0, 4).map(p => `- ${p.name}: ${p.price} ر.س`).join('\n')
    }
    
    if (q.includes('شحن') || q.includes('توصيل')) {
      return 'نقدم توصيل مجاني للطلبات فوق 500 ريال! تستغرق مدة الشحن 2-4 أيام عمل.'
    }
    
    if (q.includes('إرجاع') || q.includes('استبدال')) {
      return 'يسعدنا إبلاغك بأننا نوفر سياسة إرجاع لمدة 14 يوماً بدون أي أسئلة!'
    }
    
    if (q.includes('سلام') || q.includes('مرحبا') || q.includes('hi') || q.includes('hello')) {
      return 'أهلاً وسهلاً! كيف posso مساعدتك؟ اسألني عن:\n- أسعار المنتجات\n- أفضل الهواتف\n- عروض خاصة\n- سياسة الشحن والإرجاع'
    }
    
    return 'شكراً على سؤالك! يمكنني مساعدتك في:\n📱 أسعار الهواتف والجهزة\n💻 عروض اللابتوبات\n🚚 معلومات الشحن والإرجاع\n💰 الخصومات والعروض\n\nما الذي تود معرفته؟'
  }

  const handleSend = async () => {
    if (!input.trim() || loading) return
    
    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)
    
    setTimeout(() => {
      const response = getAIResponse(userMessage)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setLoading(false)
    }, 500 + Math.random() * 500)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </button>

      {isOpen && (
        <div className="fixed bottom-6 left-6 w-80 sm:w-96 h-[500px] bg-white dark:bg-surface-dark rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-4 bg-accent text-white">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6" />
              <div>
                <div className="font-semibold">مساعد TechNova</div>
                <div className="text-xs opacity-80">مدعوم بالذكاء الاصطناعي</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, i) => (
              <div
                key={i}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-accent text-white rounded-br-md'
                      : 'bg-surface-light dark:bg-black text-gray-800 dark:text-gray-200 rounded-bl-md'
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-surface-light dark:bg-black p-3 rounded-2xl rounded-bl-md">
                  <Loader className="w-5 h-5 animate-spin text-accent" />
                </div>
              </div>
            )}
            <div ref={messagesEnd} />
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اكتب سؤالك..."
                className="flex-1 h-11 px-4 rounded-xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-accent"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="w-11 h-11 bg-accent text-white rounded-xl flex items-center justify-center hover:bg-secondary disabled:opacity-50 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}