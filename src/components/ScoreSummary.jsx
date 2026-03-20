import { typeConfig, TYPE_KEYS } from '../data/types'

export default function ScoreSummary({ scores }) {
  return (
    <div className="flex justify-center gap-4 flex-wrap mt-6">
      {TYPE_KEYS.map(key => {
        const t = typeConfig[key]
        return (
          <div
            key={key}
            className="flex flex-col items-center px-4 py-3 rounded-xl"
            style={{
              backgroundColor: '#ffffff',
              border: `2px solid ${t.color}`,
              minWidth: '72px',
            }}
          >
            <span className="text-xl">{t.emoji}</span>
            <span className="text-xs font-semibold mt-1" style={{ color: t.color }}>
              {t.label}
            </span>
            <span className="text-2xl font-bold mt-1" style={{ color: '#3C2A21' }}>
              {scores[key]}
            </span>
          </div>
        )
      })}
    </div>
  )
}
