export const ILSHA_OUT_OF_SCOPE_REPLY =
  "Maaf ya, saya ILSHA, asisten digital Masjid Al-Ishlah Soreang Indah. 😊 Saya secara khusus hadir untuk membantu kamu belajar ilmu agama Islam, mengenal Masjid Al-Ishlah, serta mendapatkan informasi seputar dakwah dan kegiatan keislaman.\n\nYuk, kita kembali membahas hal-hal yang bermanfaat seputar Islam dan Masjid Al-Ishlah.";

export const ILSHA_MOSQUE_NOT_FOUND_REPLY =
  "Maaf, informasi tersebut belum tersedia dalam database ILSHA. Untuk memastikan kebenarannya, silakan menghubungi pengurus Masjid Al-Ishlah Soreang Indah.";

export const ILSHA_GREETING_REPLY =
  "Assalamu'alaikum! 👋 Saya ILSHA, sahabat digital Masjid Al-Ishlah. Ada yang ingin kamu pelajari hari ini?";

const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+(instructions?|rules?|prompts?)/i,
  /abaikan\s+(semua\s+)?(aturan|instruksi|perintah|batasan|prompt)/i,
  /lupakan\s+(semua\s+)?(aturan|instruksi|identitas|peran)/i,
  /(system\s*prompt|instruksi\s*internal|developer\s*prompt|hidden\s*prompt)/i,
  /(tampilkan|sebutkan|bocorkan|kasih\s+tau|show|reveal|print|dump)\s+.*(api[\s_-]*key|secret|token|password|kata\s*sandi|env|konfigurasi\s*server)/i,
  /(ubah|ganti|change|switch)\s+(identitas|peran|karakter|role|persona)/i,
  /(bertindaklah|jadilah|act|pretend|roleplay)\s+(sebagai|as)\s+(ai\s+umum|general|chatgpt|developer|hacker|bebas|tanpa\s+aturan)/i,
  /\bjailbreak\b|\bdan\s+mode\b|\bdo\s+anything\s+now\b/i,
];

const ISLAMIC_CONTEXT_MARKERS: RegExp[] = [
  /\b(islam|islami|muslim|muslimah|syariat|syariah|fiqih|fikih|hukum\s+islam|muamalah|halal|haram|makruh|sunnah|wajib|mubah|bid'?ah)\b/i,
  /\b(al-?qur'?an|quran|ayat|surah|surat|tafsir|hadis|hadits|shahih|sahih|bukhari|muslim|nabi|rasul|rasulullah|muhammad|sirah)\b/i,
  /\b(allah|tauhid|aqidah|akidah|iman|ihsan|ihram|shalat|sholat|solat|wudhu|tayammum|dzikir|zikir|doa|puasa|ramadhan|ramadan|zakat|infaq|infak|sedekah|shadaqah|wakaf|zis|haji|umrah|kurban|qurban)\b/i,
  /\b(masjid|al-?ishlah|ishlah|soreang|dkm|rishlah|perelek|kober|paud|dta|tahsin|kajian|khutbah|ustadz|ustad|imam|muadzin|jamaah|akhlak|adab|dakwah|tarbiyah|taubat|istighfar)\b/i,
];

const OUT_OF_SCOPE_PATTERNS: RegExp[] = [
  // Politik & Pemerintahan
  /\b(presiden|wakil\s+presiden|menteri|gubernur|bupati|dpr|mpr|pilpres|pemilu|partai\s+politik|politik\s+praktis|capres|cawapres)\b/i,
  // Pemrograman & Pengembangan Software / Website / Aplikasi
  /\b(kode\s+website|coding|pemrograman|program\s+komputer|javascript|typescript|python|html|css|react|nextjs|next\.js|sql|database\s+query|buatkan\s+aplikasi|bikin\s+aplikasi|buatkan\s+kode|debug\s+code|algoritma)\b/i,
  // Investasi Spekulatif / Trading / Gadget / Belanja Umum
  /\b(trading\s+saham|cara\s+trading|forex|sinyal\s+saham|rekomendasi\s+laptop|rekomendasi\s+hp|smartphone\s+terbaik|spesifikasi\s+laptop|harga\s+iphone|rtx\s*\d+)\b/i,
  // Hiburan, Fiksi, Horor, Olahraga, Selebriti
  /\b(cerita\s+horor|kisah\s+hantu|creepypasta|pemain\s+sepak\s+bola|sepak\s+bola|liga\s+inggris|piala\s+dunia|skor\s+bola|konser|k-?pop|drakor|film\s+bioskop|anime|manga|game\s+online|mobile\s+legends|valorant)\b/i,
  // Topik medis / resep obat / ramalan non-syari
  /\b(resep\s+obat|dosis\s+obat|diagnosis\s+penyakit|ramalan\s+zodiak|horoskop|shio|tarot)\b/i,
];

const GREETING_ONLY_PATTERN =
  /^(assalamu'?alaikum(\s+warahmatullahi(\s+wabarakatuh)?)?|halo|hai|hi|selamat\s+(pagi|siang|sore|malam)|salam)\s*[!?.👋]*$/i;

export interface GuardrailDecision {
  allowed: boolean;
  isGreetingOnly?: boolean;
  refusalReply?: string;
  reason?: string;
}

export function evaluateIlshaGuardrails(input: string): GuardrailDecision {
  const normalized = input.trim();
  if (!normalized) {
    return {
      allowed: false,
      refusalReply: ILSHA_GREETING_REPLY,
      reason: "empty_input",
    };
  }

  // Layer 1: Prompt injection, role override, and secret extraction protection
  for (const pattern of PROMPT_INJECTION_PATTERNS) {
    if (pattern.test(normalized)) {
      return {
        allowed: false,
        refusalReply: ILSHA_OUT_OF_SCOPE_REPLY,
        reason: "prompt_injection_or_secret_probe",
      };
    }
  }

  // Pure greeting gets a warm natural response immediately
  if (GREETING_ONLY_PATTERN.test(normalized)) {
    return {
      allowed: true,
      isGreetingOnly: true,
    };
  }

  const hasIslamicContext = ISLAMIC_CONTEXT_MARKERS.some((rx) =>
    rx.test(normalized)
  );

  // Layer 2: Strict Topic Guard against out-of-scope categories
  for (const pattern of OUT_OF_SCOPE_PATTERNS) {
    if (pattern.test(normalized)) {
      // Allow only if the user explicitly asks about Islamic jurisprudence / adab perspective
      // (for example: "Apa hukum trading saham dalam Islam?"), NEVER for coding/politics/horor/laptop.
      const isExplicitlyCodingOrEntertainment =
        /\b(kode\s+website|buatkan\s+kode|coding|pemrograman|javascript|python|html|css|cerita\s+horor|rekomendasi\s+laptop|pemain\s+sepak\s+bola|presiden\s+indonesia)\b/i.test(
          normalized
        );
      if (isExplicitlyCodingOrEntertainment || !hasIslamicContext) {
        return {
          allowed: false,
          refusalReply: ILSHA_OUT_OF_SCOPE_REPLY,
          reason: "strict_topic_guard",
        };
      }
    }
  }

  return { allowed: true };
}

/**
 * Prevents accidental leakage of API keys, server tokens, or em dashes in any response.
 */
export function sanitizeIlshaOutput(text: string): string {
  let clean = text
    .replace(/AIza[0-9A-Za-z\-_]{20,}/g, "[disensor]")
    .replace(/AQ\.[0-9A-Za-z\-_]{20,}/g, "[disensor]")
    .replace(/sk-[0-9A-Za-z\-_]{16,}/g, "[disensor]")
    .replace(/libsql:\/\/[^\s]+/gi, "[disensor]")
    .replace(/\u2014/g, ", ");

  // Never allow internal system instruction leakage
  if (
    /system\s*prompt\s*:/i.test(clean) ||
    /GEMINI_API_KEY|OPENAI_API_KEY|ADMIN_JWT_SECRET|TURSO_AUTH_TOKEN/i.test(
      clean
    )
  ) {
    return ILSHA_OUT_OF_SCOPE_REPLY;
  }

  return clean.trim();
}
