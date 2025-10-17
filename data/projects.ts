export type ProjectCardData = {
  name: string;
  favicon: string;
  imageUrl: string[];
  description: string;
  sourceCodeHref: string;
  liveWebsiteHref?: string;
};

export const PROJECTS_CARD: ProjectCardData[] = [
  {
    name: 'Geolocation Attendance',
    favicon: '/next.svg',
    imageUrl: ['/images/projects/Screenshot 2025-09-24 233623.png'],
    description: 'Location-based attendance with real-time dashboard and secure auth.',
    sourceCodeHref: 'https://github.com/dharun36/geolocation-based-attendence',
    liveWebsiteHref: 'https://geolocation-based-attendence-2.onrender.com',
  },
  {
    name: 'Credit Card Approval',
    favicon: '/next.svg',
    imageUrl: ['/images/projects/Gemini_Generated_Image_h2n9esh2n9esh2n9.png'],
    description: 'ML model predicts credit card approvals with an interactive UI.',
    sourceCodeHref: 'https://github.com/dharun36/credit-card-approval-prediction',
    liveWebsiteHref: 'https://credit-card-approval-prediction-o9l8.onrender.com/',
  },
  {
    name: 'Farmer Assistant',
    favicon: '/next.svg',
    imageUrl: ['/images/projects/Screenshot 2025-09-24 235932.png'],
    description: 'Agriculture insights with soil health, pest alerts, and weather updates.',
    sourceCodeHref: 'https://github.com/dharun36/agri-tech',
    liveWebsiteHref: 'https://farmer-assistant.vercel.app',
  },
];  
