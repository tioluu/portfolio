export function Section({ title, showTitle = true, children }) {
  return (
    <section aria-label={showTitle ? undefined : title}>
      {showTitle && (
        <h2 className="mb-2 font-mono text-xs font-medium tracking-[0.08em] text-faint uppercase">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

export function Row({ label, children }) {
  return (
    <div className="grid grid-cols-[140px_minmax(0,1fr)] gap-x-6 gap-y-0.5 border-t border-line py-3 max-[560px]:grid-cols-1">
      <span className="text-[13px] text-faint">{label}</span>
      <div>{children}</div>
    </div>
  );
}
