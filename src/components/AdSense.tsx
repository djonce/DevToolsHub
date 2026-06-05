'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'

const ADSENSE_ID = 'ca-pub-XXXXXXXXXXXXXXXX' // 替换为你的 AdSense ID

export default function AdSense() {
  const pathname = usePathname()

  return (
    <>
      {/* AdSense 脚本 - 只在生产环境加载 */}
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </>
  )
}

// 广告组件 - 可嵌入页面任意位置
export function AdBanner({ slot, format = 'auto', style }: { 
  slot: string
  format?: string
  style?: React.CSSProperties 
}) {
  return (
    <div className="my-6 flex justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: 'block', ...style }}
        data-ad-client={ADSENSE_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `(adsbygoogle = window.adsbygoogle || []).push({});`
        }}
      />
    </div>
  )
}

// 文章内嵌广告
export function InArticleAd() {
  return (
    <div className="my-8 py-4 border-y border-dashed border-gray-200">
      <p className="text-xs text-gray-400 text-center mb-2">Advertisement</p>
      <AdBanner slot="1234567890" format="fluid" style={{ minHeight: '250px' }} />
    </div>
  )
}

// 侧边栏广告
export function SidebarAd() {
  return (
    <div className="sticky top-24 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <p className="text-xs text-gray-400 text-center mb-2">Sponsored</p>
      <AdBanner slot="0987654321" format="auto" style={{ minHeight: '600px' }} />
    </div>
  )
}
