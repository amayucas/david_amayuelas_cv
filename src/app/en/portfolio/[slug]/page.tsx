import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Container } from '@/components/ui';
import { ProjectDetail } from '@/components/portfolio';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ProjectJsonLd } from '@/components/seo/ProjectJsonLd';
import { projects, getProjectBySlug } from '@/data/projects';
import { getLocalizedValue } from '@/lib/localized';
import { projectPageMetadata } from '@/lib/projectMetadata';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  return projectPageMetadata(slug, 'en');
}

export default async function EnglishProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const title = getLocalizedValue(project.title, 'en') ?? project.slug;

  return (
    <Container size="lg" className="py-12">
      <BreadcrumbJsonLd
        locale="en"
        items={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: title, path: `/portfolio/${project.slug}` },
        ]}
      />
      <ProjectJsonLd project={project} locale="en" />
      <ProjectDetail project={project} />
    </Container>
  );
}
