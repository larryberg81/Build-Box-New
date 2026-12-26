BEGIN;

CREATE TABLE IF NOT EXISTS public.customer_reviews (
  id serial PRIMARY KEY,
  quote text NOT NULL CONSTRAINT customer_reviews_quote_length
    CHECK (char_length(btrim(quote)) BETWEEN 1 AND 1200),
  attribution text NOT NULL CONSTRAINT customer_reviews_attribution_length
    CHECK (char_length(btrim(attribution)) BETWEEN 1 AND 120),
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS customer_reviews_public_idx
  ON public.customer_reviews (published, created_at, id);

COMMIT;
