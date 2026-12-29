import './portfolio-overhaul.css';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import PublicationsSection from '@/components/sections/PublicationsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import EducationSection from '@/components/sections/EducationSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import ContactSection from '@/components/sections/ContactSection';

const Home = () => {
  return (
    <>
      <HeroSection />
      <ExperienceSection />
      <AboutSection />
      <CertificationsSection />
      <ProjectsSection />
      <PublicationsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
};

export default Home;
