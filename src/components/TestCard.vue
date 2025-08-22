<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <router-link :to="to" class="card-link">
    <div class="card">
      <div>{{ name }}</div>
    </div>
  </router-link>
</template>

<style scoped>
.card-link {
  text-decoration: none; /* 下線を消す */
  color: inherit; /* 文字色を親に合わせる */
  display: block; /* div全体をリンク化 */
}
.card {
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 4);
  border-radius: 5px;
  font-size: 2rem;
  padding: 16px;
  margin: 16px;
  cursor: pointer;
}
</style>
