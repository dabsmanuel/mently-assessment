'use client'
import { useState } from 'react';
import { WidgetItem } from '@/types/types';
import Layout from '@/components/shared/layout/Layout';
import Right from '../right/Right';
import WidgetControls from '../widgetControls/WidgetControls';
import WelcomeMessage from '../welcomeMessage/WelcomeMessage';
import LeftColumn from '../LeftColumn/LeftColumn';
import ManageWidgetsSidebar from '../widgetsManager/ManageWidgetsSidebar';


export default function Dashboard() {
  // State for managing the sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const defaultWidgets: WidgetItem[] = [
    { id: 'programs', name: 'Programs', enabled: true },
    { id: 'users', name: 'Users Statistics', enabled: true },
    { id: 'activities', name: 'Recent Activities', enabled: true },
    { id: 'group calls', name: 'Group Calls', enabled: true },
    { id: 'application', name: 'Application', enabled: true },
    { id: 'mentors', name: 'Mentors', enabled: true },
  ];

  const [activeWidgets, setActiveWidgets] = useState<WidgetItem[]>(defaultWidgets);

  const handleSaveWidgets = (updatedWidgets: WidgetItem[]) => {
    setActiveWidgets(updatedWidgets);
    console.log('Widgets saved:', updatedWidgets);
  };

  return (
    <>
      <Layout isSidebarOpen={isSidebarOpen}>
        <div className="font-[chivo] transition-all duration-300">
          <div className="flex flex-col mb-6">
            <div className="flex justify-between items-center mb-4">
              <div className="invisible lg:visible" aria-hidden="true">
                
              </div>
              <WidgetControls onManageWidgets={() => setIsSidebarOpen(true)} />
            </div>
            <WelcomeMessage />
          </div>
          {/* Main Content Area */}
          <div className="flex flex-col lg:flex-row gap-4">
            <LeftColumn activeWidgets={activeWidgets} />
             <Right activeWidgets={activeWidgets} />
          </div>
        </div>
      </Layout>
      
      <ManageWidgetsSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onSave={handleSaveWidgets}
        defaultWidgets={defaultWidgets}
      />
    </>
  );
}