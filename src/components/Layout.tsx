import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-graphite-950 relative">
      {/* Ambient cinematic background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Top-left glow */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-accent-500/[0.02] rounded-full blur-[120px]" />
        {/* Bottom-right glow */}
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gold-500/[0.02] rounded-full blur-[120px]" />
        {/* Center subtle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-electric-500/[0.01] rounded-full blur-[150px]" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <Navbar />
      
      <main className={`relative z-10 ${isHome ? '' : 'pt-16'} min-h-screen`}>
        <Outlet />
      </main>
    </div>
  );
}
