export interface Mentor {
  id: string;
  avatar?: string;
  name: string;
  photos: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  bannerImage: string;
  category: string;
  mentors: Mentor[];
  detailsLink?: string;
  analysisLink?: string;
  group: string;
}

export interface Cards {
  id: number;
  photo: string;
  status: string,
  title: string;
  calendar: string;
  time: string;
  group: string;
}

export interface WidgetItem {
  id: string;
  name: string;
  enabled: boolean;
}

export interface ManageWidgetsSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (widgets: WidgetItem[]) => void;
  defaultWidgets: WidgetItem[];
}

export interface WidgetItem {
  id: string;
  name: string;
  enabled: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  type: 'Mentors' | 'Students';
  avatar: string;
  tags: string;
  experience: string;
  location?: string;
  timeZone?: string;
}

export interface ApplicationsListProps {
  initialUsers?: User[];
}

export interface StatusStyles {
  bgColor: string;
  textColor: string;
  dotColor: string;
}

export interface MentorsComponent {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export type ActivityType = {
  id: string;
  type: string;
  description: string;
  time: string;
  icon: string;
};

export interface Users {
  id: string;
  name: string;
  email: string;
  avatar: string;
  type: string;
  tags?: string;
  experience?: string;
  location?: string;
  timeZone?: string;
  role?: string;
}

export interface ApplicationsListProps {
  initialUsers?: User[];
  onUserAccepted: (user: User) => void;
}

export interface Mentors {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface MentorsComponentProps {
  mentors: Mentor[];
  onAddMentorClick: () => void;
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  time: string;
  icon: string;
}

export interface ActivitiesProps {
  activities: Activity[];
}
