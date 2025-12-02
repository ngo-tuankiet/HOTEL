// @ts-ignore - Nuxt auto-imports
export const useApi = () => {
  // @ts-ignore - Nuxt auto-import
  const config = useRuntimeConfig();
  // @ts-ignore - Pinia auto-import
  const authStore = useAuthStore();

  const apiCall = async (endpoint: string, options: any = {}) => {
    const headers: any = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Thêm token nếu có
    if (authStore.token) {
      headers.Authorization = `Bearer ${authStore.token}`;
    }

    try {
      // @ts-ignore - Nuxt auto-import
      const response = await $fetch(`${config.public.apiBase}${endpoint}`, {
        ...options,
        headers,
      });
      return response;
    } catch (error: any) {
      console.error('API Error:', error);
      throw error;
    }
  };

  return {
    // Auth APIs
    sendOtp: (email: string) => apiCall('/auth/send-otp', {
      method: 'POST',
      body: { email },
    }),

    verifyOtp: (email: string, otp: string) => apiCall('/auth/verify-otp', {
      method: 'POST',
      body: { email, otp },
    }),

    register: (data: any) => apiCall('/auth/register', {
      method: 'POST',
      body: data,
    }),

    login: (email: string, password: string) => apiCall('/auth/login', {
      method: 'POST',
      body: { email, password },
    }),

    resetPassword: (email: string, newPassword: string) => apiCall('/auth/reset-password', {
      method: 'POST',
      body: { email, newPassword },
    }),

    // Room Type APIs
    getAllRoomTypes: () => apiCall('/room-types', {
      method: 'GET',
    }),

    searchRoomTypes: (params: {
      check_in_date: string,
      check_out_date: string,
      adult: number,
      children: number,
      quantity: number
    }) => {
      const queryString = new URLSearchParams({
        check_in_date: params.check_in_date,
        check_out_date: params.check_out_date,
        adult: params.adult.toString(),
        children: params.children.toString(),
        quantity: params.quantity.toString(),
      }).toString();
      
      return apiCall(`/room-types?${queryString}`, {
        method: 'GET',
      });
    },

    getRoomTypeById: (id: number) => apiCall(`/room-types/${id}`, {
      method: 'GET',
    }),

    uploadRoomTypeImages: (roomTypeId: number, formData: FormData) => apiCall(`/room-types/${roomTypeId}/images`, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set content-type for FormData
    }),

    // Booking APIs
    previewBooking: (data: any) => apiCall('/bookings2/preview', {
      method: 'POST',
      body: data,
    }),

    holdRooms: (data: any) => apiCall('/bookings2/hold', {
      method: 'POST',
      body: data,
    }),

    confirmBooking: (data: any) => apiCall('/bookings2/confirm', {
      method: 'POST',
      body: data,
    }),

    getAdditionalServices: (roomTypeId: number) => apiCall(`/bookings2/room-types/${roomTypeId}/services`, {
      method: 'GET',
    }),

    // Admin APIs
    getAllUsers: () => apiCall('/admin/users', {
      method: 'GET',
    }),

    getUserById: (id: number) => apiCall(`/admin/users/${id}`, {
      method: 'GET',
    }),

    createUser: (data: any) => apiCall('/admin/users', {
      method: 'POST',
      body: data,
    }),

    updateUser: (id: number, data: any) => apiCall(`/admin/users/${id}`, {
      method: 'PUT',
      body: data,
    }),

    deleteUser: (id: number) => apiCall(`/admin/users/${id}`, {
      method: 'DELETE',
    }),

    // Admin Room Types
    adminGetAllRoomTypes: () => apiCall('/admin/room-types', {
      method: 'GET',
    }),

    createRoomType: (data: any) => apiCall('/admin/room-types', {
      method: 'POST',
      body: data,
    }),

    updateRoomType: (id: number, data: any) => apiCall(`/admin/room-types/${id}`, {
      method: 'PUT',
      body: data,
    }),

    deleteRoomType: (id: number) => apiCall(`/admin/room-types/${id}`, {
      method: 'DELETE',
    }),

    // Admin Bookings
    getAllBookings: (status?: string) => {
      const query = status ? `?status=${status}` : '';
      return apiCall(`/admin/bookings${query}`, {
        method: 'GET',
      });
    },

    getBookingById: (id: number) => apiCall(`/admin/bookings/${id}`, {
      method: 'GET',
    }),

    updateBookingStatus: (id: number, status: string) => apiCall(`/admin/bookings/${id}/status`, {
      method: 'PATCH',
      body: { status },
    }),

    getBookingStats: () => apiCall('/admin/bookings/stats', {
      method: 'GET',
    }),

    // Admin Services
    getAllServices: (type?: string, is_active?: boolean) => {
      const params = new URLSearchParams();
      if (type) params.append('type', type);
      if (is_active !== undefined) params.append('is_active', is_active.toString());
      const query = params.toString() ? `?${params.toString()}` : '';
      return apiCall(`/admin/services${query}`, {
        method: 'GET',
      });
    },

    createService: (data: any) => apiCall('/admin/services', {
      method: 'POST',
      body: data,
    }),

    updateService: (id: number, data: any) => apiCall(`/admin/services/${id}`, {
      method: 'PUT',
      body: data,
    }),

    deleteService: (id: number) => apiCall(`/admin/services/${id}`, {
      method: 'DELETE',
    }),

    toggleServiceStatus: (id: number) => apiCall(`/admin/services/${id}/toggle`, {
      method: 'PATCH',
    }),

    // Admin Reports
    getRevenueReport: (start_date?: string, end_date?: string) => {
      const params = new URLSearchParams();
      if (start_date) params.append('start_date', start_date);
      if (end_date) params.append('end_date', end_date);
      const query = params.toString() ? `?${params.toString()}` : '';
      return apiCall(`/admin/reports/revenue${query}`, {
        method: 'GET',
      });
    },
  };
};
