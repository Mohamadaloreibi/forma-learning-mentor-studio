CREATE TABLE public.waitlist_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  company text CHECK (company IS NULL OR char_length(company) <= 120),
  job_role text CHECK (job_role IS NULL OR char_length(job_role) <= 120),
  company_size text CHECK (company_size IS NULL OR company_size IN ('1–10','11–50','51–200','201–1,000','1,000+')),
  interest text CHECK (interest IS NULL OR interest IN ('AI learning and employee development','AI mentoring','AI agents','Workflow automation','Responsible AI adoption','Exploring Lerafy')),
  early_tester boolean NOT NULL DEFAULT false
);
CREATE UNIQUE INDEX waitlist_signups_email_key ON public.waitlist_signups (lower(email));
CREATE INDEX waitlist_signups_created_at_idx ON public.waitlist_signups (created_at DESC);
GRANT ALL ON public.waitlist_signups TO service_role;
REVOKE ALL ON public.waitlist_signups FROM anon, authenticated;
ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.waitlist_signups IS 'Private pre-launch waitlist. Owner review through Lovable Database; no visitor access.';