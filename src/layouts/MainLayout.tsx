import { Outlet } from 'react-router-dom';
import { Navbar } from '@/sections/Navbar';
import { Footer } from '@/sections/Footer';

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
