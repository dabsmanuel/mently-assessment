import { CaretDown } from 'phosphor-react';
import { Menu, MoreVertical } from 'lucide-react';
import { programsData } from '@/data/data';
import ProgramCard from '../../Cards/ProgramCard';

export default function ProgramsWidget() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-2" aria-label="Programs">
      <div className="flex justify-between items-center pt-2">
        <div className="flex items-center">
          <button className="mr-2 p-1 hover:bg-gray-100 rounded" aria-label="Menu">
            <Menu size={20} />
          </button>
          <h2 className="font-bold text-[#B0B0B0]">Programs</h2>
        </div>
        <div className="flex items-center">
          <button className="text-[12.27px] font-semibold text-[#340260] mr-2 hover:underline">
            See all
          </button>
          <MoreVertical size={20} />
        </div>
      </div>

      <div className="px-4 py-2 flex justify-end">
        <div className="flex items-center ">
          <span className="text-sm text-gray-600 mr-2">Filter</span>
          <div className="relative">
            <button className="flex items-center text-sm border-2 border-gray-100 px-3 py-1 rounded-lg">
              Active
              <CaretDown size={16} className="ml-1" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Map through programs data */}
      {programsData.map(program => (
        <ProgramCard key={program.id} program={program} />
      ))}
    </div>
  );
}