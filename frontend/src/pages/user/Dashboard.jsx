import { useState } from 'react'
import { Plus } from 'lucide-react'
import Button from '../../components/common/Button'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import Table from '../../components/common/Table'
// import { STUNTING_STATUS } from '../../utils/constants'

const dummy = [
  { id: 1, date: '2026-09-01', height: 82.5, status: 'normal' },
  { id: 2, date: '2026-10-01', height: 83.1, status: 'pendek' },
  { id: 3, date: '2026-11-01', height: 80.0, status: 'sangat_pendek' },
]

const columns = [
  { key: 'date', header: 'Tanggal' },
  { key: 'height', header: 'Tinggi (cm)' },
//   {
//     key: 'status',
//     header: 'Status',
//     render: (row) => (
//       <Badge variant={STUNTING_STATUS[row.status].variant}>
//         {STUNTING_STATUS[row.status].label}
//       </Badge>
//     ),
//   },
]

export default function UserDashboard() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-bold text-emerald-600">Tes Komponen</h1>

      <Card
        title="Tombol"
        action={<Button size="sm" icon={Plus} onClick={() => setOpen(true)}>Buka Modal</Button>}
      >
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button loading>Loading</Button>
        </div>
      </Card>

      <Table columns={columns} data={dummy} />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Contoh Modal"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button onClick={() => setOpen(false)}>Simpan</Button>
          </>
        }
      >
        <p className="text-sm text-gray-600">Modal ini bisa ditutup dengan tombol Esc atau klik area gelap.</p>
      </Modal>
    </div>
  )
}