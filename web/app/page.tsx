import Link from 'next/link'
import { Logo } from '@/components/Logo'

export default function Page() {
  return (
    <main className="container-narrow py-10 space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold gradient-text">kotiba ? Logo Studio</h1>
          <p className="text-gray-600 mt-2">???? ??????? ???? kotiba ?? ????? SVG ? PNG</p>
        </div>
        <Link href="#gallery" className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold">?????? ?</Link>
      </header>

      <section className="grid gap-6 md:grid-cols-2" id="gallery">
        <Card title="Wordmark ? ???? ???">
          <div className="flex items-center justify-center p-4 bg-white rounded-xl ring-1 ring-gray-200">
            <Logo variant="wordmark" />
          </div>
          <Actions variant="wordmark" />
        </Card>

        <Card title="Monogram ? ??? ????">
          <div className="flex items-center justify-center p-6 bg-white rounded-xl ring-1 ring-gray-200">
            <Logo variant="monogram" />
          </div>
          <Actions variant="monogram" />
        </Card>

        <Card title="Emblem ? ???? ?? ??">
          <div className="flex items-center justify-center p-6 bg-white rounded-xl ring-1 ring-gray-200">
            <Logo variant="emblem" />
          </div>
          <Actions variant="emblem" />
        </Card>
      </section>

      <footer className="pt-6 text-xs text-gray-500">
        ?????? ?? ???? ???????? ??????? ?? ????????: ?????? ?????? ??? ???? ??????? ????? ??????.
      </footer>
    </main>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="font-bold text-lg">{title}</h2>
      {children}
    </div>
  )
}

function Actions({ variant }: { variant: 'wordmark' | 'monogram' | 'emblem' }) {
  const base = `/api/logo?text=kotiba&variant=${variant}&primary=%234f46e5&secondary=%2306b6d4`
  return (
    <div className="flex items-center gap-3">
      <a className="px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700" href={`${base}&format=svg`} target="_blank">????? SVG</a>
      <a className="px-3 py-2 rounded-lg bg-cyan-600 text-white text-sm font-semibold hover:bg-cyan-700" href={`${base}&format=png`} target="_blank">????? PNG</a>
      <a className="px-3 py-2 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-black" href={`${base}&format=svg&dark=1`} target="_blank">???? ?????</a>
    </div>
  )
}
