'use client'
import { useState } from 'react';
import { useAppContext } from '@/context/appContext';
import { Users } from '@/types/types';  // Using Users type, as they'll become applications first
import { X } from 'lucide-react';

interface AddMentorFormProps {
  onCancel: () => void;
}

const AddMentorForm: React.FC<AddMentorFormProps> = ({ onCancel }) => {
  const { addMentorApplication } = useAppContext();  // Updated function name
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    avatar: '/placeholder.jpg', // Default avatar
    email: ''  // Added email field as it's required for Applications
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create a new mentor application
    const mentorApplication: Omit<Users, 'id'> = {
      name: formData.name,
      email: formData.email,
      avatar: formData.avatar,
      type: 'Mentors',  
      role: formData.role,
      tags: 'Mentor',
      experience: '1-3 years' 
    };
    
    addMentorApplication(mentorApplication);
    onCancel(); // Close the form after submitting
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-4 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Add New Mentor</h2>
        <button 
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700" 
          aria-label="Close form"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
          <input
            type="text"
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="avatar" className="block text-sm font-medium text-gray-700">Avatar URL</label>
          <input
            type="text"
            id="avatar"
            name="avatar"
            value={formData.avatar}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">Leave blank for default avatar</p>
        </div>

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-[#6F01D0] rounded-md hover:bg-purple-800"
          >
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMentorForm;