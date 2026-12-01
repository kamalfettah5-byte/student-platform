function BrandMark() {
  return (
    <span className="nexus-brand-mark flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-blue-50 shadow-sm">
      <span aria-hidden="true" className="relative size-8 overflow-hidden">
        <span className="absolute left-[-16px] top-[-16px] size-16">
          <img
            src="/nexus-logo.png"
            alt=""
            className="size-full object-contain"
          />
        </span>
      </span>
    </span>
  )
}

export default BrandMark
