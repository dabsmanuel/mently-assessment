// components/layout/Layout.tsx
"use client"
import { ReactNode, useState, useEffect, useRef } from 'react';
import Sidebar from '../sidebar/Sidebar';
import Header from '../header/Header';

interface LayoutProps {
  children: ReactNode;
  isSidebarOpen?: boolean;
}

export default function Layout({ children, isSidebarOpen = false }: LayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  // Check if screen is mobile-sized
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarCollapsed(true);
      }
    };
    
    // Initial check
    checkMobile();
    
    // Add event listener
    window.addEventListener('resize', checkMobile);
    
    // Clean up
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle clicking outside sidebar to close it on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobile && !sidebarCollapsed && mainContentRef.current && 
          mainContentRef.current.contains(event.target as Node)) {
        setSidebarCollapsed(true);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, sidebarCollapsed]);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className={`flex h-screen bg-[#F4F5FA] font-[chivo] ${isSidebarOpen ? 'filter blur-sm pointer-events-none' : ''}`}>
      <Sidebar 
        collapsed={sidebarCollapsed} 
        toggleSidebar={toggleSidebar} 
        isMobile={isMobile} 
      />
      <div 
        ref={mainContentRef}
        className={`flex flex-col flex-1 overflow-hidden ${isMobile && !sidebarCollapsed ? 'overlay' : ''}`}
      >
        <Header toggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-y-auto p-4 md:pl-4 md:pr-4">
          {children}
        </main>
      </div>
      
      {/* Overlay when sidebar is open on mobile */}
      {isMobile && !sidebarCollapsed && (
        <div 
          className="fixed inset-0  bg-opacity-50 z-20"
          onClick={() => setSidebarCollapsed(true)}
        ></div>
      )}
    </div>
  );
}