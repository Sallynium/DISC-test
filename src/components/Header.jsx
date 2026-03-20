export default function Header() {
  return (
    <header className="py-10 text-center">
      <h1
        className="text-3xl font-bold tracking-tight"
        style={{ color: '#3C2A21' }}
      >
        DISC 人格特質測驗
      </h1>
      <p className="mt-2 text-sm" style={{ color: '#7a6a5a' }}>
        為每組 4 個描述分別填入 1、3、5、7（每組數字不可重複）
      </p>
    </header>
  )
}
