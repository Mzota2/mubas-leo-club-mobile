export interface User {
    id: string;
    email: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    userName: string;
    phone: string;
    dateOfBirth: string;
    profileImage?: string;
    leoId: string;
    role: 'admin' | 'member' | 'executive' | 'chair';
    clubId: string;
    emailVerified: boolean;
    createdAt: string;
    updatedAt?: string;
  }
  
  export interface Club {
    id: string;
    name: string;
    region: string;
    zone: string;
    age: number;
    memberCount: number;
    establishedDate: string;
  }
  
  export interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    category: 'health' | 'environment' | 'community' | 'meeting' | 'fundraising' | 'social';
    imageUrl: string;
    participants: string[];
    maxParticipants?: number;
    createdBy: string;
    createdAt: string;
  }
  
  export interface Donation {
    id: string;
    userId: string;
    amount: number;
    purpose: string;
    isAnonymous: boolean;
    status: 'pending' | 'completed' | 'failed';
    transactionId?: string;
    createdAt: string;
  }
  
  export interface ActivityLog {
    id: string;
    userId: string;
    type: 'event' | 'donation' | 'meeting';
    eventId?: string;
    donationId?: string;
    date: string;
    points?: number;
  }
  
  export interface Notification {
    id: string;
    userId: string;
    title: string;
    message: string;
    type: 'birthday' | 'event' | 'announcement' | 'donation';
    isRead: boolean;
    createdAt: string;
    data?: Record<string, unknown>;
  }
  
  export interface ShopItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: 't-shirts' | 'golf-shirts' | 'caps' | 'mugs' | 'calendars';
    imageUrl: string;
    images: string[];
    stock: number;
  }
  
  export interface CartItem extends ShopItem {
    quantity: number;
  }
  
  export interface Insights {
    totalDonations: number;
    totalActivities: number;
    meetingsAttended: number;
    eventsParticipated: number;
    totalPoints: number;
  }
  
  export interface AdminMetrics {
    totalMembers: number;
    membershipGrowth: number;
    totalDonations: number;
    totalActivities: number;
    peopleServed: number;
    totalParticipants: number;
    registeredMembers: number;
    nonRegisteredMembers: number;
  }
  
  export interface Region {
    id: string;
    name: string;
    zones: Zone[];
  }
  
  export interface Zone {
    id: string;
    name: string;
    regionId: string;
    clubs: Club[];
  }
  
  export interface MembershipStatus {
    userId: string;
    isRegistered: boolean;
    registrationDate?: string;
    leoId: string;
    status: 'active' | 'inactive' | 'pending';
  }
  