ALTER TABLE public.contact_submissions
  ADD COLUMN referral_source text CONSTRAINT contact_submissions_referral_source_length CHECK (referral_source IS NULL OR char_length(referral_source) <= 100);
ALTER TABLE public.teardown_applications
  ADD COLUMN referral_source text CONSTRAINT teardown_applications_referral_source_length CHECK (referral_source IS NULL OR char_length(referral_source) <= 100);