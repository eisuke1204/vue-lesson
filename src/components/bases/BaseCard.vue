<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAttrs } from 'vue'
import '@/style/style.css'

const props = defineProps({
  variant: { type: String, default: 'div' }, // 'link' | 'button' | 'div'
  to: { type: String, default: '' }, // variant='link' の時に使用
  clickable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  hover: { type: Boolean, default: true },
  // アクセシビリティ
  ariaLabel: { type: String, default: '' },
})

const emit = defineEmits(['click'])

const asIs = computed(() => {
  if (props.variant === 'link') return RouterLink
  if (props.variant === 'button') return 'button'
  return 'div'
})

const attrs = useAttrs()

const classes = computed(() =>
  [
    'base-card',
    props.clickable && !props.disabled ? 'is-clickable' : '',
    props.hover && !props.disabled ? 'is-hover' : '',
    props.disabled ? 'is-disabled' : '',
  ].join(' '),
)
</script>

<template>
  <!-- ルート：動的タグ。非 props 属性は全部ここに落とす -->
  <component
    :is="asIs"
    v-bind="attrs"
    :to="variant === 'link' ? to : undefined"
    :disabled="variant === 'button' ? disabled : undefined"
    :aria-label="ariaLabel || undefined"
    :class="classes"
    @click="
      (e) => {
        if (!disabled) emit('click', e)
      }
    "
  >
    <div class="row">
      <div class="icon"><slot name="icon" /></div>
      <div class="content">
        <div class="header"><slot name="header" /></div>
        <div class="body"><slot /></div>
        <div class="footer"><slot name="footer" /></div>
      </div>
    </div>
  </component>
</template>
