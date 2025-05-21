import { WidgetItem } from '@/types/types';
import ProgramsWidget from './programsWidget/ProgramsWidget';
import UsersWidget from './usersWidget/UsersWidget';

interface LeftColumnProps {
  activeWidgets: WidgetItem[];
}

export default function LeftColumn({ activeWidgets }: LeftColumnProps) {
  return (
    <div className="w-full lg:w-[32%] space-y-6">
      {/* Programs Widget */}
      {activeWidgets.find(w => w.id === 'programs' && w.enabled) && (
        <ProgramsWidget />
      )}
      
      {/* Users Widget */}
      {activeWidgets.find(w => w.id === 'users' && w.enabled) && (
        <UsersWidget />
      )}
    </div>
  );
}