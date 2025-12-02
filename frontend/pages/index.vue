<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[600px] bg-cover bg-center" 
      style="background-image: url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920')">
      <div class="absolute inset-0 bg-black bg-opacity-50"></div>
      <div class="relative container-custom h-full flex flex-col justify-center items-center text-white">
        <h1 class="text-5xl md:text-6xl font-bold mb-4 text-center">Chào mừng đến LuxuryStay</h1>
        <p class="text-xl md:text-2xl mb-8 text-center">Trải nghiệm nghỉ dưỡng đẳng cấp 5 sao</p>
        
        <!-- Search Box -->
        <SearchBox />
      </div>
    </section>

    <!-- Featured Rooms -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-center mb-12">Phòng nổi bật</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <RoomCard 
            v-for="room in featuredRooms" 
            :key="room.room_type_id"
            :room="room"
          />
        </div>
        <div class="text-center mt-12">
          <NuxtLink to="/rooms" class="btn btn-primary">
            Xem tất cả phòng
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-16">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-center mb-12">Tiện ích khách sạn</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="text-center">
            <Icon name="mdi:wifi" class="text-6xl text-primary-600 mb-4 mx-auto" />
            <h3 class="text-xl font-semibold mb-2">Wifi Miễn Phí</h3>
            <p class="text-gray-600">Tốc độ cao, ổn định</p>
          </div>
          <div class="text-center">
            <Icon name="mdi:pool" class="text-6xl text-primary-600 mb-4 mx-auto" />
            <h3 class="text-xl font-semibold mb-2">Bể Bơi</h3>
            <p class="text-gray-600">Bể bơi vô cực view đẹp</p>
          </div>
          <div class="text-center">
            <Icon name="mdi:spa" class="text-6xl text-primary-600 mb-4 mx-auto" />
            <h3 class="text-xl font-semibold mb-2">Spa & Massage</h3>
            <p class="text-gray-600">Thư giãn tuyệt đối</p>
          </div>
          <div class="text-center">
            <Icon name="mdi:food" class="text-6xl text-primary-600 mb-4 mx-auto" />
            <h3 class="text-xl font-semibold mb-2">Nhà Hàng</h3>
            <p class="text-gray-600">Ẩm thực đẳng cấp</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-center mb-12">Đánh giá từ khách hàng</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-6">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <Icon name="mdi:star" v-for="i in 5" :key="i" />
              </div>
            </div>
            <p class="text-gray-600 mb-4">"Khách sạn tuyệt vời! Phòng rộng rãi, sạch sẽ và view đẹp. Nhân viên nhiệt tình, chu đáo."</p>
            <p class="font-semibold">- Nguyễn Văn A</p>
          </div>
          <div class="card p-6">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <Icon name="mdi:star" v-for="i in 5" :key="i" />
              </div>
            </div>
            <p class="text-gray-600 mb-4">"Dịch vụ tuyệt vời, đồ ăn ngon. Gia đình tôi rất hài lòng với kỳ nghỉ này."</p>
            <p class="font-semibold">- Trần Thị B</p>
          </div>
          <div class="card p-6">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <Icon name="mdi:star" v-for="i in 5" :key="i" />
              </div>
            </div>
            <p class="text-gray-600 mb-4">"Vị trí thuận tiện, giá cả hợp lý. Chắc chắn sẽ quay lại!"</p>
            <p class="font-semibold">- Lê Văn C</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { mockRoomTypes } = useMockData();

const featuredRooms = mockRoomTypes.slice(0, 3);

useHead({
  title: 'Trang chủ',
});
</script>
