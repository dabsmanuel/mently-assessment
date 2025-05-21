'use client'
import { useState } from 'react';
import Image from 'next/image';
import { Menu, MoreVertical } from 'lucide-react';
import { Users } from '@/types/types';
import { useAppContext } from '@/context/appContext';

export default function ApplicationsList() {
  const { users, acceptUser, rejectUser } = useAppContext();
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);

  // Group users by type
  const usersByType: Record<string, Users[]> = users.reduce((acc, user) => {
    if (!acc[user.type]) {
      acc[user.type] = [];
    }
    acc[user.type].push(user);
    return acc;
  }, {} as Record<string, Users[]>);

  const handleSelect = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId) 
        : [...prev, userId]
    );
  };

  const handleAccept = (userId: string) => {
    acceptUser(userId);
  };

  const handleReject = (userId: string) => {
    rejectUser(userId);
  };

  return (
    <div className="w-full bg-white font-[chivo] rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center space-x-2">
          <Menu className="text-gray-500" size={20} />
          <h1 className="text-[#B0B0B0] font-bold">Applications</h1>
        </div>
        <div className="flex items-center">
          <button 
            className="text-[#6F01D0] font-semibold mr-4"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "See all"}
          </button>
          <MoreVertical size={20} className="text-gray-500" />
        </div>
      </div>

      <div>
        {Object.entries(usersByType).map(([type, typeUsers]) => {
          const displayUsers = showAll ? typeUsers : typeUsers.slice(0, 3);

          const sectionTitle = type === "Mentors";
          
          return (
            <div key={type} className="py-2">
              <div className="px-4 py-2 text-[#7D8DA6] text-[10px]">{sectionTitle}</div>
              
              {displayUsers.map((user) => (
                <div key={user.id} className="p-2 hover:bg-gray-50">
                  <div className="border-b-2 border-gray-100 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => handleSelect(user.id)}
                          className="mr-2 h-4 w-4 rounded border-gray-100 text-purple-600 focus:ring-purple-500"
                        />
                        <div className="relative h-10 w-10 rounded-full overflow-hidden">
                          <Image 
                            src={user.avatar} 
                            alt={user.name}
                            width={40}
                            height={40}
                            className="object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40?text=' + user.name.charAt(0);
                            }}
                          />
                        </div>
                        <div className="ml-3">
                          <h3 className="font-semibold text-[#4F4F4F] text-sm">{user.name}</h3>
                          <p className="text-[#7D8DA6] text-[10px]">{user.email}</p>
                          {type === 'Mentors' && user.role && (
                            <p className="text-[#7D8DA6] text-[10px]">Role: {user.role}</p>
                          )}
                        </div>
                      </div>
                      
                      {user.type !== 'Accepted' && user.type !== 'Rejected' && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleReject(user.id)}
                            className="px-4 py-1.5 bg-red-50 border border-red-200 text-[#D83535] rounded text-sm hover:bg-red-100 transition-colors font-medium text-[10px]"
                          >
                            Reject
                          </button>
                          <button
                            onClick={() => handleAccept(user.id)}
                            className="px-4 py-1.5 text-white rounded text-[10px] font-medium bg-[#6F01D0] hover:bg-purple-800 transition-colors"
                          >
                            Accept
                          </button>
                        </div>
                      )}
                      
                      {user.type === 'Accepted' && (
                        <span className="text-green-600 text-[10px] font-medium">Accepted</span>
                      )}
                      
                      {user.type === 'Rejected' && (
                        <span className="text-red-600 text-[10px] font-medium">Rejected</span>
                      )}
                    </div>
                    {(user.tags || user.experience || user.location || user.timeZone) && (
                      <div className="flex flex-wrap mt-4 ml-6 gap-2">
                        {user.tags && (
                          <span 
                            className="px-2 py-1 text-[8px] rounded-lg bg-[#F3ECF9] text-[#9985A7] border border-[#9985A7] flex items-center"
                          >
                            {user.tags}
                          </span>
                        )}
                        
                        {user.experience && (
                          <span className="px-2 py-1 text-[8px] rounded-lg bg-[#E8FDFB] text-[#58948E] border border-[#58948E] flex items-center">
                            {user.experience}
                          </span>
                        )}
                        
                        {user.location && (
                          <span className="px-2 py-1 text-[8px] rounded-lg bg-[#E3ECF9] text-[#8196B5] border border-[#8196B5] flex items-center">
                            <span className="w-4 h-3 mr-1 relative inline-block">
                              {/* Flag placeholder */}
                              <div className="flex h-full">
                                <div className="bg-green-600 w-1/3 h-full"></div>
                                <div className="bg-white w-1/3 h-full"></div>
                                <div className="bg-green-600 w-1/3 h-full"></div>
                              </div>
                            </span>
                            {user.location}
                          </span>
                        )}
                        
                        {user.timeZone && (
                          <span className="px-2 py-1 text-[8px] rounded-lg bg-[#F4F4F4] text-[#595564] border border-[#595564] flex items-center">
                            {user.timeZone}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {/* Show count if not showing all and there are more items */}
              {!showAll && typeUsers.length > 3 && (
                <div className="px-4 py-2 text-gray-400 text-xs">
                  +{typeUsers.length - 3} more {type === 'Mentors' ? 'mentor applications' : type.toLowerCase()}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}