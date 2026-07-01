import { ReactNode } from 'react'

const colsMap: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  12: 'grid-cols-12',
}

export default function Grid({ columns = 12, children, className = '' }: { columns?: number; children: ReactNode; className?: string }) {
  const colsClass = colsMap[columns] ?? 'grid-cols-12'
  return (
    <div className={`grid ${colsClass} gap-6 ${className}`}>
      {children}
    </div>
  )
}