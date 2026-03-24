import api from './api';

/**
 * Fetch all active courses (with user progress overlay)
 * GET /api/v1/customer/courses
 * api.js already unwraps response.data, so result = { success, data: [...] }
 */
export const getAllCourses = async () => {
  const result = await api.get('/customer/courses');
  return result?.data || result;
};

/**
 * Fetch a single course with its modules and submodules
 * GET /api/v1/customer/courses/:courseId
 */
export const getCourseDetails = async (courseId) => {
  const result = await api.get(`/customer/courses/${courseId}`);
  return result?.data || result;
};
