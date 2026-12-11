/**
 * Fixed header: a solid ivory bar with a hairline, always in place. The
 * transparent-over-photo state and the hide-on-scroll behaviour were retired
 * with the light redesign (5 Dec brief): the bar is quiet enough to stay.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  return <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-md">{children}</header>;
}
