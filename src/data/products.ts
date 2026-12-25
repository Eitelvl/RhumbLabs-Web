import {
  AudioLines, Award, BookOpen, Calculator, ChartNoAxesCombined, ClipboardCheck, ClipboardList,
  Compass, ContactRound, FileText, Flame, Gamepad2, Grid3X3, House, IdCard, ListChecks, Lock, Map, MessageCircle, Mic, Mountain, Nfc,
  Plane, QrCode, ScanLine, Target, Trophy, WifiOff, Zap, type LucideIcon,
} from 'lucide-react';

export type Screenshot = { light: string; dark?: string; alt: string };
export type ScreenshotGallery = [Screenshot, Screenshot, ...Screenshot[]];
type Feature = { icon: LucideIcon; title: string; description: string };
type PhonePreview = [Screenshot, Screenshot, Screenshot];

type ProductPreviews =
  | { device: 'phone'; preview: PhonePreview; spotlightPreview?: PhonePreview }
  | {
      device: 'window';
      preview: [Screenshot, ...Screenshot[]];
      spotlightPreview: [Screenshot, Screenshot];
    };

export type Product = {
  name: string;
  route: '/rhumbnav' | '/pogo' | '/aris' | '/rhumbid' | '/capta' | '/quadron';
  cardTheme?: 'light' | 'dark';
  terms?: boolean;
  category: string;
  icon: string;
  spotlightArtwork: {
    color: string;
    primary: LucideIcon;
    top: LucideIcon;
    bottom: LucideIcon;
    end: LucideIcon;
  };
  summary: string;
  tagline: string;
  overview: string;
  highlights: string[];
  action: string;
  headline: string;
  description: string;
  features: Feature[];
  gallery: ScreenshotGallery;
} & ProductPreviews;

const rhumbNavScreenshots: ScreenshotGallery = [
  { light: '/images/rhumbnav/screenshots/01-santiago-aeronautical-map-v2-light.webp', dark: '/images/rhumbnav/screenshots/01-santiago-aeronautical-map-v2-dark.webp', alt: 'Santiago aeronautical map' },
  { light: '/images/rhumbnav/screenshots/02-scel-weather-v2-light.webp', dark: '/images/rhumbnav/screenshots/02-scel-weather-v2-dark.webp', alt: 'SCEL airport weather' },
  { light: '/images/rhumbnav/screenshots/03-scel-airport-info-v2-light.webp', dark: '/images/rhumbnav/screenshots/03-scel-airport-info-v2-dark.webp', alt: 'SCEL airport information' },
  { light: '/images/rhumbnav/screenshots/04-aircraft-checklists-v2-light.webp', dark: '/images/rhumbnav/screenshots/04-aircraft-checklists-v2-dark.webp', alt: 'Aircraft checklists' },
  { light: '/images/rhumbnav/screenshots/05-sctb-navigation-log-v2-light.webp', dark: '/images/rhumbnav/screenshots/05-sctb-navigation-log-v2-dark.webp', alt: 'SCTB navigation log' },
  { light: '/images/rhumbnav/screenshots/06-valparaiso-santiago-route-v2-light.webp', dark: '/images/rhumbnav/screenshots/06-valparaiso-santiago-route-v2-dark.webp', alt: 'Valparaíso–Santiago route map' },
  { light: '/images/rhumbnav/screenshots/07-e6b-flight-computer-v2-light.webp', dark: '/images/rhumbnav/screenshots/07-e6b-flight-computer-v2-dark.webp', alt: 'E6B flight computer' },
  { light: '/images/rhumbnav/screenshots/08-holding-pattern-v2-light.webp', dark: '/images/rhumbnav/screenshots/08-holding-pattern-v2-dark.webp', alt: 'Holding pattern' },
  { light: '/images/rhumbnav/screenshots/09-licenses-and-ratings-v2-light.webp', dark: '/images/rhumbnav/screenshots/09-licenses-and-ratings-v2-dark.webp', alt: 'Licenses and ratings' },
  { light: '/images/rhumbnav/screenshots/10-flight-logbook-v2-light.webp', dark: '/images/rhumbnav/screenshots/10-flight-logbook-v2-dark.webp', alt: 'Flight logbook' },
  { light: '/images/rhumbnav/screenshots/11-flight-list-v2-light.webp', dark: '/images/rhumbnav/screenshots/11-flight-list-v2-dark.webp', alt: 'Flight list' },
  { light: '/images/rhumbnav/screenshots/12-weight-and-balance-load-v2-light.webp', dark: '/images/rhumbnav/screenshots/12-weight-and-balance-load-v2-dark.webp', alt: 'Weight and balance load details' },
  { light: '/images/rhumbnav/screenshots/13-weight-and-balance-cg-envelope-v2-light.webp', dark: '/images/rhumbnav/screenshots/13-weight-and-balance-cg-envelope-v2-dark.webp', alt: 'Weight and balance CG envelope' },
];

export const rhumbNav: Product = {
  name: 'RhumbNav',
  route: '/rhumbnav',
  device: 'phone',
  category: 'Aviation',
  icon: '/images/rhumbnav-app-icon.png',
  spotlightArtwork: {
    color: '#235eaa', primary: Plane, top: Compass, bottom: Calculator, end: BookOpen,
  },
  summary: 'Flight planning, VFR navigation, and a digital logbook.',
  tagline: 'Aviation precision in your pocket.',
  overview: 'The all-in-one flight planning, navigation, and logbook platform designed exclusively for modern pilots. Beautifully complex, incredibly simple to use.',
  highlights: ['Complete VFR Navigation', 'Digital Logbook & Pilot Credentials', 'Real-time Weather & Airport Info', 'Advanced E6B Flight Computer'],
  action: 'Discover RhumbNav',
  headline: 'Plan and navigate with clarity.',
  description: 'RhumbNav is a new light EFB shaped by real flight experience, bringing flight planning, navigation, and in-flight awareness into one seamless experience.',
  preview: [rhumbNavScreenshots[0], rhumbNavScreenshots[6], rhumbNavScreenshots[8]],
  spotlightPreview: [rhumbNavScreenshots[5], rhumbNavScreenshots[6], rhumbNavScreenshots[8]],
  gallery: rhumbNavScreenshots,
  features: [
    {
      icon: Map,
      title: 'Built for confident flying',
      description: 'Purpose-built VFR navigation for pilots who value clarity in the cockpit. Plan smarter, stay oriented, and fly with greater confidence. All your credentials and documents seamlessly integrated.',
    },
    {
      icon: BookOpen,
      title: 'A better logbook',
      description: 'A smarter way to track your flying life. Keep flight time, landings, approaches, and records organized in a logbook built for modern aviation.',
    },
    {
      icon: Calculator,
      title: 'Precision calculation',
      description: 'Flight calculations made faster, cleaner, and easier. From wind correction to fuel planning, RhumbNav gives you the numbers that matter—without the clutter.',
    },
    {
      icon: IdCard,
      title: 'Licenses and certificates, simplified',
      description: 'Carry your pilot licenses, medical certificates, and official documents directly on your device. Easily track expiration dates and always stay compliant, wherever you fly.',
    },
  ],
};

const pogoScreenshots: ScreenshotGallery = [
  { light: '/images/pogo/screenshots/01-summary-news-v5-light.webp', dark: '/images/pogo/screenshots/01-summary-news-v5-dark.webp', alt: 'Summary' },
  { light: '/images/pogo/screenshots/02-history-v4-light.webp', dark: '/images/pogo/screenshots/02-history-v4-dark.webp', alt: 'Session history' },
  { light: '/images/pogo/screenshots/11-active-session-v4-light.webp', dark: '/images/pogo/screenshots/11-active-session-v4-dark.webp', alt: 'Active session' },
  { light: '/images/pogo/screenshots/04-activity-month-v4-light.webp', dark: '/images/pogo/screenshots/04-activity-month-v4-dark.webp', alt: 'Monthly activity' },
  { light: '/images/pogo/screenshots/05-gyms-v4-light.webp', dark: '/images/pogo/screenshots/05-gyms-v4-dark.webp', alt: 'Gyms' },
  { light: '/images/pogo/screenshots/06-gym-detail-v3-light.webp', dark: '/images/pogo/screenshots/06-gym-detail-v3-dark.webp', alt: 'Gym details' },
  { light: '/images/pogo/screenshots/07-session-detail-v3-light.webp', dark: '/images/pogo/screenshots/07-session-detail-v3-dark.webp', alt: 'Session details' },
  { light: '/images/pogo/screenshots/08-profile-v4-light.webp', dark: '/images/pogo/screenshots/08-profile-v4-dark.webp', alt: 'Profile' },
  { light: '/images/pogo/screenshots/09-profile-progress-v4-light.webp', dark: '/images/pogo/screenshots/09-profile-progress-v4-dark.webp', alt: 'Profile progress' },
  { light: '/images/pogo/screenshots/10-achievements-v3-light.webp', dark: '/images/pogo/screenshots/10-achievements-v3-dark.webp', alt: 'Achievements' },
];

export const pogo: Product = {
  name: 'Pogo',
  route: '/pogo',
  device: 'phone',
  category: 'Climbing',
  icon: '/images/pogo-app-icon.png',
  spotlightArtwork: {
    color: '#762ec7', primary: Mountain, top: Target, bottom: ChartNoAxesCombined, end: Trophy,
  },
  summary: 'Log your bouldering sessions and track your progress.',
  tagline: 'Climb higher, track smarter.',
  overview: 'Log your bouldering sessions, visualize your progress over time, and stay motivated. Built specifically for the climbing community.',
  highlights: ['Track Grades', 'Performance Analytics', 'Unlock Achievements', 'Session Logging'],
  action: 'Explore Pogo',
  headline: 'Every session counts.',
  description: 'Designed exclusively for the climbing community. Log your sessions, analyze your progress, and stay motivated with a digital companion built for the wall.',
  preview: [pogoScreenshots[0], pogoScreenshots[6], pogoScreenshots[2]],
  gallery: pogoScreenshots,
  features: [
    {
      icon: ClipboardList,
      title: 'Log every session',
      description: 'Log your bouldering sessions, attempts, completed problems, grades, climbing time, and personal notes. Pogo keeps your history organized to make your progression tangible.',
    },
    {
      icon: ChartNoAxesCombined,
      title: 'Clear Progression',
      description: 'Turn your data into powerful, visual graphs. Track your activity and improve over time.',
    },
    {
      icon: BookOpen,
      title: 'Complete History',
      description: 'Navigate and review your climbing records. Explore previous logs and see how you have excelled over sessions.',
    },
    {
      icon: Award,
      title: 'Unlock Achievements',
      description: 'Push your limits and unlock achievements. Log boulder, route, or mixed sessions with a scale adapted to where you climb and earn milestone badges.',
    },
  ],
};

const arisScreenshots: ScreenshotGallery = [
  { light: '/images/aris/screenshots/en/01-home-light.webp?v=20261225', dark: '/images/aris/screenshots/en/01-home-dark.webp?v=20261225', alt: 'Meetings organized in the sidebar' },
  { light: '/images/aris/screenshots/en/02-recording-light.webp?v=20261225', dark: '/images/aris/screenshots/en/02-recording-dark.webp?v=20261225', alt: 'Recording with a timer and separate audio levels' },
  { light: '/images/aris/screenshots/en/03-minutes-light.webp?v=20261225', dark: '/images/aris/screenshots/en/03-minutes-dark.webp?v=20261225', alt: 'Detailed minutes with decisions and next steps' },
  { light: '/images/aris/screenshots/en/04-questions-light.webp', dark: '/images/aris/screenshots/en/04-questions-dark.webp', alt: 'Answer with a link to the transcript' },
  { light: '/images/aris/screenshots/en/05-transcript-light.webp', dark: '/images/aris/screenshots/en/05-transcript-dark.webp', alt: 'Transcript with named speakers' },
  { light: '/images/aris/screenshots/en/06-welcome-light.webp', dark: '/images/aris/screenshots/en/06-welcome-dark.webp', alt: 'First step of the guided setup' },
  { light: '/images/aris/screenshots/en/07-menu-bar-light.webp', dark: '/images/aris/screenshots/en/07-menu-bar-dark.webp', alt: 'Menu bar panel with a button to start a meeting' },
  { light: '/images/aris/screenshots/en/08-meeting-alert-light.webp', dark: '/images/aris/screenshots/en/08-meeting-alert-dark.webp', alt: 'Recording prompt when Aris detects a meeting' },
];

const arisTagline = 'You talk. I take notes.';

export const aris: Product = {
  name: 'Aris',
  route: '/aris',
  device: 'window',
  terms: true,
  category: 'Meetings',
  icon: '/images/aris-app-icon.png',
  spotlightArtwork: {
    color: '#d74c3b', primary: Mic, top: AudioLines, bottom: FileText, end: ListChecks,
  },
  summary: 'Record calls, get minutes, and ask what was said.',
  tagline: arisTagline,
  overview: 'Revisit a decision or find out who’s taking the next step without replaying the whole meeting.',
  highlights: ['Record any call', 'Get meeting minutes', 'Ask the meeting', 'Everything stays on your Mac'],
  action: 'Explore Aris',
  headline: arisTagline,
  description: 'Focus on the conversation. After the call, Aris gives you minutes and a transcript so you can come back to what matters.',
  preview: [arisScreenshots[2]],
  spotlightPreview: [arisScreenshots[2], arisScreenshots[3]],
  gallery: arisScreenshots,
  features: [
    {
      icon: Mic,
      title: 'Record any call',
      description: 'Keep a recording of the conversation without inviting a bot to the call. You decide when to start.',
    },
    {
      icon: FileText,
      title: 'Get meeting minutes',
      description: 'See what was decided and what comes next. Read the full minutes or a short recap, then save a copy in Word wherever you like.',
    },
    {
      icon: MessageCircle,
      title: 'Ask the meeting',
      description: 'Who’s sending the proposal? Ask Aris. It can take you straight to the moment it came up.',
    },
    {
      icon: Lock,
      title: 'Everything stays on your Mac',
      description: 'Your recordings and notes stay on your Mac. Once set up, Aris works offline and needs no account or subscription.',
    },
  ],
};

const rhumbIdScreenshots: ScreenshotGallery = [
  { light: '/images/rhumbid/screenshots/cards-light-v2.webp', dark: '/images/rhumbid/screenshots/cards-dark-v2.webp', alt: 'Three cards for different settings' },
  { light: '/images/rhumbid/screenshots/share-light-v2.webp', dark: '/images/rhumbid/screenshots/share-dark-v2.webp', alt: 'Professional card ready to share' },
  { light: '/images/rhumbid/screenshots/qr-light-v2.webp', dark: '/images/rhumbid/screenshots/qr-dark-v2.webp', alt: 'Share a card with a QR code' },
  { light: '/images/rhumbid/screenshots/contacts-light-v2.webp', dark: '/images/rhumbid/screenshots/contacts-dark-v2.webp', alt: 'Contacts saved in Rhumb ID' },
  { light: '/images/rhumbid/screenshots/profile-light-v2.webp', dark: '/images/rhumbid/screenshots/profile-dark-v2.webp', alt: 'John Rhumb’s profile' },
];

export const rhumbId: Product = {
  name: 'Rhumb ID',
  route: '/rhumbid',
  device: 'phone',
  terms: true,
  category: 'Digital business cards',
  icon: '/images/rhumbid-app-icon.png',
  spotlightArtwork: {
    color: '#647b9c', primary: IdCard, top: QrCode, bottom: ContactRound, end: Nfc,
  },
  summary: 'Create digital business cards and share them by QR, NFC, or link.',
  tagline: 'Designed to connect.',
  overview: 'Keep a card for work, a card for personal introductions, and a card for the things you do outside work.',
  highlights: ['Multiple cards', 'QR and NFC sharing', 'Public links', 'Private account backup'],
  action: 'Explore Rhumb ID',
  headline: 'The right card for every introduction.',
  description: 'Build cards for different parts of your life. Choose what to show and let people open the card in their browser.',
  preview: [rhumbIdScreenshots[0], rhumbIdScreenshots[2], rhumbIdScreenshots[4]],
  gallery: rhumbIdScreenshots,
  features: [
    { icon: IdCard, title: 'Choose what you share', description: 'Make separate professional and personal cards with the links and details you choose.' },
    { icon: QrCode, title: 'Share in person or online', description: 'Let someone scan your QR code, tap a compatible NFC tag, or open a link directly.' },
    { icon: ContactRound, title: 'Keep your contacts together', description: 'Save contact details in one place and enable a private backup to recover them on another device.' },
  ],
};

const captaScreenshots: ScreenshotGallery = [
  { light: '/images/capta/screenshots/01-captaciones-light.webp', dark: '/images/capta/screenshots/01-captaciones-dark.webp', alt: 'Property records in Capta' },
  { light: '/images/capta/screenshots/03-captacion-rapida-light.webp', dark: '/images/capta/screenshots/03-captacion-rapida-dark.webp', alt: 'Quick property form' },
  { light: '/images/capta/screenshots/04-ficha-completa-light.webp', dark: '/images/capta/screenshots/04-ficha-completa-dark.webp', alt: 'Full property form' },
  { light: '/images/capta/screenshots/06-compartir-pdf-light.webp', dark: '/images/capta/screenshots/06-compartir-pdf-dark.webp', alt: 'Share a property PDF' },
  { light: '/images/capta/screenshots/05-compartir-texto-light.webp', dark: '/images/capta/screenshots/05-compartir-texto-dark.webp', alt: 'Edit and share listing text' },
  { light: '/images/capta/screenshots/08-checklist-light.webp', dark: '/images/capta/screenshots/08-checklist-dark.webp', alt: 'Listing checklist' },
  { light: '/images/capta/screenshots/07-tasacion-light.webp', dark: '/images/capta/screenshots/07-tasacion-dark.webp', alt: 'Property valuation screen' },
  { light: '/images/capta/screenshots/02-nueva-captacion-light.webp', dark: '/images/capta/screenshots/02-nueva-captacion-dark.webp', alt: 'Start a new property record' },
];

export const capta: Product = {
  name: 'Capta',
  route: '/capta',
  device: 'phone',
  cardTheme: 'light',
  terms: true,
  category: 'Real estate',
  icon: '/images/capta-app-icon.png',
  spotlightArtwork: {
    color: '#656b50', primary: House, top: ClipboardCheck, bottom: FileText, end: ScanLine,
  },
  summary: 'Record properties on site and share listings as PDFs or text.',
  tagline: 'Property records from the first visit.',
  overview: 'Capta helps real estate agents record property details during a visit and prepare a listing for sale or rent.',
  highlights: ['Quick and full property forms', 'Listing checklist', 'PDF and editable listing text', 'Offline after signing in'],
  action: 'Explore Capta',
  headline: 'From property visit to listing.',
  description: 'Use Capta on site to record property details, check what’s missing, and prepare a PDF or editable listing text to share.',
  preview: [captaScreenshots[0], captaScreenshots[2], captaScreenshots[3]],
  gallery: captaScreenshots,
  features: [
    { icon: House, title: 'Record a property on site', description: 'Start with the essentials or use the full form for the address, area, features, and sale or rental price.' },
    { icon: ClipboardList, title: 'Check what’s missing', description: 'Use the checklist to see which details you still need before publishing the listing.' },
    { icon: FileText, title: 'Share a PDF or listing text', description: 'Edit the listing text, export a PDF for clients, or generate an internal PDF for your own records. Text and PDFs are generated in Spanish.' },
    { icon: WifiOff, title: 'Work offline in the field', description: 'After you sign in, you can record properties without internet access. Your property records are stored on your device.' },
  ],
};

const quadronScreenshots: ScreenshotGallery = [
  { light: '/images/quadron/screenshots/01-gameplay.webp', alt: 'Gameplay with a lit tile, score, lives, and combo' },
  { light: '/images/quadron/screenshots/02-practice.webp', alt: 'Interactive practice with a lit tile to tap' },
  { light: '/images/quadron/screenshots/03-daily-challenge.webp', alt: 'Daily challenge, streak, and progress on the home screen' },
  { light: '/images/quadron/screenshots/04-levels.webp', alt: 'Levels with goals and board palettes to unlock' },
];

export const quadron: Product = {
  name: 'Quadron',
  route: '/quadron',
  device: 'phone',
  terms: true,
  category: 'Games',
  icon: '/images/quadron-app-icon.webp',
  spotlightArtwork: {
    color: '#6741bf', primary: Gamepad2, top: Zap, bottom: Trophy, end: Grid3X3,
  },
  summary: 'Tap lit tiles, keep your combo going, and chase your high score.',
  tagline: 'Neon reflex arcade',
  overview: 'Play on neon grids, take on daily challenges, and compare scores with friends.',
  highlights: ['Grids from 3×3 to 5×5', 'Interactive practice', 'Daily challenges and streaks', 'Global, seasonal, and friends leaderboards'],
  action: 'Explore Quadron',
  headline: 'Quadron: neon reflex arcade',
  description: 'Tap lit tiles, keep your combo going, and chase your high score.',
  preview: [quadronScreenshots[0], quadronScreenshots[1], quadronScreenshots[2]],
  gallery: quadronScreenshots,
  features: [
    {
      icon: Grid3X3,
      title: 'Play the grid',
      description: 'Tap lit tiles before they expire. Keep your lives, use power-ups, and play on grids from 3×3 to 5×5.',
    },
    {
      icon: Target,
      title: 'Practice the basics',
      description: 'Try the interactive practice to learn when to tap and how to keep a combo going.',
    },
    {
      icon: Flame,
      title: 'A new goal every day',
      description: 'Complete daily challenges, build streaks, earn achievements, and unlock board palettes.',
    },
    {
      icon: Trophy,
      title: 'Challenge your friends',
      description: 'Compare your scores in global, seasonal, and friends leaderboards. Send a challenge or ask for a rematch.',
    },
  ],
};

export const products = [rhumbNav, pogo, capta, rhumbId, aris, quadron] as const;
