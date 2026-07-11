INSERT INTO public.hosting_plans (name, slug, price_monthly, currency, cpu_cores, ram_mb, storage_gb, bandwidth_gb, description, sort_order, is_active) VALUES
('Starter', 'starter', 9, 'USD', 1, 512, 10, 100, 'Perfect for landing pages and small sites.', 1, true),
('Growth', 'growth', 29, 'USD', 2, 2048, 50, 1000, 'For growing businesses with production workloads.', 2, true),
('Business', 'business', 79, 'USD', 4, 4096, 200, 5000, 'Advanced performance, priority support, staging.', 3, true),
('Enterprise', 'enterprise', 249, 'USD', 8, 16384, 1000, 25000, 'Dedicated resources, SLAs, white-glove onboarding.', 4, true)
ON CONFLICT (slug) DO NOTHING;