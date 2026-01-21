'use client';

import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, signInWithGoogle, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="flex items-center justify-between px-6 md:px-8 py-4 bg-transparent relative z-50">
      <div className="text-2xl font-bold text-deep-blue tracking-tight">
        ResuMatch
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 items-center text-deep-blue font-medium">
        <Link href="/" className="hover:text-berry-red transition-colors">Home</Link>
        <Link href="/dashboard" className="hover:text-berry-red transition-colors">Dashboard</Link>
        <Link href="/workbench" className="hover:text-berry-red transition-colors">Workbench</Link>
        
        {user ? (
           <div className="flex items-center gap-4 ml-4">
             <span className="text-sm font-semibold hidden md:inline">{user.displayName}</span>
             <button onClick={() => logout()} className="text-sm text-berry-red hover:underline">
               Sign Out
             </button>
             <div className="w-8 h-8 rounded-full border border-warm-gray bg-deep-blue text-white flex items-center justify-center overflow-hidden">
                {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    <User size={18} />
                )}
             </div>
           </div>
        ) : (
          <button 
             onClick={() => signInWithGoogle()}
             className="ml-4 px-4 py-2 bg-deep-blue text-white rounded-full text-sm font-bold shadow hover:bg-[#0f2d4f] transition-colors"
          >
            Sign In
          </button>
        )}
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden text-deep-blue" onClick={toggleMenu}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#EEE2DC] shadow-lg border-b border-warm-gray/20 flex flex-col p-6 space-y-4 md:hidden animate-in slide-in-from-top-2">
            <Link href="/" onClick={toggleMenu} className="text-lg font-medium text-deep-blue hover:text-berry-red">Home</Link>
            <Link href="/dashboard" onClick={toggleMenu} className="text-lg font-medium text-deep-blue hover:text-berry-red">Dashboard</Link>
            <Link href="/workbench" onClick={toggleMenu} className="text-lg font-medium text-deep-blue hover:text-berry-red">Workbench</Link>
            <hr className="border-warm-gray/20" />
            {user ? (
               <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-deep-blue text-white flex items-center justify-center overflow-hidden">
                         {user.photoURL ? (
                            <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User size={18} />
                        )}
                    </div>
                    <div className="min-w-0">
                        <span className="font-semibold text-deep-blue block truncate">{user.displayName}</span>
                        <span className="text-xs text-warm-gray block truncate">{user.email}</span>
                    </div>
                 </div>
                 <button onClick={() => { logout(); toggleMenu(); }} className="text-left text-berry-red font-bold">
                   Sign Out
                 </button>
               </div>
            ) : (
              <button 
                 onClick={() => { signInWithGoogle(); toggleMenu(); }}
                 className="px-4 py-2 bg-deep-blue text-white rounded-lg font-bold shadow text-center"
              >
                Sign In
              </button>
            )}
        </div>
      )}
    </nav>
  );
}
