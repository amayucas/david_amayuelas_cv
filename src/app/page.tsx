'use client';

import { Container } from '@/components/ui';
import {
  ProfileHeader,
  Summary,
  ExperienceTimeline,
  SkillsSection,
  EducationSection,
  CertificationsSection,
  LanguagesSection,
} from '@/components/resume';
import { ContactSection } from '@/components/contact';
import { ImpactBar, AppsSection, AvailabilityBadge, SocialSection, AISection } from '@/components/portfolio';

export default function HomePage() {
  return (
    <Container size="lg" className="py-12">
      <div className="mb-6 flex justify-end">
        <AvailabilityBadge />
      </div>

      <section id="about" className="mb-16">
        <ProfileHeader />
        <Summary />
      </section>

      <ImpactBar />
      <ExperienceTimeline />
      <AppsSection />
      <SocialSection />
      <AISection />

      <SkillsSection />
      <EducationSection />
      <CertificationsSection />
      <LanguagesSection />

      <ContactSection />
    </Container>
  );
}
