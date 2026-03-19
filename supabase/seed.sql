-- =============================================
-- SEED DATA — Sample charities for testing
-- Run this in Supabase SQL Editor
-- =============================================

INSERT INTO public.charities (name, description, website_url, is_featured) VALUES
(
  'Golf for Good Foundation',
  'Bringing the joy of golf to underprivileged communities worldwide. We fund junior golf programs, build accessible courses, and provide scholarships for talented young players who lack resources.',
  'https://example.com/golfforgood',
  true
),
(
  'GreenKeepers Alliance',
  'Dedicated to environmental conservation through sustainable golf course management. We work with courses globally to protect wildlife habitats, reduce water usage, and promote biodiversity.',
  'https://example.com/greenkeepers',
  true
),
(
  'Swing for Hope',
  'Using golf as therapy for veterans and individuals recovering from trauma. Our programs combine physical activity with mental health support in a welcoming outdoor environment.',
  'https://example.com/swingforhope',
  true
),
(
  'Fairway Youth Trust',
  'Supporting at-risk youth through golf mentorship programs. We pair experienced golfers with young people, teaching life skills, discipline, and sportsmanship on and off the course.',
  'https://example.com/fairwayyouth',
  false
),
(
  'Par for the Course',
  'Making golf accessible to people with disabilities. We develop adaptive equipment, train instructors in inclusive coaching, and fund accessible golf facility improvements.',
  'https://example.com/parforthecourse',
  false
),
(
  'The Caddie Foundation',
  'Providing educational scholarships and career support for golf caddies and their families. Investing in the people who make the sport possible.',
  'https://example.com/caddiefoundation',
  false
),
(
  'Links to Learning',
  'Combining golf with STEM education for school children. Our after-school programs use golf physics, course design, and data analytics to make learning engaging.',
  'https://example.com/linkstolearning',
  false
),
(
  'Heart of the Green',
  'Funding cardiac research and rehabilitation through golf events. Every year we organize charity tournaments that raise awareness and funds for heart disease prevention.',
  'https://example.com/heartofgreen',
  false
);

-- Add some sample events
INSERT INTO public.charity_events (charity_id, title, description, event_date)
SELECT
  id,
  'Annual Charity Golf Day',
  'Join us for a full day of golf, networking, and fundraising. All proceeds go directly to our programs.',
  '2026-05-15'
FROM public.charities WHERE name = 'Golf for Good Foundation';

INSERT INTO public.charity_events (charity_id, title, description, event_date)
SELECT
  id,
  'Summer Youth Camp',
  'A week-long golf camp for underprivileged children. Volunteers welcome!',
  '2026-07-01'
FROM public.charities WHERE name = 'Fairway Youth Trust';

INSERT INTO public.charity_events (charity_id, title, description, event_date)
SELECT
  id,
  'Veterans Golf Day',
  'A special day on the course for veterans and their families. Free entry for all service members.',
  '2026-06-20'
FROM public.charities WHERE name = 'Swing for Hope';
