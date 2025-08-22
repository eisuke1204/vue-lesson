<script setup>
import ButtonCard from '@/components/ButtonCard.vue'
// import TestCard from '@/components/TestCard.vue'
</script>

<template>
  <main>
    <h1 class="title">Test</h1>
    <ButtonCard label="タスク一覧取得" to="/task-list" />
    <ButtonCard label="タスク取得" to="/task-detail" />
    <ButtonCard label="タスク作成" to="/create-task" />
    <ButtonCard label="タスク修正" />
    <ButtonCard label="タスク削除" />
  </main>
</template>

<style scoped>
main {
  width: 350px;
  margin: 100px auto;
  text-align: center;
}

.title {
  margin-bottom: 60px;
}
</style>
