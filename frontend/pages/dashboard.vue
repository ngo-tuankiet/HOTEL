<template>
  <div class="py-12 bg-gray-50 min-h-screen">
    <div class="container-custom">
      <h1 class="text-4xl font-bold mb-8">Tài khoản của tôi</h1>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <div class="card p-6">
            <div class="text-center mb-6">
              <div class="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="mdi:account" class="text-5xl text-primary-600" />
              </div>
              <h3 class="font-bold text-xl">{{ authStore.fullName }}</h3>
              <p class="text-gray-600 text-sm">{{ authStore.user?.email }}</p>
            </div>

            <nav class="space-y-2">
              <button 
                @click="activeTab = 'bookings'"
                class="w-full text-left px-4 py-3 rounded-lg transition"
                :class="activeTab === 'bookings' ? 'bg-primary-50 text-primary-600 font-medium' : 'hover:bg-gray-100'"
              >
                <Icon name="mdi:calendar-check" class="mr-2" />
                Lịch sử đặt phòng
              </button>
              <button 
                @click="activeTab = 'profile'"
                class="w-full text-left px-4 py-3 rounded-lg transition"
                :class="activeTab === 'profile' ? 'bg-primary-50 text-primary-600 font-medium' : 'hover:bg-gray-100'"
              >
                <Icon name="mdi:account-edit" class="mr-2" />
                Thông tin cá nhân
              </button>
              <button 
                @click="activeTab = 'password'"
                class="w-full text-left px-4 py-3 rounded-lg transition"
                :class="activeTab === 'password' ? 'bg-primary-50 text-primary-600 font-medium' : 'hover:bg-gray-100'"
              >
                <Icon name="mdi:lock-reset" class="mr-2" />
                Đổi mật khẩu
              </button>
            </nav>
          </div>
        </div>

        <!-- Content -->
        <div class="lg:col-span-3">
          <!-- Bookings Tab -->
          <div v-if="activeTab === 'bookings'">
            <div class="card p-6">
              <h2 class="text-2xl font-bold mb-6">Lịch sử đặt phòng</h2>
              
              <div v-if="mockBookings.length > 0" class="space-y-4">
                <div 
                  v-for="booking in mockBookings" 
                  :key="booking.booking_id"
                  class="border rounded-lg p-6 hover:shadow-md transition"
                >
                  <div class="flex justify-between items-start mb-4">
                    <div>
                      <h3 class="text-xl font-bold">Mã đặt phòng: #BK{{ booking.booking_id }}</h3>
                      <p class="text-gray-600">{{ formatDate(booking.created_at) }}</p>
                    </div>
                    <span 
                      class="px-3 py-1 rounded-full text-sm font-medium"
                      :class="{
                        'bg-green-100 text-green-800': booking.booking_status === 'confirmed',
                        'bg-yellow-100 text-yellow-800': booking.booking_status === 'pending',
                        'bg-red-100 text-red-800': booking.booking_status === 'cancelled',
                      }"
                    >
                      {{ getStatusText(booking.booking_status) }}
                    </span>
                  </div>

                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p class="text-sm text-gray-600">Nhận phòng</p>
                      <p class="font-semibold">{{ formatDate(booking.check_in_date) }}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Trả phòng</p>
                      <p class="font-semibold">{{ formatDate(booking.check_out_date) }}</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Khách</p>
                      <p class="font-semibold">{{ booking.adults }} người lớn, {{ booking.children }} trẻ em</p>
                    </div>
                    <div>
                      <p class="text-sm text-gray-600">Tổng tiền</p>
                      <p class="font-semibold text-primary-600">{{ formatPrice(booking.total_price) }}</p>
                    </div>
                  </div>

                  <div class="flex gap-2">
                    <button class="btn btn-secondary btn-sm">Xem chi tiết</button>
                    <button v-if="booking.booking_status === 'pending'" class="btn btn-outline btn-sm">
                      Hủy đặt phòng
                    </button>
                  </div>
                </div>
              </div>

              <div v-else class="text-center py-12">
                <Icon name="mdi:calendar-blank" class="text-6xl text-gray-400 mb-4" />
                <p class="text-gray-500 mb-4">Bạn chưa có đặt phòng nào</p>
                <NuxtLink to="/rooms" class="btn btn-primary">
                  Đặt phòng ngay
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Profile Tab -->
          <div v-if="activeTab === 'profile'">
            <div class="card p-6">
              <h2 class="text-2xl font-bold mb-6">Thông tin cá nhân</h2>
              <form @submit.prevent="handleUpdateProfile" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium mb-1">Họ</label>
                    <input 
                      v-model="profileForm.last_name" 
                      type="text" 
                      class="input"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium mb-1">Tên</label>
                    <input 
                      v-model="profileForm.first_name" 
                      type="text" 
                      class="input"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium mb-1">Email</label>
                  <input 
                    v-model="profileForm.email" 
                    type="email" 
                    class="input"
                    disabled
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium mb-1">Số điện thoại</label>
                  <input 
                    v-model="profileForm.phone" 
                    type="tel" 
                    class="input"
                  />
                </div>

                <button type="submit" class="btn btn-primary">
                  Cập nhật thông tin
                </button>
              </form>
            </div>
          </div>

          <!-- Password Tab -->
          <div v-if="activeTab === 'password'">
            <div class="card p-6">
              <h2 class="text-2xl font-bold mb-6">Đổi mật khẩu</h2>
              <form @submit.prevent="handleChangePassword" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-1">Mật khẩu hiện tại</label>
                  <input 
                    v-model="passwordForm.currentPassword" 
                    type="password" 
                    class="input"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium mb-1">Mật khẩu mới</label>
                  <input 
                    v-model="passwordForm.newPassword" 
                    type="password" 
                    class="input"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium mb-1">Xác nhận mật khẩu mới</label>
                  <input 
                    v-model="passwordForm.confirmPassword" 
                    type="password" 
                    class="input"
                  />
                </div>

                <button type="submit" class="btn btn-primary">
                  Đổi mật khẩu
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore();
const router = useRouter();
const { mockBookings } = useMockData();

const activeTab = ref('bookings');

const profileForm = reactive({
  first_name: authStore.user?.first_name || '',
  last_name: authStore.user?.last_name || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
});

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('vi-VN');
};

const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    pending: 'Chờ xác nhận',
    confirmed: 'Đã xác nhận',
    cancelled: 'Đã hủy',
    completed: 'Hoàn thành',
  };
  return statusMap[status] || status;
};

const handleUpdateProfile = async () => {
  // Mock update
  alert('Cập nhật thông tin thành công!');
};

const handleChangePassword = async () => {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    alert('Mật khẩu xác nhận không khớp!');
    return;
  }
  // Mock update
  alert('Đổi mật khẩu thành công!');
  passwordForm.currentPassword = '';
  passwordForm.newPassword = '';
  passwordForm.confirmPassword = '';
};

// Redirect if not authenticated
onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/auth/login');
  }
});

useHead({
  title: 'Tài khoản',
});
</script>

<style scoped>
.btn-sm {
  @apply px-3 py-1 text-sm;
}
</style>
