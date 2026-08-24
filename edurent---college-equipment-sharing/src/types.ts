export type EquipmentCondition = 'Excellent' | 'Good' | 'Fair';
export type EquipmentAvailability = 'AVAILABLE' | 'LIMITED' | 'UNAVAILABLE';
export type RequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
export type AccessPolicy = 'OPEN' | 'PARTNER_ONLY' | 'OWN_COLLEGE_ONLY';

export interface College {
  id: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  logo: string;
  bannerImage: string;
  equipmentCount: number;
  availableEquipmentCount: number;
  departments: string[];
  status: 'active' | 'partner';
  address: string;
  verifiedLabsCount: number;
  nearbyCollegeIds: string[];
}

export interface Equipment {
  id: string;
  collegeId: string;
  name: string;
  tagline?: string;
  description: string;
  category: string;
  images: string[];
  condition: EquipmentCondition;
  availability: EquipmentAvailability;
  accessPolicy: AccessPolicy;
  location: string;
  building: string;
  room: string;
  department: string;
  specifications: Record<string, string>;
  rentalPrice: number; // 0 for free/funded or ₹/day
  securityDeposit: number;
  maxRentalDays: number;
  provider: {
    name: string;
    role: string;
    department: string;
    labName: string;
    email: string;
    phone?: string;
  };
  lastInspection: string;
  createdAt: string;
  totalUnits: number;
  availableUnits: number;
  instructions: string[];
  includedItems?: string[];
  safetyGuidelines?: string[];
  rating?: number;
  reviewCount?: number;
  popular?: boolean;
}

export interface PickupDetails {
  date: string;
  window: string;
  location: string;
  building: string;
  room: string;
  contactPerson: string;
  contactRole: string;
  contactPhone: string;
  contactEmail: string;
  pickupCode: string;
  instructions: string[];
}

export interface RentalRequest {
  id: string;
  requestId: string; // e.g. "REQ-2026-8941"
  equipmentId: string;
  equipmentName: string;
  equipmentImage: string;
  equipmentCategory: string;
  collegeId: string;
  collegeName: string;
  department: string;
  userId: string;
  userName: string;
  studentName?: string;
  studentCollege?: string;
  userEmail: string;
  userPhone: string;
  userStudentId: string;
  userDept: string;
  startDate: string;
  endDate: string;
  durationDays: number;
  purpose: string;
  projectCourse?: string;
  rentalPricePerDay: number;
  rentalTotal: number;
  securityDeposit: number;
  totalCost: number;
  status: RequestStatus;
  rejectionReason?: string;
  pickupDetails?: PickupDetails;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role?: string;
  studentId: string;
  collegeId: string;
  collegeName: string;
  department: string;
  year: string;
  degree: string;
  dob?: string;
  course?: string;
  address?: string;
  city?: string;
  avatar: string;
  phone: string;
  savedEquipmentIds: string[];
  joinedDate: string;
}

export interface FilterState {
  search: string;
  category: string;
  availability: string;
  condition: string;
  department: string;
  accessPolicy: string;
  minPrice: number;
  maxPrice: number;
  sortBy: 'recommended' | 'available' | 'newest' | 'price_asc' | 'price_desc';
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'pickup';
  link?: string;
}

export interface CampusActivityTicker {
  id: string;
  studentName: string;
  studentCollege: string;
  equipmentName: string;
  action: 'borrowed' | 'returned' | 'calibrated' | 'reserved';
  timeAgo: string;
  department: string;
  category: string;
}

export interface SavingsProjectPreset {
  id: string;
  title: string;
  category: string;
  suggestedDuration: number;
  marketPurchasePrice: number;
  marketCommercialLeasePrice: number;
  edurentPricePerDay: number;
  description: string;
  equipmentExamples: string[];
}

