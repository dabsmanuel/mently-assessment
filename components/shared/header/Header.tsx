/* eslint-disable @typescript-eslint/no-unused-vars */

import { Bell} from 'lucide-react';
import Image from "next/image";

interface HeaderProps {
  toggleSidebar?: () => void;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm font-[chivo]">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Mobile menu button would go here if needed */}
        <div className="flex items-center space-x-4">
          {/* This button is now managed by the sidebar component */}
        </div>

        <div className="flex items-center space-x-4">
          <button 
            className="p-2 rounded-full hover:bg-gray-100 relative focus:outline-none"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div 
            className="p-1 rounded-full bg-[#8B72FC] focus:outline-none w-10 h-10"
            aria-label="Global"
          >
            <Image
              src='/images/Group 448.png'
              alt='global icon'
              width={120}
              height={120}
              className="rounded-full h-full w-full"
            />
          </div>
          
          <div className="flex items-center">
            <div className="mr-2 text-right">
              <div className='text-justify'>
                <div className="text-sm">Techrity Foun...</div>
                <div className="text-xs text-gray-500">Member</div>
              </div>
            </div>
          </div>
          
          <button 
            className="p-2 rounded-full hover:bg-gray-100 focus:outline-none"
            aria-label="avatar"
          >
            <Image
              src='/images/man.png'
              alt='user avatar'
              width={32}
              height={32}
              className="rounded-full border-3 border-[#6F01D0] shadow-sm"
            />
          </button>
        </div>
      </div>
    </header>
  );
}