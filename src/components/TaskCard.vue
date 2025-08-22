<script setup>
import BaseCard from '@/components/BaseCard.vue'

defineProps({
  task: {
    type: Object,
    required: true, // { id: number, title: string, ... }
  },
})
</script>

<template>
  <!-- BaseCard の中にタスク情報を差し込む -->
  <BaseCard :clickable="false">
    <div class="task-content">
      <div class="task-id">ID: {{ task.id }}</div>
      <div class="task-title">{{ task.title }}</div>
    </div>
  </BaseCard>
</template>
