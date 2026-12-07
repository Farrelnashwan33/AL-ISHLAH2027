"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export function AdminLoginView() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal masuk ke portal admin.");
      } else {
        router.refresh();
      }
    } catch {
      setError("Gangguan koneksi ke server autentikasi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-[#0d1714] px-4 py-12 text-white">
      <div className="w-full max-w-md rounded-[20px] border border-white/15 bg-[#16221e] p-8 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 pb-5">
          <img
            src="/images/logo-alishlah.jpg"
            alt="Logo Masjid Al-Ishlah Soreang Indah"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full border border-[#c8a96b]/60 object-cover"
          />
          <div>
            <h1 className="font-heading text-lg font-bold text-white">
              CMS Admin Masjid Al-Ishlah
            </h1>
            <p className="text-xs text-[#ebd094]">
              Portal Pengelolaan Data DKM &amp; Rishlah Corps
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label htmlFor="cms-username" className="block text-xs font-bold uppercase tracking-wider text-white/80">
              Username Pengurus
            </label>
            <input
              id="cms-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1.5 w-full rounded-[10px] border border-white/20 bg-[#0e1613] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label htmlFor="cms-password" className="block text-xs font-bold uppercase tracking-wider text-white/80">
              Kata Sandi
            </label>
            <input
              id="cms-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-[10px] border border-white/20 bg-[#0e1613] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-[10px] border border-red-400/40 bg-[#3b1818] px-3.5 py-2.5 text-xs font-medium text-[#fca5a5]"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="tap-target flex min-h-[46px] w-full items-center justify-center rounded-[10px] bg-[#10b981] px-5 py-2.5 text-sm font-bold text-[#05291e] hover:bg-[#34d399] disabled:opacity-60"
          >
            {loading ? "Memverifikasi Akses..." : "Masuk ke Dashboard Admin"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/65">
          <Link href="/" className="hover:text-white underline underline-offset-4">
            Kembali ke Website Publik
          </Link>
          <span>Soreang Indah CMS v2</span>
        </div>
      </div>
    </div>
  );
}
