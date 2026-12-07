-- Opt-in privacy-preserving visitor counter schema for Supabase.
-- Stores only a salted daily SHA-256 hash (no raw IP addresses or user agents).

CREATE TABLE IF NOT EXISTS public.site_visitors (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  visitor_hash TEXT NOT NULL,
  visit_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT site_visitors_hash_date_unique UNIQUE (visitor_hash, visit_date)
);

ALTER TABLE public.site_visitors ENABLE ROW LEVEL SECURITY;

-- No public anon/authenticated policies: access is restricted to service_role
-- via the SECURITY DEFINER functions below.

CREATE OR REPLACE FUNCTION public.record_visit(p_hash TEXT, p_date DATE)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  total_count BIGINT;
BEGIN
  INSERT INTO public.site_visitors (visitor_hash, visit_date)
  VALUES (p_hash, p_date)
  ON CONFLICT (visitor_hash, visit_date) DO NOTHING;

  SELECT COUNT(*) INTO total_count FROM public.site_visitors;
  RETURN total_count;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_visitor_count()
RETURNS BIGINT
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COUNT(*) FROM public.site_visitors;
$$;

REVOKE ALL ON FUNCTION public.record_visit(TEXT, DATE) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_visitor_count() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_visit(TEXT, DATE) TO service_role;
GRANT EXECUTE ON FUNCTION public.get_visitor_count() TO service_role;
