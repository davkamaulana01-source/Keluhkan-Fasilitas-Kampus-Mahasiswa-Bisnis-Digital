import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, EyeOff, KeyRound, ListChecks, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrivacyNote, SiteLayout } from "@/components/site-layout";
import { StatusBadge } from "@/components/status-badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Keluhkan — Lapor masalah kampus secara anonim" },
      {
        name: "description",
        content:
          "Laporkan masalah kampus tanpa akun dan tanpa data pribadi. Dapatkan kode pelacakan dan pantau tindak lanjutnya kapan saja.",
      },
      { property: "og:title", content: "Keluhkan — Lapor masalah kampus secara anonim" },
      {
        property: "og:description",
        content:
          "Tanpa login, tanpa registrasi. Kirim laporan, simpan kode pelacakan, pantau prosesnya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEPS = [
  { title: "Buka Keluhkan", text: "Tidak perlu akun, login, atau registrasi." },
  { title: "Isi formulir singkat", text: "Kategori, lokasi, deskripsi, dan foto bila ada." },
  { title: "Simpan kode pelacakan", text: "Kode unik muncul sekali setelah laporan terkirim." },
  { title: "Pantau prosesnya", text: "Masukkan kode kapan saja untuk melihat tindak lanjut." },
];

const FEATURES = [
  {
    icon: EyeOff,
    title: "Tanpa identitas",
    text: "Kami tidak pernah meminta nama, NIM, email, atau nomor telepon.",
  },
  {
    icon: KeyRound,
    title: "Kode pelacakan pribadi",
    text: "Hanya pemegang kode yang bisa melihat detail dan tanggapan atas laporannya.",
  },
  {
    icon: ListChecks,
    title: "Transparan",
    text: "Siapa pun dapat melihat daftar laporan kampus beserta status penanganannya.",
  },
  {
    icon: ShieldCheck,
    title: "Ditangani pengelola",
    text: "Setiap laporan ditinjau dan diperbarui statusnya oleh administrator kampus.",
  },
];

function Index() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-primary/40 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
          <div>
            <p className="inline-flex rounded-full border border-navy-foreground/20 px-3 py-1 text-xs font-semibold tracking-wide text-navy-foreground/80">
              Report. Resolve. Improve.
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              Laporkan masalah kampus. Tanpa nama, tanpa akun.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy-foreground/80">
              Keluhkan membantu mahasiswa menyampaikan keluhan secara anonim dan memantau tindak
              lanjutnya dengan satu kode pelacakan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-7 text-base">
                <Link to="/lapor">
                  Buat Laporan <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-navy-foreground/30 bg-transparent px-7 text-base text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
              >
                <Link to="/lacak">Lacak Laporan</Link>
              </Button>
            </div>
          </div>

          <div aria-hidden className="mx-auto w-full max-w-sm rounded-2xl bg-card p-6 text-card-foreground shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-sm font-semibold text-muted-foreground">KLH-7F3A21C9</p>
              <StatusBadge status="in_progress" />
            </div>
            <p className="mt-4 text-lg font-bold">AC ruang kuliah tidak berfungsi</p>
            <p className="mt-1 text-sm text-muted-foreground">Fasilitas & Gedung · Gedung B, lantai 3</p>
            <ol className="mt-6 space-y-4 border-l-2 border-border pl-5 text-sm">
              <li className="relative">
                <span className="absolute -left-[1.7rem] top-1 size-3 rounded-full bg-primary" />
                <p className="font-semibold">Diproses</p>
                <p className="text-muted-foreground">Teknisi dijadwalkan besok pagi.</p>
              </li>
              <li className="relative">
                <span className="absolute -left-[1.7rem] top-1 size-3 rounded-full bg-border" />
                <p className="font-semibold">Ditinjau</p>
              </li>
              <li className="relative">
                <span className="absolute -left-[1.7rem] top-1 size-3 rounded-full bg-border" />
                <p className="font-semibold">Diterima</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Cara kerjanya</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-xl border bg-card p-5">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Sederhana, privat, dan terbuka
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <f.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <PrivacyNote />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Ada yang perlu diperbaiki?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Laporan Anda membantu kampus menjadi lebih baik untuk semua.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-12 px-7 text-base">
            <Link to="/lapor">Buat Laporan</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
            <Link to="/laporan">Lihat Laporan Publik</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
