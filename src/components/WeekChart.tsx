import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatLong, formatWeekday, type Day } from '../lib/dates'

interface Props {
  week: { day: Day; minutes: number }[]
  target: number
}

const text = { fill: '#5E5E59', fontSize: 14 }

/** Minutes per day against the daily target. Days that reached it are solid, other days are lighter. */
export default function WeekChart({ week, target }: Props) {
  // Round steps of 10, 20 or 30 minutes, always with room above the target line.
  const top = Math.max(target + 1, ...week.map((d) => d.minutes))
  const step = Math.ceil(top / 40) * 10
  const ticks = Array.from({ length: Math.ceil(top / step) + 1 }, (_, i) => i * step)

  return (
    <figure className="mt-6">
      <div className="h-60" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={week} margin={{ top: 8, right: 0, bottom: 0, left: 0 }} accessibilityLayer={false}>
            <CartesianGrid vertical={false} stroke="#E5E3DD" />
            <XAxis dataKey="day" tickFormatter={formatWeekday} tickLine={false} axisLine={{ stroke: '#171717' }} tick={text} interval={0} height={28} />
            <YAxis width={34} tickLine={false} axisLine={false} tick={text} ticks={ticks} interval={0} domain={[0, ticks.at(-1)!]} />
            <Tooltip
              cursor={{ fill: '#171717', fillOpacity: 0.05 }}
              isAnimationActive={false}
              content={({ active, payload }) => {
                const d = active ? (payload?.[0]?.payload as Props['week'][number] | undefined) : undefined
                return d ? (
                  <div className="rounded-md bg-ink px-3 py-2 text-sm text-paper">
                    <p className="font-semibold">{d.minutes ? `${d.minutes} min` : 'No study'}</p>
                    <p>{formatLong(d.day)}</p>
                  </div>
                ) : null
              }}
            />
            <Bar dataKey="minutes" maxBarSize={36} radius={[2, 2, 0, 0]} isAnimationActive={false}>
              {week.map((d) => <Cell key={d.day} fill={d.minutes >= target ? '#244C3B' : '#8DA798'} />)}
            </Bar>
            <ReferenceLine y={target} stroke="#171717" strokeWidth={1} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-quiet" aria-hidden="true">
        <span className="flex items-center gap-2"><span className="size-3 bg-green" />Reached {target} min</span>
        <span className="flex items-center gap-2"><span className="size-3 bg-[#8DA798]" />Below target</span>
      </figcaption>
      <table className="sr-only">
        <caption>Minutes studied per day</caption>
        <thead><tr><th scope="col">Day</th><th scope="col">Minutes</th></tr></thead>
        <tbody>{week.map((d) => <tr key={d.day}><th scope="row">{formatLong(d.day)}</th><td>{d.minutes}</td></tr>)}</tbody>
      </table>
    </figure>
  )
}
