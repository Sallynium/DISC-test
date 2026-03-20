import { typeConfig } from '../data/types'

export default function TypeCard({ typeKey, score }) {
  const t = typeConfig[typeKey]

  return (
    <div
      className="rounded-2xl overflow-hidden mb-4"
      style={{
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        borderLeft: `5px solid ${t.color}`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{t.emoji}</span>
          <div>
            <p className="font-bold text-lg" style={{ color: '#3C2A21' }}>
              {t.name}
            </p>
            <p className="text-sm" style={{ color: t.color }}>
              {t.fullLabel}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold" style={{ color: t.color }}>
            {score}
          </p>
          <p className="text-xs" style={{ color: '#aaa' }}>/ 49 分</p>
        </div>
      </div>

      <div className="px-5 pb-5 space-y-4">
        {/* Workplace tip */}
        <div
          className="rounded-lg px-4 py-2 text-sm font-medium"
          style={{ backgroundColor: t.color + '15', color: t.color }}
        >
          💼 職場相處指南：{t.workplaceTip}
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#555' }}>
          {t.description}
        </p>

        {/* Strengths / Weaknesses */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: '#2ECC71' }}>
              ✅ 優勢
            </p>
            <ul className="space-y-1">
              {t.strengths.map((s, i) => (
                <li key={i} className="text-xs" style={{ color: '#555' }}>
                  • {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: '#E74C3C' }}>
              ⚠️ 潛在弱點
            </p>
            <ul className="space-y-1">
              {t.weaknesses.map((w, i) => (
                <li key={i} className="text-xs" style={{ color: '#555' }}>
                  • {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
