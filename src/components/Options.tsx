import { Icon } from './Icon'

interface Props {
  options: string[]
  answer: string
  picked: string | null
  /** Once revealed, options are locked and the correct one is marked. */
  revealed: boolean
  onPick: (option: string) => void
  label: string
  dark?: boolean
}

export function Options({ options, answer, picked, revealed, onPick, label, dark }: Props) {
  return (
    <div role="group" aria-label={label} className="grid gap-2">
      {options.map((option, i) => {
        const isAnswer = revealed && option === answer
        const isWrong = revealed && option === picked && option !== answer
        const idle = dark ? 'border-sage/50 hover:border-paper' : 'border-edge bg-white hover:border-ink'
        const locked = dark ? 'border-sage/25 text-sage' : 'border-line text-quiet'
        const chosen = dark ? 'border-paper outline outline-1 outline-paper' : 'border-green bg-white outline outline-1 outline-green'
        const correct = dark ? 'border-paper bg-paper text-ink' : 'border-green bg-mist'
        const wrong = dark ? 'border-sage/60 text-paper' : 'border-wrong bg-white'
        const look = isAnswer ? correct : isWrong ? wrong : revealed ? locked : picked === option ? chosen : idle
        return (
          <button
            key={option}
            type="button"
            aria-pressed={picked === option}
            aria-disabled={revealed || undefined}
            onClick={() => !revealed && onPick(option)}
            className={`flex min-h-12 items-center gap-3 rounded-md border px-4 py-2.5 text-left transition-colors duration-150 ${revealed ? 'cursor-default' : ''} ${look}`}
          >
            <span aria-hidden="true" className="w-4 shrink-0 text-sm font-semibold">{'ABCD'[i]}</span>
            <span className="min-w-0 flex-1 break-words">{option}</span>
            {isAnswer || isWrong ? (
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <Icon name={isAnswer ? 'check' : 'close'} className="size-4" />
                {isAnswer ? 'Correct' : 'Your answer'}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
