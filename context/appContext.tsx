// src/contexts/AppContext.tsx

'use client'
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Users, Mentors, Activity } from '@/types/types';
import { defaultUsers, mentors as defaultMentors, activities as defaultActivities } from '@/data/data';

interface AppContextType {
  users: Users[];
  mentors: Mentors[];
  activities: Activity[];
  addUser: (user: Users) => void;
  acceptUser: (userId: string) => void;
  rejectUser: (userId: string) => void;
  addMentor: (mentor: Mentors) => void;
  addMentorApplication: (mentor: Omit<Users, 'id'>) => void;
  showAddMentorForm: boolean;
  setShowAddMentorForm: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<Users[]>(defaultUsers);
  const [mentors, setMentors] = useState<Mentors[]>(defaultMentors);
  const [activities, setActivities] = useState<Activity[]>(defaultActivities);
  const [showAddMentorForm, setShowAddMentorForm] = useState(false);

  const addUser = (user: Users) => {
    setUsers(prev => [...prev, user]);
    // Add activity
    const newActivity: Activity = {
      id: Date.now().toString(),
      type: 'New Application',
      description: `${user.name} applied to be a mentee`,
      time: 'Just now',
      icon: user.avatar
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  // New function for adding mentor applications
  const addMentorApplication = (mentorData: Omit<Users, 'id'>) => {
    const newMentorApplication: Users = {
      ...mentorData,
      id: Date.now().toString()
    };
    
    setUsers(prev => [...prev, newMentorApplication]);
    
    // Add activity for the mentor application
    const newActivity: Activity = {
      id: Date.now().toString(),
      type: 'New Mentor Application',
      description: `${mentorData.name} applied to be a mentor`,
      time: 'Just now',
      icon: mentorData.avatar
    };
    
    setActivities(prev => [newActivity, ...prev]);
  };

  const acceptUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    // Update user status
    setUsers(prev => 
      prev.map(u => 
        u.id === userId ? { ...u, type: 'Accepted' } : u
      )
    );

    // Special handling for mentor applications - check for "Mentors" type
    if (user.type === 'Mentors') {
      // Create a new mentor from the accepted application
      const newMentor: Mentors = {
        id: Date.now().toString(),
        name: user.name,
        role: user.role || 'Mentor', // Use role if available or default to 'Mentor'
        avatar: user.avatar
      };
      
      // Add to mentors list
      setMentors(prev => [...prev, newMentor]);
      
      // Add specific activity for accepted mentor
      const mentorActivity: Activity = {
        id: Date.now().toString(),
        type: 'New Mentor',
        description: `${user.name} was accepted as a mentor`,
        time: 'Just now',
        icon: user.avatar
      };
      
      setActivities(prev => [mentorActivity, ...prev]);
    } else {
      // Regular activity for accepted users
      const newActivity: Activity = {
        id: Date.now().toString(),
        type: 'Application Accepted',
        description: `${user.name} was accepted as a mentee`,
        time: 'Just now',
        icon: user.avatar
      };
      setActivities(prev => [newActivity, ...prev]);
    }
  };

  const rejectUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    // Update user status
    setUsers(prev => 
      prev.map(u => 
        u.id === userId ? { ...u, type: 'Rejected' } : u
      )
    );

    // Add activity with appropriate description based on user type
    const description = user.type === 'Mentors' 
      ? `${user.name}'s mentor application was rejected`
      : `${user.name}'s application was rejected`;
      
    const newActivity: Activity = {
      id: Date.now().toString(),
      type: 'Application Rejected',
      description,
      time: 'Just now',
      icon: user.avatar
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  // Keep this for direct mentor addition if needed
  const addMentor = (mentor: Mentors) => {
    setMentors(prev => [...prev, mentor]);
    // Add activity
    const newActivity: Activity = {
      id: Date.now().toString(),
      type: 'Mentor Added',
      description: `${mentor.name} was added as a mentor`,
      time: 'Just now',
      icon: mentor.avatar
    };
    setActivities(prev => [newActivity, ...prev]);
    setShowAddMentorForm(false);
  };

  const value = {
    users,
    mentors,
    activities,
    addUser,
    acceptUser,
    rejectUser,
    addMentor,
    addMentorApplication,
    showAddMentorForm,
    setShowAddMentorForm
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};