import api from "./api";

const subscriptionService = {
  /**
   * Get all active subscription plans for customers.
   * GET /api/v1/customer/subscriptions/plans
   * api.js unwraps response.data automatically.
   */
  getAllPlans: async () => {
    const result = await api.get("/customer/subscriptions/plans");
    return result?.data || result;
  },

  /**
   * Get the current user's active subscriptions.
   * GET /api/v1/customer/subscriptions/my
   */
  getMySubscriptions: async () => {
    const result = await api.get("/customer/subscriptions/my");
    return result?.data || result;
  },
};

export default subscriptionService;
