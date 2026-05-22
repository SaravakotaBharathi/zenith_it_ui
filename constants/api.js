export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,

  // Users
  GET_USER_PROFILE: `${API_BASE_URL}/users/profile`,
  UPDATE_USER_PROFILE: `${API_BASE_URL}/users/profile`,

  // Jobs
  GET_JOBS: `${API_BASE_URL}/jobs`,
  GET_JOB_BY_ID: (id) => `${API_BASE_URL}/jobs/${id}`,
  CREATE_JOB: `${API_BASE_URL}/jobs`,
  APPLY_JOB: (id) => `${API_BASE_URL}/jobs/${id}/apply`,

  // Internships
  GET_INTERNSHIPS: `${API_BASE_URL}/internships`,
  GET_INTERNSHIP_BY_ID: (id) => `${API_BASE_URL}/internships/${id}`,
  APPLY_INTERNSHIP: (id) => `${API_BASE_URL}/internships/${id}/apply`,

  // Freelancers
  GET_FREELANCERS: `${API_BASE_URL}/freelancers`,
  GET_FREELANCER_BY_ID: (id) => `${API_BASE_URL}/freelancers/${id}`,

  // Projects
  GET_PROJECTS: `${API_BASE_URL}/projects`,
  CREATE_PROJECT: `${API_BASE_URL}/projects`,
  BID_PROJECT: (id) => `${API_BASE_URL}/projects/${id}/bid`,

  // Companies
  GET_COMPANIES: `${API_BASE_URL}/companies`,
  GET_COMPANY_BY_ID: (id) => `${API_BASE_URL}/companies/${id}`,

  // Courses/Training
  GET_COURSES: `${API_BASE_URL}/courses`,
  GET_COURSE_BY_ID: (id) => `${API_BASE_URL}/courses/${id}`,
  ENROLL_COURSE: (id) => `${API_BASE_URL}/courses/${id}/enroll`,

  // Blogs
  GET_BLOGS: `${API_BASE_URL}/blogs`,
  GET_BLOG_BY_ID: (id) => `${API_BASE_URL}/blogs/${id}`,

  // Portfolio
  GET_PORTFOLIO: `${API_BASE_URL}/portfolio`,

  // Services
  GET_SERVICES: `${API_BASE_URL}/services`,

  // Contact
  CONTACT_US: `${API_BASE_URL}/contact`,
};
