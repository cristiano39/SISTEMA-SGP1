type PanelProps = {
  children: React.ReactNode
  className?: string
}

export function FundoBranco({ children, className }: PanelProps) {
  return (
    <div
      className={`
        bg-white
        rounded-xl
        border border-gray-200
        shadow-sm
        p-6
        ${className ?? ""}
      `}
    >
      {children}
    </div>
  )
}
