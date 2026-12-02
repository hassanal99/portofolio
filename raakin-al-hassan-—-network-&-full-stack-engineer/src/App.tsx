import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {CapabilitiesBento} from './components/CapabilitiesBento';
import {ProjectsSection} from './components/ProjectsSection';
import {TimelineSection} from './components/TimelineSection';
import {EducationSection} from './components/EducationSection';
import {CertificationsSection} from './components/CertificationsSection';
import {ContactFooter} from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#131517]">
      <Navbar />
      <main>
        <HeroSection />
        <CapabilitiesBento />
        <ProjectsSection />
        <TimelineSection />
        <EducationSection />
        <CertificationsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
