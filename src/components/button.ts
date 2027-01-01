type Variant = 'primary' | 'secondary' | 'light' | 'quiet'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-center font-semibold leading-tight transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-green text-paper hover:bg-green-deep',
  secondary: 'border border-edge text-ink hover:border-ink hover:bg-white',
  light: 'bg-paper text-ink hover:bg-white focus-visible:outline-paper',
  quiet: 'px-0 link',
}

/** Shared by <button> and <Link>, so that actions and navigation keep the right element. */
export const button = (variant: Variant = 'primary', extra = '') => `${base} ${variants[variant]} ${extra}`
