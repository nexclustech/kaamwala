export type ServiceCategory =
  | 'All'
  | 'Electrician'
  | 'Plumber'
  | 'AC Technician'
  | 'Painter'
  | 'Carpenter'
  | 'Cleaner';

export interface ServiceTask {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
}

export interface Review {
  id: string;
  customerName: string;
  area: string;
  rating: number;
  date: string;
  serviceTitle: string;
  comment: string;
}

export interface Provider {
  id: string;
  name: string;
  businessName: string;
  category: Exclude<ServiceCategory, 'All'>;
  area: string;
  city: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  jobsCompleted: number;
  visitFee: number;
  startingPrice: number;
  responseTime: string;
  warranty: string;
  phone: string;
  verifiedLabel: string;
  bio: string;
  imageUrl: string;
  availability: string[];
  rateCard: ServiceTask[];
  reviews: Review[];
}

export type BookingStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string;
  referenceCode: string;
  providerId: string;
  providerName: string;
  providerCategory: Exclude<ServiceCategory, 'All'>;
  providerArea: string;
  providerPhone: string;
  providerImageUrl: string;
  taskId: string;
  taskTitle: string;
  price: number;
  date: string;
  timeSlot: string;
  customerName: string;
  customerPhone: string;
  address: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
  userReview?: {
    rating: number;
    comment: string;
    submittedAt: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'provider';
  text: string;
  timestamp: string;
}
