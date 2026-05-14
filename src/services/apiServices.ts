import api from './api';

export const authService = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const resumeService = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  getResume: (id: string) => api.get(`/resume/${id}`),
};

export const jobService = {
  getJobs: () => api.get('/jobs'),
  searchJobs: (query: string) => api.get(`/jobs/search?q=${query}`),
  getRecommendations: () => api.get('/jobs/recommendations'),
  saveJob: (jobId: string) => api.post('/jobs/save', { jobId }),
  getSavedJobs: () => api.get('/jobs/saved'),
};

export const aiService = {
  customizeResume: (jobId: string) => api.post('/ai/customize-resume', { jobId }),
  generateEmail: (jobId: string) => api.post('/ai/generate-email', { jobId }),
  getStudyPlan: (jobId: string) => api.post('/ai/study-plan', { jobId }),
  autoApply: (jobId: string) => api.post('/automation/auto-apply', { jobId }),
};

export const interviewService = {
  startSession: (jobId: string) => api.post('/interview/questions', { jobId }),
  evaluateAnswer: (sessionId: string, answer: string) => 
    api.post('/interview/evaluate', { sessionId, answer }),
};

export const schedulerService = {
  addReminder: (data: any) => api.post('/scheduler/reminder', data),
  listReminders: () => api.get('/scheduler/reminders'),
  deleteReminder: (id: string) => api.delete(`/scheduler/reminder/${id}`),
};

export const profileService = {
  getProfile: () => api.get('/profile'),
  updateProfile: (data: any) => api.put('/profile', data),
  updateSkills: (skills: string[]) => api.post('/profile/skills', { skills }),
};
