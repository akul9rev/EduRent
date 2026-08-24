import { Equipment, College, RentalRequest, UserProfile, AppNotification } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// Helper for JWT Auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('edurent_jwt_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

const handleResponse = async (response: Response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'API Request failed');
  }
  return data;
};

export const apiService = {
  // AUTH
  auth: {
    login: async (email: string, password: string) => {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      return handleResponse(res);
    },
    register: async (userData: Record<string, any>) => {
      const res = await fetch(`${API_BASE_URL}/auth/register-student`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      return handleResponse(res);
    },
    registerAdmin: async (adminData: Record<string, any>) => {
      const res = await fetch(`${API_BASE_URL}/auth/register-admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adminData)
      });
      return handleResponse(res);
    },
    getMe: async () => {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    logout: async () => {
      localStorage.removeItem('edurent_jwt_token');
      return { success: true };
    }
  },

  // COLLEGES
  colleges: {
    getAll: async () => {
      const res = await fetch(`${API_BASE_URL}/colleges`);
      return handleResponse(res);
    },
    getById: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/colleges/${id}`);
      return handleResponse(res);
    },
    getEquipment: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/colleges/${id}/equipment`);
      return handleResponse(res);
    }
  },

  // EQUIPMENT
  equipment: {
    getAll: async (params?: Record<string, string>) => {
      const queryStr = params ? new URLSearchParams(params).toString() : '';
      const res = await fetch(`${API_BASE_URL}/equipment?${queryStr}`);
      return handleResponse(res);
    },
    getById: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/equipment/${id}`);
      return handleResponse(res);
    },
    create: async (data: Partial<Equipment>) => {
      const res = await fetch(`${API_BASE_URL}/equipment`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    },
    update: async (id: string, data: Partial<Equipment>) => {
      const res = await fetch(`${API_BASE_URL}/equipment/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    },
    updateStatus: async (id: string, availabilityStatus: string) => {
      const res = await fetch(`${API_BASE_URL}/equipment/${id}/status`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({ availabilityStatus })
      });
      return handleResponse(res);
    },
    delete: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/equipment/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    uploadImages: async (files: File[]) => {
      const formData = new FormData();
      files.forEach((file) => formData.append('images', file));

      const token = localStorage.getItem('edurent_jwt_token');
      const res = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: formData
      });
      return handleResponse(res);
    }
  },

  // REQUESTS
  requests: {
    create: async (requestData: { equipmentId: string; startDate: string; endDate: string; purpose: string; courseOrProject?: string; message?: string }) => {
      const res = await fetch(`${API_BASE_URL}/requests`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(requestData)
      });
      return handleResponse(res);
    },
    getMyRequests: async () => {
      const res = await fetch(`${API_BASE_URL}/requests/my`, {
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    getManagedRequests: async (college?: string) => {
      const queryStr = college ? `?college=${encodeURIComponent(college)}` : '';
      const res = await fetch(`${API_BASE_URL}/requests/manage${queryStr}`, {
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    getById: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/requests/${id}`, {
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    getPickupDetails: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/requests/${id}/pickup`, {
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    approve: async (id: string, pickupInfo?: Record<string, string>) => {
      const res = await fetch(`${API_BASE_URL}/requests/${id}/approve`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(pickupInfo || {})
      });
      return handleResponse(res);
    },
    reject: async (id: string, rejectionReason: string) => {
      const res = await fetch(`${API_BASE_URL}/requests/${id}/reject`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({ rejectionReason })
      });
      return handleResponse(res);
    },
    processReturn: async (id: string, returnInfo?: { returnCondition?: string; returnNotes?: string }) => {
      const res = await fetch(`${API_BASE_URL}/requests/${id}/return`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(returnInfo || {})
      });
      return handleResponse(res);
    },
    cancel: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/requests/${id}/cancel`, {
        method: 'PATCH',
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    }
  },

  // NOTIFICATIONS
  notifications: {
    getAll: async () => {
      const res = await fetch(`${API_BASE_URL}/notifications`, {
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    markRead: async (id: string) => {
      const res = await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
        method: 'PATCH',
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    },
    markAllRead: async () => {
      const res = await fetch(`${API_BASE_URL}/notifications/read-all`, {
        method: 'PATCH',
        headers: getAuthHeaders()
      });
      return handleResponse(res);
    }
  }
};
