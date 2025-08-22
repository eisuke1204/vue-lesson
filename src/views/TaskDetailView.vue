<script setup>
import { ref } from 'vue'

const taskId = ref('')
const title = ref('')
const loading = ref(false)
const error = ref('')
const returnedTaskId = ref('')

const search = async () => {
  error.value = ''
  title.value = ''

  if (!taskId.value) {
    error.value = 'IDを入力してください'
    return
  }

  loading.value = true
  try {
    // Vite の proxy で /api → http://localhost:8080 に転送
    const res = await fetch(`/api/tasks/${encodeURIComponent(taskId.value)}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const data = await res.json()
    returnedTaskId.value = data.id ?? '(idなし)'
    title.value = data.title ?? '(タイトルなし)'
  } catch (e) {
    error.value = '取得に失敗しました。IDを確認してください。'
    console.error(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h2>タスク表示ページ</h2>

    <div style="display: flex; gap: 8px; align-items: center">
      <input v-model="taskId" type="text" placeholder="タスクID" />
      <button @click="search" :disabled="loading || !taskId">検索</button>
    </div>

    <p v-if="loading">読み込み中...</p>
    <p v-if="error" style="color: crimson">{{ error }}</p>

    <div v-if="title">
      <h3>タスクid</h3>
      <p>{{ returnedTaskId }}</p>
      <h3>タイトル</h3>
      <p>{{ title }}</p>
    </div>
  </div>
  <router-link to="/" class="btn">ホームに戻る</router-link>
</template>
