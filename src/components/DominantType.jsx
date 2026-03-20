import { typeConfig } from '../data/types'
import { getDominantType } from '../utils/scoring'

export default function DominantType({ scores }) {
  const key = getDominantType(scores)
  const t = typeConfig[key]

  return (
    <div
      className="mt-6 rounded-2xl p-5 text-center"
      style={{
        backgroundColor: t.color + '18',
        border: `2px solid ${t.color}`,
      }}
    >
      <p className="text-sm font-medium" style={{ color: t.color }}>
        你的主要類型
      </p>
      <p className="text-3xl mt-1">{t.emoji}</p>
      <p className="text-2xl font-bold mt-1" style={{ color: '#3C2A21' }}>
        {t.name}（{t.label}）
      </p>
      <p className="text-sm mt-2" style={{ color: '#7a6a5a' }}>
        {t.trait}
      </p>
    </div>
  )
}
