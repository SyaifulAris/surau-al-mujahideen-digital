import type { SupabaseClient } from "@supabase/supabase-js";
import { todayKey } from "../utils/date";

// Pertanyaan awam: hanya kandungan berstatus "published" (RLS juga menguatkuasakan perkara ini di pelayan)
export const qAnnouncements =
  (limit = 30) =>
  (sb: SupabaseClient) => {
    const now = new Date().toISOString();
    return sb
      .from("announcements")
      .select("*")
      .eq("status", "published")
      .or(`publish_at.is.null,publish_at.lte.${now}`)
      .or(`expires_at.is.null,expires_at.gt.${now}`)
      .order("is_emergency", { ascending: false })
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(limit);
  };

export const qArchivedAnnouncements = () => (sb: SupabaseClient) => {
  const now = new Date().toISOString();
  return sb
    .from("announcements")
    .select("*")
    .in("status", ["published", "archived"])
    .lt("expires_at", now)
    .order("expires_at", { ascending: false })
    .limit(40);
};

export const qImamRange = (from: string, to: string) => (sb: SupabaseClient) =>
  sb
    .from("imam_schedules")
    .select("*, imam_profiles(name,title)")
    .eq("status", "published")
    .gte("date", from)
    .lte("date", to)
    .order("date");

export const qImamToday = () => qImamRange(todayKey(), todayKey());

export const qEvents = (from: string, to?: string) => (sb: SupabaseClient) => {
  let q = sb
    .from("events")
    .select("*")
    .eq("status", "published")
    .gte("start_date", from);
  if (to) q = q.lte("start_date", to);
  return q
    .order("start_date")
    .order("start_time", { nullsFirst: true })
    .limit(200);
};

/** Arkib: aktiviti yang telah berlangsung (terbaru dahulu) */
export const qEventsPast =
  (before: string, limit = 300) =>
  (sb: SupabaseClient) =>
    sb
      .from("events")
      .select("*")
      .eq("status", "published")
      .lt("start_date", before)
      .order("start_date", { ascending: false })
      .order("start_time", { ascending: false, nullsFirst: false })
      .limit(limit);

export const qPublished =
  (table: string, order = "created_at", ascending = false, limit = 200) =>
  (sb: SupabaseClient) =>
    sb
      .from(table)
      .select("*")
      .eq("status", "published")
      .order(order, { ascending })
      .limit(limit);

export const qSingle = (table: string) => (sb: SupabaseClient) =>
  sb.from(table).select("*").order("updated_at", { ascending: false }).limit(1);
