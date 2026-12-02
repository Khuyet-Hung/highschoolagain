import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'

export function MenuDialog({ title, onClose, children, open = true }: { title: string; onClose: () => void; children: ReactNode; open?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current!
    if (open) dialog.showModal()
    else dialog.close()
    return () => dialog.close()
  }, [open])
  return <dialog ref={ref} className="menu-dialog" aria-labelledby={titleId} onCancel={onClose}>
    <div className="menu-dialog-heading"><h2 id={titleId}>{title}</h2><button autoFocus type="button" className="dialog-close" aria-label="Đóng" onClick={onClose}>×</button></div>
    {children}
  </dialog>
}

