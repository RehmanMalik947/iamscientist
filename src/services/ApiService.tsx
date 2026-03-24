import axios from 'axios';

// Live development backend URL
export const BASE_URL = 'https://dev.iamscientist.ai';
// export const BASE_URL = 'http://192.168.10.8:6001';

// Create a configured axios instance
export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const authAPI = {
  // Common register function used by both students and organizations
  register: (data: any) => api.post('/scientist/user/register', data),

  // Login endpoint
  login: (data: any) => api.post('/scientist/user/login', data),
};

export const contestAPI = {
  // Register a single student to a contest
  registerSingle: (data: any) =>
    api.post('/scientist/contest/single-student', data),

  // Register multiple students at once to a contest
  registerMultiple: (data: any[]) =>
    api.post('/scientist/contest/multiple-student', { data }),

  // Get all registered contests for a specific user ID
  getByUserId: (userId: number) =>
    api.get(`/scientist/contest/getByUserId/${userId}`),
};

export const helpAPI = {
  // Submit a help desk ticket
  submit: (data: {
    Name: string;
    phone: string;
    email: string;
    message: string;
  }) => api.post('/scientist/help/create', data),
};

export const aiToolsAPI = {
  // Free AI tools via Gemini
  generate: (prompt: string) => api.post('/scientist/free/chat', { prompt }),
};

export const enquiryAPI = {
  // Submit a course or general enquiry
  create: (data: any) => api.post('/scientist/enquiry/create-mobile', data),
};

export const emailAPI = {
  // Subscribe to newsletter
  subscribe: (email: string) => api.post('/scientist/email/send', { email }),
};

export default api;
