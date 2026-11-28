<script setup lang="ts">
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
const id = route.params.id as string

const { data, error } = await useFetch(`/api/result/${id}`)

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kết quả không tồn tại hoặc đã hết hạn' })
}

const result = computed(() => (data.value as any)?.result || null)
const appSlug = computed(() => (data.value as any)?.appSlug || '')
const formData = computed(() => (data.value as any)?.input || {})

useSeoMeta({
  title: result.value?.title ? `${result.value.title} — AI Hub` : 'Kết quả AI Hub',
  description: 'Xem kết quả AI và tạo kết quả của riêng bạn!'
})

const ogDescription = computed(() => {
  if (!result.value) return 'Khám phá kết quả độc đáo của AI!'
  return result.value.verdict || result.value.coreQuestionAnswer || result.value.dynamicAnalysis || result.value.review || result.value.roast || result.value.destiny || result.value.prediction || result.value.thought || result.value.personality || ''
})

const ogScore = computed(() => {
  if (!result.value) return undefined
  return result.value.overallScore ?? result.value.score ?? result.value.loveScore
})

defineOgImageComponent('ResultShare', {
  title: result.value?.title || 'AI Hub',
  description: ogDescription.value,
  score: ogScore.value
})

const { gtag } = useGtag()
onMounted(() => {
  gtag('event', 'share_page_viewed', { app_slug: appSlug.value })
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <div v-if="appSlug === 'doi-song-2050' && formData.photo" class="fixed inset-0 z-[-1] pointer-events-none transition-opacity duration-1000 opacity-60">
        <img :src="formData.photo" class="absolute inset-0 w-full h-full object-cover blur-3xl scale-125" />
        <div class="absolute inset-0 bg-black/80 mix-blend-multiply"></div>
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-cyan-900/40 via-transparent to-fuchsia-900/40"></div>
        <div class="absolute inset-0 border-[8px] border-cyan-500/10 mix-blend-overlay pointer-events-none"></div>
      </div>
    </Teleport>
  </ClientOnly>

  <UContainer class="py-8">
    <div :class="[appSlug === 'do-hop-doi' ? 'max-w-2xl' : 'max-w-lg', 'mx-auto text-center mb-6']">
      <h2 class="text-xl text-gray-400 font-bold mb-2">Bạn bè của bạn đã thử nghiệm:</h2>
      <UButton
        :to="appSlug ? `/app/${appSlug}` : '/'"
        label="👉 Thử ngay với bạn!"
        size="xl"
        block
        class="animate-cta animate-pulse-cta text-lg font-bold mb-4"
      />
    </div>

    <div v-if="result" :class="[appSlug === 'do-hop-doi' ? 'max-w-2xl' : 'max-w-lg', 'mx-auto']">
      <ResultCardWrapper v-slot="{ isCapturing }" :slug="appSlug" :formData="formData" :result="result" @reset="navigateTo('/app/' + appSlug)">
        <RoastResult v-if="appSlug === 'roast-my-face'" :result="result" />
        <VanMenhResult v-else-if="appSlug === 'ten-tuoi-van-menh'" :result="result" />
        <ChamDiemResult v-else-if="appSlug === 'cham-diem-doi'" :result="result" />
        <AvatarResult v-else-if="appSlug === 'tinh-cach-qua-avatar'" :result="result" />
        <Life2050Result v-else-if="appSlug === 'doi-song-2050'" :result="result" />
        <CrushResult v-else-if="appSlug === 'crush-nghi-gi'" :result="result" />
        <AnimalResult v-else-if="appSlug === 'dong-vat-cua-ban'" :result="result" />
        <MultiverseResult v-else-if="appSlug === 'vu-tru-khac'" :result="result" />
        <MovieCharacterResult v-else-if="appSlug === 'nhan-vat-phim'" :result="result" />
        <FutureLoverResult v-else-if="appSlug === 'nguoi-yeu-tuong-lai'" :result="result" />
        <RedFlagResult v-else-if="appSlug === 'red-flag-green-flag'" :result="result" />
        <SocialScoreResult v-else-if="appSlug === 'cham-anh-social'" :result="result" />
        <AceCardResult v-else-if="appSlug === 'at-chu-bai'" :result="result" />
        <PersonalityDNAResult v-else-if="appSlug === 'personality-dna'" :result="result" />
        <DuoMatchResult v-else-if="appSlug === 'do-hop-doi'" :result="result" :isCapturing="isCapturing" />
      </ResultCardWrapper>

      <p class="text-dimmed text-xs mt-6 text-center">
        ⚠️ Kết quả chỉ mang tính chất giải trí. Không có giá trị khoa học.
      </p>
    </div>

    <div :class="[appSlug === 'do-hop-doi' ? 'max-w-2xl' : 'max-w-lg', 'mx-auto mt-8']">
      <UButton
        to="/"
        label="🏠 Khám phá thêm mini-app khác"
        color="neutral"
        variant="outline"
        size="lg"
        block
      />
    </div>
  </UContainer>
</template>
