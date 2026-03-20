import { TYPE_KEYS } from '../data/types'
import DiscRadarChart from './DiscRadarChart'
import ScoreSummary from './ScoreSummary'
import DominantType from './DominantType'
import TypeCard from './TypeCard'
import WhyDisc from './WhyDisc'
import ManagerGuide from './ManagerGuide'

export default function ResultsPage({ scores, onReset }) {
  // Sort type keys by score descending
  const sortedKeys = [...TYPE_KEYS].sort((a, b) => scores[b] - scores[a])

  return (
    <div className="mt-12">
      <h2
        className="text-2xl font-bold text-center mb-6"
        style={{ color: '#3C2A21' }}
      >
        你的 DISC 分析報告
      </h2>

      <div
        className="rounded-2xl p-5 mb-2"
        style={{
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        }}
      >
        <DiscRadarChart scores={scores} />
      </div>

      <ScoreSummary scores={scores} />
      <DominantType scores={scores} />

      <div className="mt-8">
        {sortedKeys.map(key => (
          <TypeCard key={key} typeKey={key} score={scores[key]} />
        ))}
      </div>

      <WhyDisc />
      <ManagerGuide />

      <div className="mt-10 flex justify-center">
        <button
          onClick={onReset}
          className="px-8 py-3 rounded-xl font-semibold text-sm transition-all"
          style={{
            border: '2px solid #3C2A21',
            color: '#3C2A21',
            backgroundColor: 'transparent',
          }}
        >
          重新測驗
        </button>
      </div>
    </div>
  )
}
