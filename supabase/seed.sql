-- CostLeak MVP — Seed data for catalog_items
-- Run after schema.sql

insert into public.catalog_items (id, name, category, default_amount, icon, sort_order) values
  -- Streaming
  ('netflix',        'Netflix',              'streaming',  19,   '🎬', 10),
  ('spotify',        'Spotify',              'streaming',  12,   '🎵', 20),
  ('disney',         'Disney+',              'streaming',   9,   '🏰', 30),
  ('youtube-premium','YouTube Premium',      'streaming',  14,   '▶️', 40),
  ('apple-tv',       'Apple TV+',            'streaming',  10,   '🍎', 50),
  ('dazn',           'DAZN',                 'streaming',  25,   '⚽', 60),
  -- Software & apps
  ('adobe',          'Adobe Creative Cloud', 'software',   60,   '🎨', 10),
  ('microsoft365',   'Microsoft 365',        'software',   12,   '📊', 20),
  ('icloud',         'iCloud+',              'software',    3,   '☁️', 30),
  ('chatgpt',        'ChatGPT Plus',         'software',   20,   '🤖', 40),
  ('dropbox',        'Dropbox',              'software',   12,   '📁', 50),
  ('notion',         'Notion',               'software',   10,   '📝', 60),
  ('password-mgr',   'Password Manager',     'software',    4,   '🔐', 70),
  ('canva',          'Canva Pro',            'software',   14,   '🖼️', 80),
  -- Mobile
  ('mobile-plan',    'Mobile Plan',          'mobile',     35,   '📱', 10),
  -- Internet
  ('home-internet',  'Home Internet',        'internet',   45,   '🌐', 10),
  -- Insurance
  ('health-ins',     'Health Insurance',     'insurance', 350,   '🏥', 10),
  ('liability-ins',  'Liability Insurance',  'insurance',  15,   '🛡️', 20),
  ('car-ins',        'Car Insurance',        'insurance',  80,   '🚗', 30),
  ('household-ins',  'Household Insurance',  'insurance',  20,   '🏠', 40),
  -- Fitness
  ('gym',            'Gym Membership',       'fitness',    60,   '💪', 10),
  ('fitness-app',    'Fitness App',          'fitness',    10,   '🏃', 20),
  -- Transport
  ('transit-pass',   'Transit Pass',         'transport',  80,   '🚇', 10),
  ('parking',        'Parking',              'transport', 120,   '🅿️', 20),
  -- Housing
  ('rent',           'Rent',                 'housing', 1500,   '🏠', 10),
  ('storage',        'Storage Unit',         'housing',    50,   '📦', 20),
  ('utilities',      'Utilities',            'housing',   120,   '💡', 30)
on conflict (id) do update set
  name           = excluded.name,
  default_amount = excluded.default_amount,
  icon           = excluded.icon;
