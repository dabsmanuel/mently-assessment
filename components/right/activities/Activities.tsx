'use client'
import { Menu, MoreVertical } from "lucide-react";
import { useAppContext } from "@/context/appContext";
import { useState } from "react";

const Activities: React.FC = () => {
  const { activities } = useAppContext();
  const [showAll, setShowAll] = useState(false);
  
  // Display only 3 activities initially or all if showAll is true
  const displayedActivities = showAll ? activities : activities.slice(0, 3);

  return (
    <div className="h-full bg-white rounded-lg">
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center space-x-4">
          <Menu size={18} />
          <p className="text-gray-400 font-bold">Recent Activities</p>
        </div>
        <div className="flex items-center space-x-4">
          <p 
            className="text-purple-700 text-sm font-semibold cursor-pointer"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "See all"}
          </p>
          <MoreVertical size={18} />
        </div>
      </div>

      {/* Activities List */}
      <div className="p-4 space-y-2 max-h-[calc(100%-80px)] overflow-auto">
        {displayedActivities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 border-b border-gray-300 px-2 py-2">
            {activity.icon.startsWith('/') ? (
              <div 
                className="rounded-full bg-gray-200 flex items-center justify-center text-gray-600"
                style={{ width: 40, height: 40 }}
              >
                {activity.type.split(' ').map(word => word[0]).join('').toUpperCase()}
              </div>
            ) : (
              <img
                src={activity.icon}
                alt={activity.type}
                width={40}
                height={40}
                className="rounded-full object-cover"
                style={{ width: '40px', height: '40px' }}
              />
            )}
            <div>
              <p className="text-sm font-semibold text-gray-800">{activity.type}</p>
              <p className="text-xs text-gray-600">{activity.description}</p>
              <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Activities;