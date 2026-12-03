-- =====================================================================
-- MIGRATION 2a — Peranan "pendaftar" (jalankan SEBELUM 2b, dalam query berasingan)
-- Pendaftar = wakil surau yang boleh mengemas kini pengumuman, jadual imam & kalendar sahaja.
-- =====================================================================
alter type public.admin_role add value if not exists 'pendaftar';
