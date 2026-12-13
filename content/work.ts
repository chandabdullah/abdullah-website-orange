/**
 * Work shown on the home page, in four tracks.
 *
 * Screens: three per project in /public/img/work/<key>-1.jpg (centre), -2.jpg (left), -3.jpg (right).
 * Logos:   /public/img/logos/<key>.png, with its size in `logo`. Leave `logo` out to show the name instead.
 * Open-source items use `cmd` and `out` instead of screens.
 */
export type Project = {
  key: string;
  name: string;
  year: string;
  cat: string;
  story: string;
  role: string;
  url: string;
  big?: string;
  logo?: { w: number; h: number; square?: boolean };
  cta?: string;
  cmd?: string;
  out?: [string, string];
};

export type Track = {
  id: string;
  serif: string;
  heavy: string;
  desc: string;
  alt: boolean;
  items: Project[];
};

const CS = 'https://thenextlevelsoftware.com/case-studies/';
const PLAY = 'https://play.google.com/store/apps/details?id=';

export const work: Track[] = [
  {
    id: 'managed',
    serif: 'Projects',
    heavy: 'I managed',
    alt: false,
    desc: 'Client products at Next Level Software where I ran delivery as project manager, 2025 to now.',
    items: [
      { key: 'rrr', name: 'RRR Arena', year: '2026', cat: 'Sports & fitness', big: '4-in-1', story: 'Tournaments, live leaderboards, gym booking and a marketplace in one app.', role: 'Project manager', url: CS + 'rrr-arena', logo: { w: 320, h: 95 } },
      { key: 'munasbati', name: 'Munasbati', year: '2026', cat: 'Events marketplace', big: '1 checkout', story: 'Many event vendors, one checkout, with deposits and vendor KYC.', role: 'Project manager', url: CS + 'munasbati', logo: { w: 162, h: 120 } },
      { key: 'angivore', name: 'Angivore', year: '2026', cat: 'Wellness · AI', big: 'Mood + AI', story: 'Mood tracking, audio journaling and an AI chatbot.', role: 'Project manager', url: CS + 'angivore' },
      { key: 'fitfinds', name: 'FitFinds', year: '2025', cat: 'Fitness marketplace', big: '12 weeks', story: 'Gym subscriptions and class booking in Arabic and English, live in 12 weeks.', role: 'Project manager', url: CS + 'fitfind', logo: { w: 102, h: 41 } },
      { key: 'bitetaps', name: 'BiteTaps', year: '2025', cat: 'Food delivery', big: '4 apps', story: 'Four apps and a rider network, so restaurants skip third-party commissions.', role: 'Project manager', url: CS + 'bitetaps', logo: { w: 120, h: 120, square: true } },
      { key: 'connect', name: 'Connect', year: '2025', cat: 'Logistics · Kuwait', big: '4 roles', story: 'One delivery platform for four roles, with vendor and driver KYC and local payments.', role: 'Project manager', url: CS + 'connect', logo: { w: 269, h: 53 } },
      { key: 'piano', name: 'Piano', year: '2025', cat: 'Cosmetics e-commerce', big: 'Arabic RTL', story: 'A cosmetics store with a campaign engine, loyalty points and an Arabic RTL admin.', role: 'Project manager', url: CS + 'piano', logo: { w: 169, h: 120 } },
    ],
  },
  {
    id: 'team',
    serif: 'Built with',
    heavy: 'a team',
    alt: true,
    desc: 'Products I engineered with the Next Level Software team as Flutter, Ionic and backend developer, 2021 to 2025.',
    items: [
      { key: 'aliff', name: 'ALIFF', year: '2025', cat: 'Fashion · AI', story: 'AI modest-fashion stylist app.', role: 'Backend engineer', url: CS + 'aliff', logo: { w: 120, h: 120, square: true } },
      { key: 'growth', name: 'Growth', year: '2024', cat: 'Fitness · AI', story: 'Fitness and coaching platform.', role: 'Backend engineer', url: CS + 'growth', logo: { w: 185, h: 120 } },
      { key: 'vaza', name: 'Vaza', year: '2024', cat: 'Flowers & gifts', story: 'Flowers and gifts app with a back office run by the client.', role: 'Backend engineer', url: CS + 'vaza' },
      { key: 'lilak', name: 'LiLak', year: '2023', cat: 'Social network', story: 'Social network app.', role: 'Flutter design & integration', url: CS + 'lilak' },
      { key: 'itaxi', name: 'iTaxi MX', year: '2023', cat: 'Ride-hailing', story: 'Ride-hailing platform.', role: 'Backend engineer', url: CS + 'itaximx' },
      { key: 'pedicab', name: 'Pedicab London', year: '2023', cat: 'Mobility', story: 'Mobility platform for London pedicabs.', role: 'Backend engineer', url: CS + 'pedicab-london' },
      { key: 'snapmar', name: 'Snapmar', year: '2022', cat: 'Freelance marketplace', story: 'Freelance services marketplace.', role: 'Flutter developer', url: CS + 'snapmar' },
      { key: 'khadamat', name: 'Khadamat', year: '2022', cat: 'Services marketplace', story: 'Services marketplace app.', role: 'Flutter developer', url: CS + 'khadamat' },
      { key: 'cataleague', name: 'Cataleague', year: '2021', cat: 'Tournaments', story: 'Tournament app built with Ionic.', role: 'Ionic developer', url: CS + 'cataleague' },
    ],
  },
  {
    id: 'apps',
    serif: 'Personal',
    heavy: 'apps',
    alt: false,
    desc: 'Tools I built for problems I had. All live on Google Play.',
    items: [
      { key: 'momin', name: 'Momin', year: '2026', cat: 'Quran · Hadith · Prayer', story: 'Quran, Hadith, Qibla and prayer times in one offline app.', role: 'Designed, built and shipped', url: PLAY + 'com.nls.momin', logo: { w: 120, h: 120, square: true }, cta: 'Google Play' },
      { key: 'nextdo', name: 'NextDo', year: '2025', cat: 'Productivity · AI', story: 'AI to-do list and tasks.', role: 'Designed, built and shipped', url: PLAY + 'com.nls.nextdo', logo: { w: 120, h: 120, square: true }, cta: 'Google Play' },
      { key: 'weather', name: 'Weather Lite', year: '2025', cat: 'Weather', story: 'Weather without the noise.', role: 'Designed, built and shipped', url: PLAY + 'com.nls.weatherapp', logo: { w: 120, h: 120, square: true }, cta: 'Google Play' },
    ],
  },
  {
    id: 'oss',
    serif: 'Open',
    heavy: 'source',
    alt: true,
    desc: 'Packages other developers install in their own projects.',
    items: [
      // TODO: replace the ready-crud description with one line from its npm README.
      { key: 'ready-crud', name: 'ready-crud', year: 'npm', cat: 'npm package', story: '[One line on what ready-crud does]', role: 'Author', url: 'https://www.npmjs.com/package/ready-crud', cmd: 'npm i ready-crud', out: ['+ ready-crud', 'added 1 package'], cta: 'View on npm' },
      { key: 'ready_widgets', name: 'ready_widgets', year: '2025', cat: 'Flutter package', story: 'Flutter widget package. 150 pub points, MIT licence.', role: 'Author', url: 'https://pub.dev/packages/ready_widgets', cmd: 'flutter pub add ready_widgets', out: ['150 pub points', 'MIT licence'], cta: 'View on pub.dev' },
      { key: 'hwc', name: 'horizontal_week_calendar', year: '2022', cat: 'Flutter package', story: 'Week calendar widget. 62 likes, 140 pub points, 19 versions.', role: 'Author', url: 'https://pub.dev/packages/horizontal_week_calendar', cmd: 'flutter pub add horizontal_week_calendar', out: ['62 likes · 140 pub points', '19 versions'], cta: 'View on pub.dev' },
    ],
  },
];

export const totalProjects = work.reduce((n, t) => n + t.items.length, 0);
