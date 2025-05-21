import { CiGrid42 } from "react-icons/ci";
import { BsGrid1X2 } from "react-icons/bs";

interface WidgetControlsProps {
  onManageWidgets: () => void;
}

export default function WidgetControls({ onManageWidgets }: WidgetControlsProps) {
  return (
    <div className="flex items-center space-x-3">
      <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
        <CiGrid42 size={20} />
      </button>
      <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
        <BsGrid1X2 size={20} className='bg-[#6F01D01C] ' />
      </button>
      <button 
        className="text-[#1F0954] font-bold hover:underline"
        onClick={onManageWidgets}
      >
        <span>Manage Widgets</span>
      </button>
    </div>
  );
}