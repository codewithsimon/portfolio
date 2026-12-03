import type { ImageMetadata } from 'astro';

// Covers
import umbracoPoster from '../assets/events/umbraco-india-festival-2026/poster.webp';
import expertsLiveEu2024 from '../assets/events/Experts-Live-Europe-2024.jpeg';
import wowSummit2025 from '../assets/events/WOW-Summit Hong-Kong.jpg';
import msAiTour2024 from '../assets/events/Microsoft-AI-Tour.jpg';
import igniteSpeaking from '../assets/events/microsoft-ignite-2026/photos/05-lightning-talk-global-ai-chapter.jpg';

// Proof screenshots (archived copies of the official listings)
import igniteSpeaker from '../assets/events/microsoft-ignite-2026/proof-speaker-page.png';
import igniteSessions from '../assets/events/microsoft-ignite-2026/proof-sessions.png';
import ninjasAgenda from '../assets/events/workplace-ninjas-india-2026/proof-agenda.png';
import ninjasWebsite from '../assets/events/workplace-ninjas-india-2026/proof-website.png';
import umbracoLineup from '../assets/events/umbraco-india-festival-2026/proof-lineup.png';
import umbracoWebsite from '../assets/events/umbraco-india-festival-2026/proof-website.png';
import buildSpeaker from '../assets/events/microsoft-build-2026/proof-speaker-page.png';
import bangkokEvent from '../assets/events/agentcon-bangkok-2026/proof-event-page.png';
import bangkokSchedule from '../assets/events/agentcon-bangkok-2026/proof-schedule.png';
import istanbulEvent from '../assets/events/agentcon-istanbul-2026/proof-event-page.png';
import istanbulSchedule from '../assets/events/agentcon-istanbul-2026/proof-schedule.png';

// Event photos: drop images into src/assets/events/<slug>/photos/ and they show up automatically
const photoModules = import.meta.glob<ImageMetadata>(
  '../assets/events/*/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function photosFor(slug: string): ImageMetadata[] {
  return Object.entries(photoModules)
    .filter(([path]) => path.includes(`/events/${slug}/photos/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, img]) => img);
}

export interface Session {
  title: string;
  format?: string;
}

export interface Proof {
  image: ImageMetadata;
  caption: string;
}

export interface SpeakingEvent {
  slug: string;
  title: string;
  startDate: string; // ISO, used for sorting and upcoming/past split
  displayDate: string;
  location: string;
  cover?: ImageMetadata;
  description: string; // short card text
  about: string[];
  sessions: Session[];
  sessionSummary: string[];
  attendees?: string;
  highlights?: string[];
  quotes?: { text: string; author: string }[];
  videos?: { title: string; youtubeId?: string; linkedinUrn?: string }[];
  officialUrl?: string;
  blogUrl?: string; // replaces the detail page: cards link straight to the blog
  writeUpUrl?: string; // blog write-up linked from the detail page
  proofs: Proof[];
}

const CAPTURED = 'Captured on 15 Oct 2026';

const eventData: SpeakingEvent[] = [
  {
    slug: 'workplace-ninjas-india-2026',
    title: 'Workplace Ninjas India 2026',
    startDate: '2026-11-27',
    displayDate: 'November 27, 2026',
    location: 'New Delhi, India',
    description: 'Spoke in the AI, Copilot & Automation track at India\'s first flagship Microsoft Modern Workplace conference, with a live MCP demo on building secure AI agents.',
    about: [
      'Workplace Ninjas India is the Indian edition of the global Workplace Ninja community, a vendor-neutral, community-driven conference for the Microsoft Modern Workplace. The 2026 edition is the first flagship conference in the country.',
      'Over two days in New Delhi, 160+ IT professionals, architects and security leaders and 30+ Microsoft MVPs come together across tracks on Intune and endpoint management, Windows 365, security and Zero Trust, and AI, Copilot and automation.'
    ],
    sessions: [{ title: 'I Was Building AI Agents the Wrong Way. Secure AI Starts with MCP.' }],
    sessionSummary: [
      'Most of us started building AI agents by wiring tools straight into prompts, and it works until you have to secure it. In this session I share how I used to build agents, where that approach breaks down, and how the Model Context Protocol (MCP) gives agents a cleaner and safer way to reach tools and data.',
      'For an audience of IT pros and security leaders, the focus is on what secure-by-design agents look like in practice: clear boundaries between the model and the systems it touches, controlled access to tools, and patterns you can take back to your own organisation.',
      'Most of the session was a live demo in VS Code: a small Python MCP server exposing project tools, wired into an agent step by step, so the audience could see exactly where the security boundaries sit.'
    ],
    highlights: [
      'Spoke in the AI, Copilot & Automation track at India\'s first flagship Workplace Ninjas conference',
      'Live-coded an MCP server and showed how to give agents controlled, auditable access to tools',
      'Joined 30+ Microsoft MVPs and community speakers from India and around the world'
    ],
    writeUpUrl: '/blog/workplace-ninjas-india-2026',
    officialUrl: 'https://www.wpninjas-india.com/',
    proofs: [
      { image: ninjasAgenda, caption: `Session listing on the official agenda (wpninjas-india.com/agenda). ${CAPTURED}` },
      { image: ninjasWebsite, caption: `Official event website (wpninjas-india.com). ${CAPTURED}` }
    ]
  },
  {
    slug: 'microsoft-ignite-2026',
    title: 'Microsoft Ignite 2026',
    startDate: '2026-11-17',
    displayDate: 'November 17-20, 2026',
    location: 'San Francisco, USA',
    cover: igniteSpeaking,
    description: 'Co-led the hands-on lab "Building multi-agent systems. Lost in San Francisco" for 328 attendees, plus two lightning talks at Microsoft\'s flagship event.',
    about: [
      'Microsoft Ignite is Microsoft\'s flagship annual conference for business leaders, IT pros, developers and partners. It is where Microsoft lays out its AI and cloud roadmap, with keynotes, breakout sessions, hands-on labs and expert meetups.',
      'The 2026 edition takes place at the Moscone Center in San Francisco.'
    ],
    sessions: [
      { title: 'Building multi-agent systems. Lost in San Francisco', format: 'Hands-on Lab (LAB667)' },
      { title: 'Running a Global AI Chapter', format: 'Lightning Talk (LTG1434)' },
      { title: 'From Blog to Workshop', format: 'Lightning Talk (LTG1435)' },
      { title: 'Find Your Community booth', format: 'Booth Duty' }
    ],
    sessionSummary: [
      '"Building multi-agent systems. Lost in San Francisco" is a hands-on lab with a story: you are lost in San Francisco with a deadline to make it to Ignite, and you code an AI agent to get you there. Step by step, attendees used Foundry Agent Service, Foundry IQ and Foundry Tools to design an agent that reasons, acts and adapts in real time, integrating MCP tools to solve challenges along the way, and left with hands-on experience building and orchestrating production-ready agentic systems.',
      'I ran the workshop together with Henk Boelman, Anthony Bartolo, Kasam Shaikh, Mei Lin and Roelant Dieben. 328 people joined us in Room 3011 on Wednesday, November 18, and we spent the session at the desks helping attendees get their agents working.',
      'In "Running a Global AI Chapter" I share lessons from leading the Global AI Community: how to scale programming, how to support local chapter leaders, and how to create an inclusive experience across very different regions.',
      'In "From Blog to Workshop" I show how MVPs can take one strong idea and turn it into blog posts, talks, workshops, demos and community resources for different audiences and skill levels.',
      'Between sessions I did booth duty at the "Find Your Community" booth, helping attendees use the Community Finder to discover local tech communities near them and get involved.'
    ],
    attendees: '328',
    highlights: [
      '328 attendees joined the hands-on lab "Building multi-agent systems. Lost in San Francisco" (LAB667)',
      'Built AI agents with Foundry Agent Service, Foundry IQ, Foundry Tools and MCP',
      'Co-delivered with Henk Boelman, Anthony Bartolo, Kasam Shaikh, Mei Lin and Roelant Dieben',
      'Delivered two in-person lightning talks on the Agent Platform stage: "Running a Global AI Chapter" and "From Blog to Workshop"',
      'Booth duty at the "Find Your Community" booth, connecting attendees with local communities'
    ],
    videos: [
      { youtubeId: 'XT3N0W30bso', title: 'We Built AI Agents to Escape San Francisco | Microsoft Ignite' },
      { linkedinUrn: 'urn:li:ugcPost:7527497026469777408', title: 'My Microsoft Ignite 2026 video on LinkedIn' }
    ],
    writeUpUrl: '/blog/microsoft-ignite-2026',
    officialUrl: 'https://ignite.microsoft.com/en-US/speakers/177730559163ignite27-1790687289230001DT1B?source=/speakers',
    proofs: [
      { image: igniteSpeaker, caption: `Speaker profile and sessions on ignite.microsoft.com. ${CAPTURED}` },
      { image: igniteSessions, caption: 'Lightning talks LTG1434 and LTG1435 in the official session catalog (ignite.microsoft.com). Captured on 3 Dec 2026' }
    ]
  },
  {
    slug: 'umbraco-india-festival-2026',
    title: 'Umbraco India Festival 2026',
    startDate: '2026-08-29',
    displayDate: 'August 29, 2026',
    location: 'Kochi, India',
    cover: umbracoPoster,
    description: 'Featured session at India\'s first dedicated Umbraco community festival: "I Was Building AI Agents The Wrong Way. Here\'s What MCP Changed."',
    about: [
      'Umbraco India Festival 2026 was India\'s first dedicated Umbraco community event: two days of talks, deep dives and real conversations in Kochi, Kerala, for developers, content professionals and technology leaders who build with Umbraco and .NET.',
      'It was organised by the Umbraco India User Group (UIUG), a volunteer-run community of MVPs and contributors, with Umbraco HQ as title sponsor. It took place at the Lulu IT Twin Towers in Kochi\'s Smart City.'
    ],
    sessions: [{ title: 'I Was Building AI Agents The Wrong Way. Here\'s What MCP Changed.', format: 'Featured Session' }],
    sessionSummary: [
      'My session was featured as a highlight of the 2026 line-up. I walked through how I used to build AI agents, with hand-wired tool calls and one-off integrations, and why that approach did not scale.',
      'I then showed how the Model Context Protocol (MCP) changed the way I build: a standard way for agents to discover and use tools and data, which makes them easier to extend, test and secure. It was a natural fit for a CMS audience thinking about how AI agents will work with their content platforms.'
    ],
    officialUrl: 'https://www.umbracofestival.in/',
    proofs: [
      { image: umbracoLineup, caption: `Featured as the highlight session in the 2026 line-up (umbracofestival.in). ${CAPTURED}` },
      { image: umbracoWebsite, caption: `Official festival website (umbracofestival.in). ${CAPTURED}` }
    ]
  },
  {
    slug: 'microsoft-build-2026',
    title: 'Microsoft Build 2026',
    startDate: '2026-06-02',
    displayDate: 'June 2-3, 2026',
    location: 'San Francisco, USA',
    description: 'Demo sessions and a table talk at Microsoft Build on the story of the Global AI Community, becoming an MVP, and building impact through developer communities.',
    about: [
      'Microsoft Build is Microsoft\'s flagship annual developer conference, where the latest in AI, developer tools and cloud platforms is announced and demoed.',
      'In 2026 the in-person event was held in San Francisco, with sessions streamed and recorded for developers around the world.'
    ],
    sessions: [
      { title: 'The story of the Global AI Community that spans every continent', format: 'Demo' },
      { title: 'So you want to become an MVP?', format: 'Demo' },
      { title: 'Building Impact Through Developer Communities', format: 'Demo' },
      { title: 'Global AI Community: Connect, Learn & Share Worldwide', format: 'Table Talk' }
    ],
    sessionSummary: [
      'With Roelant Dieben, I told the story of the Global AI Community: how a few people passionate about AI grew a worldwide movement of thousands of members, hundreds of events and chapter leads on every continent, all free and all volunteer-run.',
      'I also joined community leaders from Microsoft and the MVP program on stage to talk about what it takes to become a Microsoft MVP and how to build and grow tech communities. I hosted an in-person table talk where attendees could meet the Global AI Community, share ideas and find ways to get involved.'
    ],
    officialUrl: 'https://build.microsoft.com/en-US/speakers/1768245294609build26-1774323608465001D4tS?source=/speakers',
    proofs: [
      { image: buildSpeaker, caption: `Speaker profile and sessions on build.microsoft.com. ${CAPTURED}` }
    ]
  },
  {
    slug: 'agentcon-bangkok-2026',
    title: 'AgentCon Bangkok',
    startDate: '2026-02-21',
    displayDate: 'February 21, 2026',
    location: 'Bangkok, Thailand',
    description: 'Speaking on "Building Tool-Driven AI with Claude and MCP" at the Bangkok stop of the AI Agents World Tour.',
    about: [
      'AgentCon is the AI Agents World Tour, a global series of one-day developer conferences run by the Global AI Community. Each one is dedicated to designing, deploying and integrating AI agents.',
      'The Bangkok edition was organised by Global AI Bangkok at the K+ Building. It brought together engineers, researchers and builders from across Thailand and the region for deep-dive talks, workshops and live demos.'
    ],
    sessions: [{ title: 'Building Tool-Driven AI with Claude and MCP' }],
    sessionSummary: [
      'I showed how to build AI that does real work by giving models tools. Using Claude and the Model Context Protocol (MCP), I walked through connecting an agent to external tools and data, and the design decisions that make tool-driven AI reliable rather than fragile.'
    ],
    officialUrl: 'https://globalai.community/e/om8r2m4v',
    proofs: [
      { image: bangkokSchedule, caption: `Session in the official schedule (globalai.community). ${CAPTURED}` },
      { image: bangkokEvent, caption: `Official event page with the speaker line-up (globalai.community). ${CAPTURED}` }
    ]
  },
  {
    slug: 'agentcon-istanbul-2026',
    title: 'AgentCon Istanbul',
    startDate: '2026-02-07',
    displayDate: 'February 7, 2026',
    location: 'Istanbul, Turkey',
    description: 'Speaking on "Model Context Protocol in Practice: Building and Using MCP Servers" at the Istanbul stop of the AI Agents World Tour.',
    about: [
      'AgentCon is the AI Agents World Tour, a global series of one-day developer conferences run by the Global AI Community and dedicated to building with AI agents.',
      'The Istanbul edition was organised by Global AI Istanbul at the Nişantaşı University NeoTech Campus. Speakers came from Microsoft, Google, IBM, Huawei and the MVP community.'
    ],
    sessions: [{ title: 'Model Context Protocol in Practice: Building and Using MCP Servers' }],
    sessionSummary: [
      'A hands-on look at the Model Context Protocol. I covered what MCP is, how to build your own MCP server, and how to plug existing MCP servers into your agents, so they can use tools and data through one standard interface instead of custom integrations.'
    ],
    officialUrl: 'https://globalai.community/e/3vsti80b',
    proofs: [
      { image: istanbulSchedule, caption: `Session in the official schedule (globalai.community). ${CAPTURED}` },
      { image: istanbulEvent, caption: `Official event page with the speaker line-up (globalai.community). ${CAPTURED}` }
    ]
  },
  {
    slug: 'wow-summit-hong-kong-2025',
    title: 'WOW Summit Hong Kong',
    startDate: '2025-09-09',
    displayDate: 'September 9, 2025',
    location: 'Hong Kong',
    cover: wowSummit2025,
    description: 'I spoke at WOW Summit Hong Kong 2025, sharing strategies for building cost-effective generative AI workflows on Azure AI Foundry.',
    about: [],
    sessions: [{ title: 'Cost-Effective Generative AI: Optimizing Workflows on Azure AI Foundry' }],
    sessionSummary: [],
    blogUrl: '/blog/wow-summit-hongkong-2025',
    proofs: []
  },
  {
    slug: 'experts-live-europe-2024',
    title: 'Experts Live Europe 2024',
    startDate: '2024-09-23',
    displayDate: 'September 23-25, 2024',
    location: 'Budapest, Hungary',
    cover: expertsLiveEu2024,
    description: 'I joined a panel at Experts Live Europe 2024 in Budapest to discuss the future of AI in the enterprise and how Azure AI Foundry is shaping that journey.',
    about: [],
    sessions: [{ title: 'The future of AI in the enterprise', format: 'Panel' }],
    sessionSummary: [],
    blogUrl: '/blog/on-stage-at-experts-live-europe',
    proofs: []
  },
  {
    slug: 'microsoft-ai-tour-2024',
    title: 'Microsoft AI Tour',
    startDate: '2024-02-08',
    displayDate: 'February 8, 2024',
    location: 'Bengaluru, India',
    cover: msAiTour2024,
    description: 'Featured speaker on enterprise architecture and strategic technology adoption at Microsoft\'s flagship conference.',
    about: [
      'The Microsoft AI Tour is a global series of free, one-day events where Microsoft and its community show how organisations can put AI to work, with keynotes, breakout sessions and hands-on workshops.'
    ],
    sessions: [{ title: 'Enterprise architecture and strategic technology adoption', format: 'Featured Speaker' }],
    sessionSummary: [
      'Featured speaker on enterprise architecture and strategic technology adoption.'
    ],
    proofs: []
  }
];

export const events: SpeakingEvent[] = eventData
  .map(e => ({ ...e, photos: photosFor(e.slug) }))
  .sort((a, b) => b.startDate.localeCompare(a.startDate));

export type EventWithPhotos = (typeof events)[number];

/** Image shown on cards and in the hero: explicit cover → first photo → first proof screenshot. */
export function coverFor(e: EventWithPhotos): ImageMetadata | undefined {
  return e.cover ?? e.photos[0] ?? e.proofs[0]?.image;
}

/** Where a card links: a blog write-up if one exists, otherwise the event's detail page. */
export function linkFor(e: SpeakingEvent): string {
  return e.blogUrl ?? `/events/${e.slug}`;
}

const today = new Date().toISOString().slice(0, 10);

export const upcomingEvents = events.filter(e => e.startDate >= today).reverse(); // soonest first
export const pastEvents = events.filter(e => e.startDate < today); // newest first

export function eventBySlug(slug: string) {
  return events.find(e => e.slug === slug);
}
