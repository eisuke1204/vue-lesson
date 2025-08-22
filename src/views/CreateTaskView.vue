<script setup>
import { ref } from 'vue'

const title = ref('')
const loading = ref(false)
const error = ref('')
const createdTask = ref(null)

const createTask = async () => {
  error.value = ''
  createdTask.value = null
  loading.value = true

  try {
    const res = await fetch('/api/tasks/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title: title.value }),
    })

    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    createdTask.value = await res.json()
  } catch (e) {
    error.value = 'タスク作成に失敗しました'
    console.error(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h2>タスク作成ページ</h2>
    <div style="display: flex; gap: 8px; align-items: center">
      <input v-model="title" type="text" placeholder="タスクタイトル" />
      <button @click="createTask" :disabled="loading || !title">作成</button>
    </div>

    <p v-if="loading">読み込み中...</p>
    <p v-if="error" style="color: crimson">{{ error }}</p>
    <div v-if="createdTask">
      <h3>作成されたタスク</h3>
      <p>ID: {{ createdTask.id }}</p>
      <p>タイトル: {{ createdTask.title }}</p>
    </div>
  </div>
  <router-link to="/" class="btn">ホームに戻る</router-link>
</template>
