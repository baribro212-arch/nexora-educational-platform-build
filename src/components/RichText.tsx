/** Lesson text, where `backticks` mark words that belong to a programming language. */
export function RichText({ text }: { text: string }) {
  return text.split('`').map((part, i) =>
    i % 2 ? (
      <code key={i} translate="no" className="rounded-sm bg-ink/7 px-1 py-0.5 font-mono text-[0.9em] break-words">{part}</code>
    ) : (
      part
    ),
  )
}
