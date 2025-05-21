import { Program, Cards, User, MentorsComponent, ActivityType, Users, Mentors, Activity } from "@/types/types";

export const programsData: Program[] = [
  {
    id: '1',
    title: "Fundamentals of User Interface & Experience",
    description: "This program is a hands-on guide designed for designers who want to master color theory and confidently apply it to their designs. This practical approach.",
    bannerImage: "/images/Program banner with image.png",
    category: "Bootcamp",
    mentors: [
      { id: '1', photos: "/images/man.png", name: "Mentor One" },
      { id:'2', photos: "/images/man.png", name: "Mentor Two" },
      { id: '3', photos: "/images/man.png", name: "Mentor Three" }
    ],
    detailsLink: "/programs/1/details",
    analysisLink: "/programs/1/analysis",
    group: "Mentor"
  },
  {
    id: '2',
    title: "Colour Hack Practical Group Call",
    description: "This  program is a hands-on guide designed for designers who want to master color theory and confidently apply it to their designs. This practical approach",
    bannerImage: "/images/rectangle 12322.png",
    category: "Group call",
    mentors: [
      { id: '4', photos: "/images/man.png", name: "Jane Smith" }
    ],
    detailsLink: "/programs/2/details",
    analysisLink: "/programs/2/analysis",
    group: "Hosted by: Faith Okolo"
  },
  {
    id: '3',
    title: "Colour Hack Practical Group Call",
    description:"This  program is a hands-on guide designed for designers who want to master color theory and confidently apply it to their designs. This practical approach",
    bannerImage: "/images/rectangle 12322.png",

    category: "Group call",
    mentors: [
      { id: '5', photos: "/images/man.png", name: "Alex Thompson" }
    ],
    detailsLink: "/programs/3/details",
    analysisLink: "/programs/3/analysis",
    group: "Hosted by: Self"
  }
];

export const groupData: Cards[] = [
  {
    id: 1,
    photo: '/images/Rectangle 12322.png',
    status: 'Ongoing',
    title: "Weekly Meeting - Product Demo Review with Testers",
    calendar: "Mon, Jul 30, 2024",
    time: '9:00 - 11:00AM',
    group: "UX Strategy  Study group"
  },
  {
    id: 2,
    photo: '/images/Rectangle 12322 (1).png',
    status: 'Upcoming',
    title: "Weekly Meeting - Product Demo Review with Testers",
    calendar: "Mon, Jul 30, 2024",
    time: '9:00 - 11:00AM',
    group: "UX Strategy  Study group"
  },
  {
    id: 3,
    photo: '/images/Rectangle 12322 (4).png',
    status: 'Ongoing',
    title: "Weekly Meeting - Product Demo Review with Testers",
    calendar: "Mon, Jul 30, 2024",
    time: '9:00 - 11:00AM',
    group: "UX Strategy  Study group"
  }
]

export const defaultUsers: User[] = [
  {
    id: '1',
    name: 'Maxwell Smith',
    email: 'maxwellsmith@gmail.com',
    type: 'Mentors',
    avatar: '/images/Ellipse 56.png',
    tags: 'Product Designer',
    experience: '4 years Experience',
    location: 'Lagos, Nigeria',
    timeZone: 'GMT +1'
  },
  {
    id: '2',
    name: 'Adeati Samuel',
    email: 'maxwellsmith@gmail.com',
    type: 'Students',
    avatar: '/images/Ellipse 56.png',
    tags: '', // Added empty string for tags
    experience: '',
  },
  {
    id: '3',
    name: 'Maxwell Smith',
    email: 'maxwellsmith@gmail.com',
    type: 'Students',
    avatar: '/images/Ellipse 56.png',
    tags: '', // Added empty string for tags
    experience: '',
  },
  {
    id: '4',
    name: 'Adeati Samuel',
    email: 'maxwellsmith@gmail.com',
    type: 'Students',
    avatar: '/images/Ellipse 56.png',
    tags: '', 
    experience: '',
  },
  {
    id: '5',
    name: 'Maxwell Smith',
    email: 'maxwellsmith@gmail.com',
    type: 'Students',
    avatar: '/images/Ellipse 56.png',
    tags: '', 
    experience: '',
  },
];

export const mentor: MentorsComponent[] = [
  {
    id: '1',
    name: "Maxwell Smith",
    role: "Product Designer",
    avatar: "/images/Ellipse 56.png"
  },
  {
    id: '2',
    name: "Adeati Samuel",
    role: "Product Designer",
    avatar: "/images/Ellipse 56 (1).png"
  }
];

export const activity: ActivityType[] = [
  {
    id: "activity1",
    type: "New Application",
    description: "Robert Williams applied as a mentor",
    time: "10:30 AM",
    icon: "/images/Ellipse 56(1).png"
  },
  {
    id: "activity2",
    type: "Application Accepted",
    description: "Anna Wilson was accepted as a mentor",
    time: "Yesterday at 2:15 PM",
    icon: "/images/Ellipse 56(1).png"
  },
  {
    id: "activity3",
    type: "Application Rejected",
    description: "David Brown's application was rejected",
    time: "Oct 15, 2023",
    icon: "/images/Ellipse 56(1).png"
  }
];

export const defaultUser: Users[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: '/images/Ellipse 56.png',
    type: 'Pending',
    tags: 'Full Stack',
    experience: '5+ years',
    location: 'Nigeria',
    timeZone: 'GMT+1'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatar: '/images/Ellipse 56.png',
    type: 'Pending',
    tags: 'Frontend',
    experience: '3+ years',
    location: 'USA',
    timeZone: 'GMT-5'
  },
  {
    id: '3',
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    avatar: '/images/Ellipse 56.png',
    type: 'Reviewed',
    tags: 'Backend',
    experience: '7+ years',
    location: 'UK',
    timeZone: 'GMT+0'
  }
];

export const mentors: Mentors[] = [
  {
    id: '1',
    name: 'David Wilson',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    role: 'Senior Developer'
  },
  {
    id: '2',
    name: 'Sarah Brown',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    role: 'UX Designer'
  },
  {
    id: '3',
    name: 'Michael Lee',
    avatar: 'https://randomuser.me/api/portraits/men/59.jpg',
    role: 'Product Manager'
  }
];

export const activities: Activity[] = [
  {
    id: '1',
    type: 'Mentor Added',
    description: 'Sarah Brown was added as a mentor',
    time: '2 hours ago',
    icon: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: '2',
    type: 'Application Accepted',
    description: 'John Doe was accepted as a mentee',
    time: '4 hours ago',
    icon: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: '3',
    type: 'Application Rejected',
    description: 'Alex Thompson was rejected',
    time: '1 day ago',
    icon: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: '4',
    type: 'New Application',
    description: 'Jane Smith applied to be a mentee',
    time: '2 days ago',
    icon: 'https://randomuser.me/api/portraits/women/44.jpg'
  }
];
