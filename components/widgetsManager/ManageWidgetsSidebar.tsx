'use client'
import { useState } from 'react';
import { X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WidgetItem, ManageWidgetsSidebarProps } from '@/types/types';

const ManageWidgetsSidebar = ({ isOpen, onClose, onSave, defaultWidgets }: ManageWidgetsSidebarProps) => {
  const [widgets, setWidgets] = useState<WidgetItem[]>(defaultWidgets);

  const handleToggleWidget = (id: string) => {
    setWidgets(prevWidgets => 
      prevWidgets.map(widget => 
        widget.id === id ? { ...widget, enabled: !widget.enabled } : widget
      )
    );
  };

  const handleSaveChanges = () => {
    onSave(widgets);
    onClose();
  };

  const handleResetToDefault = () => {
    setWidgets(defaultWidgets);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div 
            className="fixed inset-0 z-40  bg-opacity-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Sidebar */}
          <motion.div 
            className="fixed inset-y-0 right-0 z-50 w-full sm:w-[450px] bg-white shadow-lg flex flex-col font-[chivo]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="bg-white w-full max-w-md rounded-lg shadow-lg flex flex-col h-screen relative">
              {/* Close button in top right */}
              <motion.button 
                onClick={onClose}
                className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600"
                aria-label="Close sidebar"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} />
              </motion.button>

              <div className="flex-grow overflow-y-auto p-6">
                <motion.h2 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-3xl font-bold text-purple-700 mb-2"
                >
                  Manage Widget
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-600 mb-6 text-sm"
                >
                  Personalize your dashboard by managing widgets add, remove, or reorder them to fit your workflow.
                </motion.p>
                
                <motion.ul className="space-y-3">
                  {widgets.map((widget, index) => (
                    <motion.li 
                      key={widget.id} 
                      className="flex items-center justify-between py-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + (index * 0.05) }}
                    >
                      <div className="flex items-center">
                        <Menu size={18} className="text-gray-600 mr-2" />
                        <label htmlFor={`widget-${widget.id}`} className="text-gray-700">
                          {widget.name}
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id={`widget-${widget.id}`}
                          checked={widget.enabled}
                          onChange={() => handleToggleWidget(widget.id)}
                          className="w-5 h-5 rounded border-gray-300 text-green-500 focus:ring-0"
                        />
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Action buttons */}
              <motion.div 
                className="p-6 pt-4 flex space-x-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <motion.button
                  onClick={handleSaveChanges}
                  className="flex-1 py-3 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Save Changes
                </motion.button>
                <motion.button
                  onClick={handleResetToDefault}
                  className="flex-1 py-3 border border-purple-700 text-purple-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Reset to Default
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ManageWidgetsSidebar;