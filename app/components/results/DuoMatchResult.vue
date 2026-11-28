<script setup lang="ts">
import { ref, computed } from 'vue'
import SectionCard from './SectionCard.vue'
import StatBar from './StatBar.vue'
import ResultTitle from './ui/ResultTitle.vue'
import ResultBadgeList from './ui/ResultBadgeList.vue'
import ResultQuote from './ui/ResultQuote.vue'

const props = defineProps<{
  result: Record<string, any>
  isCapturing?: boolean
}>()

type TabKey = 'overview' | 'breakdown' | 'people' | 'cosmic' | 'forecast' | 'all'
const activeTab = ref<TabKey>('overview')

const tabs: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: 'overview', label: 'Tổng quan', icon: 'i-lucide-sparkles' },
  { key: 'breakdown', label: '15 Phương diện', icon: 'i-lucide-bar-chart-2' },
  { key: 'people', label: 'Hồ sơ 2 người', icon: 'i-lucide-users' },
  { key: 'cosmic', label: 'Huyền học', icon: 'i-lucide-moon-star' },
  { key: 'forecast', label: 'Dự báo & Khuyên', icon: 'i-lucide-compass' },
  { key: 'all', label: 'Xem tất cả', icon: 'i-lucide-layers' }
]

const showSection = (section: Exclude<TabKey, 'all'>) => {
  return activeTab.value === 'all' || activeTab.value === section
}

const topStrengths = computed(() => {
  const list = Array.isArray(props.result.compatibilityBreakdown) ? [...props.result.compatibilityBreakdown] : []
  return list.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 3)
})

const topChallenges = computed(() => {
  const list = Array.isArray(props.result.compatibilityBreakdown) ? [...props.result.compatibilityBreakdown] : []
  return list.sort((a, b) => (a.score || 0) - (b.score || 0)).slice(0, 3)
})

const sixBigQuestionsMap = [
  { key: 'attraction', label: 'Thu hút nhau?', icon: 'i-lucide-magnet', color: 'text-pink-400' },
  { key: 'understanding', label: 'Hiểu nhau?', icon: 'i-lucide-brain', color: 'text-blue-400' },
  { key: 'cohabitation', label: 'Sống chung / Đồng hành?', icon: 'i-lucide-home', color: 'text-amber-400' },
  { key: 'sharedFuture', label: 'Cùng hướng tương lai?', icon: 'i-lucide-rocket', color: 'text-green-400' },
  { key: 'resilience', label: 'Vượt khó cùng nhau?', icon: 'i-lucide-shield', color: 'text-orange-400' },
  { key: 'longevity', label: 'Bền lâu dài?', icon: 'i-lucide-hourglass', color: 'text-purple-400' }
]

const cosmicAnalysisItems = computed(() => {
  const c = props.result.cosmicAnalysis
  if (!c) return []
  return [
    { key: 'zodiacMatch', label: 'Cung Hoàng Đạo', icon: 'i-lucide-star', color: 'text-yellow-400', iconColor: 'text-yellow-500', value: c.zodiacMatch },
    { key: 'zodiacElement', label: 'Nguyên Tố Hoàng Đạo', icon: 'i-lucide-flame', color: 'text-orange-400', iconColor: 'text-orange-500', value: c.zodiacElement },
    { key: 'chineseZodiacMatch', label: 'Can Chi & Con Giáp', icon: 'i-lucide-sparkles', color: 'text-red-400', iconColor: 'text-red-400', value: c.chineseZodiacMatch },
    { key: 'wuxingAnalysis', label: 'Ngũ Hành Nạp Âm', icon: 'i-lucide-circle-dot', color: 'text-emerald-400', iconColor: 'text-emerald-400', value: c.wuxingAnalysis },
    { key: 'batTrachVerdict', label: 'Cung Phi Bát Trạch & Du Niên', icon: 'i-lucide-compass', color: 'text-cyan-400', iconColor: 'text-cyan-400', value: c.batTrachVerdict },
    { key: 'yinYangBalance', label: 'Cân Bằng Âm Dương', icon: 'i-lucide-sun-moon', color: 'text-gray-200', iconColor: 'text-gray-300', value: c.yinYangBalance },
    { key: 'numerologyInsight', label: 'Thần Số Học Cặp Đôi', icon: 'i-lucide-hash', color: 'text-blue-400', iconColor: 'text-blue-400', value: c.numerologyInsight },
    { key: 'ageGapVerdict', label: 'Chênh Lệch Tuổi Tác', icon: 'i-lucide-calendar', color: 'text-green-400', iconColor: 'text-green-400', value: c.ageGapVerdict },
    { key: 'marriagePalace', label: 'Duyên Số & Cung Phu Thê', icon: 'i-lucide-gem', color: 'text-pink-400', iconColor: 'text-pink-400', value: c.marriagePalace },
    { key: 'financialHarmony', label: 'Tài Lộc Kết Đôi', icon: 'i-lucide-coins', color: 'text-yellow-400', iconColor: 'text-yellow-400', value: c.financialHarmony },
    { key: 'destinyPhases', label: 'Vận Theo Chu Kỳ Thời Gian', icon: 'i-lucide-clock', color: 'text-purple-400', iconColor: 'text-purple-400', value: c.destinyPhases }
  ].filter(i => i.value)
})

function getTimelineItems(timeline: any) {
  if (!timeline) return []
  if (timeline.honeymoon) {
    return [
      { label: 'MẬT NGỌT', value: timeline.honeymoon, color: 'text-pink-400', dot: 'bg-pink-400' },
      { label: 'THỬ THÁCH', value: timeline.powerStruggle, color: 'text-orange-400', dot: 'bg-orange-400' },
      { label: 'ỔN ĐỊNH', value: timeline.stability, color: 'text-green-400', dot: 'bg-green-400' },
      { label: 'BƯỚC NGOẶT', value: timeline.deepening, color: 'text-cyan-400', dot: 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]' },
      { label: 'DÀI HẠN', value: timeline.longTerm, color: 'text-indigo-400', dot: 'bg-indigo-400' }
    ].filter(i => i.value)
  }
  return [
    { label: 'QUÁ KHỨ', value: timeline.past, color: 'text-cyan-500', dot: 'bg-cyan-500/50' },
    { label: 'HIỆN TẠI', value: timeline.present, color: 'text-cyan-400', dot: 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]' },
    { label: 'TƯƠNG LAI', value: timeline.future, color: 'text-indigo-400', dot: 'bg-indigo-400' }
  ].filter(i => i.value)
}

function getScenarios(result: Record<string, any>) {
  if (result.scenarios) {
    return [
      { key: 'best', label: 'Kịch Bản Tốt Nhất', icon: 'i-lucide-sun', color: 'green', value: result.scenarios.best },
      { key: 'worst', label: 'Kịch Bản Tệ Nhất', icon: 'i-lucide-cloud-lightning', color: 'red', value: result.scenarios.worst },
      { key: 'mostLikely', label: 'Kịch Bản Thực Tế Nhất', icon: 'i-lucide-target', color: 'amber', value: result.scenarios.mostLikely }
    ].filter(s => s.value)
  }
  return [
    result.bestScenario && { key: 'best', label: 'Kịch Bản Tốt Nhất', icon: 'i-lucide-sun', color: 'green', value: result.bestScenario },
    result.worstScenario && { key: 'worst', label: 'Kịch Bản Tệ Nhất', icon: 'i-lucide-cloud-lightning', color: 'red', value: result.worstScenario }
  ].filter(Boolean) as any[]
}

function getDuNienBadgeColor(nature: string) {
  if (nature === 'Đại Cát' || nature === 'Cát') return 'success'
  if (nature === 'Hung') return 'warning'
  if (nature === 'Đại Hung') return 'error'
  return 'neutral'
}
</script>

<template>
  <div class="w-full flex flex-col items-center">
    <!-- ═══ Hero: Score, 3 Pillars & Verdict ═══ -->
    <div class="mb-6 w-full flex flex-col items-center text-center relative">
      <UBadge
        v-if="result.relationshipContext"
        color="neutral"
        variant="outline"
        size="sm"
        class="mb-3 rounded-full px-3 py-1 text-xs text-gray-300"
      >
        🔗 {{ result.relationshipContext }}
      </UBadge>

      <div v-if="result.overallScore !== undefined" class="mb-2 relative inline-block">
        <UIcon name="i-lucide-flame" class="absolute -top-3 -right-5 w-7 h-7 text-orange-500 animate-bounce" />
        <span class="text-6xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.45)]">
          {{ result.overallScore }}%
        </span>
      </div>

      <UBadge v-if="result.verdict" size="lg" color="primary" variant="soft" class="text-sm sm:text-base font-bold tracking-wide mb-3 shadow-lg whitespace-normal text-center px-4 py-1.5">
        {{ result.verdict }}
      </UBadge>

      <ResultTitle :title="result.title" color="pink" />

      <!-- 3 Sub-Score Pillars -->
      <div v-if="result.subScores" class="grid grid-cols-3 gap-2.5 w-full mt-2">
        <div class="bg-purple-950/30 border border-purple-500/20 rounded-xl p-3 text-center">
          <div class="text-[11px] uppercase tracking-wider font-bold text-purple-300 flex items-center justify-center gap-1">
            <UIcon name="i-lucide-brain" class="w-3.5 h-3.5" /> Tâm lý
          </div>
          <div class="text-2xl font-black text-white mt-0.5">{{ result.subScores.psychology }}%</div>
        </div>
        <div class="bg-cyan-950/30 border border-cyan-500/20 rounded-xl p-3 text-center">
          <div class="text-[11px] uppercase tracking-wider font-bold text-cyan-300 flex items-center justify-center gap-1">
            <UIcon name="i-lucide-scale" class="w-3.5 h-3.5" /> Thực tế
          </div>
          <div class="text-2xl font-black text-white mt-0.5">{{ result.subScores.practical }}%</div>
        </div>
        <div class="bg-amber-950/30 border border-amber-500/20 rounded-xl p-3 text-center">
          <div class="text-[11px] uppercase tracking-wider font-bold text-amber-300 flex items-center justify-center gap-1">
            <UIcon name="i-lucide-sparkles" class="w-3.5 h-3.5" /> Huyền học
          </div>
          <div class="text-2xl font-black text-white mt-0.5">{{ result.subScores.cosmic }}%</div>
        </div>
      </div>
    </div>

    <!-- ═══ Core Question Answer (Always visible if present) ═══ -->
    <div v-if="result.coreQuestionAnswer" class="w-full mb-5 p-4 rounded-2xl bg-gradient-to-br from-primary-950/40 to-fuchsia-950/30 border border-primary-500/30 text-left">
      <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-300 mb-1.5">
        <UIcon name="i-lucide-target" class="w-4 h-4 shrink-0" />
        <span>Giải Đáp Trọng Tâm</span>
      </div>
      <div v-if="result.mainConcern" class="text-xs text-gray-400 italic mb-2">
        "{{ result.mainConcern }}"
      </div>
      <p class="text-sm text-gray-100 leading-relaxed">{{ result.coreQuestionAnswer }}</p>
    </div>

    <!-- ═══ Interactive Tab Bar (hidden during PNG export) ═══ -->
    <div v-if="!isCapturing" class="w-full flex flex-wrap justify-center gap-1.5 mb-6 p-1.5 rounded-2xl bg-black/40 border border-white/10">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        @click="activeTab = tab.key"
        :class="[
          'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer',
          activeTab === tab.key
            ? 'bg-primary-500 text-white shadow-[0_0_12px_rgba(124,58,237,0.45)]'
            : 'text-gray-400 hover:text-white hover:bg-white/5'
        ]"
      >
        <UIcon :name="tab.icon" class="w-3.5 h-3.5 shrink-0" />
        <span>{{ tab.label }}</span>
      </button>
    </div>

    <!-- ══════════════════════════════════════════════ -->
    <!-- TAB: OVERVIEW                                   -->
    <!-- ══════════════════════════════════════════════ -->
    <template v-if="activeTab === 'overview'">
      <!-- Top Highlights: Best 3 vs Worst 3 -->
      <div v-if="topStrengths.length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-5 text-left">
        <div class="p-4 rounded-2xl bg-emerald-950/25 border border-emerald-500/20">
          <div class="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <UIcon name="i-lucide-trending-up" class="w-4 h-4" /> Top 3 Điểm Hợp Nhất
          </div>
          <div class="space-y-2">
            <div v-for="item in topStrengths" :key="item.name" class="flex items-center justify-between text-xs">
              <span class="text-gray-200 truncate pr-2">{{ item.name }}</span>
              <span class="font-mono font-bold text-emerald-400 shrink-0">{{ item.score }}%</span>
            </div>
          </div>
        </div>
        <div class="p-4 rounded-2xl bg-rose-950/25 border border-rose-500/20">
          <div class="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <UIcon name="i-lucide-alert-triangle" class="w-4 h-4" /> Top 3 Điểm Cần Chú Ý
          </div>
          <div class="space-y-2">
            <div v-for="item in topChallenges" :key="item.name" class="flex items-center justify-between text-xs">
              <span class="text-gray-200 truncate pr-2">{{ item.name }}</span>
              <span class="font-mono font-bold text-rose-400 shrink-0">{{ item.score }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick jump button to 15 dimensions (hidden during PNG export) -->
      <button
        v-if="!isCapturing"
        type="button"
        @click="activeTab = 'breakdown'"
        class="w-full mb-5 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-pink-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <UIcon name="i-lucide-bar-chart-2" class="w-4 h-4" />
        Xem chi tiết đầy đủ 15 phương diện tương thích →
      </button>
    </template>

    <!-- ══════════════════════════════════════════════ -->
    <!-- SECTION: 15 COMPATIBILITY BREAKDOWN             -->
    <!-- ══════════════════════════════════════════════ -->
    <div v-if="showSection('breakdown') && result.compatibilityBreakdown?.length > 0" class="w-full space-y-4 mb-6 p-5 rounded-2xl bg-black/40 border border-white/10 shadow-inner text-left">
      <h3 class="text-center text-sm font-bold tracking-widest text-pink-400 uppercase mb-4 flex items-center justify-center gap-2">
        <UIcon name="i-lucide-bar-chart-2" />
        Phân Tích 15 Phương Diện Tương Thích
      </h3>
      <div v-for="(trait, index) in result.compatibilityBreakdown" :key="index" class="pb-3.5 border-b border-white/5 last:border-b-0 last:pb-0">
        <StatBar
          :label="trait.name"
          :value="trait.score"
          :icon="trait.icon"
          :color="trait.color"
        />
        <p class="text-xs text-gray-300 mt-2 leading-relaxed pl-1">{{ trait.comment }}</p>
      </div>
    </div>

    <!-- ══════════════════════════════════════════════ -->
    <!-- SECTION: PERSON ANALYSIS (+ FACE READING)       -->
    <!-- ══════════════════════════════════════════════ -->
    <template v-if="showSection('people')">
      <div v-if="result.personAnalysis" class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-6">
        <div v-for="(person, key) in result.personAnalysis" :key="key" class="bg-black/35 border border-white/10 p-5 rounded-2xl flex flex-col items-center text-center">
          <div class="text-4xl mb-1.5">{{ person.emoji }}</div>
          <div v-if="person.name" class="text-xs font-bold text-primary-300 uppercase tracking-widest mb-0.5">{{ person.name }}</div>
          <div class="text-base font-black text-white uppercase tracking-wide mb-3">{{ person.title }}</div>

          <!-- Badges: Zodiac, Can Chi, Life Path, Yin Yang, Element, Cung Phi -->
          <div class="flex flex-wrap justify-center gap-1.5 mb-2">
            <UBadge v-if="person.zodiacSign" color="primary" variant="subtle" size="xs">{{ person.zodiacSign }}</UBadge>
            <UBadge v-if="person.chineseZodiac" color="error" variant="subtle" size="xs">{{ person.chineseZodiac }}</UBadge>
            <UBadge v-if="person.yinYang" color="neutral" variant="subtle" size="xs">☯ {{ person.yinYang }}</UBadge>
            <UBadge v-if="person.element" color="warning" variant="subtle" size="xs">{{ person.element }}</UBadge>
            <UBadge v-if="person.cungPhi" color="secondary" variant="subtle" size="xs">🧭 {{ person.cungPhi }}</UBadge>
          </div>

          <!-- Exact Life Path Display & Formula -->
          <div v-if="person.lifePath" class="w-full mb-4 px-2.5 py-2 rounded-xl bg-blue-950/30 border border-blue-500/20">
            <div class="text-xs font-bold text-blue-300">{{ person.lifePath }}</div>
            <div v-if="person.lifePathFormula" class="text-[11px] font-mono text-gray-400 mt-0.5">
              {{ person.lifePathFormula }}
            </div>
          </div>

          <!-- Traits -->
          <div class="mb-4 w-full">
            <div class="text-[10px] text-gray-400 uppercase font-bold mb-1.5">Đặc Điểm Nổi Bật</div>
            <div class="flex flex-wrap justify-center gap-1">
              <span v-for="trait in person.traits" :key="trait" class="text-xs bg-white/5 text-gray-200 px-2 py-1 rounded">{{ trait }}</span>
            </div>
          </div>

          <!-- Love Language -->
          <div class="mb-3 w-full text-left bg-pink-950/20 p-3 rounded-xl border border-pink-500/15">
            <div class="text-[10px] text-pink-400 uppercase font-bold mb-1 flex items-center gap-1">
              <UIcon name="i-lucide-heart" /> Ngôn ngữ quan tâm
            </div>
            <div class="text-xs text-gray-200 leading-relaxed">{{ person.loveLanguage }}</div>
          </div>

          <!-- Attachment Style -->
          <div v-if="person.attachmentStyle" class="mb-3 w-full text-left bg-purple-950/25 p-3 rounded-xl border border-purple-500/20">
            <div class="text-[10px] text-purple-400 uppercase font-bold mb-1 flex items-center gap-1">
              <UIcon name="i-lucide-link" /> Kiểu gắn bó tâm lý
            </div>
            <div class="text-xs text-gray-200 leading-relaxed">{{ person.attachmentStyle }}</div>
          </div>

          <!-- Love Pattern -->
          <div v-if="person.lovePattern" class="mb-3 w-full bg-white/5 p-3 rounded-xl border border-white/10 text-left">
            <div class="text-[10px] text-cyan-400 uppercase font-bold mb-1 flex items-center gap-1">
              <UIcon name="i-lucide-heart-pulse" /> Xu hướng ứng xử
            </div>
            <div class="text-xs text-gray-300 leading-relaxed">{{ person.lovePattern }}</div>
          </div>

          <!-- Blind Spot -->
          <div class="w-full bg-red-950/30 p-3 rounded-xl border border-red-500/20 text-left mt-auto">
            <div class="text-[10px] text-red-400 uppercase font-bold mb-1 flex items-center gap-1">
              <UIcon name="i-lucide-eye-off" /> Điểm Mù Tâm Lý
            </div>
            <div class="text-xs text-gray-300 leading-relaxed">{{ person.blindSpot }}</div>
          </div>
        </div>
      </div>

      <!-- Face Reading (only when photos were uploaded & analyzed) -->
      <SectionCard v-if="result.cosmicAnalysis?.faceReading" title="Soi Khí Chất & Tướng Hợp Đôi Qua Ảnh" icon="i-lucide-scan-face" color="pink" class="w-full mb-6">
        <p class="text-sm text-gray-200 leading-relaxed">{{ result.cosmicAnalysis.faceReading }}</p>
      </SectionCard>
    </template>

    <!-- ══════════════════════════════════════════════ -->
    <!-- OVERVIEW CONTINUATION: Dynamic + 6 Big Qs     -->
    <!-- ══════════════════════════════════════════════ -->
    <template v-if="showSection('overview')">
      <SectionCard v-if="result.dynamicAnalysis" title="Động Lực & Cán Cân Quan Hệ" icon="i-lucide-git-merge" color="purple" class="w-full mb-6">
        <p class="text-sm text-gray-200 leading-relaxed">{{ result.dynamicAnalysis }}</p>
      </SectionCard>

      <div v-if="result.sixBigQuestions" class="w-full mb-6 text-left">
        <h3 class="text-center text-sm font-bold tracking-widest text-emerald-400 uppercase mb-4 flex items-center justify-center gap-2">
          <UIcon name="i-lucide-help-circle" />
          6 Câu Hỏi Lớn
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            v-for="q in sixBigQuestionsMap"
            :key="q.key"
            v-show="result.sixBigQuestions[q.key]"
            class="bg-black/35 border border-white/10 rounded-xl p-4"
          >
            <div class="flex items-center gap-2 mb-2">
              <UIcon :name="q.icon" :class="['w-4 h-4 shrink-0', q.color]" />
              <span :class="['text-xs font-bold uppercase tracking-wider', q.color]">{{ q.label }}</span>
            </div>
            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">{{ result.sixBigQuestions[q.key] }}</p>
          </div>
        </div>
      </div>

      <!-- Green/Red Flags -->
      <div class="w-full flex flex-col sm:flex-row gap-4 mb-6">
        <div class="flex-1" v-if="result.greenFlags && result.greenFlags.length > 0">
          <div class="flex items-center gap-2 mb-2.5 justify-center">
            <UIcon name="i-lucide-check-circle" class="text-green-400 w-5 h-5" />
            <h3 class="text-green-400 font-bold text-xs tracking-widest uppercase">Điểm Sáng</h3>
          </div>
          <ResultBadgeList :items="result.greenFlags" color="green" variant="soft" />
        </div>
        <div class="flex-1" v-if="result.redFlags && result.redFlags.length > 0">
          <div class="flex items-center gap-2 mb-2.5 justify-center">
            <UIcon name="i-lucide-flag" class="text-red-400 w-5 h-5" />
            <h3 class="text-red-400 font-bold text-xs tracking-widest uppercase">Báo Động Đỏ</h3>
          </div>
          <ResultBadgeList :items="result.redFlags" color="red" variant="soft" />
        </div>
      </div>
    </template>

    <!-- ══════════════════════════════════════════════ -->
    <!-- SECTION: COSMIC & DETERMINISTIC METAPHYSICS   -->
    <!-- ══════════════════════════════════════════════ -->
    <template v-if="showSection('cosmic')">
      <!-- Verified Exact Calculations Card -->
      <div v-if="result.cosmicProfile" class="w-full mb-5 p-4 rounded-2xl bg-amber-950/20 border border-amber-500/25 text-left">
        <div class="flex items-center justify-between gap-2 mb-3">
          <h3 class="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
            <UIcon name="i-lucide-badge-check" class="w-4 h-4" />
            Bảng Dữ Liệu Huyền Học Chuẩn Xác
          </h3>
          <UBadge
            v-if="result.cosmicProfile.pair?.batTrachRelation"
            :color="getDuNienBadgeColor(result.cosmicProfile.pair.batTrachRelation.nature)"
            variant="subtle"
            size="xs"
          >
            {{ result.cosmicProfile.pair.batTrachRelation.duNien }} ({{ result.cosmicProfile.pair.batTrachRelation.nature }})
          </UBadge>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div
            v-for="(p, idx) in [
              { label: result.personAnalysis?.person1?.name || 'Người 1', data: result.cosmicProfile.person1 },
              { label: result.personAnalysis?.person2?.name || 'Người 2', data: result.cosmicProfile.person2 }
            ]"
            :key="idx"
            class="bg-black/40 rounded-xl p-3 border border-white/10 text-xs space-y-1.5"
          >
            <div class="font-bold text-white text-sm flex items-center justify-between">
              <span>{{ p.label }}</span>
              <span class="text-gray-400 font-normal text-xs">{{ p.data.age }} tuổi</span>
            </div>
            <div class="text-gray-300"><span class="text-gray-500">Dương lịch:</span> {{ p.data.solarDate }}</div>
            <div class="text-gray-300"><span class="text-gray-500">Âm lịch:</span> {{ p.data.lunarDateFormatted }}</div>
            <div v-if="p.data.birthHourChi" class="text-gray-300"><span class="text-gray-500">Giờ sinh:</span> {{ p.data.birthHourChi }}</div>
            <div class="text-gray-300">
              <span class="text-gray-500">Tứ trụ:</span> Năm {{ p.data.canChiYear }} · Tháng {{ p.data.canChiMonth }} · Ngày {{ p.data.canChiDay }}<span v-if="p.data.canChiHour"> · Giờ {{ p.data.canChiHour }}</span>
            </div>
            <div class="text-gray-300"><span class="text-gray-500">Nạp Âm:</span> {{ p.data.elementEmoji }} {{ p.data.napAm }}</div>
            <div v-if="p.data.cungPhi" class="text-gray-300"><span class="text-gray-500">Cung Phi:</span> {{ p.data.cungPhi }} ({{ p.data.menhGroup }})</div>
            <div class="text-blue-300 pt-1 border-t border-white/5">
              <div class="font-semibold">{{ p.data.lifePathDisplay }}</div>
              <div class="font-mono text-[11px] text-gray-400">{{ p.data.lifePathFormula }}</div>
              <div class="text-[11px] text-cyan-300 mt-0.5">Số Thái Độ: {{ p.data.attitudeNumber }} · Số Ngày Sinh: {{ p.data.birthDayNumber }}</div>
            </div>
          </div>
        </div>

        <div v-if="result.cosmicProfile.pair" class="bg-black/30 rounded-xl p-3 border border-white/5 text-xs space-y-1 text-gray-300">
          <div><span class="text-amber-300 font-semibold">Thiên Can:</span> {{ result.cosmicProfile.pair.canRelation?.label }}</div>
          <div><span class="text-amber-300 font-semibold">Địa Chi:</span> {{ result.cosmicProfile.pair.chiRelation?.label }}</div>
          <div><span class="text-amber-300 font-semibold">Ngũ Hành:</span> {{ result.cosmicProfile.pair.wuxingRelation?.label }}</div>
          <div v-if="result.cosmicProfile.pair.batTrachRelation"><span class="text-amber-300 font-semibold">Bát Trạch:</span> {{ result.cosmicProfile.pair.batTrachRelation.description }}</div>
        </div>
      </div>

      <SectionCard v-if="cosmicAnalysisItems.length > 0" title="Luận Giải Huyền Học & Chiêm Tinh" icon="i-lucide-sparkles" color="yellow" class="w-full mb-6">
        <ul class="space-y-3 text-sm">
          <li v-for="item in cosmicAnalysisItems" :key="item.key" class="flex items-start gap-2.5">
            <UIcon :name="item.icon" :class="[item.iconColor, 'mt-0.5 shrink-0 w-4 h-4']" />
            <div>
              <span :class="[item.color, 'font-bold text-xs uppercase']">{{ item.label }}: </span>
              <span class="text-gray-300 leading-relaxed">{{ item.value }}</span>
            </div>
          </li>
        </ul>
      </SectionCard>
    </template>

    <!-- ══════════════════════════════════════════════ -->
    <!-- SECTION: FORECAST & ADVICE                    -->
    <!-- ══════════════════════════════════════════════ -->
    <template v-if="showSection('forecast')">
      <SectionCard v-if="result.timeline" title="Dòng Thời Gian 5 Giai Đoạn" icon="i-lucide-clock" color="cyan" class="w-full mb-6">
        <div class="relative border-l border-cyan-500/30 ml-3 space-y-4 pb-1">
          <div v-for="(item, idx) in getTimelineItems(result.timeline)" :key="idx" class="relative pl-6">
            <div :class="['absolute -left-[5px] top-1.5 w-2 h-2 rounded-full', item.dot]"></div>
            <div :class="['text-xs font-bold mb-1', item.color]">{{ item.label }}</div>
            <div class="text-sm text-gray-300 leading-relaxed">{{ item.value }}</div>
          </div>
        </div>
      </SectionCard>

      <!-- Scenarios -->
      <div class="grid grid-cols-1 gap-3 w-full mb-6 text-left">
        <div v-for="scenario in getScenarios(result)" :key="scenario.key" :class="[
          'p-4 rounded-2xl border',
          scenario.color === 'green' ? 'bg-green-900/20 border-green-500/20' : '',
          scenario.color === 'red' ? 'bg-red-900/20 border-red-500/20' : '',
          scenario.color === 'amber' ? 'bg-amber-900/20 border-amber-500/20' : ''
        ]">
          <div :class="[
            'flex items-center gap-2 mb-1.5 font-bold uppercase text-xs tracking-wider',
            scenario.color === 'green' ? 'text-green-400' : '',
            scenario.color === 'red' ? 'text-red-400' : '',
            scenario.color === 'amber' ? 'text-amber-400' : ''
          ]">
            <UIcon :name="scenario.icon" class="w-4 h-4" /> {{ scenario.label }}
          </div>
          <p class="text-sm text-gray-200 leading-relaxed">{{ scenario.value }}</p>
        </div>
      </div>

      <!-- Advice Cards -->
      <div v-if="result.adviceCards && result.adviceCards.length > 0" class="w-full mb-6 text-left">
        <h3 class="text-center text-sm font-bold tracking-widest text-blue-400 uppercase mb-4 flex items-center justify-center gap-2">
          <UIcon name="i-lucide-lightbulb" />
          Lời Khuyên Hành Động
        </h3>
        <div class="grid grid-cols-1 gap-3">
          <div
            v-for="(card, idx) in result.adviceCards"
            :key="idx"
            :class="[
              'p-4 rounded-2xl border',
              card.for === 'person1' ? 'bg-blue-950/30 border-blue-500/20' : '',
              card.for === 'person2' ? 'bg-purple-950/30 border-purple-500/20' : '',
              card.for === 'both' ? 'bg-emerald-950/30 border-emerald-500/20' : ''
            ]"
          >
            <div :class="[
              'flex items-center gap-2 mb-1.5',
              card.for === 'person1' ? 'text-blue-400' : '',
              card.for === 'person2' ? 'text-purple-400' : '',
              card.for === 'both' ? 'text-emerald-400' : ''
            ]">
              <UIcon :name="card.icon || 'i-lucide-lightbulb'" class="w-4 h-4 shrink-0" />
              <span class="font-bold text-xs tracking-wider uppercase">{{ card.title }}</span>
            </div>
            <p class="text-sm text-gray-200 leading-relaxed">{{ card.advice }}</p>
          </div>
        </div>
      </div>
    </template>

    <!-- ═══ Always-on Closing Highlights (Product Label, Song, Survival & Roast on Overview/Forecast/All) ═══ -->
    <template v-if="activeTab === 'overview' || activeTab === 'forecast' || activeTab === 'all'">
      <div v-if="result.productLabel" class="w-full mb-5 text-left">
        <div class="bg-yellow-500/10 border-2 border-dashed border-yellow-500/40 rounded-xl p-4 flex gap-3 items-start">
          <UIcon name="i-lucide-triangle-alert" class="text-yellow-500 text-2xl shrink-0 mt-0.5" />
          <div>
            <div class="font-black text-yellow-500 uppercase tracking-widest text-xs mb-1">NHÃN SẢN PHẨM</div>
            <div class="text-sm text-yellow-200/90 font-medium leading-relaxed">{{ result.productLabel }}</div>
          </div>
        </div>
      </div>

      <div v-if="result.songRecommendation" class="w-full mb-5 bg-gradient-to-r from-blue-900/35 to-purple-900/35 border border-white/10 rounded-2xl p-4 flex items-center gap-4 text-left">
        <div class="w-11 h-11 rounded-full bg-black/50 flex items-center justify-center shrink-0">
          <UIcon name="i-lucide-music" class="text-blue-400 w-5 h-5" />
        </div>
        <div>
          <div class="text-[11px] text-gray-400 font-bold uppercase mb-0.5">Nhạc phim của hai bạn</div>
          <div class="text-base font-bold text-white">{{ result.songRecommendation.name }} — <span class="text-blue-300 font-medium text-sm">{{ result.songRecommendation.artist }}</span></div>
          <div class="text-xs text-gray-300 italic mt-0.5">"{{ result.songRecommendation.reason }}"</div>
        </div>
      </div>

      <ResultQuote v-if="result.survivalGuide" :text="result.survivalGuide" icon="i-lucide-shield-alert" color="green" class="mb-3 w-full" />
      <ResultQuote v-if="result.finalRoast" :text="result.finalRoast" icon="i-lucide-flame" color="red" class="mb-4 w-full" />
    </template>
  </div>
</template>
