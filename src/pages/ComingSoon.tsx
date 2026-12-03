import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Page } from '../components/ui/Section'

type Variant = 'chat' | 'faq' | 'directory'

const copy: Record<Variant, { title: string; lead: string; body: string[]; alt: Array<{ to: string; label: string }> }> = {
  chat: {
    title: 'Tanya AutismeID',
    lead: 'Asisten yang menjawab dari paper rujukan, lengkap dengan kutipan dan sumbernya.',
    body: [
      'Fitur ini sedang kami uji. Kami belum membukanya karena jawaban yang tidak akurat lebih merugikan daripada tidak ada jawaban.',
      'Saat dibuka nanti, asisten hanya menjawab dari dokumen rujukan yang kami pilih, menampilkan halaman dan kutipannya, dan menolak menjawab bila sumbernya tidak cukup. Ia tidak mendiagnosis anak.',
    ],
    alt: [
      { to: '/#faq', label: 'Baca pertanyaan yang sering diajukan' },
      { to: '/skrining', label: 'Mulai skrining' },
    ],
  },
  faq: {
    title: 'Pertanyaan yang sering diajukan',
    lead: 'Daftar ini akan disusun dari pertanyaan umum yang paling sering diajukan di Tanya AutismeID.',
    body: ['Karena Tanya AutismeID belum dibuka, daftarnya belum ada. Halaman ini akan terisi setelah fitur itu berjalan.'],
    alt: [
      { to: '/#faq', label: 'Baca pertanyaan yang sering diajukan' },
      { to: '/#tanda', label: 'Kenali tanda' },
    ],
  },
  directory: {
    title: 'Direktori layanan',
    lead: 'Daftar layanan tumbuh kembang anak per provinsi.',
    body: [
      'Direktori ini akan segera hadir. Kami hanya akan memuat layanan yang nama, alamat, dan kontaknya sudah kami periksa, jadi belum kami buka sampai datanya siap.',
      'Sementara itu, Puskesmas terdekat dapat memeriksa tumbuh kembang anak dan merujuk ke dokter anak atau layanan lanjutan. Anda tidak perlu menunggu hasil skrining untuk berkonsultasi.',
    ],
    alt: [
      { to: '/skrining', label: 'Mulai skrining' },
      { to: '/#langkah', label: 'Langkah setelah skrining' },
    ],
  },
}

export default function ComingSoon({ variant }: { variant: Variant }) {
  const c = copy[variant]
  return (
    <Page width="narrow">
      <Badge tone="neutral" className="mb-4">
        Akan datang
      </Badge>
      <h1 className="mb-3 text-h1 text-primary">{c.title}</h1>
      <p className="mb-6 max-w-[45rem] text-lead text-ink-2">{c.lead}</p>
      {c.body.map((p) => (
        <p key={p} className="mb-4 max-w-[45rem] text-ink-2">
          {p}
        </p>
      ))}
      <div className="mt-8 flex flex-wrap gap-3">
        {c.alt.map((a, i) => (
          <Button key={a.to} to={a.to} variant={i === 0 ? 'primary' : 'secondary'}>
            {a.label}
          </Button>
        ))}
      </div>
    </Page>
  )
}
