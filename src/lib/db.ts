import { createClient, type Client, type InValue } from "@libsql/client/web";
import { hashPassword } from "./auth";
import {
  DEFAULT_CONTACT_SETTINGS,
  DEFAULT_PROFILE_SETTINGS,
  DEFAULT_RISHLAH_SETTINGS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ARTICLES,
  INITIAL_DONATION_CAMPAIGNS,
  INITIAL_DONATION_CHANNELS,
  INITIAL_GALLERY,
  INITIAL_KAJIAN_EVENTS,
  INITIAL_ORG_STRUCTURE,
  INITIAL_PROGRAMS,
} from "./seed";

type SqlParam = string | number | null;

interface LocalSqliteStatement {
  run: (...params: SqlParam[]) => { lastInsertRowid?: number | bigint; changes?: number | bigint };
  all: (...params: SqlParam[]) => Record<string, unknown>[];
}

interface LocalSqliteDb {
  exec: (sql: string) => void;
  prepare: (sql: string) => LocalSqliteStatement;
}

/**
 * Edge / Cloudflare Workers zero-filesystem in-memory store used automatically
 * whenever TURSO_DATABASE_URL is not configured and Node's local `node:sqlite`
 * is unavailable (e.g. Cloudflare Pages / Workers `workerd` runtime).
 */
interface EdgeMemoryStore {
  admin_users: Record<string, unknown>[];
  site_settings: Record<string, unknown>[];
  organization_members: Record<string, unknown>[];
  programs: Record<string, unknown>[];
  articles: Record<string, unknown>[];
  events_kajian: Record<string, unknown>[];
  announcements: Record<string, unknown>[];
  gallery_items: Record<string, unknown>[];
  donation_channels: Record<string, unknown>[];
  donation_campaigns: Record<string, unknown>[];
  transparency_reports: Record<string, unknown>[];
  donation_confirmations: Record<string, unknown>[];
  contact_messages: Record<string, unknown>[];
  rishlah_applications: Record<string, unknown>[];
}

let remoteClient: Client | null = null;
let localDb: LocalSqliteDb | null = null;
let localSqliteChecked = false;
let edgeStore: EdgeMemoryStore | null = null;
let initPromise: Promise<void> | null = null;

function isRemoteTursoConfigured(): boolean {
  const url = process.env.TURSO_DATABASE_URL?.trim() || "";
  return url.startsWith("libsql://") || url.startsWith("https://");
}

function getRemoteClient(): Client {
  if (!remoteClient) {
    remoteClient = createClient({
      url: process.env.TURSO_DATABASE_URL!.trim(),
      authToken: process.env.TURSO_AUTH_TOKEN?.trim(),
    });
  }
  return remoteClient;
}

/**
 * Dynamically loads `node:sqlite` + `node:fs` ONLY in local Node.js environments.
 * Uses opaque dynamic import so Cloudflare Pages / Workers bundlers never fail
 * trying to resolve `node:sqlite` at build or Worker startup time.
 */
async function tryGetLocalNodeSqlite(): Promise<LocalSqliteDb | null> {
  if (localDb) return localDb;
  if (localSqliteChecked) return null;
  localSqliteChecked = true;

  if (typeof process === "undefined" || !process.versions?.node) {
    return null;
  }

  try {
    const dynamicImport = new Function("specifier", "return import(specifier)") as (
      specifier: string
    ) => Promise<Record<string, unknown>>;

    const sqliteMod = await dynamicImport("node:sqlite");
    const fsMod = await dynamicImport("node:fs");
    const pathMod = await dynamicImport("node:path");

    const DatabaseSyncCtor = sqliteMod.DatabaseSync as new (p: string) => LocalSqliteDb;
    const fs = (fsMod.default || fsMod) as {
      mkdirSync: (p: string, opts?: { recursive?: boolean }) => void;
      accessSync: (p: string, mode?: number) => void;
      constants: { W_OK: number };
    };
    const path = (pathMod.default || pathMod) as {
      join: (...parts: string[]) => string;
    };

    const preferredDir = path.join(process.cwd(), "data");
    let dbFilePath = path.join(preferredDir, "alishlah.db");
    try {
      fs.mkdirSync(preferredDir, { recursive: true });
      fs.accessSync(preferredDir, fs.constants.W_OK);
    } catch {
      dbFilePath = "/tmp/alishlah.db";
    }

    localDb = new DatabaseSyncCtor(dbFilePath);
    localDb.exec("PRAGMA journal_mode = WAL;");
    localDb.exec("PRAGMA foreign_keys = ON;");
    return localDb;
  } catch {
    return null;
  }
}

async function getEdgeStore(): Promise<EdgeMemoryStore> {
  if (edgeStore) return edgeStore;

  const defaultUser = process.env.ADMIN_DEFAULT_USERNAME || "admin";
  const defaultPass = process.env.ADMIN_DEFAULT_PASSWORD || "AlIshlah2027!Admin";
  const hashed = await hashPassword(defaultPass);

  edgeStore = {
    admin_users: [
      {
        id: 1,
        username: defaultUser,
        password_hash: hashed,
        created_at: new Date().toISOString(),
      },
    ],
    site_settings: [
      { key: "profile", value: JSON.stringify(DEFAULT_PROFILE_SETTINGS) },
      { key: "contact", value: JSON.stringify(DEFAULT_CONTACT_SETTINGS) },
      { key: "rishlah", value: JSON.stringify(DEFAULT_RISHLAH_SETTINGS) },
    ],
    organization_members: INITIAL_ORG_STRUCTURE.map((item, idx) => ({
      id: idx + 1,
      ...item,
    })),
    programs: INITIAL_PROGRAMS.map((p, idx) => ({
      id: idx + 1,
      slug: p.slug,
      title: p.title,
      category: p.category,
      summary: p.summary,
      description: p.description,
      execution_info: p.execution_info,
      cover_image: p.cover_image,
      subprograms_json: JSON.stringify(p.subprograms),
      is_featured: p.is_featured,
      sort_order: p.sort_order,
    })),
    articles: INITIAL_ARTICLES.map((a, idx) => ({
      id: idx + 1,
      ...a,
    })),
    events_kajian: INITIAL_KAJIAN_EVENTS.map((k, idx) => ({
      id: idx + 1,
      ...k,
    })),
    announcements: INITIAL_ANNOUNCEMENTS.map((an, idx) => ({
      id: idx + 1,
      ...an,
    })),
    gallery_items: INITIAL_GALLERY.map((g, idx) => ({
      id: idx + 1,
      ...g,
    })),
    donation_channels: INITIAL_DONATION_CHANNELS.map((ch, idx) => ({
      id: idx + 1,
      ...ch,
    })),
    donation_campaigns: INITIAL_DONATION_CAMPAIGNS.map((cp, idx) => ({
      id: idx + 1,
      ...cp,
    })),
    transparency_reports: [],
    donation_confirmations: [],
    contact_messages: [],
    rishlah_applications: [],
  };

  return edgeStore;
}

function queryEdgeStore<T>(
  store: EdgeMemoryStore,
  sql: string,
  params: SqlParam[]
): T[] {
  const norm = sql.replace(/\s+/g, " ").trim();

  if (norm.includes("COUNT(*) as c FROM")) {
    const m = norm.match(/FROM\s+([a-z_]+)/i);
    const table = (m?.[1] || "") as keyof EdgeMemoryStore;
    const rows = store[table] || [];
    return [{ c: rows.length } as unknown as T];
  }

  if (norm.startsWith("SELECT value FROM site_settings WHERE key = ?")) {
    const found = store.site_settings.find((r) => r.key === params[0]);
    return found ? ([{ value: found.value }] as unknown as T[]) : [];
  }

  if (norm.startsWith("SELECT key FROM site_settings WHERE key = ?")) {
    const found = store.site_settings.find((r) => r.key === params[0]);
    return found ? ([{ key: found.key }] as unknown as T[]) : [];
  }

  if (norm.includes("FROM admin_users WHERE username = ?")) {
    const found = store.admin_users.find((r) => r.username === params[0]);
    return found ? ([{ ...found }] as unknown as T[]) : [];
  }

  if (norm.includes("FROM articles WHERE slug = ?")) {
    const found = store.articles.find((r) => r.slug === params[0]);
    return found ? ([{ ...found }] as unknown as T[]) : [];
  }

  const tableMatch = norm.match(/FROM\s+([a-z_]+)/i);
  if (!tableMatch) return [];
  const tableName = tableMatch[1] as keyof EdgeMemoryStore;
  let rows = [...(store[tableName] || [])];

  if (norm.includes("WHERE is_active = 1")) {
    rows = rows.filter((r) => Number(r.is_active) === 1);
  }

  if (tableName === "organization_members" || tableName === "programs") {
    rows.sort(
      (a, b) =>
        Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0) ||
        Number(a.id ?? 0) - Number(b.id ?? 0)
    );
  } else if (tableName === "articles" || tableName === "announcements" || tableName === "transparency_reports") {
    rows.sort((a, b) =>
      String(b.published_at ?? "").localeCompare(String(a.published_at ?? ""))
    );
  } else if (tableName === "gallery_items") {
    rows.sort(
      (a, b) =>
        Number(b.is_featured ?? 0) - Number(a.is_featured ?? 0) ||
        String(b.event_date ?? "").localeCompare(String(a.event_date ?? ""))
    );
  } else if (norm.includes("ORDER BY id DESC")) {
    rows.sort((a, b) => Number(b.id ?? 0) - Number(a.id ?? 0));
  }

  return rows.map((r) => ({ ...r })) as unknown as T[];
}

function executeEdgeStore(
  store: EdgeMemoryStore,
  sql: string,
  params: SqlParam[]
): { lastInsertRowid: number; changes: number } {
  const norm = sql.replace(/\s+/g, " ").trim();

  if (norm.startsWith("CREATE TABLE")) {
    return { lastInsertRowid: 0, changes: 0 };
  }

  // Upsert site_settings
  if (norm.includes("INTO site_settings")) {
    const key = String(params[0] ?? "");
    const value = String(params[1] ?? "{}");
    const existing = store.site_settings.find((r) => r.key === key);
    if (existing) {
      existing.value = value;
    } else {
      store.site_settings.push({ key, value });
    }
    return { lastInsertRowid: 1, changes: 1 };
  }

  if (norm.startsWith("UPDATE site_settings SET value = ?")) {
    const value = String(params[0] ?? "{}");
    const key = String(params[1] ?? "");
    const existing = store.site_settings.find((r) => r.key === key);
    if (existing) {
      existing.value = value;
    } else {
      store.site_settings.push({ key, value });
    }
    return { lastInsertRowid: 0, changes: 1 };
  }

  // Generic INSERT INTO <table> (<cols>) VALUES (...)
  const insertMatch = norm.match(/^INSERT INTO\s+([a-z_]+)\s*\(([^)]+)\)/i);
  if (insertMatch) {
    const table = insertMatch[1] as keyof EdgeMemoryStore;
    const cols = insertMatch[2].split(",").map((c) => c.trim());
    const target = store[table];
    if (Array.isArray(target)) {
      const nextId =
        target.reduce((max, item) => Math.max(max, Number(item.id ?? 0)), 0) + 1;
      const row: Record<string, unknown> = {
        id: nextId,
        created_at: new Date().toISOString(),
      };
      cols.forEach((col, i) => {
        row[col] = params[i] ?? "";
      });
      target.push(row);
      return { lastInsertRowid: nextId, changes: 1 };
    }
  }

  // Generic DELETE FROM <table> WHERE id = ?
  const deleteMatch = norm.match(/^DELETE FROM\s+([a-z_]+)\s+WHERE id = \?/i);
  if (deleteMatch) {
    const table = deleteMatch[1] as keyof EdgeMemoryStore;
    const target = store[table];
    if (Array.isArray(target)) {
      const id = Number(params[0]);
      const before = target.length;
      const filtered = target.filter((r) => Number(r.id) !== id);
      store[table] = filtered;
      return { lastInsertRowid: 0, changes: before - filtered.length };
    }
  }

  // Generic UPDATE <table> SET col1 = ?, col2 = ? WHERE id = ?
  const updateMatch = norm.match(/^UPDATE\s+([a-z_]+)\s+SET\s+(.+)\s+WHERE\s+([a-z_]+)\s*=\s*\?/i);
  if (updateMatch) {
    const table = updateMatch[1] as keyof EdgeMemoryStore;
    const setPart = updateMatch[2];
    const whereCol = updateMatch[3];
    const target = store[table];
    if (Array.isArray(target)) {
      const assignments = setPart
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.includes("?"));
      const whereVal = params[assignments.length];
      const row = target.find((r) => String(r[whereCol]) === String(whereVal));
      if (row) {
        assignments.forEach((assign, idx) => {
          const colName = assign.split("=")[0].trim();
          row[colName] = params[idx];
        });
        return { lastInsertRowid: 0, changes: 1 };
      }
    }
  }

  return { lastInsertRowid: 0, changes: 0 };
}

async function rawExecute(
  sql: string,
  params: SqlParam[] = []
): Promise<{ lastInsertRowid: number; changes: number }> {
  if (isRemoteTursoConfigured()) {
    const res = await getRemoteClient().execute({
      sql,
      args: params as InValue[],
    });
    return {
      lastInsertRowid: Number(res.lastInsertRowid ?? 0),
      changes: res.rowsAffected,
    };
  }

  const sqliteDb = await tryGetLocalNodeSqlite();
  if (sqliteDb) {
    const stmt = sqliteDb.prepare(sql);
    const res = stmt.run(...params);
    return {
      lastInsertRowid: Number(res.lastInsertRowid ?? 0),
      changes: Number(res.changes ?? 0),
    };
  }

  const store = await getEdgeStore();
  return executeEdgeStore(store, sql, params);
}

async function rawQueryAll<T>(
  sql: string,
  params: SqlParam[] = []
): Promise<T[]> {
  if (isRemoteTursoConfigured()) {
    const res = await getRemoteClient().execute({
      sql,
      args: params as InValue[],
    });
    return res.rows.map((row) => ({ ...row })) as unknown as T[];
  }

  const sqliteDb = await tryGetLocalNodeSqlite();
  if (sqliteDb) {
    const stmt = sqliteDb.prepare(sql);
    const rows = stmt.all(...params);
    return rows.map((row) => ({ ...row })) as unknown as T[];
  }

  const store = await getEdgeStore();
  return queryEdgeStore<T>(store, sql, params);
}

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS organization_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role_title TEXT NOT NULL,
    division TEXT NOT NULL,
    person_name TEXT NOT NULL DEFAULT '',
    photo_url TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS programs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    execution_info TEXT NOT NULL DEFAULT '',
    cover_image TEXT NOT NULL DEFAULT '',
    subprograms_json TEXT NOT NULL DEFAULT '[]',
    is_featured INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT NOT NULL,
    cover_image TEXT NOT NULL DEFAULT '',
    published_at TEXT NOT NULL,
    is_featured INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS events_kajian (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    speaker TEXT NOT NULL,
    category TEXT NOT NULL,
    schedule_day TEXT NOT NULL,
    schedule_time TEXT NOT NULL,
    event_date TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    is_active INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS announcements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    priority TEXT NOT NULL DEFAULT 'informasi',
    published_at TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS gallery_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    media_type TEXT NOT NULL DEFAULT 'image',
    media_url TEXT NOT NULL,
    thumbnail_url TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    event_date TEXT NOT NULL DEFAULT '',
    is_featured INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS donation_channels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bank_name TEXT NOT NULL,
    account_number TEXT NOT NULL,
    account_holder TEXT NOT NULL,
    category_note TEXT NOT NULL DEFAULT '',
    qris_image_url TEXT NOT NULL DEFAULT '',
    is_active INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS donation_campaigns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    distribution_info TEXT NOT NULL DEFAULT '',
    has_target INTEGER NOT NULL DEFAULT 0,
    target_amount INTEGER NOT NULL DEFAULT 0,
    collected_amount INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS transparency_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    period_label TEXT NOT NULL,
    category TEXT NOT NULL,
    inflow_amount INTEGER NOT NULL DEFAULT 0,
    outflow_amount INTEGER NOT NULL DEFAULT 0,
    balance_amount INTEGER NOT NULL DEFAULT 0,
    summary TEXT NOT NULL DEFAULT '',
    document_url TEXT NOT NULL DEFAULT '',
    published_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS donation_confirmations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    donor_name TEXT NOT NULL,
    donor_phone TEXT NOT NULL,
    category TEXT NOT NULL,
    amount INTEGER NOT NULL,
    transfer_date TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    proof_url TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'menunggu',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS rishlah_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    applicant_type TEXT NOT NULL DEFAULT 'anggota',
    full_name TEXT NOT NULL,
    age_or_org TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    interest_area TEXT NOT NULL,
    message TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'baru',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
];

async function initializeDatabase(): Promise<void> {
  if (!isRemoteTursoConfigured()) {
    const sqliteDb = await tryGetLocalNodeSqlite();
    if (!sqliteDb) {
      await getEdgeStore();
      return;
    }
  }

  for (const stmt of SCHEMA_STATEMENTS) {
    await rawExecute(stmt);
  }

  const adminCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM admin_users"
  );
  if ((adminCount[0]?.c ?? 0) === 0) {
    const defaultUser = process.env.ADMIN_DEFAULT_USERNAME || "admin";
    const defaultPass = process.env.ADMIN_DEFAULT_PASSWORD || "AlIshlah2027!Admin";
    const hashed = await hashPassword(defaultPass);
    await rawExecute(
      "INSERT INTO admin_users (username, password_hash) VALUES (?, ?)",
      [defaultUser, hashed]
    );
  }

  const defaultSettings: [string, unknown][] = [
    ["profile", DEFAULT_PROFILE_SETTINGS],
    ["contact", DEFAULT_CONTACT_SETTINGS],
    ["rishlah", DEFAULT_RISHLAH_SETTINGS],
  ];
  for (const [key, val] of defaultSettings) {
    const existing = await rawQueryAll<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = ?",
      [key]
    );
    if (existing.length === 0) {
      await rawExecute(
        "INSERT INTO site_settings (key, value) VALUES (?, ?)",
        [key, JSON.stringify(val)]
      );
    }
  }

  const orgCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM organization_members"
  );
  if ((orgCount[0]?.c ?? 0) === 0) {
    for (const item of INITIAL_ORG_STRUCTURE) {
      await rawExecute(
        `INSERT INTO organization_members (role_title, division, person_name, photo_url, sort_order)
         VALUES (?, ?, ?, ?, ?)`,
        [item.role_title, item.division, item.person_name, item.photo_url, item.sort_order]
      );
    }
  }

  const progCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM programs"
  );
  if ((progCount[0]?.c ?? 0) === 0) {
    for (const p of INITIAL_PROGRAMS) {
      await rawExecute(
        `INSERT INTO programs (slug, title, category, summary, description, execution_info, cover_image, subprograms_json, is_featured, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.slug,
          p.title,
          p.category,
          p.summary,
          p.description,
          p.execution_info,
          p.cover_image,
          JSON.stringify(p.subprograms),
          p.is_featured,
          p.sort_order,
        ]
      );
    }
  }

  const artCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM articles"
  );
  if ((artCount[0]?.c ?? 0) === 0) {
    for (const a of INITIAL_ARTICLES) {
      await rawExecute(
        `INSERT INTO articles (slug, title, category, excerpt, content, author, cover_image, published_at, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          a.slug,
          a.title,
          a.category,
          a.excerpt,
          a.content,
          a.author,
          a.cover_image,
          a.published_at,
          a.is_featured,
        ]
      );
    }
  }

  const kajCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM events_kajian"
  );
  if ((kajCount[0]?.c ?? 0) === 0) {
    for (const k of INITIAL_KAJIAN_EVENTS) {
      await rawExecute(
        `INSERT INTO events_kajian (title, speaker, category, schedule_day, schedule_time, event_date, location, description, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          k.title,
          k.speaker,
          k.category,
          k.schedule_day,
          k.schedule_time,
          k.event_date,
          k.location,
          k.description,
          k.is_active,
        ]
      );
    }
  }

  const annCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM announcements"
  );
  if ((annCount[0]?.c ?? 0) === 0) {
    for (const an of INITIAL_ANNOUNCEMENTS) {
      await rawExecute(
        `INSERT INTO announcements (title, content, priority, published_at, is_active)
         VALUES (?, ?, ?, ?, ?)`,
        [an.title, an.content, an.priority, an.published_at, an.is_active]
      );
    }
  }

  const galCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM gallery_items"
  );
  if ((galCount[0]?.c ?? 0) === 0) {
    for (const g of INITIAL_GALLERY) {
      await rawExecute(
        `INSERT INTO gallery_items (title, category, media_type, media_url, thumbnail_url, description, event_date, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          g.title,
          g.category,
          g.media_type,
          g.media_url,
          g.thumbnail_url,
          g.description,
          g.event_date,
          g.is_featured,
        ]
      );
    }
  }

  const chanCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM donation_channels"
  );
  if ((chanCount[0]?.c ?? 0) === 0) {
    for (const ch of INITIAL_DONATION_CHANNELS) {
      await rawExecute(
        `INSERT INTO donation_channels (bank_name, account_number, account_holder, category_note, qris_image_url, is_active)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          ch.bank_name,
          ch.account_number,
          ch.account_holder,
          ch.category_note,
          ch.qris_image_url,
          ch.is_active,
        ]
      );
    }
  }

  const campCount = await rawQueryAll<{ c: number }>(
    "SELECT COUNT(*) as c FROM donation_campaigns"
  );
  if ((campCount[0]?.c ?? 0) === 0) {
    for (const cp of INITIAL_DONATION_CAMPAIGNS) {
      await rawExecute(
        `INSERT INTO donation_campaigns (title, category, description, distribution_info, has_target, target_amount, collected_amount, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          cp.title,
          cp.category,
          cp.description,
          cp.distribution_info,
          cp.has_target,
          cp.target_amount,
          cp.collected_amount,
          cp.is_active,
        ]
      );
    }
  }
}

export async function ensureDbReady(): Promise<void> {
  if (!initPromise) {
    initPromise = initializeDatabase().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  await initPromise;
}

export async function queryAll<T>(
  sql: string,
  params: SqlParam[] = []
): Promise<T[]> {
  await ensureDbReady();
  return rawQueryAll<T>(sql, params);
}

export async function queryOne<T>(
  sql: string,
  params: SqlParam[] = []
): Promise<T | null> {
  const rows = await queryAll<T>(sql, params);
  return rows[0] ?? null;
}

export async function executeSql(
  sql: string,
  params: SqlParam[] = []
): Promise<{ lastInsertRowid: number; changes: number }> {
  await ensureDbReady();
  return rawExecute(sql, params);
}
