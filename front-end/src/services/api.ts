// API Base URL
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Generic fetch wrapper with error handling and timeout
async function fetchAPI(endpoint: string, options?: RequestInit) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    console.error('API Error:', error);
    throw error;
  }
}

// Departments API
export const departmentsAPI = {
  // Get all departments
  getAll: async () => {
    return fetchAPI('/departments');
  },

  // Get department by slug
  getBySlug: async (slug: string) => {
    return fetchAPI(`/departments/${slug}`);
  },
};

// Consultants API
export const consultantsAPI = {
  // Get all consultants
  getAll: async () => {
    return fetchAPI('/consultants');
  },

  // Get consultant by ID
  getById: async (id: number) => {
    return fetchAPI(`/consultants/${id}`);
  },

  // Register new consultant
  register: async (data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    profession: string;
    experience: string;
    department_id: number;
    bio: string;
    price: string;
    image?: File | null;
  }) => {
    // If there's an image, use FormData
    if (data.image) {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value as string | Blob);
        }
      });

      return fetch(`${API_BASE_URL}/consultants`, {
        method: 'POST',
        body: formData,
      }).then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      });
    }

    // Otherwise use JSON
    return fetchAPI('/consultants', {
      method: 'POST',
      body: JSON.stringify({ ...data, completed_requests: 0 }),
    });
  },
};

// Consultation Requests API
export const consultationRequestsAPI = {
  // Create new consultation request
  create: async (data: {
    title: string;
    phone: string;
    description: string;
    consultation_date: string;
    consultant_id?: number;
  }) => {
    return fetchAPI('/consultation-requests', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Get all consultation requests (if needed)
  getAll: async () => {
    return fetchAPI('/consultation-requests');
  },
};

// Types for better TypeScript support
export interface Department {
  id: number;
  name: string;
  slug: string;
  status: number;
  consultants?: Consultant[];
}

export interface Consultant {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  profession: string;
  experience: string;
  department?: string;
  bio: string;
  price: string;
  status: boolean;
  completed_requests: number;
  image: string | null;
}

export interface ConsultationRequest {
  id?: number;
  title: string;
  phone: string;
  description: string;
  consultation_date: string;
  consultant_id?: number;
}

// Reports API
export const reportsAPI = {
  create: async (data: any) => {
    const response = await fetch(`${API_BASE_URL}/reports`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to submit report');
    }

    return response.json();
  },
};
