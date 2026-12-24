// components/admin/SortableTable.tsx
"use client"

import { useRef, useState, type ReactNode } from "react"
import { Reorder, useDragControls } from "framer-motion"
import { GripVertical } from "lucide-react"

interface SortableRow {
  id: string
  label: string
  cells: ReactNode
}

interface SortableTableProps {
  title: string
  /** <th> untuk setiap kolom di `cells` */
  head: ReactNode
  rows: SortableRow[]
  onReorder: (ids: string[]) => Promise<{ success: boolean }>
}

const STATUS = {
  idle: { text: "Drag to reorder", color: "text-white/30" },
  saving: { text: "Saving order...", color: "text-accent" },
  saved: { text: "Order saved", color: "text-green-400" },
  error: { text: "Failed to save order", color: "text-red-400" },
}

export default function SortableTable(props: SortableTableProps) {
  // Mulai ulang saat ada baris yang ditambah, dihapus, atau pindah tabel; bukan saat urutannya berubah
  return <Table key={props.rows.map((row) => row.id).sort().join()} {...props} />
}

function Table({ title, head, rows, onReorder }: SortableTableProps) {
  const [ids, setIds] = useState(() => rows.map((row) => row.id))
  const [status, setStatus] = useState<keyof typeof STATUS>("idle")
  const current = useRef(ids)
  const saved = useRef(ids)
  const queue = useRef(Promise.resolve())

  const byId = new Map(rows.map((row) => [row.id, row]))

  const change = (next: string[]) => {
    current.current = next
    setIds(next)
  }

  // Simpan satu per satu, supaya urutan terakhir selalu yang menang
  const save = () => {
    const next = current.current
    setStatus("saving")
    queue.current = queue.current.then(async () => {
      const changed = next.join() !== saved.current.join()
      const ok = !changed || (await onReorder(next).then((res) => res.success, () => false))
      if (ok) saved.current = next
      if (current.current !== next) return // sudah ada perubahan yang lebih baru
      if (!ok) change(saved.current)
      setStatus(ok ? "saved" : "error")
    })
  }

  const move = (id: string, step: number) => {
    const from = current.current.indexOf(id)
    const to = from + step
    if (to < 0 || to >= current.current.length) return
    const next = [...current.current]
    next.splice(from, 1)
    next.splice(to, 0, id)
    change(next)
    save()
  }

  return (
    <section className="bg-white/[0.02] border border-white/10 mb-8">
      <div className="p-4 border-b border-white/5 flex justify-between gap-4 text-[9px] uppercase tracking-widest">
        <h2 className="text-accent font-bold">
          {title} <span className="text-white/30 font-normal">/ {rows.length}</span>
        </h2>
        <span role="status" className={STATUS[status].color}>{STATUS[status].text}</span>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-white/10 text-left text-white/30 text-[9px] uppercase tracking-widest">
            <th className="w-10"><span className="sr-only">Order</span></th>
            {head}
          </tr>
        </thead>
        <Reorder.Group as="tbody" axis="y" values={ids} onReorder={change}>
          {ids.map((id) => {
            const row = byId.get(id)
            return row && <Row key={id} row={row} onDrop={save} onMove={(step) => move(id, step)} />
          })}
        </Reorder.Group>
      </table>
    </section>
  )
}

function Row({ row, onDrop, onMove }: {
  row: SortableRow
  onDrop: () => void
  onMove: (step: number) => void
}) {
  const controls = useDragControls()

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
    e.preventDefault()
    const handle = e.currentTarget
    onMove(e.key === "ArrowUp" ? -1 : 1)
    requestAnimationFrame(() => handle.focus()) // baris yang berpindah bisa kehilangan fokus
  }

  return (
    <Reorder.Item
      as="tr"
      value={row.id}
      dragListener={false}
      dragControls={controls}
      onDragEnd={onDrop}
      className="border-b border-white/5 bg-[#0d0d0d] hover:bg-[#141414] transition-colors"
    >
      <td className="pl-3">
        <button
          type="button"
          aria-label={`Reorder ${row.label}`}
          title="Drag, or use the arrow keys"
          onPointerDown={(e) => controls.start(e)}
          onKeyDown={handleKeyDown}
          className="p-1.5 text-white/30 hover:text-accent focus-visible:text-accent cursor-grab active:cursor-grabbing touch-none"
        >
          <GripVertical size={16} />
        </button>
      </td>
      {row.cells}
    </Reorder.Item>
  )
}
