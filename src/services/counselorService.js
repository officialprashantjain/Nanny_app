import api from "./api";

export const getCounselorCategories = async () => {
  return await api.get("/customer/counselors/categories");
};

export const getCounselorsByCategory = async (categoryId) => {
  return await api.get(`/customer/counselors/category/${categoryId}`);
};

export const getCounselorProfile = async (counselorId) => {
  return await api.get(`/customer/counselors/${counselorId}`);
};

export const getCounselorReviews = async (counselorId) => {
  return await api.get(`/customer/counselors/${counselorId}/reviews`);
};

export const bookSession = async (bookingData) => {
  return await api.post("/customer/counselors/book", bookingData);
};

export const getMyBookings = async () => {
  return await api.get("/customer/counselors/my-bookings");
};
