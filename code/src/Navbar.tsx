import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Compass, Users, ListMusic, User, LogOut, Disc3, Mic2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface NavbarProps {
  authenticated: boolean;
  username?: string | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ authenticated, username, onLogout }) => {
  const location = useLocation();
  const activePath = location.pathname;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Discover', path: '/discover', icon: Compass },
    { label: 'Artists', path: '/artists', icon: Mic2 },
    { label: 'Blends', path: '/blends', icon: Users },
    { label: 'Playlists', path: '/playlists', icon: ListMusic },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  const isLinkActive = (path: string) => {
    return activePath === path || (path !== '/' && activePath.startsWith(path));
  };

  return (
    <>
      {/* ─── Top Header — Desktop ─── */}
      <header className="hidden md:flex fixed top-0 left-0 right-0 h-16 z-40 items-center justify-between px-6 glass border-b border-white/5">
        <Link to="/" className="flex items-center gap-2.5 font-extrabold text-xl text-textPrimary hover:opacity-90 transition group">
          <div className="relative">
            <Disc3 
              size={26} 
              className="text-brandPrimary animate-spin-slow group-hover:scale-110 transition" 
            />
            <div className="absolute inset-0 rounded-full blur-md bg-brandPrimary/30 animate-glow" />
          </div>
          <span>
            Melody<span className="gradient-text">Blend</span>
          </span>
        </Link>

        {authenticated ? (
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isLinkActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-brandPrimary/15 text-brandPrimary shadow-sm shadow-brandPrimary/10 border border-brandPrimary/20'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-white/5'
                  }`}
                >
                  <Icon size={17} className={active ? 'text-brandPrimary' : ''} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        ) : (
          <nav className="flex items-center gap-4">
            <Link
              to="/auth"
              className="text-sm font-semibold text-textSecondary hover:text-textPrimary transition"
            >
              Sign In
            </Link>
            <Link
              to="/auth?tab=register"
              className="px-4 py-2 rounded-xl text-sm font-bold bg-brandPrimary hover:bg-brandHover text-white shadow-lg shadow-brandPrimary/25 transition duration-200"
            >
              Get Started
            </Link>
          </nav>
        )}

        {authenticated && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-darkCard border border-darkBorder">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brandPrimary to-pink-500 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                P³
              </div>
              <span className="text-xs font-bold text-textPrimary flex items-center gap-1">
                MelodyBlend Team (P<sup>3</sup>H)
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl text-textSecondary hover:text-red-400 hover:bg-red-500/10 transition"
              title="Log Out"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </header>

      {/* ─── Bottom Navigation — Mobile ─── */}
      {authenticated && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 z-40 glass border-t border-white/5 flex items-center justify-around px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isLinkActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition ${
                  active ? 'text-brandPrimary font-bold' : 'text-textSecondary hover:text-textPrimary'
                }`}
              >
                <Icon size={19} />
                <span className="text-[10px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </>
  );
};
export default Navbar;
