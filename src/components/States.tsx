import { Component, useEffect, useState, type ReactNode } from 'react'
import { resetContent } from '../lib/content'
import { button } from './button'

export function EmptyState({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="border-y border-line py-10">
      <h3 className="text-lg">{title}</h3>
      <p className="mt-1 max-w-[52ch] text-quiet">{children}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}

/** Holds the page's shape while it loads. Stays invisible for the first moments to avoid a flash. */
export function Loading({ label = 'Loading…' }: { label?: string }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 180)
    return () => clearTimeout(t)
  }, [])
  return (
    <div role="status" className={`wrap min-h-[70vh] py-14 ${visible ? '' : 'invisible'}`}>
      <span className="sr-only">{label}</span>
      <div className="pulse grid max-w-2xl gap-4" aria-hidden="true">
        <div className="h-10 w-3/4 bg-line" />
        <div className="h-5 w-full bg-line" />
        <div className="h-5 w-5/6 bg-line" />
        <div className="mt-6 h-64 w-full bg-line" />
      </div>
    </div>
  )
}

interface BoundaryProps {
  children: ReactNode
  /** When this changes, the boundary recovers. */
  resetKey: string
}

export class ErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  componentDidUpdate(before: BoundaryProps) {
    if (this.state.failed && before.resetKey !== this.props.resetKey) this.retry()
  }
  retry = () => {
    resetContent()
    this.setState({ failed: false })
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="wrap min-h-[60vh] py-20">
        <h1 className="text-2xl">This page did not load</h1>
        <p className="mt-3 max-w-[52ch] text-quiet">
          Part of it could not be downloaded. Check your connection and try again. Your progress is saved on this device.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={button()} onClick={this.retry}>Try again</button>
          <button type="button" className={button('secondary')} onClick={() => location.reload()}>Reload the page</button>
        </div>
      </div>
    )
  }
}
