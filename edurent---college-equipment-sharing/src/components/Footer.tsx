import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck, Cpu, Building2, BookOpen, Clock, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { selectedCollege } = useApp();

  return (
    <footer className="bg-black text-white border-t border-neutral-800 mt-auto font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white text-black font-black text-base flex items-center justify-center tracking-tighter">
                E
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-heading uppercase">
                EduRent
              </span>
            </div>
            <p className="text-neutral-400 font-light leading-relaxed max-w-sm">
              Empowering students, researchers, and innovators to access high-end laboratory instruments and specialized hardware across university campuses.
            </p>
          </div>

          {/* Col 1: Platform */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 border-b border-neutral-900 pb-2">
              Platform Navigation
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <Link to={`/college/${selectedCollege.id}/equipment`} className="hover:text-white transition-colors">
                  Explore Gear
                </Link>
              </li>
              <li>
                <Link to="/colleges" className="hover:text-white transition-colors">
                  Campuses
                </Link>
              </li>
              <li>
                <Link to="/requests" className="hover:text-white transition-colors">
                  My Requests
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 border-b border-neutral-900 pb-2">
              Equipment Categories
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>Electronics & Test</li>
              <li>3D & Prototyping</li>
              <li>Edge AI & Embedded</li>
              <li>Thermal & Optics</li>
            </ul>
          </div>

          {/* Col 3: Network Policy */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4 border-b border-neutral-900 pb-2">
              Access Policies
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>OPEN Access</li>
              <li>PARTNER ONLY</li>
              <li>OWN COLLEGE ONLY</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 uppercase">
          <p>© {new Date().getFullYear()} EDURENT INTER-UNIVERSITY SHARING NETWORK.</p>
          <div className="flex items-center gap-6">
            <span>Squarespace Design System</span>
            <span>MERN Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
