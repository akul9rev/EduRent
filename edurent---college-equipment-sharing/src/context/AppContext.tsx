import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { College, RentalRequest, UserProfile, AppNotification, Equipment } from '../types';
import { mockColleges } from '../data/colleges';
import { mockEquipment } from '../data/equipment';
import { storageService } from '../services/storageService';
import { apiService } from '../services/apiService';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
  duration?: number;
}

interface AppContextType {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  selectedCollege: College;
  setSelectedCollege: (college: College) => void;
  selectCollegeById: (id: string) => void;
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  isGuest: boolean;
  setIsGuest: (isGuest: boolean) => void;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  loginAsStudent: (user: UserProfile) => void;
  logoutToGuest: () => void;
  requests: RentalRequest[];
  createRequest: (
    data: Omit<RentalRequest, 'id' | 'requestId' | 'createdAt' | 'updatedAt' | 'status'>
  ) => RentalRequest;
  approveRequest: (requestId: string) => void;
  rejectRequest: (requestId: string, reason?: string) => void;
  completeRequest: (requestId: string) => void;
  cancelRequest: (requestId: string) => void;
  savedEquipmentIds: string[];
  toggleSaveEquipment: (equipmentId: string) => void;
  isEquipmentSaved: (equipmentId: string) => boolean;
  savedEquipment: Equipment[];
  notifications: AppNotification[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  toasts: ToastMessage[];
  showToast: (type: ToastMessage['type'], title: string, message?: string) => void;
  removeToast: (id: string) => void;
  allEquipment: Equipment[];
  addEquipment: (equipment: Equipment) => void;
  deleteEquipment: (equipmentId: string) => void;
  resetAllDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<'dark' | 'light'>(() => storageService.getTheme());
  const [selectedCollege, setSelectedCollegeState] = useState<College>(() =>
    storageService.getSelectedCollege()
  );

  // Sync theme class to document root
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    storageService.setTheme(theme);
  }, [theme]);

  const setTheme = useCallback((newTheme: 'dark' | 'light') => {
    setThemeState(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);
  const [currentUser, setCurrentUserState] = useState<UserProfile>(() =>
    storageService.getCurrentUser()
  );
  const [isGuest, setIsGuestState] = useState<boolean>(() =>
    storageService.getIsGuest()
  );
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [requests, setRequestsState] = useState<RentalRequest[]>(() =>
    storageService.getRequests()
  );
  const [savedEquipmentIds, setSavedEquipmentIdsState] = useState<string[]>(() =>
    storageService.getSavedEquipmentIds()
  );
  const [notifications, setNotificationsState] = useState<AppNotification[]>(() =>
    storageService.getNotifications()
  );
  const [allEquipmentState, setAllEquipmentState] = useState<Equipment[]>(() => mockEquipment);
  const [equipmentLoading, setEquipmentLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Map backend shortName to frontend college id slug
  const shortNameToId = (shortName: string): string => {
    const map: Record<string, string> = {
      'SRM IST': 'srm-ist',
      'VIT Vellore': 'vit-university',
      'IIT Madras': 'iit-madras',
      'Anna University': 'anna-university',
      'BITS Pilani': 'bits-pilani',
      'NIT Trichy': 'nit-trichy',
    };
    return map[shortName] || shortName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  };

  // Map a raw API equipment object to the frontend Equipment type
  const mapApiEquipment = (raw: any): Equipment => ({
    id: raw._id || raw.id,
    collegeId: shortNameToId(raw.college),
    name: raw.name,
    tagline: raw.tagline,
    description: raw.description,
    category: raw.category,
    images: raw.images || [],
    condition: raw.condition as Equipment['condition'],
    availability: (raw.availabilityStatus || 'AVAILABLE') as Equipment['availability'],
    accessPolicy: (raw.accessPolicy || 'OPEN') as Equipment['accessPolicy'],
    location: raw.location || '',
    building: raw.building || '',
    room: raw.room || '',
    department: raw.department || '',
    specifications: raw.specifications || {},
    rentalPrice: raw.rentalPrice || 0,
    securityDeposit: raw.securityDeposit || 0,
    maxRentalDays: raw.maxRentalDays || 7,
    provider: raw.provider || {
      name: 'Lab Administrator',
      role: 'Lab Manager',
      department: raw.department || '',
      labName: raw.lab || '',
      email: 'lab@college.edu',
    },
    lastInspection: raw.lastInspection || 'August 2026',
    createdAt: raw.createdAt || new Date().toISOString(),
    totalUnits: raw.quantity || 1,
    availableUnits: raw.availableQuantity ?? raw.quantity ?? 1,
    instructions: raw.pickupInstructions ? [raw.pickupInstructions] : ['Present student ID at lab counter'],
    popular: false,
  });

  // Fetch equipment from API on mount
  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/equipment?limit=200');
        if (res.ok) {
          const data = await res.json();
          const mapped = (data.equipment || []).map(mapApiEquipment);
          if (mapped.length > 0) {
            setAllEquipmentState(mapped);
          }
        }
      } catch {
        // API unavailable — keep mock data
      } finally {
        setEquipmentLoading(false);
      }
    };
    fetchEquipment();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addEquipment = useCallback((newEq: Equipment) => {
    setAllEquipmentState((prev) => [newEq, ...prev]);
  }, []);

  const deleteEquipment = useCallback((equipmentId: string) => {
    setAllEquipmentState((prev) => prev.filter((item) => item.id !== equipmentId));
    apiService.equipment.delete(equipmentId).catch(() => {});
  }, []);

  // Show Toast helper
  const showToast = useCallback(
    (type: ToastMessage['type'], title: string, message?: string, duration: number = 4000) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
      const newToast: ToastMessage = { id, type, title, message, duration };
      setToasts((prev) => [...prev, newToast]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setIsGuest = useCallback((guest: boolean) => {
    storageService.setIsGuest(guest);
    setIsGuestState(guest);
  }, []);

  const openLoginModal = useCallback(() => {
    setIsLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setIsLoginModalOpen(false);
  }, []);

  const loginAsStudent = useCallback((user: UserProfile) => {
    storageService.setCurrentUser(user);
    storageService.setIsGuest(false);
    setCurrentUserState(user);
    setIsGuestState(false);
    setIsLoginModalOpen(false);
    showToast('success', `Welcome, ${user.name}!`, `Authenticated via ${user.collegeName} SSO.`);
  }, [showToast]);

  const logoutToGuest = useCallback(() => {
    storageService.setIsGuest(true);
    setIsGuestState(true);
    setIsLoginModalOpen(false);
    showToast('info', 'Browsing as Guest', 'You can sign in with Campus SSO anytime.');
  }, [showToast]);


  const setSelectedCollege = useCallback((college: College) => {
    storageService.setSelectedCollegeId(college.id);
    setSelectedCollegeState(college);
  }, []);

  const selectCollegeById = useCallback(
    (id: string) => {
      const found = mockColleges.find((c) => c.id === id);
      if (found) {
        setSelectedCollege(found);
      }
    },
    [setSelectedCollege]
  );

  const setCurrentUser = useCallback((user: UserProfile) => {
    storageService.setCurrentUser(user);
    setCurrentUserState(user);
  }, []);

  const toggleSaveEquipment = useCallback(
    (equipmentId: string) => {
      const updated = storageService.toggleSaveEquipment(equipmentId);
      setSavedEquipmentIdsState(updated);
      const isSaved = updated.includes(equipmentId);
      const eq = mockEquipment.find((e) => e.id === equipmentId);
      const name = eq ? eq.name : 'Equipment';
      if (isSaved) {
        showToast('success', 'Saved to Bookmarks', `${name} added to your saved list.`);
      } else {
        showToast('info', 'Removed from Bookmarks', `${name} removed from your saved list.`);
      }
    },
    [showToast]
  );

  const isEquipmentSaved = useCallback(
    (equipmentId: string) => {
      return savedEquipmentIds.includes(equipmentId);
    },
    [savedEquipmentIds]
  );

  const savedEquipment = mockEquipment.filter((e) => savedEquipmentIds.includes(e.id));

  // Request handlers
  const createRequest = useCallback(
    (
      data: Omit<RentalRequest, 'id' | 'requestId' | 'createdAt' | 'updatedAt' | 'status'>
    ): RentalRequest => {
      // Execute API call asynchronously
      apiService.requests.create({
        equipmentId: data.equipmentId,
        startDate: data.startDate,
        endDate: data.endDate,
        purpose: data.purpose,
        courseOrProject: data.projectCourse
      }).then(() => {
        apiService.requests.getMyRequests().then((res) => {
          if (res.requests) setRequestsState(res.requests);
        }).catch(() => {});
      }).catch(() => {});

      const newReq = storageService.addRequest(data);
      setRequestsState(storageService.getRequests());
      setNotificationsState(storageService.getNotifications());
      showToast(
        'success',
        'Rental Request Submitted!',
        `Your request #${newReq.requestId} was submitted for laboratory review.`
      );
      return newReq;
    },
    [showToast]
  );

  const approveRequest = useCallback(
    (requestId: string) => {
      apiService.requests.approve(requestId).catch(() => {});

      const updated = storageService.updateRequestStatus(requestId, 'APPROVED');
      if (updated) {
        setRequestsState(storageService.getRequests());
        setNotificationsState(storageService.getNotifications());
        showToast(
          'success',
          'Request Approved!',
          `Equipment request #${updated.requestId} is approved. Pickup details are now ready.`
        );
      }
    },
    [showToast]
  );

  const rejectRequest = useCallback(
    (requestId: string, reason?: string) => {
      apiService.requests.reject(requestId, reason || 'Administrative lab conflict.').catch(() => {});

      const updated = storageService.updateRequestStatus(
        requestId,
        'REJECTED',
        reason || 'Administrative lab scheduling conflict.'
      );
      if (updated) {
        setRequestsState(storageService.getRequests());
        setNotificationsState(storageService.getNotifications());
        showToast(
          'warning',
          'Request Declined',
          `Equipment request #${updated.requestId} was marked as rejected.`
        );
      }
    },
    [showToast]
  );

  const completeRequest = useCallback(
    (requestId: string) => {
      apiService.requests.processReturn(requestId).catch(() => {});

      const updated = storageService.updateRequestStatus(requestId, 'COMPLETED');
      if (updated) {
        setRequestsState(storageService.getRequests());
        setNotificationsState(storageService.getNotifications());
        showToast(
          'info',
          'Rental Completed',
          `Equipment request #${updated.requestId} marked as returned and completed.`
        );
      }
    },
    [showToast]
  );

  const cancelRequest = useCallback(
    (requestId: string) => {
      apiService.requests.cancel(requestId).catch(() => {});
      storageService.deleteRequest(requestId);
      setRequestsState(storageService.getRequests());
      showToast('info', 'Request Cancelled', 'The rental request has been cancelled.');
    },
    [showToast]
  );

  // Notification handlers
  const markNotificationAsRead = useCallback((id: string) => {
    storageService.markNotificationAsRead(id);
    setNotificationsState(storageService.getNotifications());
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    storageService.markAllNotificationsAsRead();
    setNotificationsState(storageService.getNotifications());
    showToast('info', 'All Marked Read', 'All notifications marked as read.');
  }, [showToast]);

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  const resetAllDemoData = useCallback(() => {
    storageService.resetAllData();
    setSelectedCollegeState(storageService.getSelectedCollege());
    setCurrentUserState(storageService.getCurrentUser());
    setRequestsState(storageService.getRequests());
    setSavedEquipmentIdsState(storageService.getSavedEquipmentIds());
    setNotificationsState(storageService.getNotifications());
    showToast('info', 'Demo Data Reset', 'All records restored to clean mock defaults.');
  }, [showToast]);

  // Sync state if localStorage changes elsewhere
  useEffect(() => {
    const handleStorage = () => {
      setSelectedCollegeState(storageService.getSelectedCollege());
      setCurrentUserState(storageService.getCurrentUser());
      setIsGuestState(storageService.getIsGuest());
      setRequestsState(storageService.getRequests());
      setSavedEquipmentIdsState(storageService.getSavedEquipmentIds());
      setNotificationsState(storageService.getNotifications());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <AppContext.Provider
      value={{
        selectedCollege,
        setSelectedCollege,
        selectCollegeById,
        currentUser,
        setCurrentUser,
        isGuest,
        setIsGuest,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        loginAsStudent,
        logoutToGuest,
        requests,
        createRequest,
        approveRequest,
        rejectRequest,
        completeRequest,
        cancelRequest,
        savedEquipmentIds,
        toggleSaveEquipment,
        isEquipmentSaved,
        savedEquipment,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        toasts,
        showToast,
        removeToast,
        allEquipment: allEquipmentState,
        addEquipment,
        deleteEquipment,
        resetAllDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
