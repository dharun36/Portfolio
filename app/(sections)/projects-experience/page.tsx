'use client';
import ProjectShowcase from '@/components/projects/project-showcase';
import ExperienceShowcaseList from '@/components/experience/experience-showcase-list';

const projects = [
  {
    index: 0,
    title: 'Geolocation Attendance',
    href: 'https://geolocation-based-attendence-2.onrender.com',
    tags: ['React', 'Node', 'Maps'],
    image: {
      LIGHT: '/images/projects/Screenshot 2025-09-24 233623.png',
    },
  },
  {
    index: 1,
    title: 'Credit Card Approval',
    href: 'https://credit-card-approval-prediction-o9l8.onrender.com/',
    tags: ['Python', 'ML', 'Flask'],
    image: {
      LIGHT: '/images/projects/Gemini_Generated_Image_h2n9esh2n9esh2n9.png',
    },
  },
  {
    index: 2,
    title: 'Farmer Assistant',
    href: 'https://farmer-assistant.vercel.app',
    tags: ['React', 'IoT', 'MongoDB'],
    image: {
      LIGHT: '/images/projects/Screenshot 2025-09-24 235932.png',
    },
  },
];

const experience = {
  title: 'Experience',
  details: [
    {
      title: 'Frontend Developer',
      organisation: { name: 'Acme Corp', href: 'https://example.com' },
      date: '2023 - Present',
      location: 'Remote',
      description: 'Building performant, accessible UIs with React and Next.js.',
    },
  ],
};

export default function ProjectsExperiencePage() {
  return (
    <div className="flex flex-col gap-10">
      <ProjectShowcase projects={projects} />
      <ExperienceShowcaseList title={experience.title} details={experience.details} />
    </div>
  );
}
