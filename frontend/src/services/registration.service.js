import { apiRequest } from "./api.js";

const registrationService = {
  async getRegistrations() {
    const data = await apiRequest("/api/registrations");
    return data.registrations;
  },

  createRegistration(registration) {
    return apiRequest("/api/registrations", {
      method: "POST",
      body: JSON.stringify(registration),
    });
  },
};

export default registrationService;
