// Stratco site copy — grounded, maker-first voice in British English.
// All figures, organisations and claims are confirmed; do not add unconfirmed ones.

export type SectorKey = 'government' | 'finance' | 'programmes' | 'brands';

export const HERO = {
  label: 'Stratco · Kampala · Uganda',
  headline: ['Strong on paper.', 'Unmistakable live.'],
  line: 'Events, films and campaigns for Uganda’s institutions and brands — written, built and run by one team in Kampala.',
  primary: 'Share your brief',
  secondary: 'Watch the film',
};

// Partners and clients. Logos supplied by Stratco (originals kept outside the
// repo); web copies live in public/partners/.
export const PARTNERS = {
  heading: 'Trusted across Uganda',
  // scale evens out the visual weight of wide wordmarks and tall emblems
  logos: [
    { name: 'Uganda Communications Commission', src: '/partners/ucc.png', scale: 1.0 },
    { name: 'Ministry of ICT and National Guidance', src: '/partners/ministry-of-ict.png', scale: 1.32 },
    { name: 'Uganda Communications Universal Service and Access Fund', src: '/partners/ucusaf.png', scale: 1.05 },
    { name: 'Government of Uganda', src: '/partners/government-of-uganda.png', scale: 1.25, caption: 'Government of Uganda' },
    { name: 'The World Bank', src: '/partners/world-bank.png', scale: 1.05 },
    { name: 'Private Sector Foundation Uganda', src: '/partners/psfu.png', scale: 1.1 },
    { name: 'Finance Trust Bank', src: '/partners/finance-trust-bank.png', scale: 1.3 },
    { name: 'GROW Enterprises for Women', src: '/partners/grow-enterprises-for-women.png', scale: 0.92 },
    { name: 'Penda', src: '/partners/penda.png', scale: 0.78 },
  ] as { name: string; src: string; scale: number; caption?: string }[],
};

export const WHY = {
  label: 'Why Stratco',
  heading: 'Idea, crew and stage. One team.',
  body: 'Most projects split between a strategy deck and a separate production crew — and the message gets lost in the handover. At Stratco, the people who shape the brief are the ones rigging the stage, holding the camera and calling the live show.',
  points: [
    {
      title: 'One line before one frame.',
      text: 'Every campaign, film and conference starts with the single sentence your audience should walk away repeating.',
    },
    {
      title: 'The work we never hand off.',
      text: 'Strategy, script, LED stage, cameras and same-day edits sit under one roof in Bugolobi — no broken telephone on launch day.',
    },
    {
      title: 'Built to travel past the room.',
      text: 'From 500+ executives in a Kampala hall to 25+ districts on the road, every shoot is cut to keep working across press, TV and social.',
    },
  ],
};

export interface CaseCopy {
  slug: string;
  name: string;
  client: string;
  partners?: string;
  where: string;
  year: string;
  sector: SectorKey;
  sectorLabel: string;
  deliveryModel: string;
  figure: { value: string; label: string };
  oneLine: string;
  brief: string;
  answer: string[];
  result: string;
  quote?: { text: string; who: string };
  film?: boolean;
  filmTitle?: string;
}

export const CASES: CaseCopy[] = [
  {
    slug: 'ucc-data-protection-2025',
    name: 'Data Protection & Privacy CEO Conference 2025',
    client:
      'Uganda Communications Commission and the Ministry of ICT and National Guidance',
    partners: 'Personal Data Protection Office (PDPO)',
    where: 'Kampala',
    year: '2025',
    sector: 'government',
    sectorLabel: 'Government & Regulators',
    deliveryModel: 'Campaign strategy · LED stage fabrication · Live multi-camera broadcast',
    figure: { value: '500+', label: 'executives' },
    oneLine:
      '500+ executives in one hall — staged, filmed and cut for same-day press by one crew.',
    brief:
      'Get Uganda’s chief executives to act on their duties under the Data Protection and Privacy Act 2019. Legal slides would lose the room; the message had to feel personal, plain and urgent.',
    answer: [
      'Turned the statute into a plain-spoken campaign line — “Your Data, Your Right” — across every wall and screen',
      'Designed, fabricated and rigged a three-screen LED stage, branded podium, six panellist plinths and arrival flags',
      'Directed multi-camera live switching with real-time hall screens so every seat saw the speakers up close',
      'Edited and delivered executive portraits and highlight cuts for press and social before the hall cleared',
    ],
    result:
      '500+ chief executives and sector leaders in the room, every visual touchpoint locked to one message — with photos and video live the same day.',
  },
  {
    slug: 'digital-skilling-for-women',
    name: 'Digital Literacy for Women in the Informal Sector',
    client: 'Penda (implementing partner)',
    partners:
      'UCC · UCUSAF · Ministry of ICT and National Guidance · Zimba Women',
    where: '25+ districts across Uganda',
    year: '2024 – 2026',
    sector: 'programmes',
    sectorLabel: 'Development Programmes',
    deliveryModel: 'Documentary concept · 25+ district field film & stills · Impact testimonials',
    figure: { value: '2,500+', label: 'women trained' },
    oneLine:
      '2,500+ women across 25+ districts turning smartphones into sales — told in their own voices.',
    brief:
      'Document how women running small businesses across Uganda put smartphones to work — not through programme jargon, but through honest stories funders and partners could hear for themselves.',
    answer: [
      'Travelled across 25+ districts to film live training sessions, business journeys and graduation days',
      'Sat with participants and trainers to record unscripted testimonials in their own words',
      'Cut the flagship programme film (Her Digital Future) alongside short impact clips built for social and partner briefings',
      'Built a field photography archive documenting every stage for donor reports and national press',
    ],
    result:
      '125 days of training led by 38 trainers and 53 community mobilisers — captured on film so the human impact travels well beyond the training halls.',
    quote: {
      text: 'We took pictures of our businesses and posted them to get customers who are far away.',
      who: 'Apoyo Ruth Hilda · Nakasongola District',
    },
    film: true,
    filmTitle: 'Her Digital Future',
  },
  {
    slug: 'trust-empowerment-programme',
    name: 'Trust Empowerment Programme',
    client: 'Penda (implementing partner)',
    partners: 'Finance Trust Bank · PSFU · GROW Project · The World Bank',
    where: '10 districts across Uganda',
    year: '2026',
    sector: 'finance',
    sectorLabel: 'Financial Services',
    deliveryModel: 'Portable venue branding · Field film & stills · Same-day session clips',
    figure: { value: '10', label: 'districts' },
    oneLine:
      'Ten districts of financial literacy for women entrepreneurs — branded, filmed and shared before the day ended.',
    brief:
      'Give a ten-district financial literacy programme a consistent physical presence in every hall — and turn each day’s teaching into fast, credible digital coverage while the momentum was still live.',
    answer: [
      'Engineered portable venue branding — backdrops and pull-up systems — that set up cleanly in every district hall',
      'Embedded a film and stills crew alongside facilitators to capture plenary sessions, Q&As and graduations',
      'Edited and shipped short-form clips from the field the same day each session ran',
      'Delivered a cohesive photography library for Penda, Finance Trust Bank, PSFU, GROW and World Bank reporting',
    ],
    result:
      'Ten districts covered on schedule in 2026, with branded rooms on the ground and same-day clips carrying the lessons online.',
  },
];

// Her Digital Future video testimonials (case page). Names and lines only
// where the clip itself shows them: Nakasongola 01 has a spoken name and
// burned-in English captions; the other two show neither, so district only.
export interface VideoTestimonial {
  key: string;
  name?: string;
  district: string;
  duration: string;
  line?: string;
  src: string;
  poster: string;
}

export const VIDEO_TESTIMONIALS = {
  label: 'In their words',
  heading: 'Real voices. No scripts.',
  intro:
    'Participants from the Digital Literacy for Women in the Informal Sector project sharing its impact — recorded on the ground in Nakasongola, Bunyangabo and Kitagwenda.',
  items: [
    {
      key: 'nakasongola',
      name: 'Alyesiga Stidia Olga',
      district: 'Nakasongola',
      duration: '0:41',
      line: 'They have really taught us a lot how to use smartphones… to market our businesses.',
      src: '/video/testimonials/nakasongola-720.mp4',
      poster: '/video/testimonials/nakasongola-poster.jpg',
    },
    {
      key: 'bunyangabo',
      district: 'Bunyangabo',
      duration: '1:20',
      src: '/video/testimonials/bunyangabo-720.mp4',
      poster: '/video/testimonials/bunyangabo-poster.jpg',
    },
    {
      key: 'kitagwenda',
      district: 'Kitagwenda',
      duration: '0:56',
      src: '/video/testimonials/kitagwenda-720.mp4',
      poster: '/video/testimonials/kitagwenda-poster.jpg',
    },
  ] as VideoTestimonial[],
};

export const SECTORS: {
  key: SectorKey;
  name: string;
  text: string;
  /** Shown only when a case study exists to link to */
  example?: string;
  caseSlug?: string;
}[] = [
  {
    key: 'government',
    name: 'Government and regulators',
    text: 'Turn public policy into language people remember — backed by national events and broadcast-ready halls.',
    example: 'Data Protection & Privacy CEO Conference',
    caseSlug: 'ucc-data-protection-2025',
  },
  {
    key: 'finance',
    name: 'Banks and financial services',
    text: 'Make financial products and literacy clear on screen, in the room and in communities across Uganda.',
    example: 'Trust Empowerment Programme with Finance Trust Bank',
    caseSlug: 'trust-empowerment-programme',
  },
  {
    key: 'programmes',
    name: 'Development programmes and funds',
    text: 'Field crews who travel light, listen closely and deliver donor-ready films and photos without disrupting the room.',
    example: 'Digital Literacy for Women in the Informal Sector',
    caseSlug: 'digital-skilling-for-women',
  },
  {
    key: 'brands',
    name: 'Corporate brands',
    text: 'Commercial films, brand rollouts and launch events built to hold attention — not fill a media schedule.',
    // TODO: add a corporate brand example once a case is approved for publishing
  },
];

export const SECTORS_INTRO =
  'Four kinds of briefs, one production standard — from statutory summits to district-by-district field documentaries.';

export const SERVICES = [
  {
    title: 'Stage the room',
    text: 'Full conference and launch production under one roof — stage design, LED walls, venue branding, multi-camera switching and same-day press delivery.',
  },
  {
    title: 'Launch the campaign',
    text: 'Clear positioning first, then the work that carries it: TV commercials, brand identity, digital content and media rollout built around one line.',
  },
  {
    title: 'Film the field',
    text: 'Multi-district documentaries, unscripted testimonials, portable venue branding and fast-turnaround clips that show real results on the ground.',
  },
];

export const STEPS = [
  {
    title: 'Lock the brief',
    text: 'We sit with your team to pin down the one message, the audience, the budget and the non-negotiable dates.',
  },
  {
    title: 'Sign off the blueprint',
    text: 'Scripts, stage plots, branding layouts and shoot schedules land on your desk for approval before production starts.',
  },
  {
    title: 'Build and roll',
    text: 'Our own crew fabricates the stage, directs the cameras and runs the floor — no third-party handovers when the doors open.',
  },
  {
    title: 'Ship on time',
    text: 'Same-day clips where speed matters, followed by graded films, full photo libraries and clean reporting assets ready to publish.',
  },
];

export const TESTIMONIALS = {
  heading: 'In their words',
  quotes: [
    {
      text: 'We learnt how to use WhatsApp. We took pictures of our businesses and posted them to get customers who are far away.',
      who: 'Apoyo Ruth Hilda, participant, Nakasongola District',
    },
  ],
};

// Free campaign check: six self-assessment questions, scored 0-3 each.
// Advice only; no figures or claims about Stratco results.
export type CheckArea = 'message' | 'audience' | 'budget' | 'timeline' | 'channels' | 'measurement';

export interface CheckOption {
  label: string;
  score: number;
}

export interface CheckQuestion {
  area: CheckArea;
  areaName: string;
  question: string;
  options: CheckOption[];
  multi?: boolean;
  tip: string;
}

export const CHECK = {
  label: 'Free campaign check',
  heading: 'Ready to launch — or missing a piece?',
  body: 'Six plain questions, one readiness score and three practical moves to make before you spend on production. Takes a minute — no sign-up, no sales pitch.',
  button: 'Start the check',
  questions: [
    {
      area: 'message',
      areaName: 'Message',
      question: 'Can your team state the one thing people must remember in a single sentence?',
      options: [
        { label: 'Yes — it’s written down', score: 3 },
        { label: 'Roughly, not locked yet', score: 2 },
        { label: 'Not yet', score: 0 },
      ],
      tip: 'Write that one line before anything else — every advert, stage screen and social post should echo it.',
    },
    {
      area: 'audience',
      areaName: 'Audience',
      question: 'Do you know exactly who needs to hear it?',
      options: [
        { label: 'A specific group we can picture', score: 3 },
        { label: 'A broad crowd, like “the public”', score: 1 },
        { label: 'Not sure yet', score: 0 },
      ],
      tip: 'Name the exact people who decide, attend or buy — where they already spend time chooses your channels for you.',
    },
    {
      area: 'budget',
      areaName: 'Budget',
      question: 'Is there an agreed budget behind it?',
      options: [
        { label: 'Approved, with a firm figure', score: 3 },
        { label: 'A working range', score: 2 },
        { label: 'Not yet', score: 0 },
      ],
      tip: 'Lock a working range early — it decides whether to put your weight behind one flagship room, a media push, or both.',
    },
    {
      area: 'timeline',
      areaName: 'Timeline',
      question: 'How far out is your launch date?',
      options: [
        { label: 'More than 8 weeks away', score: 3 },
        { label: '4 to 8 weeks', score: 2 },
        { label: 'Under 4 weeks', score: 1 },
        { label: 'No date set yet', score: 0 },
      ],
      tip: 'Count backwards from launch day — stage fabrication, field travel and media bookings always need the longest runway.',
    },
    {
      area: 'channels',
      areaName: 'Channels',
      question: 'Where will people actually meet the message?',
      multi: true,
      options: [
        { label: 'Live event or activation', score: 0 },
        { label: 'TV or radio', score: 0 },
        { label: 'Digital and social', score: 0 },
        { label: 'Field or community rollout', score: 0 },
        { label: 'Not decided', score: 0 },
      ],
      tip: 'Pick two or three channels your audience already trusts and let them repeat one clear message instead of spreading thin.',
    },
    {
      area: 'measurement',
      areaName: 'Measurement',
      question: 'How will you know it landed?',
      options: [
        { label: 'Clear targets — attendance, reach or enquiries', score: 3 },
        { label: 'We’ll check likes and views', score: 1 },
        { label: 'Haven’t decided yet', score: 0 },
      ],
      tip: 'Agree two or three numbers before cameras roll — such as people in the room, enquiries or district reach — and how you’ll count them.',
    },
  ] as CheckQuestion[],
  bands: [
    {
      min: 80,
      name: 'Ready to roll',
      line: 'The foundations are solid. From here, it’s all about tight execution and keeping one message across every touchpoint.',
    },
    {
      min: 50,
      name: 'Close to ready',
      line: 'A strong start. Plug the gaps below before budget goes into cameras, stages or airtime.',
    },
    {
      min: 0,
      name: 'Do the groundwork first',
      line: 'Settle these essentials before production starts — it will save you budget, rewrites and rush fees later.',
    },
  ],
  momentumTips: [
    'Put every partner, speaker and crew member on the same one-line brief and the same calendar.',
    'Plan your same-day photography and short clips ahead of time so launch day keeps working for weeks.',
    'Put a short review in the diary a week after launch to check the numbers you agreed.',
  ],
};

// Social links live in src/config/social.ts; the channel line only shows
// once at least one link is set.
export const WATCH = {
  heading: 'Watch the work',
  filmTitle: 'Her Digital Future',
  filmLine: '25+ districts, 2,500+ women — the full programme film.',
  filmLength: '2:17',
  channelsLine: 'Full documentaries on YouTube. Behind the scenes on TikTok and Instagram.',
};

export const CONTACT = {
  heading: 'Got a brief? Let’s talk.',
  body: 'Tell us what you’re planning and when it needs to land. A producer replies within one working day — no layers, no pitch theatre.',
  reassurance:
    'We work with ministries, regulators, banks and development programmes across Uganda. Every brief stays confidential.',
  button: 'Share your brief',
  needs: ['Campaign', 'Film', 'Event', 'Strategy'],
  email: 'info@stratco.agency',
  phones: ['+256 772 833500', '+256 772 700708'],
  address: 'Kisakye Complex, Office 301, Bugolobi, Kampala',
};

export const WORK_PAGE = {
  heading: 'Selected work',
  line: 'National conferences, field documentaries and brand rollouts — planned, shot and delivered across Uganda.',
  filters: [
    { key: 'all', name: 'All' },
    { key: 'government', name: 'Government' },
    { key: 'finance', name: 'Financial services' },
    { key: 'programmes', name: 'Development programmes' },
    { key: 'brands', name: 'Brands' },
  ] as { key: 'all' | SectorKey; name: string }[],
};
