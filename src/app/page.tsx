import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  Palette,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  DASHBOARD_BASE_URL,
  fetchPublishedInvitations,
  fetchThemes,
} from "@/lib/api";
import {
  CandiBentarBaliSvg,
  CulturalBackdropPattern,
  CulturalDivider,
  GununganWayangSvg,
  JepunBaliSvg,
  KerisJawaSvg,
  KujangSvg,
  SigerSundaSvg,
  WayangRamaShintaSvg,
} from "@/components/atoms/CulturalOrnament";

const ORDER_STEPS = [
  {
    step: "01",
    title: "Daftar & Pilih Tema",
    description:
      "Masuk ke Dashboard User, pilih tema adat Sunda, Jawa, atau Bali promo dari Rp 69.000 jadi mulai Rp 25.000.",
    Icon: Palette,
  },
  {
    step: "02",
    title: "Bayar & Kirim Bukti",
    description:
      "Lakukan transfer via BCA, Mandiri, atau QRIS lalu kirim konfirmasi pembayaran.",
    Icon: CreditCard,
  },
  {
    step: "03",
    title: "Persetujuan Admin",
    description:
      "Admin memverifikasi pembayaran Anda dan mengaktifkan lisensi tema secara otomatis.",
    Icon: ShieldCheck,
  },
  {
    step: "04",
    title: "Atur & Sebar Undangan",
    description:
      "Lengkapi data mempelai, generate link personal tamu, lalu pantau RSVP & ucapan.",
    Icon: Send,
  },
];

const DEMO_ROUTE_BY_THEME: Record<string, string> = {
  "javanese-crimson": "/nadia-shandy/hendra-wijaya",
  "sundanese-emerald": "/intan-galuh/budi-santoso",
  "balinese-agung": "/dewi-made/putu-arya",
};

export default async function HomePage() {
  const [themes, invitations] = await Promise.all([
    fetchThemes(),
    fetchPublishedInvitations(),
  ]);

  return (
    <div className="min-h-screen bg-[#061D17] text-[#FAF6EE] relative overflow-hidden">
      <CulturalBackdropPattern cultureKey="sunda" color="#D9B45B" />

      {/* Top Navigation */}
      <header className="relative z-10 border-b border-[#D9B45B]/20 bg-[#051611]/85 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9B45B]/40 bg-[#0D3B2E] text-[#D9B45B]">
              <KujangSvg className="w-6 h-8 animate-kujang-sway" color="#D9B45B" />
            </span>
            <div>
              <p className="font-sunda text-base font-bold tracking-wide text-[#FAF6EE]">
                Ayo Ngundang
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D9B45B]">
                Undangan Digital Adat Nusantara
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#D7E2DC]">
            <a href="#tema" className="hover:text-[#D9B45B] transition">
              Daftar Tema
            </a>
            <a href="#step-order" className="hover:text-[#D9B45B] transition">
              Cara Pesan
            </a>
            <a href="#demo" className="hover:text-[#D9B45B] transition">
              Demo Undangan
            </a>
          </nav>

          <div className="flex items-center gap-3 text-xs font-semibold">
            <a
              href={`${DASHBOARD_BASE_URL}/login`}
              className="rounded-full border border-[#D9B45B]/45 px-4 py-2 text-[#F2D785] hover:bg-[#D9B45B]/15 transition"
            >
              Masuk Dashboard
            </a>
            <a
              href={`${DASHBOARD_BASE_URL}/register`}
              className="rounded-full bg-[#D9B45B] px-4 py-2 text-[#061D17] hover:bg-[#E8C872] transition shadow-lg shadow-black/25"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-14 space-y-20">
        {/* Sundanese Theme Landing Hero */}
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D9B45B]/35 bg-[#0D3B2E]/80 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#F2D785]">
              <span>Promo Spesial · Hemat hingga 64%</span>
            </div>

            <h1 className="mt-5 font-sunda text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#FAF6EE]">
              Undangan Pernikahan Adat{" "}
              <span className="inline-flex flex-wrap items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl text-white/45 line-through decoration-rose-400/80 decoration-2">
                  Rp 69.000
                </span>
                <span className="text-[#D9B45B]">Jadi Rp 29rb!</span>
              </span>
            </h1>

            <p className="mt-4 max-w-xl font-alice text-base sm:text-lg leading-relaxed text-[#D7E2DC]">
              Hadir dengan nuansa khas Pasundan — mahkota Siger dan{" "}
              <strong className="text-[#F2D785]">Kujang bergerak</strong> — serta pilihan
              tema adat Jawa dan Bali. Kelola tamu personal, musik tradisi,
              amplop digital, hingga RSVP real-time dari satu dashboard.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#tema"
                className="rounded-full bg-[#D9B45B] px-6 py-3 text-sm font-semibold text-[#061D17] hover:bg-[#E8C872] transition active:scale-[0.98] shadow-xl shadow-black/30"
              >
                Lihat Koleksi Tema
              </a>
              <a
                href="#step-order"
                className="rounded-full border border-[#D9B45B]/50 px-6 py-3 text-sm font-semibold text-[#F2D785] hover:bg-[#D9B45B]/15 transition"
              >
                Cara Pemesanan
              </a>
            </div>
          </div>

          {/* Sundanese Showcase Card with Moving Kujang + Trio Badges */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-3xl border border-[#D9B45B]/35 bg-gradient-to-b from-[#0F4234] to-[#07221B] p-7 text-center shadow-2xl overflow-hidden">
              <div className="flex items-center justify-center gap-4">
                <KujangSvg
                  className="w-12 h-20 animate-kujang-sway"
                  color="#D9B45B"
                />
                <SigerSundaSvg
                  className="w-32 h-24 animate-float-slow"
                  color="#D9B45B"
                />
                <KujangSvg
                  flip
                  className="w-12 h-20 animate-kujang-sway"
                  color="#D9B45B"
                />
              </div>
              <p className="mt-3 font-sunda text-2xl text-[#FAF6EE]">
                Sundanese Emerald
              </p>
              <p className="text-xs tracking-widest uppercase text-[#D9B45B] mt-1">
                Siger Sunda &amp; Kujang Bergerak
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E3BE67]/30 bg-gradient-to-b from-[#5E0909] to-[#240404] p-4 text-center">
                <div className="flex items-center justify-center gap-1.5">
                  <KerisJawaSvg
                    className="w-10 h-16 animate-wayang-sway"
                    color="#E3BE67"
                  />
                  <GununganWayangSvg
                    className="w-11 h-16 animate-float-slow"
                    color="#E3BE67"
                  />
                </div>
                <p className="mt-2 font-jawa text-base text-[#FFF8EE]">
                  Adat Jawa
                </p>
                <p className="text-[11px] text-[#E3BE67]">Keris &amp; Gunungan</p>
              </div>

              <div className="rounded-2xl border border-[#E6B84D]/30 bg-gradient-to-b from-[#4A180D] to-[#1A0905] p-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <CandiBentarBaliSvg
                    className="w-16 h-14 animate-float-slow"
                    color="#E6B84D"
                  />
                  <JepunBaliSvg
                    className="w-8 h-8 animate-bali-sway"
                    color="#E6B84D"
                  />
                </div>
                <p className="mt-2 font-bali text-base text-[#FBF4E4]">
                  Adat Bali
                </p>
                <p className="text-[11px] text-[#E6B84D]">Candi Bentar &amp; Jepun</p>
              </div>
            </div>
          </div>
        </section>

        {/* Kumpulan List Tema (Sunda, Jawa, Bali - Harga 20rban) */}
        <section id="tema">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-[#D9B45B] font-semibold">
              Kumpulan Tema Budaya
            </p>
            <h2 className="mt-2 font-sunda text-3xl sm:text-4xl text-[#FAF6EE]">
              Pilih Tema Adat Favorit Anda
            </h2>
            <CulturalDivider cultureKey="sunda" color="#D9B45B" />
            <p className="text-sm text-[#D7E2DC]">
              Semua tema sudah termasuk nama tamu personal, countdown acara,
              galeri foto, amplop digital, RSVP, dan ucapan doa — harga normal{" "}
              <span className="line-through text-white/45">Rp 69.000</span>{" "}
              kini cukup <strong className="text-[#F2D785]">Rp 25rb–29rb</strong>{" "}
              sekali bayar.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {themes.length === 0 ? (
              <div className="md:col-span-3 rounded-2xl border border-[#D9B45B]/30 bg-[#0A2B22] p-6 text-center text-sm text-[#D7E2DC]">
                Jalankan server Laravel di{" "}
                <code className="text-[#F2D785]">{DASHBOARD_BASE_URL}</code>{" "}
                untuk memuat daftar tema.
              </div>
            ) : (
              themes.map((theme) => {
                const demoHref =
                  DEMO_ROUTE_BY_THEME[theme.slug] ||
                  invitations.find((i) => i.theme.slug === theme.slug)?.slug
                    ? `/${invitations.find((i) => i.theme.slug === theme.slug)?.slug || ""}`
                    : "#demo";

                return (
                  <div
                    key={theme.slug}
                    className="rounded-3xl border border-[#D9B45B]/30 bg-[#092820]/90 overflow-hidden flex flex-col justify-between shadow-xl backdrop-blur-sm"
                  >
                    <div>
                      <div
                        className="p-6 text-center border-b border-white/10"
                        style={{
                          background: `linear-gradient(145deg, ${theme.primary_color}, #0A110E)`,
                        }}
                      >
                        <div className="h-24 flex items-center justify-center gap-2">
                          {theme.ornament_key === "siger-kujang" ? (
                            <>
                              <KujangSvg
                                className="w-8 h-14 animate-kujang-sway"
                                color={theme.accent_color}
                              />
                              <SigerSundaSvg
                                className="w-24 h-18"
                                color={theme.accent_color}
                              />
                              <KujangSvg
                                flip
                                className="w-8 h-14 animate-kujang-sway"
                                color={theme.accent_color}
                              />
                            </>
                          ) : theme.ornament_key === "candi-bali" ? (
                            <>
                              <CandiBentarBaliSvg
                                className="w-24 h-20"
                                color={theme.accent_color}
                              />
                              <JepunBaliSvg
                                className="w-9 h-9 animate-bali-sway"
                                color={theme.accent_color}
                              />
                            </>
                          ) : (
                            <>
                              <KerisJawaSvg
                                className="w-10 h-18 animate-wayang-sway"
                                color={theme.accent_color}
                              />
                              <WayangRamaShintaSvg
                                className="w-20 h-24 animate-float-slow"
                                color={theme.accent_color}
                              />
                              <GununganWayangSvg
                                className="w-12 h-18"
                                color={theme.accent_color}
                              />
                            </>
                          )}
                        </div>
                        <span
                          className="inline-block mt-2 rounded-full px-3 py-0.5 text-[11px] uppercase tracking-widest border"
                          style={{
                            borderColor: `${theme.accent_color}55`,
                            color: theme.accent_color,
                          }}
                        >
                          Adat {theme.culture}
                        </span>
                      </div>

                      <div className="p-6">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-block rounded-full bg-rose-500/20 border border-rose-400/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200 mb-1.5">
                              Promo Hemat{" "}
                              {typeof theme.price === "number"
                                ? `${Math.round(((69000 - theme.price) / 69000) * 100)}%`
                                : "58%"}
                            </span>
                            <h3 className="font-sunda text-2xl text-[#FAF6EE]">
                              {theme.name}
                            </h3>
                          </div>
                          {typeof theme.price === "number" && (
                            <div className="text-right flex-shrink-0">
                              <p className="text-xs text-white/45 line-through decoration-rose-400/80">
                                Rp 69.000
                              </p>
                              <p className="text-xl font-bold text-[#F2D785] leading-tight">
                                Rp {theme.price.toLocaleString("id-ID")}
                              </p>
                            </div>
                          )}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#D7E2DC]">
                          {theme.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex flex-col gap-2.5">
                      <a
                        href={`${DASHBOARD_BASE_URL}/dashboard/themes`}
                        className="w-full text-center rounded-full bg-[#D9B45B] hover:bg-[#E8C872] text-[#061D17] py-2.5 text-xs font-semibold transition"
                      >
                        Beli Tema Ini
                      </a>
                      <Link
                        href={demoHref}
                        className="w-full text-center rounded-full border border-[#D9B45B]/45 hover:bg-[#D9B45B]/15 text-[#F2D785] py-2.5 text-xs font-semibold transition"
                      >
                        Lihat Demo Live ↗
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Step Order Section */}
        <section
          id="step-order"
          className="rounded-3xl border border-[#D9B45B]/30 bg-[#0A2B22]/90 p-7 sm:p-10 shadow-2xl"
        >
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-[#D9B45B] font-semibold">
              Alur Mudah
            </p>
            <h2 className="mt-2 font-sunda text-3xl sm:text-4xl text-[#FAF6EE]">
              Step Order Undangan Digital
            </h2>
            <p className="mt-2 text-sm text-[#D7E2DC]">
              Proses cepat dari pembelian tema hingga siap disebar ke WhatsApp
              tamu.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ORDER_STEPS.map(({ step, title, description, Icon }) => (
              <div
                key={step}
                className="rounded-2xl border border-[#D9B45B]/25 bg-[#061D17]/80 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-sunda text-2xl font-bold text-[#D9B45B]">
                      {step}
                    </span>
                    <span className="h-9 w-9 rounded-xl bg-[#D9B45B]/15 border border-[#D9B45B]/35 flex items-center justify-center text-[#F2D785]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#FAF6EE]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D7E2DC]">
                    {description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-[#D9B45B]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Terintegrasi Dashboard</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href={`${DASHBOARD_BASE_URL}/register`}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9B45B] px-7 py-3 text-sm font-semibold text-[#061D17] hover:bg-[#E8C872] transition"
            >
              Mulai Langkah 01 Sekarang →
            </a>
          </div>
        </section>

        {/* Live Invitations Demo */}
        <section id="demo">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#D9B45B] font-semibold">
                Contoh Undangan Terbit
              </p>
              <h2 className="mt-1 font-sunda text-3xl text-[#FAF6EE]">
                Demo Undangan Publik (Sunda, Jawa &amp; Bali)
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {invitations.map((inv) => (
              <div
                key={inv.slug}
                className="rounded-2xl border border-[#D9B45B]/25 bg-[#092820]/90 p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: inv.theme.primary_color,
                      color: inv.theme.accent_color,
                    }}
                  >
                    {inv.theme.name} · {inv.theme.culture}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#FAF6EE]">
                    {inv.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#D7E2DC]">
                    {inv.resepsi_date_label}
                  </p>
                  <p className="text-xs text-[#D7E2DC]/75">
                    {inv.resepsi_location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/${inv.slug}`}
                    className="rounded-full bg-[#D9B45B] px-4 py-2 text-xs font-semibold text-[#061D17] hover:bg-[#E8C872] transition"
                  >
                    Buka Undangan
                  </Link>
                  <Link
                    href={`/${inv.slug}/tamu-kehormatan`}
                    className="rounded-full border border-[#D9B45B]/45 px-4 py-2 text-xs font-medium text-[#F2D785] hover:bg-[#D9B45B]/15 transition"
                  >
                    Demo Nama Tamu
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
