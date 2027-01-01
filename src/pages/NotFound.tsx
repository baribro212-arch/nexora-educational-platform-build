import { Link } from 'react-router-dom'
import { button } from '../components/button'
import { usePageTitle } from '../lib/usePageTitle'

export function NotFound({ what = 'page' }: { what?: 'page' | 'course' | 'lesson' | 'path' }) {
  usePageTitle('Not found')
  return (
    <div className="wrap min-h-[50vh] pt-20">
      <h1 className="text-3xl">There is no {what} here</h1>
      <p className="mt-4 max-w-[50ch] text-lg text-quiet">The address may be mistyped, or the {what} may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/courses" className={button()}>Browse courses</Link>
        <Link to="/" className={button('secondary')}>Go to the home page</Link>
      </div>
    </div>
  )
}
