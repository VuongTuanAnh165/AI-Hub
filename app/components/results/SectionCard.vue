<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title?: string
  icon?: string
  color?: string // 'primary', 'purple', 'yellow', 'emerald', 'cyan', 'fuchsia', 'red', 'green', 'blue', 'pink', 'gray'
  bgOpacity?: number // 10, 20, 30, 40
  borderOpacity?: number // 10, 20, 30, 40
  showBgNoise?: boolean
  showLargeBgIcon?: boolean
  centerTitle?: boolean
}>()

const colorTokens: Record<string, { bg: string; border: string; text: string }> = {
  primary: { bg: 'bg-primary-950/30', border: 'border-primary-500/20', text: 'text-primary-400' },
  purple: { bg: 'bg-purple-950/30', border: 'border-purple-500/20', text: 'text-purple-400' },
  yellow: { bg: 'bg-yellow-950/20', border: 'border-yellow-500/20', text: 'text-yellow-400' },
  amber: { bg: 'bg-amber-950/25', border: 'border-amber-500/20', text: 'text-amber-400' },
  emerald: { bg: 'bg-emerald-950/30', border: 'border-emerald-500/20', text: 'text-emerald-400' },
  cyan: { bg: 'bg-cyan-950/20', border: 'border-cyan-500/20', text: 'text-cyan-400' },
  fuchsia: { bg: 'bg-fuchsia-950/30', border: 'border-fuchsia-500/20', text: 'text-fuchsia-400' },
  red: { bg: 'bg-red-950/30', border: 'border-red-500/20', text: 'text-red-400' },
  green: { bg: 'bg-green-950/30', border: 'border-green-500/20', text: 'text-green-400' },
  blue: { bg: 'bg-blue-950/30', border: 'border-blue-500/20', text: 'text-blue-400' },
  pink: { bg: 'bg-pink-950/30', border: 'border-pink-500/20', text: 'text-pink-400' },
  gray: { bg: 'bg-black/40', border: 'border-white/10', text: 'text-gray-400' },
  black: { bg: 'bg-black/40', border: 'border-white/10', text: 'text-gray-400' },
  white: { bg: 'bg-black/40', border: 'border-white/10', text: 'text-gray-300' },
}

const resolvedToken = computed(() => colorTokens[props.color || 'gray'] || colorTokens.gray!)
const bgClass = computed(() => resolvedToken.value.bg)
const borderClass = computed(() => resolvedToken.value.border)
const textClass = computed(() => resolvedToken.value.text)
</script>

<template>
  <div :class="[
    'mt-4 p-5 rounded-2xl border shadow-inner text-left w-full relative overflow-hidden',
    bgClass,
    borderClass
  ]">
    <div v-if="showBgNoise" class="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>
    
    <div v-if="showLargeBgIcon && icon" class="absolute -right-4 -bottom-4 opacity-10 pointer-events-none">
      <UIcon :name="icon" :class="textClass" class="w-24 h-24" />
    </div>

    <div v-if="title" :class="[
      'flex items-center gap-2 mb-3 relative z-10',
      centerTitle ? 'justify-center' : ''
    ]">
      <UIcon v-if="icon" :name="icon" :class="textClass" class="w-5 h-5" />
      <h3 :class="[textClass, 'font-bold text-sm tracking-widest uppercase']">{{ title }}</h3>
    </div>

    <div class="relative z-10 w-full">
      <slot></slot>
    </div>
  </div>
</template>
