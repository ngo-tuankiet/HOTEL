<template>
  <div class="min-h-screen flex flex-col items-center justify-center text-center py-12">
    <div class="mb-8">
      <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Icon name="mdi:check-circle" class="text-6xl text-green-600" />
      </div>
      <h1 class="text-4xl font-bold text-gray-900 mb-4">Đặt phòng thành công!</h1>
      <p class="text-xl text-gray-600 mb-2">
        Cảm ơn bạn đã đặt phòng tại LuxuryStay
      </p>
      <p class="text-gray-500" v-if="bookingResult">
        Mã đặt phòng của bạn: <strong class="text-primary-600">#{{ bookingResult.order_code }}</strong>
      </p>
    </div>

    <div class="card p-8 max-w-2xl w-full mb-8" v-if="bookingResult">
      <h2 class="text-2xl font-bold mb-4">Thông tin đặt phòng</h2>
      <div class="text-left space-y-3">
        <div class="flex justify-between border-b pb-2">
          <span class="text-gray-600">Trạng thái:</span>
          <span class="font-semibold text-yellow-600">Đang chờ xác nhận</span>
        </div>
        <div class="flex justify-between border-b pb-2">
          <span class="text-gray-600">Mã đơn hàng:</span>
          <span class="font-semibold">#{{ bookingResult.order_code }}</span>
        </div>
        <div class="flex justify-between border-b pb-2">
          <span class="text-gray-600">Tổng tiền:</span>
          <span class="font-semibold text-primary-600">{{ formatPrice(bookingResult.total_amount) }}</span>
        </div>
        <div class="flex justify-between border-b pb-2">
          <span class="text-gray-600">Email xác nhận:</span>
          <span class="font-semibold">{{ authStore.user?.email || 'N/A' }}</span>
        </div>
        <div class="flex justify-between border-b pb-2">
          <span class="text-gray-600">Số điện thoại:</span>
          <span class="font-semibold">{{ authStore.user?.phone_number || 'N/A' }}</span>
        </div>
        <div class="bg-blue-50 p-4 rounded-lg mt-4">
          <p class="text-sm text-blue-800">
            <Icon name="mdi:information" class="mr-1" />
            Chúng tôi đã gửi email xác nhận đến địa chỉ của bạn. Vui lòng kiểm tra hộp thư!
          </p>
        </div>
      </div>
    </div>

    <div v-else class="card p-8 max-w-2xl w-full mb-8">
      <p class="text-gray-600">Không có thông tin đặt phòng</p>
    </div>

    <div class="flex gap-4">
      <NuxtLink to="/dashboard" class="btn btn-primary">
        <Icon name="mdi:account" class="mr-1" />
        Xem lịch sử đặt phòng
      </NuxtLink>
      <NuxtLink to="/" class="btn btn-secondary">
        <Icon name="mdi:home" class="mr-1" />
        Về trang chủ
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore();
const bookingStore = useBookingStore();

const bookingResult = computed(() => bookingStore.bookingResult);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

onMounted(() => {
  console.log('Booking result on success page:', bookingResult.value);
});

useHead({
  title: 'Đặt phòng thành công',
});
</script>
