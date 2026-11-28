<script setup lang="ts">
import { miniApps } from '~/data/apps'
import confetti from 'canvas-confetti'

// Import components
import RoastResult from '~/components/results/RoastResult.vue'
import VanMenhResult from '~/components/results/VanMenhResult.vue'
import ChamDiemResult from '~/components/results/ChamDiemResult.vue'
import AvatarResult from '~/components/results/AvatarResult.vue'
import Life2050Result from '~/components/results/Life2050Result.vue'
import CrushResult from '~/components/results/CrushResult.vue'
import AnimalResult from '~/components/results/AnimalResult.vue'
import MultiverseResult from '~/components/results/MultiverseResult.vue'
import MovieCharacterResult from '~/components/results/MovieCharacterResult.vue'
import FutureLoverResult from '~/components/results/FutureLoverResult.vue'
import RedFlagResult from '~/components/results/RedFlagResult.vue'
import SocialScoreResult from '~/components/results/SocialScoreResult.vue'
import AceCardResult from '~/components/results/AceCardResult.vue'
import PersonalityDNAResult from '~/components/results/PersonalityDNAResult.vue'
import DuoMatchResult from '~/components/results/DuoMatchResult.vue'
import ResultCardWrapper from '~/components/results/ResultCardWrapper.vue'

const route = useRoute()
const slug = route.params.slug as string

const foundApp = miniApps.find(a => a.slug === slug)
if (!foundApp) {
  throw createError({ statusCode: 404, statusMessage: 'Mini-app not found' })
}
const appInfo = foundApp

useSeoMeta({
  title: appInfo.title,
  description: appInfo.description,
  ogTitle: `${appInfo.title} — AI Hub`,
  ogDescription: appInfo.description,
})

const url = useRequestURL()
useHead({
  link: [{ rel: 'canonical', href: `${url.origin}/app/${slug}` }]
})

type AppState = 'idle' | 'loading' | 'result'
const state = ref<AppState>('idle')
const result = ref<Record<string, any> | null>(null)
const resultId = ref<string | null>(null)
const errorMsg = ref('')
const isApiLoading = ref(false)
const turnstileToken = ref('')

const OTHER_OPTION = 'Khác...'
const otherValues = reactive<Record<string, string>>({})

const initialFormState: Record<string, any> = {}
for (const f of appInfo.formFields) {
  initialFormState[f.key] = f.multiple ? [] : ''
}
const formData = reactive<Record<string, any>>(initialFormState)

// Multi-step support when fields define `group` (e.g., do-hop-doi)
const stepMetaMap: Record<string, { title: string; subtitle: string; icon: string }> = {
  step1: { title: 'Ngữ cảnh & Bạn', subtitle: 'Mối quan hệ và hồ sơ người thứ nhất', icon: 'i-lucide-user' },
  step2: { title: 'Đối phương', subtitle: 'Thông tin và nét tính cách của người ấy', icon: 'i-lucide-users' },
  step3: { title: 'Động lực & Trăn trở', subtitle: 'Góc nhìn thực tế và điều bạn muốn giải mã', icon: 'i-lucide-sparkles' }
}

const stepGroups = computed(() => {
  const keys = Array.from(new Set(appInfo.formFields.map(f => f.group).filter(Boolean))) as string[]
  return keys.map(k => ({
    key: k,
    ...(stepMetaMap[k] || { title: k, subtitle: '', icon: 'i-lucide-layers' })
  }))
})

const hasSteps = computed(() => stepGroups.value.length > 0)
const currentStepIdx = ref(0)
const showAdvancedFields = ref(false)
const stepValidationAttempted = ref(false)

function isFieldVisible(field: any): boolean {
  if (typeof field.showIf === 'function') {
    return field.showIf(formData)
  }
  return true
}

function isDateValid(val: string): boolean {
  if (!val || !/^\d{4}-\d{2}-\d{2}$/.test(val)) return false
  const year = Number(val.slice(0, 4))
  const today = new Date().toISOString().slice(0, 10)
  return year >= 1920 && val <= today
}

function isFieldValid(field: any): boolean {
  if (!isFieldVisible(field) || field.optional) return true
  const val = formData[field.key]
  if (!val || (Array.isArray(val) && val.length === 0) || val.toString().trim() === '') return false
  if (field.type === 'date' && !isDateValid(String(val))) return false
  if (field.allowOther) {
    if (field.multiple && Array.isArray(val) && val.includes(OTHER_OPTION)) {
      return !!(otherValues[field.key] && otherValues[field.key]!.trim())
    }
    if (val === OTHER_OPTION) {
      return !!(otherValues[field.key] && otherValues[field.key]!.trim())
    }
  }
  return true
}

function getFieldsForGroup(groupKey: string, includeAdvanced = true) {
  return appInfo.formFields.filter(f =>
    f.group === groupKey &&
    isFieldVisible(f) &&
    (includeAdvanced ? true : !f.advanced)
  )
}

function getAdvancedFieldsForGroup(groupKey: string) {
  return appInfo.formFields.filter(f => f.group === groupKey && isFieldVisible(f) && f.advanced)
}

function isStepValid(stepKey: string): boolean {
  return getFieldsForGroup(stepKey).every(f => isFieldValid(f))
}

const currentStepKey = computed(() => stepGroups.value[currentStepIdx.value]?.key || '')
const isCurrentStepValid = computed(() => {
  if (!hasSteps.value) return true
  return isStepValid(currentStepKey.value)
})

function nextStep() {
  if (!isCurrentStepValid.value) {
    stepValidationAttempted.value = true
    return
  }
  stepValidationAttempted.value = false
  if (currentStepIdx.value < stepGroups.value.length - 1) {
    currentStepIdx.value++
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function prevStep() {
  stepValidationAttempted.value = false
  if (currentStepIdx.value > 0) {
    currentStepIdx.value--
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function goToStep(idx: number) {
  // Allow going back anytime; allow going forward only if all prior steps are valid
  if (idx <= currentStepIdx.value) {
    stepValidationAttempted.value = false
    currentStepIdx.value = idx
    return
  }
  for (let i = 0; i < idx; i++) {
    const key = stepGroups.value[i]?.key
    if (key && !isStepValid(key)) {
      stepValidationAttempted.value = true
      currentStepIdx.value = i
      return
    }
  }
  stepValidationAttempted.value = false
  currentStepIdx.value = idx
}

function getFieldOptions(field: any) {
  const opts = typeof field.dynamicOptions === 'function' ? field.dynamicOptions(formData) : field.options
  if (!opts) return []
  if (field.allowOther) return [...opts, OTHER_OPTION]
  return opts
}

watch(() => formData.relationshipType, () => {
  const concernField = appInfo.formFields.find(f => f.key === 'mainConcern')
  if (concernField && formData.mainConcern && formData.mainConcern !== OTHER_OPTION) {
    const validOpts = getFieldOptions(concernField)
    if (!validOpts.includes(formData.mainConcern)) {
      formData.mainConcern = ''
    }
  }
})

function needsOtherInput(field: any): boolean {
  if (!field.allowOther) return false
  const val = formData[field.key]
  if (field.multiple && Array.isArray(val)) return val.includes(OTHER_OPTION)
  return val === OTHER_OPTION
}

function getResolvedValue(field: any): string {
  let val = formData[field.key]
  if (field.multiple && Array.isArray(val)) {
    const resolved = val.map((v: string) => v === OTHER_OPTION ? (otherValues[field.key] || '') : v).filter(Boolean)
    return resolved.join(', ')
  }
  if (val === OTHER_OPTION) return otherValues[field.key] || ''
  return typeof val === 'string' ? val : (Array.isArray(val) ? val.join(', ') : val || '')
}

const isFormValid = computed(() => {
  return appInfo.formFields.every(f => isFieldValid(f)) && !!turnstileToken.value
})

async function handleSubmit() {
  if (!isFormValid.value) {
    stepValidationAttempted.value = true
    return
  }
  state.value = 'loading'
  isApiLoading.value = true
  errorMsg.value = ''

  const input: Record<string, string> = {}
  for (const f of appInfo?.formFields || []) {
    if (!isFieldVisible(f)) continue
    let val = formData[f.key]
    
    // Nén ảnh nếu là trường hình ảnh và có dữ liệu Base64
    if (f.type === 'image' && typeof val === 'string' && val.startsWith('data:image/')) {
      val = await compressImage(val)
    }

    // Resolve "Khác..." values
    if (f.allowOther) {
      input[f.key] = getResolvedValue(f)
    } else if (Array.isArray(val)) {
      input[f.key] = val.join(', ')
    } else {
      input[f.key] = typeof val === 'string' ? val.trim() : val || ''
    }
  }

  try {
    const data = await $fetch<any>('/api/generate', {
      method: 'POST',
      body: { appSlug: slug, input, turnstileToken: turnstileToken.value }
    })
    result.value = data.result
    resultId.value = data.id

    const { gtag } = useGtag()
    gtag('event', 'ai_generated', { app_slug: slug, from_cache: data.fromCache, from_fallback: data.fromFallback })
  } catch (e: any) {
    errorMsg.value = e.data?.statusMessage || 'Đã xảy ra lỗi, vui lòng thử lại!'
    state.value = 'idle'
    turnstileToken.value = ''
  } finally {
    isApiLoading.value = false
  }
}

function onLoadingDone() {
  if (result.value && state.value === 'loading') {
    state.value = 'result'
    triggerConfetti()
  }
}

function triggerConfetti() {
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 }
  function randomInRange(min: number, max: number) { return Math.random() * (max - min) + min }
  const interval = setInterval(() => {
    const particleCount = 50
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#7c3aed', '#06b6d4', '#f97316', '#ffffff'] })
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#7c3aed', '#06b6d4', '#f97316', '#ffffff'] })
  }, 250)
  setTimeout(() => clearInterval(interval), 1500)
}

function playAgain() {
  state.value = 'idle'
  currentStepIdx.value = 0
  stepValidationAttempted.value = false
  showAdvancedFields.value = false
  result.value = null
  resultId.value = null
  errorMsg.value = ''
  for (const f of appInfo?.formFields || []) {
    formData[f.key] = f.multiple ? [] : ''
  }
  Object.keys(otherValues).forEach(key => { otherValues[key] = '' })
}

const shareUrl = computed(() => {
  if (!resultId.value) return ''
  return `${url.origin}/share/${resultId.value}`
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <div v-if="state === 'result' && slug === 'doi-song-2050' && formData.photo" class="fixed inset-0 z-[-1] pointer-events-none transition-opacity duration-1000 opacity-60">
        <img :src="formData.photo" class="absolute inset-0 w-full h-full object-cover blur-3xl scale-125" />
        <div class="absolute inset-0 bg-black/80 mix-blend-multiply"></div>
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-cyan-900/40 via-transparent to-fuchsia-900/40"></div>
        <div class="absolute inset-0 border-[8px] border-cyan-500/10 mix-blend-overlay pointer-events-none"></div>
      </div>
    </Teleport>
  </ClientOnly>

  <UContainer class="py-8">
    <div class="text-center mb-8 relative">
      <UButton label="← Quay lại" variant="ghost" color="neutral" to="/" class="absolute left-0 top-0 hidden md:flex" />
      <UButton label="← Quay lại" variant="ghost" color="neutral" to="/" class="mb-4 md:hidden" />
      
      <div class="flex justify-center mb-3">
        <UBadge
          v-if="appInfo?.category"
          :label="appInfo.category"
          color="neutral"
          variant="subtle"
          size="md"
          class="rounded-full px-3 py-1 text-xs"
        />
      </div>
      
      <h1 class="flex items-center justify-center gap-3 text-3xl sm:text-4xl font-extrabold">
        <UIcon v-if="appInfo?.icon" :name="appInfo.icon" class="text-primary-500 w-8 h-8 sm:w-10 sm:h-10 drop-shadow-lg" />
        <span class="gradient-neon-text">{{ appInfo?.title }}</span>
      </h1>
      <p class="text-muted mt-2 max-w-2xl mx-auto">{{ appInfo?.description }}</p>
    </div>

    <!-- State: IDLE -->
    <div v-if="state === 'idle'" :class="[slug === 'do-hop-doi' ? 'max-w-xl' : 'max-w-md', 'mx-auto w-full']">
      <!-- Multi-step header for grouped apps -->
      <div v-if="hasSteps" class="mb-5">
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="(step, idx) in stepGroups"
            :key="step.key"
            type="button"
            @click="goToStep(idx)"
            :class="[
              'flex flex-col items-center p-2.5 rounded-xl border text-center transition-all cursor-pointer',
              currentStepIdx === idx
                ? 'bg-primary-500/15 border-primary-500/60 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]'
                : idx < currentStepIdx
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
            ]"
          >
            <div class="flex items-center gap-1.5 text-xs font-bold">
              <UIcon :name="idx < currentStepIdx ? 'i-lucide-check-circle-2' : step.icon" class="w-4 h-4 shrink-0" />
              <span>Bước {{ idx + 1 }}</span>
            </div>
            <span class="text-[11px] font-medium mt-0.5 line-clamp-1">{{ step.title }}</span>
          </button>
        </div>
      </div>

      <UCard class="glass w-full">
        <form @submit.prevent="handleSubmit" class="flex flex-col gap-4 w-full">
          <!-- Grouped / Stepped Form -->
          <template v-if="hasSteps">
            <div class="border-b border-white/10 pb-3 mb-1">
              <div class="flex items-center justify-between">
                <h2 class="text-base font-bold text-white flex items-center gap-2">
                  <UIcon :name="stepGroups[currentStepIdx]?.icon || 'i-lucide-layers'" class="text-primary-400 w-5 h-5" />
                  {{ stepGroups[currentStepIdx]?.title }}
                </h2>
                <span class="text-xs text-gray-400 font-medium">{{ currentStepIdx + 1 }} / {{ stepGroups.length }}</span>
              </div>
              <p v-if="stepGroups[currentStepIdx]?.subtitle" class="text-xs text-gray-400 mt-1">
                {{ stepGroups[currentStepIdx]?.subtitle }}
              </p>
            </div>

            <template v-for="(step, idx) in stepGroups" :key="step.key">
              <div v-show="currentStepIdx === idx" class="flex flex-col gap-4">
                <template v-for="field in getFieldsForGroup(step.key, false)" :key="field.key">
                  <UFormField class="w-full">
                    <template #label>
                      <div class="flex items-center justify-between gap-2 w-full">
                        <span>
                          {{ field.label }}
                          <span v-if="!field.optional" class="text-red-400 ml-0.5">*</span>
                        </span>
                        <span v-if="field.optional" class="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 text-gray-400 font-medium">Tuỳ chọn</span>
                      </div>
                    </template>
                    <ImageDropzone v-if="field.type === 'image'" v-model="formData[field.key]" />
                    <USelectMenu v-else-if="field.type === 'select' && field.multiple" v-model="formData[field.key]" :items="getFieldOptions(field)" multiple class="w-full" size="lg" />
                    <USelect v-else-if="field.type === 'select'" v-model="formData[field.key]" :items="getFieldOptions(field)" placeholder="Chọn một phương án..." size="lg" class="w-full" />
                    <UInput v-else v-model="formData[field.key]" :type="field.type as any" :max="field.type === 'date' ? new Date().toISOString().slice(0, 10) : undefined" :placeholder="field.placeholder || ''" size="lg" class="w-full" />
                    <UInput v-if="needsOtherInput(field)" v-model="otherValues[field.key]" placeholder="Nhập câu trả lời của bạn..." size="lg" class="w-full mt-2" />
                    <p v-if="field.hint" class="text-[11px] text-gray-400 mt-1.5 flex items-center gap-1">
                      <UIcon name="i-lucide-info" class="w-3.5 h-3.5 text-primary-400 shrink-0" />
                      <span>{{ field.hint }}</span>
                    </p>
                    <p v-if="stepValidationAttempted && !isFieldValid(field)" class="text-[11px] text-red-400 mt-1">
                      {{ field.type === 'date' && formData[field.key] ? 'Ngày sinh không hợp lệ (chọn từ 1920 đến hiện tại).' : 'Vui lòng hoàn thành thông tin này trước khi tiếp tục.' }}
                    </p>
                  </UFormField>
                </template>

                <!-- Advanced optional fields toggle -->
                <div v-if="getAdvancedFieldsForGroup(step.key).length > 0" class="pt-2 border-t border-white/10">
                  <button
                    type="button"
                    @click="showAdvancedFields = !showAdvancedFields"
                    class="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-200 transition-colors cursor-pointer"
                  >
                    <span class="flex items-center gap-2">
                      <UIcon name="i-lucide-sliders-horizontal" class="w-4 h-4 text-primary-400" />
                      Thông tin chuyên sâu (Tài chính, Gia đình, Tương lai...) — Tuỳ chọn
                    </span>
                    <UIcon :name="showAdvancedFields ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="w-4 h-4 text-gray-400" />
                  </button>
                  <div v-show="showAdvancedFields" class="flex flex-col gap-4 mt-4">
                    <UFormField v-for="field in getAdvancedFieldsForGroup(step.key)" :key="field.key" class="w-full">
                      <template #label>
                        <div class="flex items-center justify-between gap-2 w-full">
                          <span>{{ field.label }}</span>
                          <span class="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 text-gray-400 font-medium">Tuỳ chọn</span>
                        </div>
                      </template>
                      <USelect v-if="field.type === 'select'" v-model="formData[field.key]" :items="getFieldOptions(field)" placeholder="Chọn nếu muốn phân tích sâu..." size="lg" class="w-full" />
                      <UInput v-else v-model="formData[field.key]" :type="field.type as any" :placeholder="field.placeholder || ''" size="lg" class="w-full" />
                      <UInput v-if="needsOtherInput(field)" v-model="otherValues[field.key]" placeholder="Nhập câu trả lời của bạn..." size="lg" class="w-full mt-2" />
                    </UFormField>
                  </div>
                </div>
              </div>
            </template>

            <!-- Turnstile kept mounted on final step -->
            <div v-show="currentStepIdx === stepGroups.length - 1" class="mt-2 flex justify-center w-full overflow-hidden rounded-lg">
              <NuxtTurnstile v-model="turnstileToken" />
            </div>

            <!-- Step Navigation Buttons -->
            <div class="flex items-center gap-3 mt-2">
              <UButton
                v-if="currentStepIdx > 0"
                type="button"
                label="← Quay lại"
                color="neutral"
                variant="outline"
                size="xl"
                @click="prevStep"
              />
              <UButton
                v-if="currentStepIdx < stepGroups.length - 1"
                type="button"
                label="Tiếp tục →"
                size="xl"
                block
                class="animate-cta btn-shiny font-bold tracking-wide"
                @click="nextStep"
              />
              <UButton
                v-else
                type="submit"
                label="✨ Phân Tích Độ Hợp Đôi"
                size="xl"
                block
                :disabled="!isFormValid"
                class="animate-cta btn-shiny font-bold tracking-wide"
              />
            </div>
          </template>

          <!-- Standard Single-Page Form for other mini-apps -->
          <template v-else>
            <UFormField v-for="field in appInfo?.formFields" :key="field.key" :label="field.label" class="w-full">
              <ImageDropzone v-if="field.type === 'image'" v-model="formData[field.key]" />
              <USelectMenu v-else-if="field.type === 'select' && field.multiple" v-model="formData[field.key]" :items="getFieldOptions(field)" multiple class="w-full" size="lg" />
              <USelect v-else-if="field.type === 'select'" v-model="formData[field.key]" :items="getFieldOptions(field)" size="lg" class="w-full" />
              <UInput v-else v-model="formData[field.key]" :type="field.type as any" :placeholder="field.placeholder || ''" size="lg" class="w-full" />
              <!-- "Khác..." text input -->
              <UInput v-if="needsOtherInput(field)" v-model="otherValues[field.key]" placeholder="Nhập câu trả lời của bạn..." size="lg" class="w-full mt-2" />
            </UFormField>
            <div class="mt-4 flex justify-center w-full overflow-hidden rounded-lg">
              <NuxtTurnstile v-model="turnstileToken" />
            </div>
            <UButton type="submit" label="✨ Xem Kết Quả" size="xl" block :disabled="!isFormValid" class="animate-cta mt-4 btn-shiny font-bold tracking-wide" />
          </template>
        </form>
        <UAlert v-if="errorMsg" :title="errorMsg" color="error" icon="i-lucide-alert-circle" class="mt-4" />
      </UCard>
    </div>

    <!-- State: LOADING -->
    <div v-if="state === 'loading'">
      <FakeLoading :duration="3500" :isLoading="isApiLoading" :texts="appInfo?.loadingTexts" @done="onLoadingDone" />
    </div>

    <!-- State: RESULT -->
    <div v-if="state === 'result' && result" :class="[slug === 'do-hop-doi' ? 'max-w-2xl' : 'max-w-lg', 'mx-auto']">
      <ResultCardWrapper v-slot="{ isCapturing }" :slug="slug" :formData="formData" :result="result" :shareUrl="shareUrl" @reset="playAgain">
        <RoastResult v-if="slug === 'roast-my-face'" :result="result" />
        <VanMenhResult v-else-if="slug === 'ten-tuoi-van-menh'" :result="result" />
        <ChamDiemResult v-else-if="slug === 'cham-diem-doi'" :result="result" />
        <AvatarResult v-else-if="slug === 'tinh-cach-qua-avatar'" :result="result" />
        <Life2050Result v-else-if="slug === 'doi-song-2050'" :result="result" />
        <CrushResult v-else-if="slug === 'crush-nghi-gi'" :result="result" />
        <AnimalResult v-else-if="slug === 'dong-vat-cua-ban'" :result="result" />
        <MultiverseResult v-else-if="slug === 'vu-tru-khac'" :result="result" />
        <MovieCharacterResult v-else-if="slug === 'nhan-vat-phim'" :result="result" />
        <FutureLoverResult v-else-if="slug === 'nguoi-yeu-tuong-lai'" :result="result" />
        <RedFlagResult v-else-if="slug === 'red-flag-green-flag'" :result="result" />
        <SocialScoreResult v-else-if="slug === 'cham-anh-social'" :result="result" />
        <AceCardResult v-else-if="slug === 'at-chu-bai'" :result="result" />
        <PersonalityDNAResult v-else-if="slug === 'personality-dna'" :result="result" />
        <DuoMatchResult v-else-if="slug === 'do-hop-doi'" :result="result" :isCapturing="isCapturing" />
      </ResultCardWrapper>
      <p class="text-dimmed text-xs mt-6 text-center">
        ⚠️ Kết quả chỉ mang tính chất giải trí. Không có giá trị khoa học.
      </p>
    </div>
  </UContainer>
</template>
