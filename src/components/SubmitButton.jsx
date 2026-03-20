export default function SubmitButton({ disabled, onClick }) {
  return (
    <div className="mt-8 flex justify-center">
      <button
        onClick={onClick}
        disabled={disabled}
        className="px-10 py-4 rounded-2xl text-lg font-bold tracking-wide transition-all duration-200"
        style={{
          backgroundColor: disabled ? '#d0cac1' : '#3C2A21',
          color: disabled ? '#9a9090' : '#F9F7F2',
          cursor: disabled ? 'not-allowed' : 'pointer',
          boxShadow: disabled ? 'none' : '0 4px 14px rgba(60,42,33,0.25)',
        }}
      >
        查看分析報告
      </button>
    </div>
  )
}
