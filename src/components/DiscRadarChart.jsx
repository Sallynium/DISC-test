import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { typeConfig } from '../data/types'

export default function DiscRadarChart({ scores }) {
  const data = [
    { type: `${typeConfig.D.emoji} 老虎 D`, score: scores.D, fullMark: 50 },
    { type: `${typeConfig.I.emoji} 孔雀 I`, score: scores.I, fullMark: 50 },
    { type: `${typeConfig.S.emoji} 無尾熊 S`, score: scores.S, fullMark: 50 },
    { type: `${typeConfig.C.emoji} 貓頭鷹 C`, score: scores.C, fullMark: 50 },
  ]

  return (
    <div className="w-full" style={{ height: 320 }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid stroke="#e8e2d9" />
          <PolarAngleAxis
            dataKey="type"
            tick={{ fill: '#3C2A21', fontSize: 13, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 50]}
            tick={{ fill: '#aaa', fontSize: 10 }}
            tickCount={6}
          />
          <Radar
            name="DISC"
            dataKey="score"
            stroke="#3C2A21"
            fill="#3C2A21"
            fillOpacity={0.15}
            strokeWidth={2}
            dot={{ r: 4, fill: '#3C2A21' }}
          />
          <Tooltip
            formatter={(value) => [`${value} 分`, 'DISC 分數']}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e8e2d9',
              backgroundColor: '#fff',
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
