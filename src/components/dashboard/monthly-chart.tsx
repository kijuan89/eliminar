import { Card, CardHeader, CardContent } from '@/components/ui/card'

interface Props { companyId: string }

// Static placeholder until real data pipeline is wired
const months = ['Ene','Feb','Mar','Abr','May','Jun']
const values = [3, 5, 4, 9, 7, 6]
const max = Math.max(...values)

export function MonthlyChart({ companyId: _companyId }: Props) {
  return (
    <Card>
      <CardHeader>
        <h3 className="text-sm font-bold text-slate-700">Ventas por mes</h3>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-3 h-32">
          {months.map((m, i) => (
            <div key={m} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[10px] font-bold text-slate-600">{values[i]}</span>
              <div className="w-full rounded-t-md transition-all duration-500"
                style={{
                  height: `${(values[i] / max) * 90}%`,
                  background: i === 3 ? 'linear-gradient(180deg,#F0C040,#B8860B)' : 'linear-gradient(180deg,#14B8A6,#0D9488)',
                  minHeight: 8
                }} />
              <span className="text-[9px] text-slate-400">{m}</span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-slate-400 mt-3 text-center">* Datos de ejemplo — conecta tu pipeline para datos reales</p>
      </CardContent>
    </Card>
  )
}
