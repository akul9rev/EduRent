import { College, RentalRequest, UserProfile, AppNotification } from '../types';
import { mockColleges } from '../data/colleges';
import { defaultUser } from '../data/users';
import { initialMockRequests } from '../data/requests';

const STORAGE_KEYS = {
  COLLEGE_ID: 'edurent_selected_college_id',
  USER: 'edurent_current_user',
  REQUESTS: 'edurent_rental_requests',
  SAVED_EQUIPMENT: 'edurent_saved_equipment_ids',
  NOTIFICATIONS: 'edurent_notifications',
  IS_GUEST: 'edurent_is_guest_mode',
  THEME: 'edurent_theme_mode',
};

export const storageService = {
  // Theme state
  getTheme(): 'dark' | 'light' {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    // Default to dark mode as requested by user
    return 'dark';
  },

  setTheme(theme: 'dark' | 'light'): void {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Guest mode state
  getIsGuest(): boolean {
    const saved = localStorage.getItem(STORAGE_KEYS.IS_GUEST);
    if (saved !== null) {
      return saved === 'true';
    }
    return false;
  },

  setIsGuest(isGuest: boolean): void {
    localStorage.setItem(STORAGE_KEYS.IS_GUEST, String(isGuest));
  },

  // College
  getSelectedCollegeId(): string {
    const saved = localStorage.getItem(STORAGE_KEYS.COLLEGE_ID);
    if (saved && mockColleges.some((c) => c.id === saved)) {
      return saved;
    }
    return 'srm-ist'; // Default college
  },

  setSelectedCollegeId(collegeId: string): void {
    localStorage.setItem(STORAGE_KEYS.COLLEGE_ID, collegeId);
  },

  getSelectedCollege(): College {
    const id = this.getSelectedCollegeId();
    const found = mockColleges.find((c) => c.id === id);
    return found || mockColleges[0];
  },

  // User Profile
  getCurrentUser(): UserProfile {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore parse error
    }
    return defaultUser;
  },

  setCurrentUser(user: UserProfile): void {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  // Saved / Bookmarked Equipment
  getSavedEquipmentIds(): string[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SAVED_EQUIPMENT);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return defaultUser.savedEquipmentIds || [];
  },

  setSavedEquipmentIds(ids: string[]): void {
    localStorage.setItem(STORAGE_KEYS.SAVED_EQUIPMENT, JSON.stringify(ids));
  },

  toggleSaveEquipment(equipmentId: string): string[] {
    const current = this.getSavedEquipmentIds();
    const updated = current.includes(equipmentId)
      ? current.filter((id) => id !== equipmentId)
      : [...current, equipmentId];
    this.setSavedEquipmentIds(updated);
    return updated;
  },

  // Rental Requests
  getRequests(): RentalRequest[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REQUESTS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    // Initialize with mock requests if first run
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(initialMockRequests));
    return initialMockRequests;
  },

  saveRequests(requests: RentalRequest[]): void {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
  },

  addRequest(
    requestData: Omit<RentalRequest, 'id' | 'requestId' | 'createdAt' | 'updatedAt' | 'status'>
  ): RentalRequest {
    const requests = this.getRequests();
    const randIdNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `req-${Date.now()}`;
    const requestId = `REQ-2026-${randIdNum}`;
    const nowIso = new Date().toISOString();

    const newRequest: RentalRequest = {
      ...requestData,
      id: newId,
      requestId,
      status: 'PENDING',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const updated = [newRequest, ...requests];
    this.saveRequests(updated);

    // Auto-add notification
    this.addNotification({
      id: `notif-${Date.now()}`,
      title: 'Rental Request Submitted',
      message: `Your request for ${newRequest.equipmentName} (${requestId}) has been sent for lab approval.`,
      time: 'Just now',
      read: false,
      type: 'info',
      link: '/requests'
    });

    return newRequest;
  },

  updateRequestStatus(
    id: string,
    status: 'APPROVED' | 'REJECTED' | 'COMPLETED' | 'PENDING',
    reason?: string
  ): RentalRequest | null {
    const requests = this.getRequests();
    const index = requests.findIndex((r) => r.id === id || r.requestId === id);
    if (index === -1) return null;

    const current = requests[index];
    const updatedRequest: RentalRequest = {
      ...current,
      status,
      updatedAt: new Date().toISOString(),
      rejectionReason: status === 'REJECTED' ? reason || 'Administrative schedule conflict.' : undefined,
    };

    // If approving and pickup details don't exist, create realistic pickup details
    if (status === 'APPROVED' && !updatedRequest.pickupDetails) {
      const pickupDateObj = new Date(current.startDate);
      const formattedDate = pickupDateObj.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
      
      updatedRequest.pickupDetails = {
        date: formattedDate,
        window: '2:00 PM – 5:00 PM',
        location: `${current.department} Lab`,
        building: 'Academic Tech Complex Block 2',
        room: 'Room 204 (Equipment Bay)',
        contactPerson: 'Dr. Lab In-Charge',
        contactRole: 'Equipment Administrator',
        contactPhone: '+91 44 2741 7000',
        contactEmail: 'equipment.admin@campus.edu',
        pickupCode: `EDR-${current.requestId.replace('REQ-2026-', '')}-CAMPUS`,
        instructions: [
          'Bring your official student physical ID card.',
          `Present your digital pickup pass with code ${`EDR-${current.requestId.replace('REQ-2026-', '')}-CAMPUS`}.`,
          'Inspect equipment condition and test power-on before leaving the counter.',
          'Return on or before ' + current.endDate + '.'
        ]
      };
    }

    requests[index] = updatedRequest;
    this.saveRequests(requests);

    // Trigger notification
    if (status === 'APPROVED') {
      this.addNotification({
        id: `notif-${Date.now()}`,
        title: 'Equipment Rental Approved!',
        message: `Your request for ${updatedRequest.equipmentName} was approved. Ready for pickup!`,
        time: 'Just now',
        read: false,
        type: 'pickup',
        link: `/request/${updatedRequest.id}/pickup`
      });
    } else if (status === 'REJECTED') {
      this.addNotification({
        id: `notif-${Date.now()}`,
        title: 'Request Declined',
        message: `Your request for ${updatedRequest.equipmentName} could not be approved at this time.`,
        time: 'Just now',
        read: false,
        type: 'warning',
        link: '/requests'
      });
    }

    return updatedRequest;
  },

  deleteRequest(id: string): void {
    const requests = this.getRequests();
    const updated = requests.filter((r) => r.id !== id && r.requestId !== id);
    this.saveRequests(updated);
  },

  // Notifications
  getNotifications(): AppNotification[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    const initialNotifs: AppNotification[] = [
      {
        id: 'notif-1',
        title: 'Pickup Available: Keysight Oscilloscope',
        message: 'Your rental REQ-2026-8941 is ready at Tech Park Block 3, Room 304.',
        time: '2 hours ago',
        read: false,
        type: 'pickup',
        link: '/request/req-001/pickup'
      },
      {
        id: 'notif-2',
        title: 'Request Approved: Jetson Orin Nano',
        message: 'Dr. Sen approved your request REQ-2026-9012 for the Robotics Rover project.',
        time: '1 day ago',
        read: true,
        type: 'success',
        link: '/request/req-002/pickup'
      },
      {
        id: 'notif-3',
        title: 'Welcome to EduRent!',
        message: 'Browse and borrow high-grade lab gear directly through your university credentials.',
        time: '3 days ago',
        read: true,
        type: 'info'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(initialNotifs));
    return initialNotifs;
  },

  saveNotifications(notifs: AppNotification[]): void {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  addNotification(notif: AppNotification): void {
    const current = this.getNotifications();
    this.saveNotifications([notif, ...current]);
  },

  markNotificationAsRead(id: string): void {
    const current = this.getNotifications();
    const updated = current.map((n) => (n.id === id ? { ...n, read: true } : n));
    this.saveNotifications(updated);
  },

  markAllNotificationsAsRead(): void {
    const current = this.getNotifications();
    const updated = current.map((n) => ({ ...n, read: true }));
    this.saveNotifications(updated);
  },

  // Reset to original mock state
  resetAllData(): void {
    localStorage.removeItem(STORAGE_KEYS.COLLEGE_ID);
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.REQUESTS);
    localStorage.removeItem(STORAGE_KEYS.SAVED_EQUIPMENT);
    localStorage.removeItem(STORAGE_KEYS.NOTIFICATIONS);
    localStorage.setItem(STORAGE_KEYS.COLLEGE_ID, 'srm-ist');
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(initialMockRequests));
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(defaultUser));
  }
};
