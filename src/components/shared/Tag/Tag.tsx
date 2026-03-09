interface TagProps {
  children: string
}

const TAG_COLORS = [
  'bg-blue-50 text-gray-700 border-blue-200',
  'bg-purple-50 text-gray-700 border-purple-200',
  'bg-fuchsia-50 text-gray-700 border-fuchsia-200',
  'bg-rose-50 text-gray-700 border-rose-200',
  'bg-orange-50 text-gray-700 border-orange-200',
  'bg-teal-50 text-gray-700 border-teal-200',
  'bg-indigo-50 text-gray-700 border-indigo-200',
  'bg-emerald-50 text-gray-700 border-emerald-200',
  'bg-cyan-50 text-gray-700 border-cyan-200',
  'bg-amber-50 text-gray-700 border-amber-200',
  'bg-lime-50 text-gray-700 border-lime-200',
  'bg-sky-50 text-gray-700 border-sky-200',
  'bg-violet-50 text-gray-700 border-violet-200',
  'bg-pink-50 text-gray-700 border-pink-200',
]

function djb2Hash(str: string): number {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i)
  }
  return Math.abs(hash)
}

export function Tag({ children }: TagProps) {
  const colorIndex = djb2Hash(children) % TAG_COLORS.length

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border whitespace-nowrap ${TAG_COLORS[colorIndex]}`}>
      {children}
    </span>
  )
}
