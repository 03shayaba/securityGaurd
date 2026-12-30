import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';
import { BackToTop } from '@/components/common/BackToTop';

export function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory pb-safe-action">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
      <MobileActionBar />
    </div>
  );
}
