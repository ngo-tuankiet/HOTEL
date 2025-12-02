<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <Icon name="mdi:hotel" class="text-6xl text-primary-600 mx-auto mb-4" />
        <h2 class="text-3xl font-bold text-gray-900">Đăng ký tài khoản</h2>
        <p class="mt-2 text-gray-600">Tạo tài khoản mới để đặt phòng</p>
      </div>

      <div class="card p-8">
        <!-- Step 1: Send OTP -->
        <form v-if="step === 1" @submit.prevent="handleSendOtp" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input 
              v-model="form.email" 
              type="email" 
              class="input"
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            <span v-if="loading">Đang gửi...</span>
            <span v-else>Gửi mã OTP</span>
          </button>
        </form>

        <!-- Step 2: Verify OTP -->
        <form v-else-if="step === 2" @submit.prevent="handleVerifyOtp" class="space-y-4">
          <div class="text-center mb-4">
            <p class="text-sm text-gray-600">
              Mã OTP đã được gửi đến email: <strong>{{ form.email }}</strong>
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Mã OTP</label>
            <input 
              v-model="form.otp" 
              type="text" 
              class="input text-center text-2xl tracking-widest"
              placeholder="000000"
              maxlength="6"
              required
            />
          </div>

          <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            <span v-if="loading">Đang xác thực...</span>
            <span v-else">Xác thực OTP</span>
          </button>

          <button type="button" @click="step = 1" class="btn btn-secondary w-full">
            Gửi lại OTP
          </button>
        </form>

        <!-- Step 3: Complete Registration -->
        <form v-else-if="step === 3" @submit.prevent="handleRegister" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-1">Họ</label>
              <input 
                v-model="form.last_name" 
                type="text" 
                class="input"
                required
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Tên</label>
              <input 
                v-model="form.first_name" 
                type="text" 
                class="input"
                required
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Số điện thoại</label>
            <input 
              v-model="form.phone_number" 
              type="tel" 
              class="input"
              placeholder="0123456789"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Mật khẩu</label>
            <input 
              v-model="form.password" 
              type="password" 
              class="input"
              placeholder="••••••••"
              minlength="6"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Xác nhận mật khẩu</label>
            <input 
              v-model="form.confirmPassword" 
              type="password" 
              class="input"
              placeholder="••••••••"
              required
            />
          </div>

          <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            <span v-if="loading">Đang đăng ký...</span>
            <span v-else>Hoàn tất đăng ký</span>
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            Đã có tài khoản?
            <NuxtLink to="/auth/login" class="text-primary-600 hover:text-primary-700 font-medium">
              Đăng nhập ngay
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();

const step = ref(1);
const form = reactive({
  email: '',
  otp: '',
  first_name: '',
  last_name: '',
  phone_number: '',
  password: '',
  confirmPassword: '',
});

const loading = ref(false);
const error = ref('');

const handleSendOtp = async () => {
  loading.value = true;
  error.value = '';

  try {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    step.value = 2;
  } catch (e: any) {
    error.value = e.message || 'Đã có lỗi xảy ra';
  } finally {
    loading.value = false;
  }
};

const handleVerifyOtp = async () => {
  loading.value = true;
  error.value = '';

  try {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (form.otp.length === 6) {
      step.value = 3;
    } else {
      error.value = 'Mã OTP không hợp lệ';
    }
  } catch (e: any) {
    error.value = e.message || 'Đã có lỗi xảy ra';
  } finally {
    loading.value = false;
  }
};

const handleRegister = async () => {
  loading.value = true;
  error.value = '';

  if (form.password !== form.confirmPassword) {
    error.value = 'Mật khẩu xác nhận không khớp';
    loading.value = false;
    return;
  }

  try {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    router.push('/auth/login');
  } catch (e: any) {
    error.value = e.message || 'Đã có lỗi xảy ra';
  } finally {
    loading.value = false;
  }
};

useHead({
  title: 'Đăng ký',
});
</script>
