
import React, { useState } from 'react';
import { ADMIN_PHONE } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Accounts', href: '#accounts' },
    { name: 'Joki', href: '#joki' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-purple-900/50 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-purple-600 font-bold text-white">Y</div>
            <span className="text-xl font-bold tracking-tighter text-white font-gaming">
              YAZZ<span className="text-purple-500">STORE</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:text-purple-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={`https://wa.me/${ADMIN_PHONE}`}
                target="_blank"
                rel="noreferrer"
                className="ml-4 rounded-full bg-purple-600 px-4 py-2 text-sm font-bold text-white hover:bg-purple-700 transition-all shadow-[0_0_15px_rgba(124,58,237,0.4)]"
              >
                Contact Admin
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-purple-900/50">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-purple-400"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href={`https://wa.me/${ADMIN_PHONE}`}
              className="block rounded-md bg-purple-600 px-3 py-2 text-base font-bold text-white text-center mt-4"
            >
              Admin: {ADMIN_PHONE}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
