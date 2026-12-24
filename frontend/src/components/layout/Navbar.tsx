'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700">
            EStrip
          </Link>

          {/* Nav Links */}
          <ul className="hidden md:flex items-center space-x-8">
            <li>
              <Link
                href="/"
                className={`transition-colors ${
                  isActive('/') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/discover"
                className={`transition-colors ${
                  isActive('/discover') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Discover
              </Link>
            </li>
            <li>
              <Link
                href="/trip-planner"
                className={`transition-colors ${
                  isActive('/trip-planner') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Plan Trip
              </Link>
            </li>
            <li>
              <Link
                href="/community"
                className={`transition-colors ${
                  isActive('/community') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Community
              </Link>
            </li>
            <li>
              <Link
                href="/safety"
                className={`transition-colors ${
                  isActive('/safety') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Safety
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={`transition-colors ${
                  isActive('/about') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                About
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
