"use client"

type StatePanelProps = {
  title: string
  message: string
  actionLabel?: string
  onAction?: () => void
}

export function StatePanel({
  title,
  message,
  actionLabel,
  onAction,
}: StatePanelProps) {
  return (
    <div className="statePanel" role="status">
      <div>
        <h3>{title}</h3>
        <p>{message}</p>
        {actionLabel && onAction ? (
          <button className="button" type="button" onClick={onAction}>
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  )
}
