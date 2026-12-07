"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { RubElHizbIcon } from "@/components/icons/IslamicIcons";
import { useEntranceIntro } from "@/components/intro/IntroController";
import { ILSHA_GREETING_REPLY } from "@/lib/ilsha/guardrails";
import type { IlshaChatResponse, IlshaMessage } from "@/lib/ilsha/types";

const QUICK_PROMPTS = [
  "Jadwal kajian di Masjid Al-Ishlah?",
  "Apa saja program unggulan Masjid Al-Ishlah?",
  "Bagaimana cara menjaga kekhusyukan shalat?",
  "Bagaimana cara menyalurkan ZIS di Al-Ishlah?",
];

function createInitialMessages(): IlshaMessage[] {
  return [
    {
      id: "ilsha-welcome",
      role: "assistant",
      content: ILSHA_GREETING_REPLY,
      category: "greeting",
      sources: ["Masjid Al-Ishlah Soreang Indah"],
    },
  ];
}

export function IlshaAssistantWidget() {
  const pathname = usePathname();
  const { introActive } = useEntranceIntro();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<IlshaMessage[]>(createInitialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open, messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (pathname?.startsWith("/admin") || introActive) {
    return null;
  }

  const sendMessage = async (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || loading) return;

    const userMsg: IlshaMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const historyPayload = nextMessages
        .filter((m) => m.id !== "ilsha-welcome")
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/ilsha/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: historyPayload.slice(0, -1),
        }),
      });

      const data = (await res.json()) as Partial<IlshaChatResponse> & {
        error?: string;
      };

      const replyText =
        data.reply ||
        data.error ||
        "Maaf, terjadi kendala saat memproses pertanyaan. Silakan coba lagi.";

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: replyText,
          category: data.category || "islam",
          sources: data.sources || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-err-${Date.now()}`,
          role: "assistant",
          content:
            "Maaf, koneksi ke layanan ILSHA sedang terganggu. Silakan coba beberapa saat lagi.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Global Trigger (Positioned clear of bottom-left 3D HUD & desktop scene indicator) */}
      {!open && (
        <div className="pointer-events-auto fixed right-4 bottom-[86px] z-40 sm:right-8 sm:bottom-[68px]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Buka asisten digital Islami ILSHA Masjid Al-Ishlah"
            className="tap-target group flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#c8a96b]/55 bg-[#064e3b]/92 px-4 py-2 text-left text-white shadow-[0_12px_32px_rgba(2,14,10,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ebd094] hover:bg-[#065f46]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#c8a96b]/60 bg-[#042f24] text-[#ebd094]">
              <RubElHizbIcon className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-xs font-extrabold tracking-wide text-[#f8faf5] sm:text-sm">
                Tanya ILSHA
              </span>
              <span className="hidden text-[10px] font-medium text-[#ebd094] sm:block">
                Asisten Digital Islami
              </span>
            </span>
          </button>
        </div>
      )}

      {/* ILSHA Interactive Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="ILSHA Islamic Digital Assistant Masjid Al-Ishlah"
          className="pointer-events-auto fixed inset-x-3 bottom-3 z-50 flex h-[min(78dvh,590px)] flex-col overflow-hidden rounded-[20px] border border-[#c8a96b]/40 bg-[#081c16]/[0.97] text-[#f8faf5] shadow-[0_24px_64px_rgba(0,0,0,0.68)] sm:inset-x-auto sm:right-8 sm:bottom-6 sm:w-[410px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-white/12 bg-[#063f2f]/90 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#c8a96b]/55 bg-[#04271d] text-[#ebd094]">
                <RubElHizbIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-heading text-sm font-extrabold tracking-wide text-white">
                    ILSHA AI
                  </h2>
                  <span className="rounded-[6px] border border-[#34d399]/40 bg-[#10b981]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#6ee7b7]">
                    Islami & Terarah
                  </span>
                </div>
                <p className="truncate text-[11px] text-[#ebd094]">
                  Sahabat Digital dalam Ilmu, Ibadah, dan Dakwah.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages(createInitialMessages())}
                title="Mulai percakapan baru"
                className="tap-target rounded-[8px] border border-white/15 px-2 py-1 text-[11px] font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup panel ILSHA"
                className="tap-target rounded-[8px] border border-white/15 px-2.5 py-1 text-xs font-bold text-white/90 transition-colors hover:bg-white/10"
              >
                Tutup
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-[14px] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      isUser
                        ? "border border-[#34d399]/40 bg-[#059669]/35 text-white"
                        : "border border-white/12 bg-[#0f2921] text-[#f8faf5]/95"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {!isUser && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1 px-1">
                      {msg.sources.map((src) => (
                        <span
                          key={src}
                          className="rounded-[6px] border border-[#c8a96b]/25 bg-[#0c231c] px-1.5 py-0.5 text-[10px] font-medium text-[#ebd094]/90"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start">
                <div className="rounded-[14px] border border-white/12 bg-[#0f2921] px-3.5 py-2.5 text-xs text-[#ebd094]">
                  ILSHA sedang menyiapkan jawaban berbasis rujukan...
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Quick Starter Chips (Shown when conversation is fresh) */}
          {messages.length <= 2 && !loading && (
            <div className="border-t border-white/10 bg-[#091f18] px-3.5 py-2.5">
              <p className="mb-1.5 text-[10px] font-semibold tracking-wider uppercase text-[#ebd094]/85">
                Topik Populer:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-[8px] border border-[#c8a96b]/30 bg-[#0e2a22] px-2.5 py-1 text-left text-[11px] font-medium text-[#f8faf5]/90 transition-colors hover:border-[#10b981]/60 hover:bg-[#065f46]/55"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-white/12 bg-[#061812] p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1200}
              placeholder="Tanya ilmu Islam atau Masjid Al-Ishlah..."
              aria-label="Tulis pertanyaan untuk ILSHA"
              className="min-h-[42px] flex-1 rounded-[10px] border border-white/18 bg-[#0c241d] px-3 py-2 text-xs text-white placeholder:text-white/50 focus:border-[#10b981] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="tap-target min-h-[42px] rounded-[10px] bg-[#10b981] px-4 py-2 text-xs font-bold text-[#04241b] transition-colors hover:bg-[#34d399] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Kirim
            </button>
          </form>
        </div>
      )}
    </>
  );
}
