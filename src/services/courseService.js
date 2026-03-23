import api from './api';
import { getToken } from '../utils/storage';

const getAuthHeader = async () => {
  const token = await getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Fetch all active courses (with user progress overlay)
 * GET /api/v1/customer/courses
 */
export const getAllCourses = async () => {
  const headers = await getAuthHeader();
  const response = await api.get('/customer/courses', headers);
  return response.data; // array of course objects
};

/**
 * Fetch a single course with its modules and submodules
 * GET /api/v1/customer/courses/:courseId
 */
export const getCourseDetails = async (courseId) => {
  const headers = await getAuthHeader();
  const response = await api.get(`/customer/courses/${courseId}`, headers);
  return response.data; // { course, modules, userProgress }
};
