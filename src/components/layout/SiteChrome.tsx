'use client';

import { usePathname } from 'next/navigation';
import { Header, Footer, SideNav } from '@/components/layout';
import { SkipLink } from './SkipLink';
import { isPrintPath } from '@/lib/localePath';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPrint = isPrintPath(pathname);

  if (isPrint) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <SkipLink />
      <Header />
      <SideNav />
      <main id="main-content" className="pt-16">
        {children}
      </main>
      <Footer />
    </>
  );
}
