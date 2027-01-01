import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { button } from '../components/button'
import { Modal } from '../components/Modal'
import { deleteProfile, isStorageWorking, resetProgress, setName, setPrefs, signOut, useAccount, useIsSample } from '../lib/store'
import { toast } from '../lib/toast'
import { usePageTitle } from '../lib/usePageTitle'

function Row({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-10 gap-y-3 border-b border-line py-6 sm:grid-cols-[1fr_15rem]">
      <div><h2 className="text-lg tracking-normal">{title}</h2><p className="text-quiet">{note}</p></div>
      <div>{children}</div>
    </div>
  )
}

export function Preferences() {
  usePageTitle('Preferences')
  const { name, email, prefs } = useAccount()
  const isSample = useIsSample()
  const navigate = useNavigate()
  const [confirm, setConfirm] = useState<'reset' | 'delete' | null>(null)

  function saveName(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = String(new FormData(e.currentTarget).get('name')).trim()
    if (!next) return toast('Enter a name before saving')
    setName(next)
    toast('Name saved')
  }

  const target = [...new Set([10, 20, 30, 45, 60, prefs.dailyTarget])].toSorted((a, b) => a - b)

  return (
    <div className="wrap max-w-[50rem] pt-12 md:pt-16">
      <h1 className="text-[2.25rem] leading-tight md:text-3xl">Preferences</h1>
      <p className="mt-3 text-quiet">
        {isSample ? <>You are using the sample account. <Link to="/start" className="link font-semibold text-ink">Start your own</Link></> : <>Signed in as {email}</>}
      </p>
      {isStorageWorking() ? null : <p role="alert" className="mt-4 text-wrong">This browser is blocking storage, so changes last only until you close the page.</p>}

      <div className="mt-8 border-t border-ink">
        <Row title="Name" note="Used on your dashboard.">
          <form key={name} onSubmit={saveName} className="flex gap-2">
            <label htmlFor="pref-name" className="sr-only">Name</label>
            <input id="pref-name" name="name" defaultValue={name} maxLength={60} autoComplete="name" className="field" />
            <button className={button('secondary', 'px-4')}>Save</button>
          </form>
        </Row>
        <Row title="Daily target" note="The line on your weekly activity chart.">
          <label htmlFor="pref-target" className="sr-only">Daily target</label>
          <select id="pref-target" value={prefs.dailyTarget} onChange={(e) => setPrefs({ dailyTarget: Number(e.target.value) })} className="field select">
            {target.map((m) => <option key={m} value={m}>{m} minutes</option>)}
          </select>
        </Row>
        <Row title="Lesson text" note="You can also change this inside a lesson.">
          <label htmlFor="pref-text" className="sr-only">Lesson text size</label>
          <select id="pref-text" value={prefs.lessonText} onChange={(e) => setPrefs({ lessonText: e.target.value as 'regular' | 'large' })} className="field select">
            <option value="regular">Regular</option><option value="large">Large</option>
          </select>
        </Row>
        <Row title="Progress" note={isSample ? 'Return the sample account to how it began.' : 'Clear courses, lessons, quizzes, goals and conversations.'}>
          <button type="button" className={button('secondary', 'w-full')} onClick={() => setConfirm('reset')}>{isSample ? 'Restore sample data' : 'Clear my progress'}</button>
        </Row>
        {isSample ? null : (
          <Row title="Profile" note="Signing out keeps your profile on this device.">
            <div className="grid gap-2">
              <button type="button" className={button('secondary')} onClick={() => { signOut(); navigate('/') }}>Sign out</button>
              <button type="button" className="link min-h-11 text-wrong" onClick={() => setConfirm('delete')}>Delete this profile</button>
            </div>
          </Row>
        )}
      </div>

      <Modal open={confirm !== null} onClose={() => setConfirm(null)} label="Confirm" className="m-auto w-[min(28rem,calc(100vw-2.5rem))] rounded-md p-7">
        <h2 className="text-xl">{confirm === 'delete' ? 'Delete this profile?' : isSample ? 'Restore the sample data?' : 'Clear your progress?'}</h2>
        <p className="mt-2 text-quiet">{confirm === 'delete' ? 'The profile and all its progress will be removed from this browser.' : isSample ? 'Anything you changed in the sample account will be lost.' : 'Your name and preferences stay. Everything else is removed.'} This cannot be undone.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className={button()}
            onClick={() => {
              if (confirm === 'delete') { deleteProfile(); navigate('/'); toast('Profile deleted') }
              else { resetProgress(); toast(isSample ? 'Sample data restored' : 'Progress cleared') }
              setConfirm(null)
            }}
          >
            {confirm === 'delete' ? 'Delete profile' : isSample ? 'Restore' : 'Clear progress'}
          </button>
          <button type="button" className={button('secondary')} onClick={() => setConfirm(null)}>Cancel</button>
        </div>
      </Modal>
    </div>
  )
}
