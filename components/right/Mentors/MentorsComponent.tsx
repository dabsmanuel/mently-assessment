'use client'
import { Menu, MoreVertical, PlusCircle } from "lucide-react";
import { useAppContext } from "@/context/appContext";
import AddMentorForm from "./AddmMentorForm";
import { useState } from "react";

const MentorsComponent: React.FC = () => {
  const { mentors, setShowAddMentorForm, showAddMentorForm } = useAppContext();
  const [showAll, setShowAll] = useState(false);
  
  // Display only 3 mentors initially or all if showAll is true
  const displayedMentors = showAll ? mentors : mentors.slice(0, 3);

  return (
    <div className="flex flex-col h-full bg-white rounded-lg">
      {showAddMentorForm ? (
        <AddMentorForm onCancel={() => setShowAddMentorForm(false)} />
      ) : (
        <>
          {/* Mentors Section */}
          <div className="flex justify-between items-center p-4">
            <div className="flex items-center space-x-4">
              <Menu size={18} />
              <p className="text-gray-400 font-bold">Mentors</p>
            </div>
            <div className="flex items-center space-x-4">
              <PlusCircle 
                size={18} 
                className="text-gray-400 cursor-pointer hover:text-purple-700"
                onClick={() => setShowAddMentorForm(true)}
              />
              <MoreVertical size={18} />
            </div>
          </div>

          {/* Mentors List */}
          <div className="p-4 space-y-4 flex-grow overflow-auto">
            {displayedMentors.map((mentor) => (
              <div key={mentor.id} className="flex items-center justify-between border-b border-gray-200 py-3">
                <div className="flex items-center space-x-3">
                  {mentor.avatar.startsWith('/') ? (
                    <div 
                      className="rounded-full bg-gray-200 flex items-center justify-center text-gray-600"
                      style={{ width: 40, height: 40 }}
                    >
                      {mentor.name.split(' ').map(word => word[0]).join('').toUpperCase()}
                    </div>
                  ) : (
                    <img
                      src={mentor.avatar}
                      alt={mentor.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                      style={{ width: '40px', height: '40px' }}
                    />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{mentor.name}</p>
                    <p className="text-xs text-gray-500">{mentor.role}</p>
                  </div>
                </div>
                <button 
                  className="bg-[#6F01D0] text-white text-xs px-4 py-1 rounded-full"
                  aria-label={`Message ${mentor.name}`}
                >
                  Message
                </button>
              </div>
            ))}
          </div>

          {/* See All Button */}
          <div className="px-4 pb-4">
            <button 
              className="w-full bg-[#DDD6FB] text-[#6F01D0] py-2 rounded-full text-sm font-medium"
              aria-label="See all mentors"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : "See all"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default MentorsComponent;