<template>
  <div class="py-12 bg-gray-50 min-h-screen">
    <div class="container-custom max-w-4xl">
      <h1 class="text-4xl font-bold mb-8">Xác nhận đặt phòng</h1>

      <div class="space-y-6">
        <!-- Guest Information -->
        <div class="card p-6">
          <h2 class="text-2xl font-bold mb-4">Thông tin khách hàng</h2>
          <form @submit.prevent="handleConfirm" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-1">Họ *</label>
                <input 
                  v-model="guestInfo.last_name" 
                  type="text" 
                  class="input"
                  required
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Tên *</label>
                <input 
                  v-model="guestInfo.first_name" 
                  type="text" 
                  class="input"
                  required
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Email *</label>
              <input 
                v-model="guestInfo.email" 
                type="email" 
                class="input"
                required
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Số điện thoại *</label>
              <input 
                v-model="guestInfo.phone" 
                type="tel" 
                class="input"
                required
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Yêu cầu đặc biệt</label>
              <textarea 
                v-model="guestInfo.special_requests" 
                class="input"
                rows="3"
                placeholder="Ví dụ: Phòng tầng cao, gần thang máy..."
              ></textarea>
            </div>
          </form>
        </div>

        <!-- Payment Method -->
        <div class="card p-6">
          <h2 class="text-2xl font-bold mb-4">Phương thức thanh toán</h2>
          <div class="p-4 border-2 border-primary-500 rounded-lg bg-primary-50">
            <div class="flex items-center">
              <Icon name="mdi:cash" class="text-3xl text-primary-600 mr-3" />
              <div class="flex-grow">
                <p class="font-semibold text-lg">Thanh toán tại khách sạn</p>
                <p class="text-sm text-gray-600">Quý khách vui lòng thanh toán khi nhận phòng</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Booking Summary -->
        <div class="card p-6 bg-primary-50">
          <h2 class="text-2xl font-bold mb-4">Tóm tắt đặt phòng</h2>
          <div class="space-y-3">
            <div class="flex justify-between">
              <span>Nhận phòng:</span>
              <span class="font-semibold">{{ bookingStore.checkIn }}</span>
            </div>
            <div class="flex justify-between">
              <span>Trả phòng:</span>
              <span class="font-semibold">{{ bookingStore.checkOut }}</span>
            </div>
            <div class="flex justify-between">
              <span>Số đêm:</span>
              <span class="font-semibold">{{ bookingStore.totalNights }} đêm</span>
            </div>
            
            <!-- Room details -->
            <div v-if="roomDetails.length > 0" class="border-t pt-3">
              <p class="font-semibold mb-2">Chi tiết phòng:</p>
              <div v-for="room in roomDetails" :key="room.room_type_id" class="ml-4 mb-2">
                <div class="flex justify-between">
                  <span class="text-sm">{{ room.type_name }} x{{ room.quantity }}</span>
                  <span class="text-sm font-medium">{{ formatPrice(room.total_price) }}</span>
                </div>
              </div>
            </div>

            <!-- Hotel services -->
            <div v-if="selectedHotelServicesDetails.length > 0" class="border-t pt-3">
              <p class="font-semibold mb-2">Dịch vụ khách sạn:</p>
              <div v-for="service in selectedHotelServicesDetails" :key="service.service_id" class="ml-4 mb-2">
                <div class="flex justify-between">
                  <span class="text-sm">{{ service.service_name }}</span>
                  <span class="text-sm font-medium">{{ formatPrice(service.price) }}</span>
                </div>
              </div>
            </div>

            <div class="flex justify-between text-2xl font-bold border-t pt-3 mt-3">
              <span>Tổng thanh toán:</span>
              <span class="text-primary-600">{{ formatPrice(totalAmount) }}</span>
            </div>
          </div>
        </div>

        <!-- Terms -->
        <div class="card p-6">
          <label class="flex items-start">
            <input 
              type="checkbox" 
              v-model="agreedToTerms"
              class="mt-1 mr-3"
            />
            <span class="text-sm text-gray-600">
              Tôi đồng ý với 
              <a href="#" class="text-primary-600 hover:underline">điều khoản và điều kiện</a> 
              của khách sạn
            </span>
          </label>
        </div>

        <div v-if="error" class="bg-red-50 text-red-600 p-4 rounded-lg">
          {{ error }}
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-4">
          <button @click="router.back()" class="btn btn-secondary">
            <Icon name="mdi:arrow-left" class="mr-1" />
            Quay lại
          </button>
          <button 
            @click="handleConfirm" 
            class="btn btn-primary flex-grow"
            :disabled="!agreedToTerms || loading"
          >
            <span v-if="loading">Đang xử lý...</span>
            <span v-else>
              Xác nhận đặt phòng
              <Icon name="mdi:check" class="ml-1" />
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
const bookingStore = useBookingStore();
const authStore = useAuthStore();
const api = useApi();

const guestInfo = reactive({
  first_name: authStore.user?.first_name || '',
  last_name: authStore.user?.last_name || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
  special_requests: '',
});

const paymentMethod = ref('cash'); // Chỉ còn cash
const agreedToTerms = ref(false);
const loading = ref(false);
const error = ref('');

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

// Lấy chi tiết phòng từ preview data
const roomDetails = computed(() => {
  if (!bookingStore.previewData || !bookingStore.previewData.rooms) return [];
  return bookingStore.previewData.rooms.map((room: any) => ({
    room_type_id: room.room_type_id,
    type_name: room.type_name,
    quantity: room.quantity,
    total_price: room.total_price_after_discount,
  }));
});

// Lấy chi tiết dịch vụ khách sạn đã chọn
const selectedHotelServicesDetails = computed(() => {
  if (!bookingStore.previewData || !bookingStore.previewData.hotel_services) return [];
  return bookingStore.previewData.hotel_services.filter((s: any) => 
    bookingStore.hotelServices.includes(s.service_id)
  );
});

// Tính tổng tiền bao gồm dịch vụ khách sạn
const totalAmount = computed(() => {
  let total = 0;
  
  // Tổng tiền phòng (đã bao gồm khuyến mãi)
  if (bookingStore.previewData && bookingStore.previewData.total_amount) {
    total += bookingStore.previewData.total_amount;
  }
  
  // Cộng thêm dịch vụ khách sạn
  total += selectedHotelServicesDetails.value.reduce((sum, s) => sum + Number(s.price), 0);
  
  return total;
});

const handleConfirm = async () => {
  if (!agreedToTerms.value) {
    error.value = 'Vui lòng đồng ý với điều khoản và điều kiện';
    return;
  }

  if (!bookingStore.hasBookingData) {
    error.value = 'Không có dữ liệu đặt phòng';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    // Chuẩn bị dịch vụ khách sạn để thêm vào mỗi phòng
    const hotelServicesForRooms = bookingStore.hotelServices.map(serviceId => ({
      service_id: serviceId,
      quantity: 1,
    }));

    // Chuẩn bị dữ liệu đặt phòng
    const bookingData = {
      check_in_date: bookingStore.checkIn,
      check_out_date: bookingStore.checkOut,
      adult: bookingStore.adults,
      children: bookingStore.children,
      rooms: bookingStore.rooms.map((room: any) => ({
        room_type_id: room.room_type_id,
        quantity: room.quantity || 1,
        // Merge dịch vụ phòng và dịch vụ khách sạn
        services: [...(room.services || []), ...hotelServicesForRooms],
        promotions: room.applied_promotion_ids || [],
      })),
      guest_first_name: guestInfo.first_name,
      guest_last_name: guestInfo.last_name,
      guest_email: guestInfo.email,
      guest_phone: guestInfo.phone,
      special_requests: guestInfo.special_requests,
      payment_method: 'cash', // Chỉ thanh toán tại khách sạn
    };

    console.log('Đang gửi dữ liệu đặt phòng:', bookingData);

    // Gọi API confirm booking
    const response = await api.confirmBooking(bookingData);

    console.log('Phản hồi từ API:', response);

    if (response.statusCode === 200 || response.statusCode === 201) {
      // Lưu booking ID và order code để hiển thị trang success
      bookingStore.setBookingResult({
        booking_id: response.data.booking_id,
        order_code: response.data.order_code,
        total_amount: totalAmount.value, // Sử dụng total đã tính bao gồm dịch vụ
      });

      console.log('Kết quả đặt phòng đã lưu:', bookingStore.bookingResult);

      // Chuyển đến trang success
      console.log('Chuyển đến trang success');
      await router.push('/booking/success');
    } else {
      error.value = response.message || 'Đặt phòng thất bại';
      console.error('Lỗi đặt phòng:', response);
    }
  } catch (e: any) {
    console.error('Lỗi khi đặt phòng:', e);
    console.error('Chi tiết lỗi:', e.data);
    error.value = e.data?.message || e.message || 'Đã có lỗi xảy ra khi đặt phòng';
  } finally {
    loading.value = false;
  }
};

// Redirect if no booking data
onMounted(() => {
  if (!bookingStore.hasBookingData) {
    router.push('/rooms');
  }
});

useHead({
  title: 'Xác nhận đặt phòng',
});
</script>
