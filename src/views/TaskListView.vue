<script setup>
import { ref, computed, onMounted } from 'vue'

const tasks = ref([])
const loading = ref('')
const error = ref('')
const limit = ref(10)
const offset = ref(0)
const size = ref(0)

const serchList = async () => {
  error.value = ''

  loading.value = true

  try {
    const res = await fetch(`/api/tasks/?limit=${limit.value}&offset=${offset.value}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const data = await res.json()
    tasks.value = data.results ?? []
    size.value = data.size ?? tasks.value.length
  } catch (e) {
    error.value = '取得に失敗しました。'
    console.error(e)
  } finally {
    loading.value = false
  }
}

const canPrev = computed(() => offset.value > 0)
const canNext = computed(() => size.value === limit.value && tasks.value.length > 0)

const goFirst = () => {
  if (offset.value !== 0) {
    offset.value = 0
    serchList()
  }
}

const prevPage = () => {
  if (canPrev.value) {
    offset.value = Math.max(0, offset.value - limit.value)
    serchList()
  }
}

const nextPage = () => {
  if (canNext.value) {
    offset.value = offset.value + limit.value
    serchList()
  }
}

onMounted(serchList)
</script>

<template>
  <div>
    <h2>タスク一覧ページ</h2>
    <p v-if="loading">読み込み中...</p>
    <p v-if="error" style="color: crimson">{{ error }}</p>
    <ul v-if="tasks.length > 0">
      <li v-for="task in tasks" :key="task.id">{{ task.id }} : {{ task.title }}</li>
    </ul>

    <p v-else-if="!loading">タスクがありません</p>
  </div>
  <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 12px">
    <button @click="goFirst" :disabled="!canPrev">≪ 先頭</button>
    <button @click="prevPage" :disabled="!canPrev">＜ 前</button>
    <button @click="nextPage" :disabled="!canNext">次 ＞</button>
  </div>
  <router-link to="/" class="btn">ホームに戻る</router-link>
</template>
