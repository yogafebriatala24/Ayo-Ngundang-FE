"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, UserCheck, X } from "lucide-react";
import type { InvitationData, WishItem } from "@/types/invitation";
import { submitRsvp, submitWish, type CulturalVisualTokens } from "@/lib/api";
import { GoldButton } from "../atoms/GoldButton";
import { SectionHeading } from "../atoms/SectionHeading";

export function RsvpAndWishesSection({
  invitation,
  tokens,
}: {
  invitation: InvitationData;
  tokens: CulturalVisualTokens;
}) {
  const [wishes, setWishes] = useState<WishItem[]>(invitation.wishes || []);
  const [wishName, setWishName] = useState(invitation.guest_name || "");
  const [wishMessage, setWishMessage] = useState("");
  const [wishStatus, setWishStatus] = useState<string | null>(null);
  const [wishLoading, setWishLoading] = useState(false);

  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [rsvpName, setRsvpName] = useState(invitation.guest_name || "");
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir">("hadir");
  const [guestCount, setGuestCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [rsvpSuccess, setRsvpSuccess] = useState<string | null>(null);
  const [rsvpError, setRsvpError] = useState<string | null>(null);
  const [rsvpLoading, setRsvpLoading] = useState(false);

  const [attendingCount, setAttendingCount] = useState(
    invitation.rsvp_summary.attending_guests
  );

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (wishName.trim().length < 2 || wishMessage.trim().length < 2) return;

    setWishLoading(true);
    setWishStatus(null);
    try {
      const res = await submitWish(invitation.slug, {
        guest_name: wishName.trim(),
        message: wishMessage.trim(),
      });
      setWishes((prev) => [res.data, ...prev]);
      setWishMessage("");
      setWishStatus("Terima kasih! Ucapan dan doa Anda sudah tersimpan.");
    } catch (err) {
      setWishStatus(
        err instanceof Error ? err.message : "Gagal mengirim ucapan."
      );
    } finally {
      setWishLoading(false);
    }
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpLoading(true);
    setRsvpError(null);
    setRsvpSuccess(null);
    try {
      await submitRsvp(invitation.slug, {
        guest_name: rsvpName.trim(),
        attendance,
        guest_count: attendance === "hadir" ? guestCount : 1,
        message: rsvpMessage.trim() || undefined,
      });
      if (attendance === "hadir") {
        setAttendingCount((c) => c + guestCount);
      }
      setRsvpSuccess("Konfirmasi kehadiran Anda berhasil dikirim!");
      setRsvpMessage("");
    } catch (err) {
      setRsvpError(
        err instanceof Error ? err.message : "Gagal mengirim RSVP."
      );
    } finally {
      setRsvpLoading(false);
    }
  };

  return (
    <section id="wishes" className={`relative px-5 py-16 sm:py-20 ${tokens.bgPage}`}>
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Doa & Kehadiran"
          title="Ucapan & RSVP"
          subtitle="Berikan ucapan terbaik serta bantu kami mempersiapkan acara dengan mengisi konfirmasi kehadiran."
          tokens={tokens}
        />

        {/* RSVP Trigger Card */}
        <div
          className={`mt-10 rounded-3xl border ${tokens.borderColor} ${tokens.bgCard} p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left`}
        >
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: tokens.accentHex }}>
              Konfirmasi Kehadiran
            </p>
            <h3 className={`mt-1 text-xl font-semibold ${tokens.textPrimary}`}>
              Apakah Anda akan menghadiri acara kami?
            </h3>
            <p className={`mt-1 text-xs ${tokens.textMuted}`}>
              Tercatat sementara {attendingCount} tamu konfirmasi hadir.
            </p>
          </div>
          <GoldButton
            type="button"
            onClick={() => {
              setRsvpSuccess(null);
              setRsvpError(null);
              setShowRsvpModal(true);
            }}
            className={tokens.buttonClass}
          >
            <UserCheck className="h-4 w-4" />
            Konfirmasi Kehadiran
          </GoldButton>
        </div>

        {/* Wishes Form + List */}
        <div className="mt-8 grid md:grid-cols-12 gap-6">
          <form
            onSubmit={handleWishSubmit}
            className={`md:col-span-5 rounded-3xl border ${tokens.borderColor} ${tokens.bgCard} p-6 space-y-4 h-fit`}
          >
            <div className="flex items-center justify-between">
              <h3 className={`text-lg font-semibold ${tokens.textPrimary}`}>
                Tulis Ucapan &amp; Doa
              </h3>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
                style={{
                  borderColor: `${tokens.accentHex}55`,
                  color: tokens.accentHex,
                }}
              >
                {wishes.length} Ucapan
              </span>
            </div>

            <div>
              <label className={`block text-xs mb-1 ${tokens.textMuted}`}>
                Nama Anda
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
                placeholder="Nama lengkap"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
              />
            </div>

            <div>
              <label className={`block text-xs mb-1 ${tokens.textMuted}`}>
                Ucapan &amp; Doa
              </label>
              <textarea
                required
                minLength={2}
                rows={4}
                value={wishMessage}
                onChange={(e) => setWishMessage(e.target.value)}
                placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
              />
            </div>

            {wishStatus && (
              <p className="text-xs text-emerald-300">{wishStatus}</p>
            )}

            <GoldButton
              type="submit"
              disabled={wishLoading}
              className={`w-full ${tokens.buttonClass}`}
            >
              <Send className="h-3.5 w-3.5" />
              {wishLoading ? "Mengirim..." : "Kirim Ucapan"}
            </GoldButton>
          </form>

          <div
            className={`md:col-span-7 rounded-3xl border ${tokens.borderColor} ${tokens.bgCardAlt} p-6 max-h-[440px] overflow-y-auto space-y-3`}
          >
            {wishes.length === 0 ? (
              <p className={`text-sm text-center py-10 ${tokens.textMuted}`}>
                Jadilah yang pertama memberikan ucapan &amp; doa.
              </p>
            ) : (
              wishes.map((w) => (
                <div
                  key={w.id}
                  className="rounded-2xl border border-white/10 bg-black/25 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className="text-sm font-semibold"
                      style={{ color: tokens.accentHex }}
                    >
                      {w.guest_name}
                    </p>
                    <span className="text-[11px] text-white/45">
                      {w.created_at}
                    </span>
                  </div>
                  <p className={`mt-1.5 text-sm leading-relaxed ${tokens.textMuted}`}>
                    {w.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* RSVP Modal */}
      {showRsvpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div
            className={`w-full max-w-md rounded-3xl border ${tokens.borderColor} ${tokens.bgSectionAlt} p-6 sm:p-7 shadow-2xl`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-xl font-semibold ${tokens.textPrimary}`}>
                Konfirmasi Kehadiran
              </h3>
              <button
                type="button"
                onClick={() => setShowRsvpModal(false)}
                className="rounded-full p-1 text-white/60 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {rsvpSuccess ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2
                  className="h-12 w-12 mx-auto"
                  style={{ color: tokens.accentHex }}
                />
                <p className="text-sm text-white">{rsvpSuccess}</p>
                <GoldButton
                  type="button"
                  onClick={() => setShowRsvpModal(false)}
                  className={tokens.buttonClass}
                >
                  Tutup
                </GoldButton>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <div>
                  <label className={`block text-xs mb-1 ${tokens.textMuted}`}>
                    Nama Tamu
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="Masukkan nama Anda"
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className={`block text-xs mb-2 ${tokens.textMuted}`}>
                    Konfirmasi Kehadiran
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAttendance("hadir")}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        attendance === "hadir"
                          ? tokens.buttonClass
                          : "border-white/15 bg-black/25 text-white/80"
                      }`}
                    >
                      Ya, Saya Hadir
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance("tidak_hadir")}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        attendance === "tidak_hadir"
                          ? tokens.buttonClass
                          : "border-white/15 bg-black/25 text-white/80"
                      }`}
                    >
                      Maaf, Belum Bisa
                    </button>
                  </div>
                </div>

                {attendance === "hadir" && (
                  <div>
                    <label className={`block text-xs mb-1 ${tokens.textMuted}`}>
                      Jumlah Tamu
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={guestCount}
                      onChange={(e) =>
                        setGuestCount(Math.max(1, Number(e.target.value)))
                      }
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                )}

                <div>
                  <label className={`block text-xs mb-1 ${tokens.textMuted}`}>
                    Catatan (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={rsvpMessage}
                    onChange={(e) => setRsvpMessage(e.target.value)}
                    placeholder="Pesan singkat..."
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>

                {rsvpError && (
                  <p className="text-xs text-rose-300">{rsvpError}</p>
                )}

                <GoldButton
                  type="submit"
                  disabled={rsvpLoading}
                  className={`w-full ${tokens.buttonClass}`}
                >
                  {rsvpLoading ? "Menyimpan..." : "Kirim Konfirmasi"}
                </GoldButton>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
