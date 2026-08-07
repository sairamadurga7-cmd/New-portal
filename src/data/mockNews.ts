import { NewsArticle } from '../types';

export const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Breakthrough Fusion Reactor Achieves Net Power Gain for 48 Hours',
    summary: 'International physics team maintains stable plasma reaction, marking a historic milestone toward commercial clean energy.',
    content: `In a landmark achievement for clean energy technology, scientists at the Global Energy Research Facility have successfully maintained a nuclear fusion reaction producing net positive energy for 48 consecutive hours. 

The reactor utilized advanced high-temperature superconducting magnets and AI-driven plasma confinement algorithms to stabilize the ultra-hot plasma at over 150 million degrees Celsius.

"This is the moment fusion transitions from theoretical physics to practical engineering," stated Dr. Elena Vance, lead research engineer on the project. "We produced 3.2 times more energy than was injected into the reactor core, maintaining steady output throughout the two-day burn test."

Industry experts project that pilot fusion power stations could begin feeding clean electricity into regional grids within the next decade. Major energy conglomerates have already announced multi-billion-dollar infrastructure investments in response to today's news.`,
    category: 'Science',
    source: 'Nature Energy World',
    author: 'David Sterling',
    publishedAt: '2026-08-06T07:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80',
    readTime: '4 min read',
    trending: true,
    breaking: true,
    sentiment: 'Positive',
    sentimentScore: 94,
    sentimentReason: 'Reports a major technological milestone toward unlimited clean energy and sustainable future infrastructure.',
    tags: ['Fusion Energy', 'Physics', 'Clean Tech', 'Innovation']
  },
  {
    id: 'news-2',
    title: 'Global Tech Summit Unveils Next-Generation On-Device Quantum Processors',
    summary: 'Silicon giants debut compact quantum chips capable of executing million-qubit simulations without sub-zero cooling.',
    content: `At the Annual Silicon Valley Tech Summit, leading semiconductor consortiums showcased revolutionary quantum microprocessors that operate at room temperature. 

These ultra-dense chips integrate topological qubits built on diamond nitrogen-vacancy centers, allowing them to perform complex encryption, molecular modeling, and real-time optimization directly inside handheld devices.

"By eliminating the requirement for bulky cryogenic dilution refrigerators, we are democratizing quantum computing," explained Chief Architect Marcus Thorne. "Tasks that previously required supercomputer clusters can now run locally in fractions of a second with zero network latency."

The advancement is expected to revolutionize personalized medical discovery, financial risk modeling, and autonomous navigation safety systems.`,
    category: 'Technology',
    source: 'TechPulse Daily',
    author: 'Sarah Chen',
    publishedAt: '2026-08-06T06:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    readTime: '3 min read',
    trending: true,
    breaking: false,
    sentiment: 'Positive',
    sentimentScore: 89,
    sentimentReason: 'Highlights major technical progress that expands computing capabilities and accessibility across key industries.',
    tags: ['Quantum', 'Hardware', 'Silicon', 'Tech']
  },
  {
    id: 'news-3',
    title: 'Global Central Banks Announce Unified Digital Currency Settlement Standard',
    summary: 'Financial leaders establish cross-border framework reducing international trade transaction fees by 80%.',
    content: `Central banking representatives from over 40 nations signed the Zurich Protocol today, establishing an interconnected clearing system for sovereign digital currencies.

The agreement introduces instant cross-border settlement with cryptographic verification, drastically undercutting traditional wire transfer delays and fees. Under the new standard, international merchant payments will settle in under three seconds with minimal transaction overhead.

Economists predict the move will accelerate international commerce among small and medium-sized enterprises (SMEs) while reducing systemic exchange rate volatility.

"This framework modernizes international finance for the digital age while ensuring rigorous compliance and security standards," said European Monetary Union Chairwoman Clara Meyer.`,
    category: 'Business',
    source: 'Financial Times Global',
    author: 'Robert Hayes',
    publishedAt: '2026-08-06T05:45:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    readTime: '5 min read',
    trending: true,
    breaking: false,
    sentiment: 'Positive',
    sentimentScore: 82,
    sentimentReason: 'Positive economic agreement lowering friction in international trade and helping global businesses.',
    tags: ['Finance', 'Economy', 'Central Banking', 'Trade']
  },
  {
    id: 'news-4',
    title: 'World Health Organization Approves Universal Seasonal Flu & Respiratory Vaccine',
    summary: 'Single-dose mRNA immunization offers multi-strain defense against influenza, RSV, and emerging coronaviruses.',
    content: `The World Health Organization has officially granted global authorization for a groundbreaking multi-antigen mRNA vaccine candidate.

In multi-center clinical trials spanning 120,000 participants worldwide, the unified immunization demonstrated 96% efficacy against severe illness across 14 distinct viral strains.

Health ministers hailed the approval as a transformative leap for preventive healthcare, simplifying seasonal immunization campaigns into a single autumn shot. Public health agencies are preparing universal distribution networks ahead of the upcoming winter season.

Dr. Amara Okafor, Director of Universal Health Security, noted: "A single comprehensive shot reduces logistics costs by billions while ensuring baseline protection for vulnerable populations globally."`,
    category: 'Health',
    source: 'Global Health Review',
    author: 'Dr. Michael Vance',
    publishedAt: '2026-08-06T04:20:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    readTime: '4 min read',
    trending: false,
    breaking: false,
    sentiment: 'Positive',
    sentimentScore: 92,
    sentimentReason: 'Life-saving medical breakthrough simplifying healthcare and significantly enhancing global public wellness.',
    tags: ['Health', 'Vaccine', 'WHO', 'Medicine']
  },
  {
    id: 'news-5',
    title: 'Historic Lunar Outpost Welcomes First Permanent Commercial Research Crew',
    summary: 'Four international scientists dock at the Artemis Horizon Station, beginning permanent human presence on the Moon.',
    content: `Humanity marked a major milestone in deep space exploration today as the crew of the Space Transport Orion docked smoothly with Artemis Horizon Station in lunar orbit.

The crew includes two planetary geologists, an astrobiologist, and a robotic infrastructure expert. Over their six-month residency, they will construct automated ice-mining facilities at the lunar South Pole and conduct low-gravity manufacturing experiments.

Live video streams showed crew members entering the station\'s observation module, displaying lunar soil samples gathered during approach maneuvers.

"This is no longer a short visit to the Moon; we are establishing a permanent foundation for interstellar exploration," remarked Mission Operations Director James Miller.`,
    category: 'World',
    source: 'Astro Science Today',
    author: 'Elena Rostova',
    publishedAt: '2026-08-06T03:10:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    readTime: '5 min read',
    trending: true,
    breaking: true,
    sentiment: 'Positive',
    sentimentScore: 91,
    sentimentReason: 'Historical milestone in peaceful space exploration and scientific discovery.',
    tags: ['Space', 'Moon', 'Artemis', 'Science']
  },
  {
    id: 'news-6',
    title: 'Underdog FC Secures Thrilling Champions Cup Victory in Extra Time',
    summary: 'A dramatic 118th-minute bicycle kick completes an unexpected comeback win against defending champions.',
    content: `In one of the most remarkable finals in modern sports history, Underdog FC rallied from two goals down to claim the European Champions Cup with a breathless 3-2 victory.

Trailing until the 82nd minute, team captain Mateo Silva sparked the turnaround with a curling free-kick before setup play led to an equalizer deep into injury time.

During extra time, 19-year-old substitute striker Lucas Rivera acrobatically met a cross with an unbelievable bicycle kick that struck the underside of the crossbar and bounced over the line.

"We never lost faith in our system or in each other," Silva beamed during emotional post-match interviews. Over 80,000 fans erupted in celebrations that lasted long into the night.`,
    category: 'Sports',
    source: 'Global Sport Journal',
    author: 'Marco Bellini',
    publishedAt: '2026-08-05T22:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    readTime: '3 min read',
    trending: false,
    breaking: false,
    sentiment: 'Positive',
    sentimentScore: 88,
    sentimentReason: 'Inspiring sports victory demonstrating perseverance and team spirit.',
    tags: ['Football', 'Sports', 'Champions Cup', 'Victory']
  },
  {
    id: 'news-7',
    title: 'Indie Film Spectacle "Echoes of Silence" Sweep International Film Festival Awards',
    summary: 'Atmospheric sci-fi drama wins Best Picture, Best Director, and Best Screenplay in record-breaking jury vote.',
    content: `Director Maya Lin\'s low-budget masterpiece "Echoes of Silence" swept top honors at the Venice World Cinema Festival last night, capturing six major awards including the prestigious Golden Lion.

Filmed entirely on location in remote Nordic fjords using natural ambient lighting, the film explores non-verbal communication between isolated researchers and sentient oceanic life forms.

Critics praised the film\'s hypnotic score and breathtaking cinematography, calling it a poetic masterpiece that restores cinematic wonder.

"We created this project with total creative freedom and minimal studio interference," Lin reflected during her acceptance speech. The film is set for global theatrical release next month.`,
    category: 'Entertainment',
    source: 'CineWorld Magazine',
    author: 'Chloe Bennett',
    publishedAt: '2026-08-05T20:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    readTime: '3 min read',
    trending: false,
    breaking: false,
    sentiment: 'Positive',
    sentimentScore: 85,
    sentimentReason: 'Celebrates artistic achievement and independent filmmaking excellence.',
    tags: ['Cinema', 'Entertainment', 'Film Festival', 'Awards']
  },
  {
    id: 'news-8',
    title: 'Severe Coastal Heatwave Prompts Emergency Water Conservation Protocols',
    summary: 'Record-breaking summer temperatures strain regional power grids and freshwater reservoirs in Western Europe.',
    content: `Meteorological agencies across Western Europe have issued Level 4 extreme heat warnings as temperatures surged past 42°C for the fourth consecutive day.

The prolonged heatwave has placed heavy demand on energy infrastructure due to air conditioning loads, leading authorities to enact temporary industrial power throttling and emergency water usage limits.

Emergency response teams are setting up shaded cooling centers in major urban plazas while advising residents to limit outdoor strenuous activity during peak daylight hours.

Climate scientists emphasize that atmospheric pressure anomalies are trapping hot air masses, underscoring the urgent need for enhanced urban green space and heat-resilient building design.`,
    category: 'Top News',
    source: 'Euro News Network',
    author: 'Jean-Pierre Laurent',
    publishedAt: '2026-08-05T18:40:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1504386106331-3e4e71712b38?auto=format&fit=crop&w=1200&q=80',
    readTime: '4 min read',
    trending: true,
    breaking: false,
    sentiment: 'Negative',
    sentimentScore: 28,
    sentimentReason: 'Reports heatwave hazards, power grid strains, and environmental emergency measures.',
    tags: ['Weather', 'Climate', 'Europe', 'Top News']
  },
  {
    id: 'news-9',
    title: 'Global Supply Chain Bottlenecks Ease as Automated Port Systems Reach Peak Efficiency',
    summary: 'Container shipping throughput surges 35% after autonomous crane and scheduling upgrades in key Asian ports.',
    content: `Port operations in Shanghai, Singapore, and Busan reported record-low container turnaround times today following the full deployment of AI-coordinated logistics networks.

The synchronized systems automate freight sorting, customs clearance documentation, and inland rail dispatch, reducing average vessel port stays from 48 hours to just 14 hours.

Freight rates across transatlantic and transpacific routes have stabilized to pre-crisis levels, providing welcome cost relief for global retailers and electronics manufacturers.

"Automated container logistics has resolved years of structural friction, ensuring robust supply flows as peak holiday shipping season approaches," reported logistics analyst Kenneth Wu.`,
    category: 'Business',
    source: 'Global Logistics Digest',
    author: 'Kenneth Wu',
    publishedAt: '2026-08-05T16:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    readTime: '4 min read',
    trending: false,
    breaking: false,
    sentiment: 'Positive',
    sentimentScore: 86,
    sentimentReason: 'Positive economic news showing supply chain recovery and reduced shipping costs.',
    tags: ['Supply Chain', 'Business', 'Logistics', 'Automation']
  },
  {
    id: 'news-10',
    title: 'Deep Ocean Survey Discovers Hundreds of New Bioluminescent Species in Pacific Trench',
    summary: 'Autonomous deep-sea submersible explores Mariana Trench depths, capturing high-resolution video of uncharted marine fauna.',
    content: `An international oceanographic expedition utilizing deep-diving robotic probes has cataloged over 240 previously unknown deep-sea organisms living at depths exceeding 8,000 meters.

Among the notable discoveries are delicate translucent jellyfish that emit rhythmic pulses of emerald light, and specialized benthic crustaceans capable of synthesizing nutrients from thermal mineral vents without sunlight.

Researchers note that studying these organisms\' unique metabolic pathways could yield novel biochemical compounds for medical therapeutics and bio-inspired optics.

"The abyssal zone remains one of the least explored frontiers on Earth. Every descent reveals complex ecosystems surviving in conditions once thought impossible," stated Chief Oceanographer Dr. Lars Lindqvist.`,
    category: 'Science',
    source: 'Ocean Discovery Magazine',
    author: 'Dr. Lars Lindqvist',
    publishedAt: '2026-08-05T14:10:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    readTime: '4 min read',
    trending: false,
    breaking: false,
    sentiment: 'Positive',
    sentimentScore: 90,
    sentimentReason: 'Exciting scientific discovery unveiling nature\'s biodiversity and biological potential.',
    tags: ['Ocean', 'Marine Biology', 'Science', 'Discovery']
  }
];
