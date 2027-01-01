const paths = {
  search: 'M9 15.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM13.8 13.8 18 18',
  check: 'm3.5 10.5 4.2 4.2 9-9.4',
  close: 'm4.5 4.5 11 11m0-11-11 11',
  menu: 'M2.5 6.5h15M2.5 13.5h15',
  bookmark: 'M5 2.5h10v15l-5-3.8-5 3.8v-15Z',
  left: 'M12.5 4 6.5 10l6 6',
  right: 'm7.5 4 6 6-6 6',
  down: 'm4 7.5 6 6 6-6',
  trash: 'M3 5.5h14M8 5V3h4v2M5 5.5 5.8 17h8.4L15 5.5',
  clock: 'M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM10 5.5V10l3 2',
}

export function Icon({ name, filled, className = 'size-5' }: { name: keyof typeof paths; filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`shrink-0 ${className}`} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
