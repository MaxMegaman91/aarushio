export type ProjectMedia = {
  kind: 'image' | 'video';
  label: string;
  source?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  highlight: string;
  tags: string[];
  media?: ProjectMedia[];
  links?: ProjectLink[];
};

export const featuredProjects: Project[] = [
  {
    id: 'long-pipe-caliper',
    title: 'Mechanical Long-Pipe Caliper Gauge Prototype',
    category: 'Hardware Engineering / CAD / Mechatronics',
    description:
      'A precision mechanical gauge prototype designed and constructed to solve real-world industrial measurement challenges for Canadian Nuclear Laboratories.',
    highlight:
      'A cross-disciplinary engineering project carried from CAD and fabrication through client-focused documentation.',
    tags: ['CAD Modeling', 'Mechanical Design', 'Prototyping', 'Team GNG1103'],
    media: [{
      kind: 'image',
      label: 'Prototype Presentation to Client',
      source: 'prototype-presentation.jpg',
    },
    {
      kind: 'image',
      label: 'Caliper Prototype in Action: With Pipe',
      source: 'closed-prototype.jpeg',
    },
    {
      kind: 'image',
      label: 'Caliper Prototype in Action: Without Pipe',
      source: 'open-prototype.jpeg',
    }],
    links: [{ label: 'Visit MakeRepo Repository', href: 'https://makerepo.com/AarushAnantha/2871.team-clutch-the-longpipe-calipers' }],
  },
  {
    id: 'obd-telemetry',
    title: 'OBD-II Vehicle Telemetry & Diagnostics Logger',
    category: 'Systems & Automotive Tech / Scripting',
    description:
      'A custom Python logger that interfaces with an ELM327 OBD-II adapter to capture vehicle metrics, performance data, and diagnostics from a Ford Focus.',
    highlight:
      'Practical systems programming that connects software automation to real automotive hardware.',
    tags: ['Python', 'ELM327', 'Data Logging', 'Hardware Modding'],
  },
  {
    id: 'aurarank',
    title: 'AuraRank',
    category: 'Full-Stack & Web Applications',
    description:
      'A responsive calculator application built from scratch with dynamic scoring logic and deployed to a live domain.',
    highlight:
      'End-to-end product work: design, implementation, testing, and independent web deployment.',
    tags: ['React Native', 'Expo', 'TypeScript', 'JavaScript', 'Web Deployment'],
    media :[{
      kind: 'image',
      label: 'AuraRank Question',
      source: 'aurarankQuestion.png',
    }, {
      kind: 'image',
      label: 'AuraRank Result',
      source: 'aurarankResult.png',
    }],
    links: [{ label: 'Visit aurarank.ca', href: 'https://aurarank.ca' }],
  },
];

export const sideProjects: Project[] = [
  {
    id: 'socket-game-networking',
    title: 'Socket Networking Games',
    category: 'Networking / Multiplayer Experiments',
    description: 'Socket-based experiments exploring multiplayer communication through Kahoot-style quizzes and tic-tac-toe.',
    highlight: 'A hands-on study of clients, servers, message flow, and real-time game state.',
    tags: ['Python', 'Sockets', 'Kahoot', 'Tic-Tac-Toe'],
  },
  {
    id: 'fire-tv-remote',
    title: 'Fire TV Remote Control',
    category: 'Device Automation',
    description: 'A custom remote-control experiment for sending commands to a Fire TV from a personal device.',
    highlight: 'Practical automation built around discovering and controlling an everyday device.',
    tags: ['Python', 'Automation', 'Fire TV'],
  },
  {
    id: 'smart-light-remote',
    title: 'Smart Light Remote Control',
    category: 'IoT / Home Automation',
    description: 'A lightweight controller for experimenting with remote commands and smart-light behavior.',
    highlight: 'A small systems project focused on device communication and convenient control.',
    tags: ['IoT', 'Networking', 'Automation'],
  },
  {
    id: 'autohotkey-shortcuts',
    title: 'AutoHotkey Shortcut Creation',
    category: 'Desktop Automation',
    description: 'Custom keyboard shortcuts and macros that turn repetitive desktop actions into quick commands.',
    highlight: 'A tiny layer of automation that improves speed and control in everyday workflows.',
    tags: ['AutoHotkey', 'Windows', 'Productivity'],
  },
  {
    id: 'mail-notification-client',
    title: 'Automatic Mail Message Notification Client',
    category: 'Automation / Notifications',
    description: 'A client that watches for incoming messages and surfaces notifications automatically.',
    highlight: 'A focused automation project connecting background polling with a useful user-facing signal.',
    tags: ['Python', 'Email', 'Notifications'],
  },
  {
    id: 'cricket-player-scraper',
    title: 'Cricket Player Web Scraper',
    category: 'Data Collection / Web Scraping',
    description: 'A scraper that gathers cricket player information from web pages into a more useful structured view.',
    highlight: 'A practical exercise in extracting, organizing, and reusing public web data.',
    tags: ['Python', 'Web Scraping', 'Data'],
  },
  {
    id: 'youtube-music-downloader',
    title: 'YouTube Music Downloader',
    category: 'Media Automation',
    description: 'A media utility that downloads music and writes track metadata for a cleaner local library.',
    highlight: 'Combines command-line workflow design with file handling and metadata management.',
    tags: ['Python', 'Media', 'Metadata', 'Automation'],
  },
  {
    id: 'voice-shorts-viewer',
    title: 'Voice-Controlled YouTube Shorts Viewer',
    category: 'Voice Interaction / Media',
    description: 'A hands-free viewer that uses voice commands to control a short-form video browsing experience.',
    highlight: 'An exploratory interface project combining speech input with media navigation.',
    tags: ['Python', 'Voice Control', 'YouTube', 'Accessibility'],
  },
];
