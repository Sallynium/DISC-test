import { validateGroup } from '../utils/scoring'

const VALID_VALUES = ['1', '3', '5', '7']

function isDuplicate(groupAnswers, key) {
  const myVal = groupAnswers[key]
  if (!myVal) return false
  return Object.entries(groupAnswers).some(
    ([k, v]) => k !== key && v === myVal
  )
}

export default function QuestionCard({ question, groupAnswers, onChange }) {
  const isValid = validateGroup(groupAnswers)

  function handleInput(key, e) {
    const raw = e.target.value.trim()
    // Only accept 1, 3, 5, 7
    if (raw === '' || VALID_VALUES.includes(raw)) {
      onChange(key, raw === '' ? '' : Number(raw))
    } else {
      // Reset to current valid value or empty
      e.target.value = groupAnswers[key] ?? ''
    }
  }

  return (
    <div
      className="mb-6 rounded-2xl p-5"
      style={{
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <span
          className="text-sm font-semibold"
          style={{ color: '#3C2A21' }}
        >
          第 {question.id} 組
        </span>
        {isValid && (
          <span className="text-xs text-green-500 font-medium">✓ 完成</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {question.items.map(({ key, text }) => {
          const hasDuplicate = isDuplicate(groupAnswers, key)
          return (
            <div
              key={key}
              className="rounded-xl p-3 flex flex-col justify-between"
              style={{
                backgroundColor: '#F9F7F2',
                border: hasDuplicate
                  ? '2px solid #E74C3C'
                  : '1.5px solid #e8e2d9',
                minHeight: '80px',
              }}
            >
              <p className="text-sm leading-snug" style={{ color: '#4a4040' }}>
                {text}
              </p>
              <div className="flex justify-end mt-2">
                <input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="7"
                  value={groupAnswers[key] ?? ''}
                  onChange={e => handleInput(key, e)}
                  placeholder="?"
                  className="w-10 h-8 text-center font-bold text-base rounded-lg outline-none focus:ring-2 focus:ring-offset-1"
                  style={{
                    border: hasDuplicate
                      ? '2px solid #E74C3C'
                      : '1.5px solid #d0cac1',
                    backgroundColor: '#ffffff',
                    color: '#3C2A21',
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
