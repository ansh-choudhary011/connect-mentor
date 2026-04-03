import api from "./api";

/**
 * Send a mentorship request to a mentor
 */
export const sendMentorRequest = async (mentorId) => {
  try {
    if (!mentorId) {
      throw new Error("Mentor ID is required");
    }

    console.log("📤 Sending mentor request to:", mentorId);

    const response = await api.post("/requests/send", {
      mentorId,
    });

    return {
      success: true,
      data: response.data,
      message: response.data?.message || "Request sent successfully",
    };
  } catch (error) {
    console.error(
      "❌ Send Request Error:",
      error.response?.data || error.message
    );

    return {
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to send request",
      error,
    };
  }
};

/**
 * Get mentor incoming requests
 */
export const getMentorRequests = async () => {
  try {
    const response = await api.get("/requests/mentor");

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("❌ Fetch Requests Error:", error);

    return {
      success: false,
      message: error.response?.data?.message || "Failed to fetch requests",
      data: [],
      error,
    };
  }
};

/**
 * Accept a mentorship request
 */
export const acceptMentorRequest = async (requestId) => {
  try {
    const response = await api.put(`/requests/${requestId}/accept`);

    return {
      success: true,
      data: response.data,
      message: response.data?.message || "Request accepted",
    };
  } catch (error) {
    console.error("❌ Accept Request Error:", error);

    return {
      success: false,
      message: error.response?.data?.message || "Failed to accept request",
      error,
    };
  }
};

/**
 * Reject a mentorship request
 */
export const rejectMentorRequest = async (requestId) => {
  try {
    const response = await api.put(`/requests/${requestId}/reject`);

    return {
      success: true,
      data: response.data,
      message: response.data?.message || "Request rejected",
    };
  } catch (error) {
    console.error("❌ Reject Request Error:", error);

    return {
      success: false,
      message: error.response?.data?.message || "Failed to reject request",
      error,
    };
  }
};

/**
 * Get accepted connections for student
 */
export const getAcceptedConnections = async () => {
  try {
    const response = await api.get("/connections/student");

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("❌ Fetch Connections Error:", error);

    return {
      success: false,
      message: error.response?.data?.message || "Failed to fetch connections",
      data: [],
      error,
    };
  }
};