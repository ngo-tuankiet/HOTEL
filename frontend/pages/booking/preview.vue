<template>
  <div class="py-12 bg-gray-50 min-h-screen">
    <div class="container-custom max-w-6xl">
      <h1 class="text-4xl font-bold mb-8">Xem trước đặt phòng</h1>

      <div v-if="bookingStore.hasBookingData" class="space-y-6">
        <!-- Booking Info -->
        <div class="card p-6">
          <h2 class="text-2xl font-bold mb-4">Thông tin đặt phòng</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p class="text-sm text-gray-600">Nhận phòng</p>
              <p class="font-semibold">{{ formatDate(bookingStore.checkIn) }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Trả phòng</p>
              <p class="font-semibold">{{ formatDate(bookingStore.checkOut) }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Số đêm</p>
              <p class="font-semibold">{{ bookingStore.totalNights }} đêm</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Khách</p>
              <p class="font-semibold">{{ bookingStore.adults }} người lớn, {{ bookingStore.children }} trẻ em</p>
            </div>
          </div>
        </div>

        <!-- Rooms Preview -->
        <div v-for="(roomBooking, index) in roomsPreview" :key="index" class="card p-6">
          <div class="flex gap-6">
            <img 
              :src="roomBooking.room.images && roomBooking.room.images.length > 0 ? roomBooking.room.images[0].image_url : '/placeholder-room.jpg'" 
              :alt="roomBooking.room.type_name"
              class="w-48 h-32 object-cover rounded-lg"
            />
            <div class="flex-grow">
              <h3 class="text-2xl font-bold mb-2">{{ roomBooking.room.type_name }}</h3>
              <p class="text-gray-600 mb-2">Số lượng: {{ roomBooking.quantity }} phòng</p>
              
              <div class="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p class="text-sm text-gray-600">Giá phòng/đêm</p>
                  <p class="font-semibold text-primary-600">{{ formatPrice(roomBooking.room.base_price) }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-600">Tổng tiền phòng</p>
                  <p class="font-semibold">{{ formatPrice(roomBooking.totalRoomPrice) }}</p>
                </div>
              </div>

              <!-- Services -->
              <div v-if="roomBooking.available_services && roomBooking.available_services.length > 0" class="mb-4">
                <h4 class="font-semibold mb-2">Dịch vụ bổ sung</h4>
                <div class="space-y-2">
                  <!-- Dịch vụ đã chọn -->
                  <div v-for="service in roomBooking.services" :key="service.service_id" 
                       class="p-3 border rounded-lg bg-green-50 border-green-200">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center">
                        <Icon name="mdi:check-circle" class="text-green-600 mr-3" />
                        <div>
                          <p class="font-medium">{{ service.service_name }}</p>
                          <p class="text-sm text-gray-600">{{ formatPrice(service.price) }} x {{ service.quantity }}</p>
                        </div>
                      </div>
                      <span class="font-semibold text-green-600">
                        {{ formatPrice(service.price * service.quantity) }}
                      </span>
                    </div>
                  </div>
                  
                  <!-- Dịch vụ khả dụng khác -->
                  <div v-for="service in roomBooking.available_services" :key="service.service_id"
                       class="p-3 border rounded-lg">
                    <div class="flex items-center justify-between">
                      <div>
                        <p class="font-medium text-gray-600">{{ service.service_name }}</p>
                        <p class="text-sm text-gray-500">{{ formatPrice(service.price) }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Promotions -->
              <div v-if="roomBooking.applied_promotions && roomBooking.applied_promotions.length > 0" class="mb-4">
                <h4 class="font-semibold mb-2">Mã khuyến mãi</h4>
                <div class="space-y-2">
                  <div v-for="promo in roomBooking.applied_promotions" :key="promo.promotion_id"
                       class="p-3 border rounded-lg bg-yellow-50 border-yellow-200">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center">
                        <Icon name="mdi:ticket-percent" class="text-yellow-600 mr-3" />
                        <div>
                          <p class="font-medium">{{ promo.promotion_name }}</p>
                          <p class="text-sm text-gray-600">{{ promo.description }}</p>
                        </div>
                      </div>
                      <span class="text-yellow-600 font-semibold">
                        {{ promo.type_name === 'Giảm theo %' ? `-${promo.discount_value}%` : `-${formatPrice(promo.discount_value)}` }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Tổng tiền phòng sau giảm giá -->
              <div v-if="roomBooking.applied_promotions && roomBooking.applied_promotions.length > 0" class="pt-3 border-t">
                <div class="flex justify-between items-center">
                  <span class="font-semibold">Tổng tiền phòng này:</span>
                  <span class="text-xl font-bold text-primary-600">
                    {{ formatPrice(roomBooking.total_price_after_discount) }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Hotel Services (Dịch vụ khách sạn) -->
        <div v-if="hotelServices.length > 0" class="card p-6">
          <h2 class="text-2xl font-bold mb-4">
            <Icon name="mdi:room-service" class="mr-2" />
            Dịch vụ khách sạn
          </h2>
          <p class="text-gray-600 mb-4">Chọn các dịch vụ bổ sung để nâng cao trải nghiệm của bạn</p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label 
              v-for="service in hotelServices" 
              :key="service.service_id"
              class="flex items-center p-4 border rounded-lg cursor-pointer transition-all"
              :class="selectedHotelServices.includes(service.service_id) ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'"
            >
              <input 
                type="checkbox"
                :value="service.service_id"
                v-model="selectedHotelServices"
                @change="updateHotelServices"
                class="mr-3 w-5 h-5 text-primary-600 focus:ring-primary-500"
              />
              <div class="flex-grow">
                <div class="flex items-center justify-between mb-1">
                  <p class="font-semibold">{{ service.service_name }}</p>
                  <span class="text-primary-600 font-bold">{{ formatPrice(service.price) }}</span>
                </div>
                <p class="text-sm text-gray-600">{{ service.description }}</p>
              </div>
            </label>
          </div>

          <div v-if="selectedHotelServicesTotal > 0" class="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div class="flex justify-between items-center">
              <span class="font-semibold text-blue-900">Tổng dịch vụ khách sạn:</span>
              <span class="text-xl font-bold text-blue-600">{{ formatPrice(selectedHotelServicesTotal) }}</span>
            </div>
          </div>
        </div>

        <!-- Total -->
        <div class="card p-6 bg-primary-50">
          <div class="space-y-2">
            <div class="flex justify-between text-lg">
              <span>Tổng tiền phòng:</span>
              <span class="font-semibold">{{ formatPrice(totalBeforeDiscount) }}</span>
            </div>
            <div class="flex justify-between text-lg text-green-600">
              <span>Giảm giá:</span>
              <span class="font-semibold">-{{ formatPrice(totalDiscount) }}</span>
            </div>
            <div class="flex justify-between text-2xl font-bold border-t pt-2">
              <span>Tổng thanh toán:</span>
              <span class="text-primary-600">{{ formatPrice(totalAfterDiscount) }}</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-4">
          <button @click="router.back()" class="btn btn-secondary">
            <Icon name="mdi:arrow-left" class="mr-1" />
            Quay lại
          </button>
          <button @click="handleConfirm" class="btn btn-primary flex-grow">
            Xác nhận đặt phòng
            <Icon name="mdi:arrow-right" class="ml-1" />
          </button>
        </div>
      </div>

      <div v-else class="text-center py-16">
        <Icon name="mdi:information" class="text-6xl text-gray-400 mb-4" />
        <p class="text-gray-500 mb-4">Không có thông tin đặt phòng</p>
        <NuxtLink to="/rooms" class="btn btn-primary">
          Tìm phòng
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();
const bookingStore = useBookingStore();
const authStore = useAuthStore();

// State cho dịch vụ khách sạn
const selectedHotelServices = ref<number[]>([]);

// Lấy dữ liệu từ API preview thay vì mock
const roomsPreview = computed(() => {
  if (!bookingStore.previewData || !bookingStore.previewData.rooms) {
    return [];
  }
  
  return bookingStore.previewData.rooms.map((room: any) => ({
    room_type_id: room.room_type_id,
    quantity: room.quantity,
    room: {
      room_type_id: room.room_type_id,
      type_name: room.type_name,
      description: room.description,
      base_price: room.base_price,
      images: room.images || [],
    },
    totalRoomPrice: room.total_room_price,
    nights: room.nights,
    services: room.services || [],
    available_services: room.available_services || [],
    applied_promotions: room.applied_promotions || [],
    available_promotions: room.available_promotions || [],
    service_price: room.service_price || 0,
    total_price_after_discount: room.total_price_after_discount,
  }));
});

// Danh sách dịch vụ khách sạn
const hotelServices = computed(() => {
  if (!bookingStore.previewData || !bookingStore.previewData.hotel_services) {
    return [];
  }
  return bookingStore.previewData.hotel_services;
});

// Tính tổng tiền dịch vụ khách sạn đã chọn
const selectedHotelServicesTotal = computed(() => {
  return selectedHotelServices.value.reduce((total, serviceId) => {
    const service = hotelServices.value.find((s: any) => s.service_id === serviceId);
    return total + (service ? Number(service.price) : 0);
  }, 0);
});

const totalBeforeDiscount = computed(() => {
  if (!bookingStore.previewData) return 0;
  const roomTotal = roomsPreview.value.reduce((sum, room) => sum + room.totalRoomPrice + (room.service_price || 0), 0);
  return roomTotal + selectedHotelServicesTotal.value;
});

const totalDiscount = computed(() => {
  if (!bookingStore.previewData) return 0;
  // Tính tổng giảm giá từ tất cả các phòng
  const totalAfterPromo = roomsPreview.value.reduce((sum, room) => sum + room.total_price_after_discount, 0);
  const roomTotal = roomsPreview.value.reduce((sum, room) => sum + room.totalRoomPrice + (room.service_price || 0), 0);
  return roomTotal - totalAfterPromo;
});

const totalAfterDiscount = computed(() => {
  if (!bookingStore.previewData) return 0;
  return (bookingStore.previewData.total_amount || 0) + selectedHotelServicesTotal.value;
});

const updateHotelServices = () => {
  // Cập nhật dịch vụ khách sạn vào booking store
  bookingStore.setHotelServices(selectedHotelServices.value);
  console.log('Selected hotel services:', selectedHotelServices.value);
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('vi-VN', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

const handleConfirm = () => {
  if (!authStore.isAuthenticated) {
    router.push('/auth/login');
    return;
  }
  router.push('/booking/confirm');
};

useHead({
  title: 'Xem trước đặt phòng',
});

definePageMeta({
  keepalive: false,
});
</script>
