/** The path: one row per year. */
export const path = [
  { role: 'PM & Managing Director', where: 'Next Level Software', stat: '4', label: 'products in delivery', what: 'RRR Arena, Munasbati and Angivore for clients. Momin of my own.', when: '2026 · now', now: true },
  { role: 'Team Lead', where: 'Next Level Software', stat: '8', label: 'products shipped', what: 'PM for BiteTaps, Connect, FitFinds and Piano. ALIFF backend. ready_widgets, NextDo and Weather Lite.', when: '2025' },
  { role: 'Senior Full Stack Developer', stat: '2', label: 'backends built', what: 'Growth and Vaza, end to end on the server side.', when: '2024' },
  { role: 'Full Stack Developer', stat: '3', label: 'platforms', what: 'LiLak, iTaxi MX and Pedicab London.', when: '2023' },
  { role: 'Flutter Developer', stat: '2 + 1', label: 'apps and a package', what: 'Snapmar and Khadamat. Published horizontal_week_calendar on pub.dev.', when: '2022' },
  { role: 'Ionic Developer', stat: '1', label: 'app', what: 'Cataleague, built with Ionic.', when: '2021' },
  { role: 'Intern', stat: 'Day 1', label: 'in software', what: 'Where it started.', when: '2020' },
] as { role: string; where?: string; stat: string; label: string; what: string; when: string; now?: boolean }[];

/** Articles. TODO: give each one its own URL when they are published. */
export const posts = [
  { d: 'Aug 2026', t: "It's Just a Small Change", url: '#writing' },
  { d: 'Jul 2026', t: 'What Building 50+ Apps Taught Me', url: '#writing' },
  { d: 'Jun 2026', t: "Don't Automate a Broken Process", url: '#writing' },
  { d: 'May 2026', t: 'Your MVP Probably Has Too Many Features', url: '#writing' },
  { d: 'Apr 2026', t: 'AI Can Write Code. Who Reviews the Software?', url: '#writing' },
  { d: 'Mar 2026', t: 'Why I Keep Building Tools for Problems I Have', url: '#writing' },
];

/** Public numbers in the Impact section. */
export const stats = [
  { src: 'Since 2020', n: 7, suffix: '+', label: 'years building and shipping software' },
  { src: 'Intern to Managing Director', n: 50, suffix: '+', label: 'mobile apps worked on' },
  { src: 'Next Level Software', n: 17, suffix: '+', label: 'client products managed and built' },
  { src: 'Stack Overflow', n: 115, suffix: 'K', label: 'developers reached through answers' },
  { src: 'pub.dev · horizontal_week_calendar', n: 140, suffix: '', label: 'pub points, 62 likes, 19 versions' },
  { src: 'This page', n: 22, suffix: '', label: 'products across four tracks' },
];

export const rules = [
  { short: ['Clarity over', 'complexity'], title: 'Clarity over complexity.', body: 'Scattered tasks, five tools and a group chat are not a process. I turn them into one board everyone can read at a glance.' },
  { short: ['Build the', 'right thing'], title: 'Build the right thing first.', body: 'Every extra feature in version one pushes launch further and teaches you nothing new. Slide it and watch the date move.' },
  { short: ['Beyond the', 'happy path'], title: 'Beyond the happy path.', body: 'Real people lose signal, fat-finger the pay button and close the app halfway through. Throw some chaos at this checkout and see what is waiting.' },
];

/** The guided tour. `sel` is a CSS selector on the page; `rule` switches the How I work tab first. */
export const tour: { t: string; sel: string; x: string; rule?: number }[] = [
  { t: 'Intro', sel: '#top', x: "Hi, I'm Ember. Abdullah turns messy problems into simple systems. I'll show you the parts that wake up when you touch them." },
  { t: 'The surface', sel: '#token', x: "That chip is this page's surface colour. Hover it, then click to copy the hex. Small things, done properly." },
  { t: 'The name', sel: '#nm', x: 'Hover his name. People call him a few different things, and all of them are true.' },
  { t: 'Ember', sel: '#mascot', x: "That's me. Click me for tips. If I get too much, the Comfort settings can send me away." },
  { t: 'Under the hood', sel: '#sel', x: 'Click the word in the box to see the grid the page is built on.' },
  { t: 'Why projects fail', sel: '.hero-side', x: "Most projects don't fail on code. Press the button and watch the chaos line up." },
  { t: 'The work', sel: '#workNav', x: 'Twenty-two products in four rows. Each row scrolls sideways: drag it, swipe it, or use the arrows.' },
  { t: 'Projects I managed', sel: '#managed', x: 'Seven client products where he ran delivery, each with three real screens.' },
  { t: 'Client numbers', sel: '#managed [data-goo]', x: 'Now bring your cursor close to "Client numbers". Slowly.' },
  { t: 'Built with a team', sel: '#team', x: 'Nine products he engineered as Flutter, Ionic and backend developer.' },
  { t: 'Personal apps', sel: '#apps', x: 'Three apps he built for his own problems, all live on Google Play.' },
  { t: 'Open source', sel: '#oss', x: 'Packages you can install. Copy the command straight from the card.' },
  { t: 'How I work', sel: '#rules', x: 'Three rules, each with something to play with. Sort the board, then try the scope slider.' },
  { t: 'Break it', sel: '#panel2 .brk', x: 'Try to break the checkout. Five kinds of chaos, five screens waiting.', rule: 2 },
  { t: 'Impact', sel: '#impact', x: 'The public numbers. The client numbers stay with the clients.' },
  { t: 'The path', sel: '#path', x: 'Intern in 2020, Managing Director in 2026. Hover a year.' },
  { t: 'Writing', sel: '#writing', x: 'Short pieces on delivery, product and AI.' },
  { t: 'Say hello', sel: '#contact', x: 'When you are ready: copy the email, or open LinkedIn.' },
  { t: 'Comfort', sel: '#comfortBtn', x: "Sound, motion, me, a bigger pointer and stronger contrast. Tune the page the way you like it. That's the tour." },
];
