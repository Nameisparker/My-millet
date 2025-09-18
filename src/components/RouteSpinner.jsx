import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function RouteSpinner() {
  const location = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 500)
    return () => clearTimeout(t)
  }, [location.pathname])

  return (
    <div className={`fixed inset-0 z-[60] transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-3 text-emerald-700">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border animate-spin">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-700">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </span>
          <span className="text-sm font-medium">Loading...</span>
        </div>
      </div>
    </div>
  )
}


