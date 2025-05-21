import { ChevronDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function UsersWidget() {
  // User data for the pie chart
  const userData = [
    { name: 'Students', value: 200, color: '#62B2FD' },
    { name: 'Mentors', value: 8, color: '#9BDFC4' },
    { name: 'Programs', value: 22, color: '#F99BAB' },
    { name: 'Others', value: 10, color: '#FFB44F' },
  ];

  return (
    <div className="bg-[#E7DDFF4D] rounded-lg shadow" aria-label="Users Statistics">
      <div className="p-4 flex justify-between items-center border-b border-gray-300">
        <h2 className="text-gray-700 font-medium text-lg">Users</h2>
        <div className="relative">
          <button className="flex items-center text-sm bg-transparent border border-gray-300 px-4 py-1.5 rounded-lg">
            All
            <ChevronDown size={16} className="ml-2 text-gray-500" />
          </button>
          {/* Dropdown would be implemented with state management */}
        </div>
      </div>
      
      <div className="px-4 py-6">
        <div className="flex justify-between items-center">
          <div className="relative w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={1}
                  dataKey="value"
                  stroke="none"
                >
                  {userData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <div className="text-2xl font-bold">240</div>
                <div className="text-xs text-gray-500">Users</div>
              </div>
            </div>
          </div>
          
          {/* Legend section with exact counts */}
          <div className="grid grid-cols-1 gap-4">
            {[
              { name: 'Students', value: 200, color: '#60B4FB' },
              { name: 'Mentors', value: 8, color: '#71D99E' },
              { name: 'Programs', value: 22, color: '#F97F95' },
              { name: 'Others', value: 10, color: '#FFBB54' }
            ].map((item) => (
              <div key={item.name} className="flex items-center space-x-6">
                <div className="flex items-center">
                  <div 
                    className="w-2 h-2 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}