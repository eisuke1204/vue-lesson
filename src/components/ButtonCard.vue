<script setup>
import BaseCard from './bases/BaseCard.vue'
import { useRouter } from 'vue-router'
import '@/style/style.css'

const props = defineProps({
  label: { type: String, required: true },
  to: { type: String, required: false }, // 遷移先を指定できる
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['click'])

const router = useRouter()

const handleClick = () => {
  if (props.disabled) return

  if (props.to) {
    // 画面遷移
    router.push(props.to)
  } else {
    // 通常のクリックイベント
    emit('click')
  }
}
</script>

<template>
  <BaseCard :clickable="!disabled" @click="handleClick">
    <div class="button-content" :class="{ disabled }">
      {{ label }}
    </div>
  </BaseCard>
</template>
