// components/sidebar/Sidebar.tsx
import { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  Users, 
  MessageSquare, 
  Wallet, 
  Award, 
  BarChart, 
  Settings, 
  Menu,  
  PanelLeft,
  SquareUser,
  LogOut
} from 'lucide-react';
import Image from 'next/image';

interface SidebarProps {
  collapsed: boolean;
  toggleSidebar: () => void;
  isMobile: boolean;
}

export default function Sidebar({ collapsed, toggleSidebar, isMobile }: SidebarProps) {
  const [classicMode, setClassicMode] = useState(false);
  const [activePage, setActivePage] = useState('Dashboard');
  const sidebarRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, href: '/dashboard' },
    { name: 'Programs', icon: <BookOpen size={20} />, href: '/programs' },
    { name: 'Activities', icon: <Calendar size={20} />, href: '/activities' },
    { name: 'Users', icon: <Users size={20} />, href: '/users' },
    { name: 'Forums', icon: <MessageSquare size={20} />, href: '/forums' },
    { name: 'Finances', icon: <Wallet size={20} />, href: '/finances' },
    { name: 'Rewards', icon: <Award size={20} />, href: '/rewards' },
    { 
      name: 'Analytics', 
      icon: <BarChart size={20} />, 
      href: '/analytics',
      badge: 'Coming Soon'
    },
    { name: 'Settings', icon: <Settings size={20} />, href: '/settings' },
    { name: 'Log Out', icon: <LogOut size={20} />, href: '/logout' },
  ];

  return (
    <aside 
      ref={sidebarRef}
      className={`
        ${collapsed ? 'w-0 md:w-20' : 'w-64'} 
        bg-[#340260] text-white transition-all duration-300 flex flex-col h-full 
        ${isMobile && !collapsed ? 'fixed left-0 z-30' : ''}
        ${isMobile && collapsed ? 'fixed -left-64 z-30' : ''}
        ${!isMobile ? 'relative' : ''}
      `}
    >
      {/* Mobile Toggle Button - Only visible when sidebar is collapsed on mobile */}
      {isMobile && collapsed && (
        <button 
          onClick={toggleSidebar}
          className="fixed top-4 left-4 p-2 bg-[#340260] rounded-md hover:bg-[#4a037e] z-20"
          aria-label="Open sidebar"
        >
          <Menu size={24} color="white" />
        </button>
      )}

      {/* Sidebar Content - Only rendered when not collapsed on mobile */}
      <div className={`${(isMobile && collapsed) ? 'hidden' : 'flex flex-col h-full'}`}>
        {/* Sidebar Header with Logo and Toggle */}
        <div className="flex items-center justify-between p-4">
          <div className={`flex items-center ${collapsed && !isMobile ? 'justify-center w-full' : ''}`}>
            {(!collapsed || isMobile) && (
              <div className="flex items-center h-full w-full">
                <Image 
                  src="/images/logo.png" 
                  alt="Logo" 
                  width={100} 
                  height={100} 
                  className="mr-2"
                />
              </div>
            )}
          </div>
          <button 
            onClick={toggleSidebar}
            className="p-1 rounded-md hover:bg-white/10 focus:outline-none"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed && !isMobile ? <Menu size={20} /> : <PanelLeft size={20} />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-2">
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link href={item.href} passHref>
                  <div 
                    className={`flex items-center p-3 rounded-lg cursor-pointer relative ${
                      activePage === item.name 
                        ? 'bg-white text-[#340260]' 
                        : 'text-white/90 hover:bg-white/10'
                    }`}
                    onClick={() => {
                      setActivePage(item.name);
                      if (isMobile) toggleSidebar(); // Auto-close sidebar on mobile after click
                    }}
                  >
                    <span className={`${activePage === item.name ? 'text-[#340260]' : 'text-white/90'}`}>
                      {item.icon}
                    </span>
                    {(!collapsed || isMobile) && (
                      <span className="ml-3 truncate">{item.name}</span>
                    )}
                    {item.badge && (!collapsed || isMobile) && (
                      <span className="absolute right-12 bottom-6 transform -translate-y-1/2 bg-[#0214BD38] text-xs px-1 py-0.5 rounded-md text-[#EFEFF8] text-[10px]">
                        {item.badge}
                      </span>
                    )}
                    {item.badge && collapsed && !isMobile && (
                      <span className="absolute -right-1 top-1 bg-purple-500 w-2 h-2 rounded-full"></span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Help Section */}
        <div className="px-4 pb-4">
          <div className="bg-purple-800/40 rounded-lg p-4">
            <SquareUser className="mb-2" size={!collapsed || isMobile ? 24 : 20} />
            {(!collapsed || isMobile) && (
              <div>
                <p className="text-xs font-medium">Got some questions, enquiries or need help?</p>
                <button className="mt-2 text-xs text-[#FFD700] underline cursor-pointer">
                  Visit techrity Help Desk Here
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Classic Mode Toggle - Fixed */}
        <div className="p-4 pt-0">
          <div className="flex items-center justify-between">
            {(!collapsed || isMobile) && <span className="text-sm">Switch to Classic Mode</span>}
            <div 
              className={`relative inline-flex items-center cursor-pointer ${(collapsed && !isMobile) ? 'mx-auto' : ''}`}
              onClick={() => setClassicMode(!classicMode)}
            >
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={classicMode}
                onChange={() => {}}
              />
              <div className={`w-11 h-6 rounded-full transition-colors duration-200 ease-in-out ${classicMode ? 'bg-white' : 'bg-gray-600'}`}></div>
              <div 
                className={`absolute left-0.5 bg-white w-5 h-5 rounded-full shadow transform transition-transform duration-200 ease-in-out ${classicMode ? 'translate-x-5 bg-[#340260]' : 'translate-x-0'}`}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}