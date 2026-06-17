export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg,#F0FAFA 0%,#CCF5F0 50%,#E8F4FF 100%)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] p-12"
        style={{ background: 'linear-gradient(180deg,#0D9488 0%,#0F766E 100%)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
            <span className="text-teal-600 font-bold text-lg font-display">B+</span>
          </div>
          <span className="text-white font-bold text-xl font-display">BuilderPlus</span>
        </div>
        <div>
          <blockquote className="text-white/90 text-2xl font-display font-semibold leading-tight mb-4 text-balance">
            "La plataforma que transforma la gestión comercial de constructoras."
          </blockquote>
          <p className="text-white/60 text-sm">Gestiona leads, proyectos y ventas en un solo lugar.</p>
        </div>
        <div className="flex gap-2">
          {['Multiempresa','CRM','Dashboard','Analytics'].map(t => (
            <span key={t} className="bg-white/15 text-white/80 text-xs px-3 py-1 rounded-full border border-white/20">{t}</span>
          ))}
        </div>
      </div>
      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">{children}</div>
    </div>
  )
}
