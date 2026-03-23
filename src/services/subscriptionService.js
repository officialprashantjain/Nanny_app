import api from "./api";

const subscriptionService = {
  /**
   * Get all active subscription plans for customers.
   * @returns {Promise<Object>} The API response with plans.
   */
  getAllPlans: async () => {
    try {
      const response = await api.get("/customer/subscriptions/plans");
      return response.data;
    } catch (error) {
      console.error("Error fetching subscription plans:", error);
      throw error;
    }
  },

  /**
   * Get the current user's active subscriptions.
   * @returns {Promise<Object>} The API response with user subscriptions.
   */
  getMySubscriptions: async () => {
    try {
      const response = await api.get("/customer/subscriptions/my");
      return response.data;
    } catch (error) {
      console.error("Error fetching my subscriptions:", error);
      throw error;
    }
  },
};

export default subscriptionService;
