import type { PortfolioGroup } from '@/lib/portfolioGroups';

export const services = [
  {
    number: '01',
    title: 'Web Design & Development',
    short: 'New website builds and redesigns, designed and developed end to end by BoldSync.',
    description: 'Your website is often the first conversation a customer has with your business. We design and build it directly: clear pages that explain what you do, a layout that works properly on phones, and an easy way for customers to reach you.',
    deliverables: ['Build a new website', 'Redesign an existing website', 'Mobile-friendly layout', 'Clear service pages', 'Easy customer contact (forms, WhatsApp, email links)', 'Launch, hosting setup, and support'],
    tone: 'blue',
  },
  {
    number: '02',
    title: 'Creative Direction',
    short: 'Graphic design and social media creative, produced directly by BoldSync. Photography and video with production partners.',
    description: 'We shape how your brand looks and sounds across every touchpoint. Our in-house team handles graphic design and social media creative directly; for photography and video, we direct the work and collaborate with production partners we trust.',
    deliverables: ['Graphic design', 'Social media creative', 'Art direction', 'Photography (with production partners)', 'Videography (with production partners)'],
    tone: 'peach',
  },
  {
    number: '03',
    title: 'Branding & Printing',
    short: 'Identity design handled in-house; print production delivered with trusted print partners.',
    description: 'We design the identity your business runs on: logo, colours, typography, and guidelines, all built in-house. For printing, we prepare press-ready files and manage production through trusted print partners.',
    deliverables: ['Logo & identity design', 'Brand guidelines', 'Business cards & stationery design', 'Packaging design', 'Print production (with print partners)'],
    tone: 'yellow',
  },
];

export const webOptions = [
  { title: 'Build a new website', description: 'For businesses without a site yet, or starting from scratch. We plan the pages, write the structure, design it, and launch it.' },
  { title: 'Redesign an existing website', description: 'For sites that look outdated, load slowly, or no longer reflect the business. We rebuild on a modern foundation without losing your content.' },
];

type WorkProject = {
  slug: string; title: string; category: string; description: string;
  image: string; mobileImage: string; brief: string; scope: string;
  built: string; group: PortfolioGroup | null; tone: string; videoUrl?: string;
};

export const selectedWork: WorkProject[] = [
  {
    slug: 'world-intermedia-network',
    title: 'World Intermedia Network',
    category: 'HR, corporate events & communications firm',
    description: 'A new website that presents the firm\u2019s services clearly and gives potential clients a simple way to start a conversation.',
    image: '/images/portfolio/win-desktop.webp', mobileImage: '',
    brief: 'Present the firm’s HR, corporate events and communications services on one website.',
    scope: 'Designed and developed a website that introduces the firm and organises its services for potential clients.',
    built: 'Website design and development',
    group: 'Websites' as PortfolioGroup | null,
    tone: 'peach',
  },
  {
    slug: 'mass-tech-ltd',
    title: 'MASS Tech Ltd',
    category: 'Construction company',
    description: 'A website built to showcase the company\u2019s projects and capabilities, and make contacting the team effortless.',
    image: '/images/portfolio/mass-tech-desktop.webp', mobileImage: '',
    brief: 'Give a construction company a website to present its services and project work.',
    scope: 'Designed and developed the company website, including pages for its construction services and projects.',
    built: 'Website design and development',
    group: 'Websites' as PortfolioGroup | null,
    tone: 'yellow',
  },
  {
    slug: "biuty-app", title: "BIUTY App: Book Beauty Appointments & Earn Rewards", category: "Product demo",
    description: "We created an app demo that shows how BIUTY customers can book, pay and earn loyalty points.",
    image: '/images/portfolio/biuty-app.webp', mobileImage: '', brief: '',
    scope: "We turned the app’s booking and rewards features into one short walkthrough. Viewers see how to choose a beauty service, book an appointment and pay in the app, then see what they earn for booking.",
    built: "App demo video", group: 'Photography & Video', tone: "blue",
    videoUrl: 'https://vimeo.com/1251797894',
  },
  {
    slug: "biuty-app-effortless-hair-braiding", title: "Biuty App: Effortless Hair Braiding", category: "Lifestyle promo",
    description: "We created a lifestyle promo that follows a customer from searching for a braider to getting her Butterfly Box Braids.",
    image: '/images/portfolio/deborah-workshop.webp', mobileImage: '', brief: '',
    scope: "We told the story through one customer’s experience: the difficulty of finding a stylist, the booking in the app, and the finished braids. Showing the result gives viewers a concrete reason to try the service.",
    built: "Lifestyle promo video", group: 'Photography & Video', tone: "peach",
    videoUrl: 'https://vimeo.com/1251791312',
  },
  {
    slug: "biuty-app-on-demand-booking", title: "BIUTY App: Book Beauty Appointments On-Demand", category: "Service demo",
    description: "We created a short video showing how to book a hair-braiding appointment through BIUTY from home.",
    image: '/images/portfolio/rusam-home-service.webp', mobileImage: '', brief: '',
    scope: "We focused the video on one task: booking a braiding session without leaving home. Viewers see the in-app booking flow, then where they can download BIUTY to try it themselves.",
    built: "Service demo video", group: 'Photography & Video', tone: "yellow",
    videoUrl: 'https://vimeo.com/1251791311',
  },
];

export const processSteps = [
  { step: 'Step 01', title: 'Discover', description: 'We learn about your business, your customers, and what your website needs to do. Together we agree on scope and what success looks like.' },
  { step: 'Step 02', title: 'Plan', description: 'We map the pages, structure the content, and set a realistic timeline and budget before any design begins.' },
  { step: 'Step 03', title: 'Design & Build', description: 'We design the layout and build the site in reviewable stages, so you see real progress early and often.' },
  { step: 'Step 04', title: 'Launch & Handover', description: 'We put the site live, connect your domain and email, and hand over everything you need to update it with confidence.' },
];

export const faqs = [
  { question: 'How much does a website cost?', answer: 'Every project is scoped individually. The price depends on the number of pages, the features you need, and whether it\u2019s a new build or a redesign. Request a quote and we\u2019ll reply within two business days to confirm your scope and next steps.' },
  { question: 'How long does a website take to build?', answer: 'Most business websites take between two and six weeks from kickoff to launch, depending on the scope and how quickly content and feedback are available.' },
  { question: 'Can you update my existing website?', answer: 'Yes. We redesign existing websites on modern foundations while keeping your domain, content, and search presence intact wherever possible.' },
  { question: 'Do you also handle branding, photography, and printing?', answer: 'We design brands, graphics, and social media creative directly in-house. For photography, video, and print runs, we direct the work and bring in trusted production partners so the final result matches the design.' },
  { question: 'Will my website work on phones?', answer: 'Yes. Every website we build is designed mobile-first, since most of your customers in Rwanda will visit from a phone.' },
];

export const stats = [
  { number: '3', label: 'Core disciplines', sub: 'Web, creative, branding' },
];

export const missionVision = {
  mission: 'To help ambitious brands look exceptional, connect deeply with their audiences, and grow faster through world-class creative work.',
  vision: 'To be Africa\u2019s most trusted creative partner, known for work that rivals any agency in the world.',
  established: '2024',
};

export const whoWeHelp = [
  { title: 'Startups & Tech Companies', description: 'Launch with a brand that investors remember and customers trust.' },
  { title: 'Established Businesses', description: 'Refresh your identity and digital presence to match how far you\u2019ve come.' },
  { title: 'Personal Brands & Creators', description: 'Stand out with creative direction that turns your audience into a community.' },
  { title: 'Events & Campaigns', description: 'Make every activation unforgettable with visuals that capture attention.' },
];

export const teamValues = [
  { title: 'Strategy first', description: 'Every creative decision starts with strategy. We understand your business, your audience, and your goals before a single pixel is placed.' },
  { title: 'Craft without compromise', description: 'We sweat the details others skip. From kerning to load times, we hold our work to a standard that shows in the final result.' },
  { title: 'Speed with substance', description: 'Fast doesn\u2019t mean cutting corners. We work in tight cycles so you see real work early, often, and in context.' },
  { title: 'Measurable impact', description: 'Beautiful work that doesn\u2019t move the needle is just decoration. We design and build with your business outcomes front and center.' },
];

export const clients = [
  { name: 'World Intermedia Network', url: '' },
  { name: 'MASS Tech Ltd', url: '' },
];

export const replyPromise = 'We’ll reply within two business days to confirm your scope and next steps.';
