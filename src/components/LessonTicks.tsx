/** One tick per lesson, filled when completed. The same mark as the practice log, lying down. */
export function LessonTicks({ done, total, className = '' }: { done: number; total: number; className?: string }) {
  return (
    <span role="img" aria-label={`${done} of ${total} lessons completed`} className={`flex gap-[3px] ${className}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-1.5 flex-1 ${i < done ? 'bg-green' : 'bg-[#d3d0c7]'}`} />
      ))}
    </span>
  )
}
