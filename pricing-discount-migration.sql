-- Run once in Supabase Dashboard > SQL Editor.
-- Adds optional sale pricing fields for admin-created services.
ALTER TABLE public.services
ADD COLUMN IF NOT EXISTS old_price text;

ALTER TABLE public.services
ADD COLUMN IF NOT EXISTS discount_percent integer;

ALTER TABLE public.services
DROP CONSTRAINT IF EXISTS services_discount_percent_range;

ALTER TABLE public.services
ADD CONSTRAINT services_discount_percent_range
CHECK (
    discount_percent IS NULL
    OR discount_percent BETWEEN 1 AND 99
);
