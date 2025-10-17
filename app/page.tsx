'use client';

import Navbar from './Navbar';
import Particles from '@/components/ui/Backgrounds/Particles/Particles';
import Home from './Home';
import About from './about';
import Project from './Project';
import Footer from './Footer';
import CertificationsShowcase from './components/CertificationsShowcase';
import CodeContributions from './components/CodeContributions';
import ContactPage from './components/ContactPage';
import EducationShowcaseList from '@/components/education/education-showcase-list';
import { ScrollNav } from './ScrollNav';

export default function Page() {
  // Education data
  const education = {
    title: 'Education',
    details: [
      {
        degree: 'Bachelor of Technology in Artificial Intelligence and Data Science',
        institution: { name: 'Kongu Engineering College', href: 'https://kongu.ac.in' },
        date: '2023 - 2027',
        location: 'Perundurai, India',
        description: 'Focused on software engineering, data structures, algorithms, and web development. Completed projects in AI/ML and full-stack development.',
      },
      {
        degree: 'Higher Secondary School',
        institution: { name: 'SKV Vidhyaashram School', href: 'https://youruniversity.edu' },
        date: '2021 - 2023',
        location: 'Thrichengode, India',
        description: 'Focused on science and mathematics. Participated in various extracurricular activities and developed a strong foundation in analytical skills.',
      },
      {
        degree: 'Secondary School Education',
        institution: { name: 'Star School', href: 'https://youruniversity.edu' },
        date: '2020 - 2021',
        location: 'Karur, India',
        description: 'Focused on science and mathematics. Participated in various extracurricular activities and developed a strong foundation in analytical skills.',
      },


      // Add more education entries here if needed
    ],


  };

  return (
    <div
      className="relative w-full min-h-screen overflow-y-auto scrollbar-hide"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      suppressHydrationWarning
    >
      {/* 🔹 Fixed full-page background */}
      <div className="fixed inset-0 -z-10 w-full h-full" style={{ aspectRatio: '16/9' }} suppressHydrationWarning>
        <Particles
          particleColors={['#000000', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={110}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      {/* 🔹 Foreground content */}
      <div className="z-10" suppressHydrationWarning>
        <Navbar />
        <div id="home" className="w-full">
          <Home />
        </div>
        <div id="about" className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <About />
        </div>
        <div id="projects" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Project />
        </div>
        <div id="education" className="relative w-full z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <EducationShowcaseList title={education.title} details={education.details} />
        </div>
        <div id="certifications" className="relative w-full z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <CertificationsShowcase />
        </div>
        <div id="contributions" className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <CodeContributions />
        </div>
        <div id="contact" className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactPage />
        </div>
        <Footer />
      </div>
    </div>
  );
}
