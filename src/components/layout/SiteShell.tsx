'use client';

import { useMemo } from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';

type Props = {
  children: React.ReactNode;
};

const CHROMELESS_PREFIXES = ['/dashboard', '/admin', '/login', '/register', '/success'];

export default function SiteShell({ children }: Props) {
  const pathname = usePathname();

  const hideChrome = useMemo(
    () => CHROMELESS_PREFIXES.some((prefix) => pathname.startsWith(prefix)),
    [pathname],
  );

  if (hideChrome) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
