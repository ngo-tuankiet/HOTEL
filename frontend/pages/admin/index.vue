<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Dashboard</h1>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Tổng đặt phòng</p>
              <p class="text-3xl font-bold text-primary-600">{{ stats.totalBookings }}</p>
            </div>
            <Icon name="mdi:calendar-check" class="text-5xl text-primary-200" />
          </div>
        </div>

        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Người dùng</p>
              <p class="text-3xl font-bold text-blue-600">{{ stats.totalUsers }}</p>
            </div>
            <Icon name="mdi:account-group" class="text-5xl text-blue-200" />
          </div>
        </div>

        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Phòng</p>
              <p class="text-3xl font-bold text-green-600">{{ stats.totalRooms }}</p>
            </div>
            <Icon name="mdi:door" class="text-5xl text-green-200" />
          </div>
        </div>

        <div class="card p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm">Doanh thu</p>
              <p class="text-2xl font-bold text-yellow-600">{{ formatPrice(stats.totalRevenue) }}</p>
            </div>
            <Icon name="mdi:currency-usd" class="text-5xl text-yellow-200" />
          </div>
        </div>
      </div>

      <!-- Recent Bookings -->
      <div class="card p-6 mb-8">
        <h2 class="text-2xl font-bold mb-4">Đặt phòng gần đây</h2>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-semibold">Mã</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Khách hàng</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Ngày đặt</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Số tiền</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Trạng thái</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr v-for="booking in mockBookings" :key="booking.booking_id" class="hover:bg-gray-50">
                <td class="px-4 py-3">#BK{{ booking.booking_id }}</td>
                <td class="px-4 py-3">{{ booking.guest_first_name }} {{ booking.guest_last_name }}</td>
                <td class="px-4 py-3">{{ formatDate(booking.created_at) }}</td>
                <td class="px-4 py-3">{{ formatPrice(booking.total_price) }}</td>
                <td class="px-4 py-3">
                  <span 
                    class="px-2 py-1 rounded-full text-xs font-medium"
                    :class="{
                      'bg-green-100 text-green-800': booking.booking_status === 'confirmed',
                      'bg-yellow-100 text-yellow-800': booking.booking_status === 'pending',
                    }"
                  >
                    {{ booking.booking_status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Room Status -->
      <div class="card p-6">
        <h2 class="text-2xl font-bold mb-4">Tình trạng phòng</h2>
        <div class="grid grid-cols-3 gap-4">
          <div class="text-center p-4 bg-green-50 rounded-lg">
            <p class="text-3xl font-bold text-green-600">{{ roomStatus.available }}</p>
            <p class="text-gray-600">Phòng trống</p>
          </div>
          <div class="text-center p-4 bg-red-50 rounded-lg">
            <p class="text-3xl font-bold text-red-600">{{ roomStatus.occupied }}</p>
            <p class="text-gray-600">Đã thuê</p>
          </div>
          <div class="text-center p-4 bg-yellow-50 rounded-lg">
            <p class="text-3xl font-bold text-yellow-600">{{ roomStatus.maintenance }}</p>
            <p class="text-gray-600">Bảo trì</p>
          </div>
        </div>
      </div>
    </div>
</template>

<script setup lang="ts">
const { mockBookings, mockUsers, mockRooms } = useMockData();

const stats = {
  totalBookings: mockBookings.length,
  totalUsers: mockUsers.length,
  totalRooms: mockRooms.length,
  totalRevenue: mockBookings.reduce((sum, b) => sum + Number(b.total_price), 0),
};

const roomStatus = {
  available: mockRooms.filter(r => r.status === 'available').length,
  occupied: mockRooms.filter(r => r.status === 'occupied').length,
  maintenance: mockRooms.filter(r => r.status === 'maintenance').length,
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('vi-VN');
};

definePageMeta({
  layout: 'admin',
});

useHead({
  title: 'Admin Dashboard',
});
</script>
