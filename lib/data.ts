export const PROFILE = {
  name: 'Anurag Tiwari',
  realName: 'Anurag Tiwari',
  first: 'ANURAG',
  last: 'TIWARI',
  title: 'ANURAG',
  subtitle: 'TIWARI',
  role: 'Software Engineer · Cyber Security',
  summary:
    'Software Engineer with practical experience in Cyber Security, SOC, secure software development, incident response, vulnerability assessment and penetration testing. Builds secure applications with OutSystems and REST APIs.',
  email: 'tiwarianurag48048@gmail.com',
  phone: '+91 9798405761',
  location: 'Garhwa, Jharkhand, India',
  github: 'https://github.com/anuragtiwari48048-cmd',
  linkedin: 'https://www.linkedin.com/in/anurag-tiwari-99064324b',
  resume: '/resume.pdf',
};

export type ProfileId = 'recruiter' | 'developer' | 'hackathon' | 'browsing';
export const VIEWERS: { id: ProfileId; name: string; color: string; icon: 'eye' | 'kunai' | 'leaf' | 'shuriken'; line: string }[] = [
  { id: 'recruiter', name: 'Recruiter', color: '#e50914', icon: 'eye', line: 'Hiring a secure-minded software engineer? You picked the right show.' },
  { id: 'developer', name: 'Developer', color: '#2f6fed', icon: 'kunai', line: 'Fellow developer — secure SDLC, REST APIs and OutSystems, all in one place.' },
  { id: 'hackathon', name: 'Security Team', color: '#f5b301', icon: 'shuriken', line: 'Need an analyst who reads logs for fun? TryHackMe Top 1%.' },
  { id: 'browsing', name: 'Just Browsing', color: '#1db954', icon: 'leaf', line: 'Grab some popcorn. Scroll down to explore the journey.' },
];

// Captions shown while the hero image responds to scroll.
export const SUBTITLES: { from: number; to: number; text: string; sfx?: boolean }[] = [
  { from: 0.05, to: 0.22, text: 'Secure software, engineered.' },
  { from: 0.22, to: 0.38, text: 'Defended at every layer.' },
  { from: 0.38, to: 0.55, text: 'SOC operations and penetration testing.' },
  { from: 0.55, to: 0.72, text: 'OutSystems, REST APIs, Secure SDLC.' },
  { from: 0.72, to: 0.905, text: 'TryHackMe Top 1%. Certified.' },
];

export const STATS = [
  { value: 3, suffix: '', label: 'Roles' },
  { value: 3, suffix: '', label: 'Certifications' },
  { value: 2, suffix: '', label: 'Projects' },
  { value: 1, suffix: '%', label: 'TryHackMe Top' },
];

export const TOP10 = [
  { name: 'Python', genre: 'Language', hue: 48 },
  { name: 'Secure SDLC', genre: 'Core', hue: 0 },
  { name: 'OutSystems', genre: 'Platform', hue: 215 },
  { name: 'Incident Response', genre: 'Security', hue: 12 },
  { name: 'Burp Suite', genre: 'Pentest', hue: 30 },
  { name: 'Nmap', genre: 'Network', hue: 195 },
  { name: 'Wireshark', genre: 'Network', hue: 205 },
  { name: 'Splunk', genre: 'SIEM', hue: 140 },
  { name: 'Linux', genre: 'Platform', hue: 45 },
  { name: 'REST APIs', genre: 'Backend', hue: 120 },
];

export const SKILL_GENRES = [
  { name: 'Programming', items: ['Python', 'SQL', 'C', 'Socket Programming'] },
  { name: 'Cyber Security', items: ['SOC', 'Incident Response', 'Log Analysis', 'Vulnerability Assessment', 'Penetration Testing', 'Malware Analysis', 'Threat Detection', 'Network Security', 'Digital Forensics', 'Secure SDLC', 'Risk Assessment'] },
  { name: 'SIEM & Tools', items: ['Splunk', 'IBM QRadar', 'ArcSight', 'LogRhythm', 'Nmap', 'Burp Suite', 'Wireshark', 'Scapy', 'CIS-CAT'] },
  { name: 'Identity & Infra', items: ['Authentication', 'Authorization', 'PKI', 'Endpoint Security', 'Firewalls', 'WAF', 'Palo Alto', 'Check Point', 'Juniper'] },
  { name: 'Cloud & DevOps', items: ['Google Cloud', 'Cloud Security', 'REST API Integration'] },
  { name: 'Platforms & Analytics', items: ['OutSystems', 'Linux', 'Windows Server', 'ServiceNow', 'Git', 'Power BI', 'Data Visualization'] },
];

export const EPISODES = [
  {
    id: 'portscanner',
    ep: 1,
    name: 'Port Scanner for Network Vulnerability Detection',
    tagline: 'Multithreaded network reconnaissance and reporting.',
    still: '/photos/m1.webp',
    tint: '#e50914',
    rank: 'Security',
    url: '',
    desc: 'A multithreaded TCP port scanner that identifies open ports and active services for vulnerability assessment and security auditing, with scan reports that support reconnaissance, network security analysis and incident investigation.',
    genres: ['Security', 'Networking', '2025'],
    tech: ['Python', 'Socket Programming', 'Multithreading'],
  },
  {
    id: 'gesture',
    ep: 2,
    name: 'Hand Gesture-Based System Control',
    tagline: 'Real-time gesture recognition for touch-free control.',
    still: '/photos/m2.webp',
    tint: '#2f6fed',
    rank: 'Computer Vision',
    url: '',
    desc: 'A real-time computer vision application for touch-free system interaction, using optimized image processing and live gesture tracking to improve usability and performance.',
    genres: ['Computer Vision', 'Real-time', '2024'],
    tech: ['Python', 'OpenCV', 'MediaPipe'],
  },
];

export const AWARDS = [
  { laurel: 'TOP 1%', title: 'TryHackMe', sub: 'Global ranking' },
  { laurel: 'CERTIFIED', title: 'AppSec Practitioner', sub: 'CAP' },
  { laurel: 'CERTIFIED', title: 'Network Security Practitioner', sub: 'CNSP' },
];

export const CERTS = [
  { by: 'Certification', title: 'Certified AppSec Practitioner (CAP)', hue: 0 },
  { by: 'Certification', title: 'Certified Network Security Practitioner (CNSP)', hue: 205 },
  { by: 'TryHackMe', title: 'Top 1%', hue: 140 },
];

export const EXPERIENCE_SEASONS = [
  {
    label: 'Arc 01',
    name: 'Software Engineering',
    years: '2026 – Present',
    episodes: [
      {
        title: 'Software Engineer Trainee',
        where: 'Adrosonic · Pune · Jun 2026 – Present',
        note: 'Developing enterprise web applications on OutSystems with Secure SDLC, REST API integrations, authentication, authorization and vulnerability remediation.',
        still: '/photos/j6.webp',
      },
    ],
  },
  {
    label: 'Arc 02',
    name: 'Software Engineering Internship',
    years: '2025 – 2026',
    episodes: [
      {
        title: 'Software Engineer Intern',
        where: 'Adrosonic · Pune · Dec 2025 – Jun 2026',
        note: 'Built responsive enterprise applications, implemented workflows, integrated REST APIs and debugged security issues through log review and root cause analysis.',
        still: '/photos/j4.webp',
      },
    ],
  },
  {
    label: 'Arc 03',
    name: 'Cyber Security Internship',
    years: '2025',
    episodes: [
      {
        title: 'Cyber Security Intern',
        where: 'NullClass · Remote · Jun – Aug 2025',
        note: 'Vulnerability assessments with CIS-CAT, penetration testing with Nmap, Burp Suite, Wireshark and Scapy; log analysis, malware triage and incident documentation.',
        still: '/photos/j3.webp',
      },
    ],
  },
];

export const EDUCATION_SEASONS = [
  {
    label: 'Phase 01',
    name: 'Postgraduate Study',
    years: '2024 – 2026',
    episodes: [
      {
        title: 'Master of Computer Applications (MCA)',
        where: 'Birla Institute of Technology, Mesra, Ranchi',
        note: 'CGPA 7.495 · Advanced coursework in cyber security, secure software development, distributed systems, and enterprise cloud architectures.',
        still: '/photos/j2.webp',
      },
    ],
  },
  {
    label: 'Phase 02',
    name: 'Undergraduate Study',
    years: '2021 – 2024',
    episodes: [
      {
        title: 'Bachelor of Computer Applications (BCA)',
        where: 'Birla Institute of Technology, Mesra, Ranchi',
        note: 'Graduated with CGPA 8.63 · Comprehensive grounding in computer science, software engineering, algorithms, database systems, and network fundamentals.',
        still: '/photos/j1.webp',
      },
    ],
  },
  {
    label: 'Phase 03',
    name: 'Intermediate (12th)',
    years: '2020 – 2021',
    episodes: [
      {
        title: 'Higher Secondary / Intermediate (12th)',
        where: 'Government Inter College, Daltonganj, Palamu',
        note: 'Senior Secondary education with focus on Science & Mathematics, developing core problem-solving, quantitative analysis, and scientific foundations.',
        still: '/photos/j5.webp',
      },
    ],
  },
  {
    label: 'Phase 04',
    name: 'Matriculation (10th)',
    years: '2018 – 2019',
    episodes: [
      {
        title: 'Secondary School / Matriculation (10th)',
        where: 'Heritage International School, Chianki, Daltonganj',
        note: 'Completed matriculation with 84% · Built foundational academic excellence across core disciplines, mathematics, computer fundamentals, and science.',
        still: '/photos/j1.webp',
      },
    ],
  },
];

export const SEASONS = [...EDUCATION_SEASONS, ...EXPERIENCE_SEASONS];
