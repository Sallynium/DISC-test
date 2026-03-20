import { typeConfig, TYPE_KEYS } from '../data/types'

export default function ManagerGuide() {
  return (
    <div
      className="rounded-2xl p-6 mt-6"
      style={{
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      }}
    >
      <h2 className="text-xl font-bold mb-1" style={{ color: '#3C2A21' }}>
        主管 DISC 實戰指南
      </h2>
      <p className="text-sm mb-5" style={{ color: '#7a6a5a' }}>
        讀懂人心，帶隊溝通一次到位
      </p>
      <div className="space-y-5">
        {TYPE_KEYS.map(key => {
          const t = typeConfig[key]
          const m = t.managerTip
          return (
            <div
              key={key}
              className="rounded-xl p-4"
              style={{
                backgroundColor: t.color + '0d',
                border: `1px solid ${t.color}40`,
              }}
            >
              <p className="font-bold mb-2" style={{ color: t.color }}>
                {t.emoji} {t.name}（{t.label}）部屬
              </p>
              <ul className="space-y-1 text-sm" style={{ color: '#555' }}>
                <li><span className="font-semibold">優勢：</span>{m.strengths}</li>
                <li><span className="font-semibold">弱點：</span>{m.weakness}</li>
                <li><span className="font-semibold">溝通技巧：</span>{m.communication}</li>
                <li><span className="font-semibold">管理眉角：</span>{m.management}</li>
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
