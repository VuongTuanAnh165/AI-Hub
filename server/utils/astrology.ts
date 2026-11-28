/**
 * Deterministic Astrology, Vietnamese Lunar Calendar, Can Chi, Nạp Âm, Bát Trạch & Numerology Engine
 * Tính toán hoàn toàn bằng thuật toán chính xác ở server để AI không bao giờ tính sai.
 */

export interface LunarDate {
  day: number
  month: number
  year: number
  isLeap: boolean
}

export interface PersonCosmicProfile {
  solarDate: string
  lunarDate: LunarDate
  lunarDateFormatted: string
  age: number
  zodiacSign: string
  zodiacName: string
  zodiacElement: 'Lửa' | 'Đất' | 'Khí' | 'Nước'
  zodiacModality: 'Tiên phong' | 'Kiên định' | 'Linh hoạt'
  canChiYear: string
  canYear: string
  chiYear: string
  canChiMonth: string
  canChiDay: string
  canChiHour?: string | null
  animal: string
  animalEmoji: string
  yinYang: 'Dương' | 'Âm'
  napAm: string
  element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ'
  elementEmoji: string
  lifePathNumber: number
  lifePathDisplay: string
  lifePathTitle: string
  lifePathFormula: string
  attitudeNumber: number
  birthDayNumber: number
  cungPhi: string | null
  cungPhiElement: string | null
  menhGroup: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh' | null
  birthHourChi?: string | null
}

export interface PairCosmicCompatibility {
  currentYearSummary: string
  nextYearSummary: string
  ageGapYears: number
  ageGapVerdict: string
  zodiacSynergy: string
  zodiacElementCombo: string
  canRelation: {
    type: 'Thiên Can Hợp' | 'Thiên Can Xung' | 'Bình Hòa'
    label: string
    scoreImpact: number
    description: string
  }
  chiRelation: {
    type: 'Tam Hợp' | 'Lục Hợp' | 'Tứ Hành Xung' | 'Lục Xung' | 'Lục Hại' | 'Tương Hình' | 'Bình Hòa'
    label: string
    scoreImpact: number
    description: string
  }
  wuxingRelation: {
    type: 'Tương Sinh' | 'Bình Hòa (Đồng Hành)' | 'Tương Khắc'
    label: string
    scoreImpact: number
    description: string
  }
  yinYangCombo: string
  batTrachRelation: {
    duNien: string
    nature: 'Đại Cát' | 'Cát' | 'Hung' | 'Đại Hung' | 'Chưa xác định'
    scoreImpact: number
    description: string
  }
  numerologyCombo: string
  cosmicScore: number
}

// ==========================================
// 1. VIETNAMESE LUNAR CALENDAR (HỒ NGỌC ĐỨC)
// ==========================================

const PI = Math.PI

function INT(d: number): number {
  return Math.floor(d)
}

function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = INT((14 - mm) / 12)
  const y = yy + 4800 - a
  const m = mm + 12 * a - 3
  let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045
  if (jd < 2299161) {
    jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083
  }
  return jd
}

function newMoon(k: number): number {
  const T = k / 1236.85
  const T2 = T * T
  const T3 = T2 * T
  const dr = PI / 180
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3
  Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr)
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M)
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr)
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr)
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr))
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M))
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr))
  C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M))
  const deltat = T < -11
    ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
    : -0.000278 + 0.000265 * T + 0.000262 * T2
  return Jd1 + C1 - deltat
}

function getNewMoonDay(k: number, timeZone: number): number {
  return INT(newMoon(k) + 0.5 + timeZone / 24)
}

function sunLongitude(jdn: number): number {
  const T = (jdn - 2451545.0) / 36525
  const T2 = T * T
  const dr = PI / 180
  const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2
  let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M)
  DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M)
  let L = L0 + DL
  L = L * dr
  L = L - PI * 2 * INT(L / (PI * 2))
  return L
}

function getSunLongitude(dayNumber: number, timeZone: number): number {
  return INT((sunLongitude(dayNumber - 0.5 - timeZone / 24) / PI) * 6)
}

function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021
  const k = INT(off / 29.530588853)
  let nm = getNewMoonDay(k, timeZone)
  const sunLong = getSunLongitude(nm, timeZone)
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone)
  }
  return nm
}

function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5)
  let last = 0
  let i = 1
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone)
  do {
    last = arc
    i++
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone)
  } while (arc !== last && i < 14)
  return i - 1
}

export function convertSolarToLunar(dd: number, mm: number, yy: number, timeZone = 7): LunarDate {
  const dayNumber = jdFromDate(dd, mm, yy)
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853)
  let monthStart = getNewMoonDay(k + 1, timeZone)
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, timeZone)
  }
  let a11 = getLunarMonth11(yy, timeZone)
  let b11 = a11
  let lunarYear: number
  if (a11 >= monthStart) {
    lunarYear = yy
    a11 = getLunarMonth11(yy - 1, timeZone)
  } else {
    lunarYear = yy + 1
    b11 = getLunarMonth11(yy + 1, timeZone)
  }
  const lunarDay = dayNumber - monthStart + 1
  const diff = INT((monthStart - a11) / 29)
  let lunarLeap = false
  let lunarMonth = diff + 11
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone)
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10
      if (diff === leapMonthDiff) {
        lunarLeap = true
      }
    }
  }
  if (lunarMonth > 12) {
    lunarMonth = lunarMonth - 12
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1
  }
  return {
    day: lunarDay,
    month: lunarMonth,
    year: lunarYear,
    isLeap: lunarLeap
  }
}

// ==========================================
// 2. CAN CHI, NẠP ÂM & ĐỊA CHI QUAN HỆ
// ==========================================

const THIEN_CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
const DIA_CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
const CON_GIAP = ['Chuột', 'Trâu', 'Hổ', 'Mèo', 'Rồng', 'Rắn', 'Ngựa', 'Dê', 'Khỉ', 'Gà', 'Chó', 'Lợn']
const CON_GIAP_EMOJI = ['🐭', '🐮', '🐯', '🐱', '🐲', '🐍', '🐴', '🐐', '🐵', '🐔', '🐶', '🐷']

const NAP_AM_TABLE: Array<{ name: string; element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ' }> = [
  { name: 'Hải Trung Kim (Vàng dưới biển)', element: 'Kim' },      // 0: Giáp Tý, Ất Sửu
  { name: 'Lư Trung Hỏa (Lửa trong lò)', element: 'Hỏa' },        // 1: Bính Dần, Đinh Mão
  { name: 'Đại Lâm Mộc (Gỗ rừng già)', element: 'Mộc' },         // 2: Mậu Thìn, Kỷ Tỵ
  { name: 'Lộ Bàng Thổ (Đất ven đường)', element: 'Thổ' },       // 3: Canh Ngọ, Tân Mùi
  { name: 'Kiếm Phong Kim (Vàng mũi kiếm)', element: 'Kim' },    // 4: Nhâm Thân, Quý Dậu
  { name: 'Sơn Đầu Hỏa (Lửa trên núi)', element: 'Hỏa' },        // 5: Giáp Tuất, Ất Hợi
  { name: 'Giản Hạ Thủy (Nước khe suối)', element: 'Thủy' },     // 6: Bính Tý, Đinh Sửu
  { name: 'Thành Đầu Thổ (Đất tường thành)', element: 'Thổ' },   // 7: Mậu Dần, Kỷ Mão
  { name: 'Bạch Lạp Kim (Vàng trong nến)', element: 'Kim' },     // 8: Canh Thìn, Tân Tỵ
  { name: 'Dương Liễu Mộc (Gỗ cây liễu)', element: 'Mộc' },      // 9: Nhâm Ngọ, Quý Mùi
  { name: 'Tuyền Trung Thủy (Nước trong suối)', element: 'Thủy' }, // 10: Giáp Thân, Ất Dậu
  { name: 'Ốc Thượng Thổ (Đất nóc nhà)', element: 'Thổ' },       // 11: Bính Tuất, Đinh Hợi
  { name: 'Thích Lịch Hỏa (Lửa sấm sét)', element: 'Hỏa' },      // 12: Mậu Tý, Kỷ Sửu
  { name: 'Tùng Bách Mộc (Gỗ tùng bách)', element: 'Mộc' },      // 13: Canh Dần, Tân Mão
  { name: 'Trường Lưu Thủy (Nước chảy dài)', element: 'Thủy' },  // 14: Nhâm Thìn, Quý Tỵ
  { name: 'Sa Trung Kim (Vàng trong cát)', element: 'Kim' },     // 15: Giáp Ngọ, Ất Mùi
  { name: 'Sơn Hạ Hỏa (Lửa chân núi)', element: 'Hỏa' },         // 16: Bính Thân, Đinh Dậu
  { name: 'Bình Địa Mộc (Gỗ đồng bằng)', element: 'Mộc' },       // 17: Mậu Tuất, Kỷ Hợi
  { name: 'Bích Thượng Thổ (Đất trên vách)', element: 'Thổ' },   // 18: Canh Tý, Tân Sửu
  { name: 'Kim Bạch Kim (Vàng pha bạc)', element: 'Kim' },       // 19: Nhâm Dần, Quý Mão
  { name: 'Phú Đăng Hỏa (Lửa đèn to)', element: 'Hỏa' },         // 20: Giáp Thìn, Ất Tỵ
  { name: 'Thiên Hà Thủy (Nước trên trời)', element: 'Thủy' },   // 21: Bính Ngọ, Đinh Mùi
  { name: 'Đại Trạch Thổ (Đất đầm lầy)', element: 'Thổ' },       // 22: Mậu Thân, Kỷ Dậu
  { name: 'Thoa Xuyến Kim (Vàng trang sức)', element: 'Kim' },   // 23: Canh Tuất, Tân Hợi
  { name: 'Tang Đố Mộc (Gỗ cây dâu)', element: 'Mộc' },          // 24: Nhâm Tý, Quý Sửu
  { name: 'Đại Khê Thủy (Nước khe lớn)', element: 'Thủy' },      // 25: Giáp Dần, Ất Mão
  { name: 'Sa Trung Thổ (Đất pha cát)', element: 'Thổ' },        // 26: Bính Thìn, Đinh Tỵ
  { name: 'Thiên Thượng Hỏa (Lửa trên trời)', element: 'Hỏa' },  // 27: Mậu Ngọ, Kỷ Mùi
  { name: 'Thạch Lựu Mộc (Gỗ cây lựu đá)', element: 'Mộc' },     // 28: Canh Thân, Tân Dậu
  { name: 'Đại Hải Thủy (Nước biển lớn)', element: 'Thủy' }      // 29: Nhâm Tuất, Quý Hợi
]

const ELEMENT_EMOJI: Record<'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ', string> = {
  Kim: '⚔️',
  Mộc: '🌿',
  Thủy: '💧',
  Hỏa: '🔥',
  Thổ: '🪨'
}

function getCanChiYearInfo(lunarYear: number) {
  const canIdx = ((lunarYear + 6) % 10 + 10) % 10
  const chiIdx = ((lunarYear + 8) % 12 + 12) % 12

  // Sexagenary index (0 = Giáp Tý, 1 = Ất Sửu, ..., 59 = Quý Hợi)
  const sexagenaryIdx = ((lunarYear - 4) % 60 + 60) % 60
  const napAmEntry = NAP_AM_TABLE[Math.floor(sexagenaryIdx / 2)]!

  return {
    canIdx,
    chiIdx,
    can: THIEN_CAN[canIdx]!,
    chi: DIA_CHI[chiIdx]!,
    full: `${THIEN_CAN[canIdx]!} ${DIA_CHI[chiIdx]!}`,
    animal: CON_GIAP[chiIdx]!,
    animalEmoji: CON_GIAP_EMOJI[chiIdx]!,
    yinYang: (canIdx % 2 === 0 ? 'Dương' : 'Âm') as 'Dương' | 'Âm',
    napAm: napAmEntry.name,
    element: napAmEntry.element,
    elementEmoji: ELEMENT_EMOJI[napAmEntry.element]
  }
}

function getCanChiMonth(lunarMonth: number, canYearIdx: number): string {
  // Ngũ Hổ Độn: Giáp/Kỷ khởi Bính Dần (canIdx=2); Ất/Canh khởi Mậu Dần (4); Bính/Tân khởi Canh Dần (6); Đinh/Nhâm khởi Nhâm Dần (8); Mậu/Quý khởi Giáp Dần (0)
  const startCan = ((canYearIdx % 5) * 2 + 2) % 10
  const canMonthIdx = (startCan + lunarMonth - 1) % 10
  const chiMonthIdx = (lunarMonth + 1) % 12 // Tháng 1 = Dần (2)
  return `${THIEN_CAN[canMonthIdx]!} ${DIA_CHI[chiMonthIdx]!}`
}

function getCanChiDayInfo(dd: number, mm: number, yy: number) {
  const jd = jdFromDate(dd, mm, yy)
  const canIdx = (jd + 9) % 10
  const chiIdx = (jd + 1) % 12
  return {
    canIdx,
    chiIdx,
    full: `${THIEN_CAN[canIdx]!} ${DIA_CHI[chiIdx]!}`
  }
}

function resolveBirthHourInfo(birthTime: string | undefined, canDayIdx: number): { label: string; canChi: string } | null {
  if (!birthTime || birthTime === 'Không rõ') return null
  const match = birthTime.trim().match(/^(\d{1,2}):(\d{2})$/)
  if (!match) {
    return { label: birthTime.trim(), canChi: birthTime.trim() }
  }
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null

  // Quy đổi 24h sang 12 Địa Chi giờ (23:00-00:59 = Tý (0), 01:00-02:59 = Sửu (1), ..., 07:00-08:59 = Thìn (4))
  const chiHourIdx = Math.floor(((hour + 1) % 24) / 2)
  const chiName = DIA_CHI[chiHourIdx]!

  // Ngũ Thử Độn: Giáp/Kỷ khởi Giáp Tý (0); Ất/Canh khởi Bính Tý (2); Bính/Tân khởi Mậu Tý (4); Đinh/Nhâm khởi Canh Tý (6); Mậu/Quý khởi Nhâm Tý (8)
  const startCanHour = (canDayIdx % 5) * 2
  const canHourIdx = (startCanHour + chiHourIdx) % 10
  const canChi = `${THIEN_CAN[canHourIdx]!} ${chiName}`

  const rangeStart = (chiHourIdx * 2 + 23) % 24
  const rangeEnd = (rangeStart + 1) % 24
  const hh = String(hour).padStart(2, '0')
  const min = String(minute).padStart(2, '0')
  const rs = String(rangeStart).padStart(2, '0')
  const re = String(rangeEnd).padStart(2, '0')

  return {
    label: `${hh}:${min} (Giờ ${chiName} · ${rs}:00–${re}:59)`,
    canChi
  }
}

// ==========================================
// 3. CUNG HOÀNG ĐẠO PHƯƠNG TÂY
// ==========================================

interface ZodiacDef {
  name: string
  emoji: string
  element: 'Lửa' | 'Đất' | 'Khí' | 'Nước'
  modality: 'Tiên phong' | 'Kiên định' | 'Linh hoạt'
  startMonth: number
  startDay: number
}

// Ordered from Capricorn (after Dec 22) or Aquarius; easiest: check threshold by month/day
function getWesternZodiac(day: number, month: number): { name: string; emoji: string; display: string; element: 'Lửa' | 'Đất' | 'Khí' | 'Nước'; modality: 'Tiên phong' | 'Kiên định' | 'Linh hoạt' } {
  const signs: Array<{ name: string; emoji: string; element: 'Lửa' | 'Đất' | 'Khí' | 'Nước'; modality: 'Tiên phong' | 'Kiên định' | 'Linh hoạt'; cutoff: number }> = [
    { name: 'Ma Kết', emoji: '♑', element: 'Đất', modality: 'Tiên phong', cutoff: 119 },    // <= 19/1
    { name: 'Bảo Bình', emoji: '♒', element: 'Khí', modality: 'Kiên định', cutoff: 218 },  // <= 18/2
    { name: 'Song Ngư', emoji: '♓', element: 'Nước', modality: 'Linh hoạt', cutoff: 320 }, // <= 20/3
    { name: 'Bạch Dương', emoji: '♈', element: 'Lửa', modality: 'Tiên phong', cutoff: 419 }, // <= 19/4
    { name: 'Kim Ngưu', emoji: '♉', element: 'Đất', modality: 'Kiên định', cutoff: 520 },  // <= 20/5
    { name: 'Song Tử', emoji: '♊', element: 'Khí', modality: 'Linh hoạt', cutoff: 621 },   // <= 21/6
    { name: 'Cự Giải', emoji: '♋', element: 'Nước', modality: 'Tiên phong', cutoff: 722 }, // <= 22/7
    { name: 'Sư Tử', emoji: '♌', element: 'Lửa', modality: 'Kiên định', cutoff: 822 },    // <= 22/8
    { name: 'Xử Nữ', emoji: '♍', element: 'Đất', modality: 'Linh hoạt', cutoff: 922 },    // <= 22/9
    { name: 'Thiên Bình', emoji: '♎', element: 'Khí', modality: 'Tiên phong', cutoff: 1023 }, // <= 23/10
    { name: 'Bọ Cạp', emoji: '♏', element: 'Nước', modality: 'Kiên định', cutoff: 1122 },   // <= 22/11
    { name: 'Nhân Mã', emoji: '♐', element: 'Lửa', modality: 'Linh hoạt', cutoff: 1221 },  // <= 21/12
  ]
  const mmdd = month * 100 + day
  const found = signs.find(s => mmdd <= s.cutoff) || signs[0]! // >= Dec 22 is Ma Kết
  return {
    name: found.name,
    emoji: found.emoji,
    display: `${found.name} ${found.emoji}`,
    element: found.element,
    modality: found.modality
  }
}

// ==========================================
// 4. THẦN SỐ HỌC (NUMEROLOGY)
// ==========================================

const LIFE_PATH_TITLES: Record<number, string> = {
  1: 'Người Tiên Phong Độc Lập',
  2: 'Người Hòa Giải Nhạy Cảm',
  3: 'Người Truyền Cảm Hứng Sáng Tạo',
  4: 'Người Kiến Tạo Kỷ Luật',
  5: 'Nhà Khám Phá Tự Do',
  6: 'Người Chăm Sóc & Trách Nhiệm',
  7: 'Người Tìm Kiếm Chân Lý',
  8: 'Nhà Điều Hành & Tham Vọng',
  9: 'Người Phụng Sự & Lý Tưởng',
  11: 'Bậc Thầy Trực Giác (Master 11/2)',
  22: 'Kiến Trúc Sư Vĩ Đại (Master 22/4)',
  33: 'Người Chữa Lành (Master 33/6)'
}

function reduceDigitsWithSteps(digits: number[], keepMaster = true): { value: number; steps: string } {
  const sum1 = digits.reduce((a, b) => a + b, 0)
  const stepParts = [digits.join(' + ') + ` = ${sum1}`]

  let curr = sum1
  while (curr > 9 && !(keepMaster && (curr === 11 || curr === 22 || curr === 33))) {
    const subDigits = String(curr).split('').map(Number)
    curr = subDigits.reduce((a, b) => a + b, 0)
    stepParts.push(`${subDigits.join(' + ')} = ${curr}`)
  }

  return {
    value: curr,
    steps: keepMaster && (curr === 11 || curr === 22 || curr === 33)
      ? `${stepParts.join(' → ')} (Master ${curr}/${String(curr).split('').reduce((a, b) => a + Number(b), 0)})`
      : stepParts.join(' → ')
  }
}

function calculateNumerology(day: number, month: number, year: number) {
  const ddStr = String(day).padStart(2, '0')
  const mmStr = String(month).padStart(2, '0')
  const yyyyStr = String(year)

  const allDigits = `${ddStr}${mmStr}${yyyyStr}`.split('').map(Number)
  const lifePath = reduceDigitsWithSteps(allDigits, true)

  const attitudeDigits = `${ddStr}${mmStr}`.split('').map(Number)
  const attitude = reduceDigitsWithSteps(attitudeDigits, false)

  const birthDayDigits = ddStr.split('').map(Number)
  const birthDay = reduceDigitsWithSteps(birthDayDigits, false)

  const title = LIFE_PATH_TITLES[lifePath.value] || LIFE_PATH_TITLES[lifePath.value % 9 || 9]!
  const display = lifePath.value >= 10
    ? `Số ${lifePath.value}/${String(lifePath.value).split('').reduce((a, b) => a + Number(b), 0)} — ${title}`
    : `Số ${lifePath.value} — ${title}`

  return {
    lifePathNumber: lifePath.value,
    lifePathDisplay: display,
    lifePathTitle: title,
    lifePathFormula: lifePath.steps,
    attitudeNumber: attitude.value,
    birthDayNumber: birthDay.value
  }
}

// ==========================================
// 5. CUNG PHI BÁT TRẠCH & BÁT DU NIÊN
// ==========================================

const CUNG_PHI_INFO: Record<number, { name: string; element: string; group: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh' }> = {
  1: { name: 'Khảm', element: 'Thủy', group: 'Đông Tứ Mệnh' },
  2: { name: 'Khôn', element: 'Thổ', group: 'Tây Tứ Mệnh' },
  3: { name: 'Chấn', element: 'Mộc', group: 'Đông Tứ Mệnh' },
  4: { name: 'Tốn', element: 'Mộc', group: 'Đông Tứ Mệnh' },
  6: { name: 'Càn', element: 'Kim', group: 'Tây Tứ Mệnh' },
  7: { name: 'Đoài', element: 'Kim', group: 'Tây Tứ Mệnh' },
  8: { name: 'Cấn', element: 'Thổ', group: 'Tây Tứ Mệnh' },
  9: { name: 'Ly', element: 'Hỏa', group: 'Đông Tứ Mệnh' }
}

function calculateCungPhi(lunarYear: number, gender: string): { number: number; name: string; element: string; group: 'Đông Tứ Mệnh' | 'Tây Tứ Mệnh' } | null {
  const g = (gender || '').toLowerCase()
  const isMale = g === 'nam'
  const isFemale = g === 'nữ' || g === 'nu'
  if (!isMale && !isFemale) return null

  const yearSum = String(lunarYear).split('').reduce((a, b) => a + Number(b), 0)
  let s = yearSum % 9
  if (s === 0) s = 9

  let quai = 0
  if (isMale) {
    quai = (11 - s) % 9
    if (quai === 0) quai = 9
    if (quai === 5) quai = 2 // Nam 5 quy Khôn
  } else {
    quai = (s + 4) % 9
    if (quai === 0) quai = 9
    if (quai === 5) quai = 8 // Nữ 5 quy Cấn
  }

  const info = CUNG_PHI_INFO[quai]!
  return {
    number: quai,
    ...info
  }
}

// Bát Du Niên lookup table (all 28 unique pairs)
const DU_NIEN_PAIRS: Array<[string, string, string, 'Đại Cát' | 'Cát' | 'Hung' | 'Đại Hung', number, string]> = [
  // Sinh Khí (Đại Cát)
  ['Càn', 'Đoài', 'Sinh Khí', 'Đại Cát', 12, 'Cung Sinh Khí — vượng tài lộc, nhiệt huyết và hỗ trợ nhau phát triển mạnh.'],
  ['Khôn', 'Cấn', 'Sinh Khí', 'Đại Cát', 12, 'Cung Sinh Khí — vững chãi, vượng tài vận và nâng đỡ nhau cực tốt.'],
  ['Khảm', 'Tốn', 'Sinh Khí', 'Đại Cát', 12, 'Cung Sinh Khí — linh hoạt, thông minh, đồng điệu và hút may mắn cho nhau.'],
  ['Chấn', 'Ly', 'Sinh Khí', 'Đại Cát', 12, 'Cung Sinh Khí — rực rỡ, nhiều đam mê và truyền cảm hứng cho nhau.'],
  // Diên Niên (Đại Cát cho tình cảm)
  ['Càn', 'Khôn', 'Diên Niên', 'Đại Cát', 11, 'Cung Diên Niên (Phước Đức) — đại cát về tình duyên, gia đạo hòa thuận bền lâu.'],
  ['Đoài', 'Cấn', 'Diên Niên', 'Đại Cát', 11, 'Cung Diên Niên (Phước Đức) — tình cảm sâu sắc, giữ được sự bình yên dài lâu.'],
  ['Khảm', 'Ly', 'Diên Niên', 'Đại Cát', 11, 'Cung Diên Niên (Phước Đức) — bù trừ âm dương tuyệt vời, bền chặt qua thử thách.'],
  ['Chấn', 'Tốn', 'Diên Niên', 'Đại Cát', 11, 'Cung Diên Niên (Phước Đức) — đồng điệu tâm hồn, càng ở bên nhau càng gắn kết.'],
  // Thiên Y (Cát)
  ['Càn', 'Cấn', 'Thiên Y', 'Cát', 9, 'Cung Thiên Y — quý nhân phù trợ, mang lại cảm giác an toàn và chữa lành.'],
  ['Đoài', 'Khôn', 'Thiên Y', 'Cát', 9, 'Cung Thiên Y — êm ấm, biết chăm lo cho nhau và gia đình thuận hòa.'],
  ['Khảm', 'Chấn', 'Thiên Y', 'Cát', 9, 'Cung Thiên Y — bổ trợ năng lượng tốt, giúp nhau vượt qua giai đoạn khó khăn.'],
  ['Tốn', 'Ly', 'Thiên Y', 'Cát', 9, 'Cung Thiên Y — ấm áp, tinh tế và luôn che chở cho nhau đúng lúc.'],
  // Lục Sát (Hung)
  ['Càn', 'Khảm', 'Lục Sát', 'Hung', -6, 'Cung Lục Sát — dễ nảy sinh hiểu lầm, nghi kỵ hoặc áp lực từ bên ngoài.'],
  ['Đoài', 'Tốn', 'Lục Sát', 'Hung', -6, 'Cung Lục Sát — lời nói vô tình dễ làm tổn thương nhau, cần khéo léo giao tiếp.'],
  ['Cấn', 'Chấn', 'Lục Sát', 'Hung', -6, 'Cung Lục Sát — một người muốn ổn định, người kia thích bứt phá nên dễ lệch nhịp.'],
  ['Khôn', 'Ly', 'Lục Sát', 'Hung', -6, 'Cung Lục Sát — dễ căng thẳng cảm xúc, hay lo âu về mối quan hệ.'],
  // Họa Hại (Hung)
  ['Càn', 'Tốn', 'Họa Hại', 'Hung', -5, 'Cung Họa Hại — hay gặp chuyện lặt vặt làm phiền, bất đồng thói quen sinh hoạt.'],
  ['Đoài', 'Khảm', 'Họa Hại', 'Hung', -5, 'Cung Họa Hại — thiếu sự nhất quán trong chia sẻ, dễ tự ái vặt.'],
  ['Cấn', 'Ly', 'Họa Hại', 'Hung', -5, 'Cung Họa Hại — dễ mệt mỏi vì khác biệt nhịp sống và cách thể hiện.'],
  ['Khôn', 'Chấn', 'Họa Hại', 'Hung', -5, 'Cung Họa Hại — đôi bên dễ tranh cãi những chuyện nhỏ nhặt hàng ngày.'],
  // Ngũ Quỷ (Đại Hung)
  ['Càn', 'Chấn', 'Ngũ Quỷ', 'Đại Hung', -10, 'Cung Ngũ Quỷ — cái tôi hai bên dễ va chạm nảy lửa, dễ nóng giận mất kiểm soát.'],
  ['Đoài', 'Ly', 'Ngũ Quỷ', 'Đại Hung', -10, 'Cung Ngũ Quỷ — dễ tranh luận gay gắt, lời qua tiếng lại khó hạ hỏa.'],
  ['Cấn', 'Khảm', 'Ngũ Quỷ', 'Đại Hung', -10, 'Cung Ngũ Quỷ — xung đột ngầm, một người thu mình còn người kia dễ nổi nóng.'],
  ['Khôn', 'Tốn', 'Ngũ Quỷ', 'Đại Hung', -10, 'Cung Ngũ Quỷ — dễ bất đồng sâu sắc về cách xử lý khủng hoảng và tài chính.'],
  // Tuyệt Mệnh (Đại Hung)
  ['Càn', 'Ly', 'Tuyệt Mệnh', 'Đại Hung', -12, 'Cung Tuyệt Mệnh — tương khắc mạnh giữa Đông và Tây Tứ Mệnh, đòi hỏi rất nhiều bao dung.'],
  ['Đoài', 'Chấn', 'Tuyệt Mệnh', 'Đại Hung', -12, 'Cung Tuyệt Mệnh — hai thế giới quan đối lập, dễ gây áp lực lớn nếu thiếu thấu hiểu.'],
  ['Cấn', 'Tốn', 'Tuyệt Mệnh', 'Đại Hung', -12, 'Cung Tuyệt Mệnh — khó tìm tiếng nói chung tự nhiên, cần học cách thỏa hiệp sâu sắc.'],
  ['Khôn', 'Khảm', 'Tuyệt Mệnh', 'Đại Hung', -12, 'Cung Tuyệt Mệnh — chênh lệch năng lượng rõ rệt, cần nỗ lực dung hòa rất lớn.']
]

function getDuNien(cung1: string | null, cung2: string | null) {
  if (!cung1 || !cung2) {
    return {
      duNien: 'Chưa xác định',
      nature: 'Chưa xác định' as const,
      scoreImpact: 0,
      description: 'Cần đầy đủ giới tính (Nam/Nữ) của cả hai để lập quẻ Cung Phi Bát Trạch chính xác.'
    }
  }
  if (cung1 === cung2) {
    return {
      duNien: 'Phục Vị',
      nature: 'Cát' as const,
      scoreImpact: 6,
      description: `Cùng cung ${cung1} (Phục Vị) — đồng điệu tư duy, bình yên ổn định, hợp làm bạn đời hoặc đồng hành êm đềm.`
    }
  }
  const match = DU_NIEN_PAIRS.find(([a, b]) => (a === cung1 && b === cung2) || (a === cung2 && b === cung1))
  if (!match) {
    return {
      duNien: 'Phục Vị',
      nature: 'Cát' as const,
      scoreImpact: 4,
      description: 'Cung mệnh bình hòa, ổn định.'
    }
  }
  return {
    duNien: match[2],
    nature: match[3],
    scoreImpact: match[4],
    description: match[5]
  }
}

// ==========================================
// 6. FULL PROFILE & COMPATIBILITY BUILDER
// ==========================================

export function buildPersonCosmicProfile(birthday: string, gender: string, birthTime?: string): PersonCosmicProfile | null {
  if (!birthday || !/^\d{4}-\d{2}-\d{2}$/.test(birthday.trim())) return null

  const [yy, mm, dd] = birthday.trim().split('-').map(Number) as [number, number, number]
  if (!yy || !mm || !dd) return null

  const lunar = convertSolarToLunar(dd, mm, yy, 7)
  const canChi = getCanChiYearInfo(lunar.year)
  const canChiMonth = getCanChiMonth(lunar.month, canChi.canIdx)
  const canChiDayInfo = getCanChiDayInfo(dd, mm, yy)
  const birthHourInfo = resolveBirthHourInfo(birthTime, canChiDayInfo.canIdx)
  const zodiac = getWesternZodiac(dd, mm)
  const numerology = calculateNumerology(dd, mm, yy)
  const cungPhi = calculateCungPhi(lunar.year, gender)

  const now = new Date()
  let age = now.getFullYear() - yy
  if (now.getMonth() + 1 < mm || (now.getMonth() + 1 === mm && now.getDate() < dd)) {
    age--
  }

  return {
    solarDate: `${String(dd).padStart(2, '0')}/${String(mm).padStart(2, '0')}/${yy}`,
    lunarDate: lunar,
    lunarDateFormatted: `${String(lunar.day).padStart(2, '0')}/${String(lunar.month).padStart(2, '0')}${lunar.isLeap ? ' (Nhuận)' : ''}/${lunar.year} (${canChi.full})`,
    age,
    zodiacSign: zodiac.display,
    zodiacName: zodiac.name,
    zodiacElement: zodiac.element,
    zodiacModality: zodiac.modality,
    canChiYear: canChi.full,
    canYear: canChi.can,
    chiYear: canChi.chi,
    canChiMonth,
    canChiDay: canChiDayInfo.full,
    canChiHour: birthHourInfo?.canChi || null,
    animal: canChi.animal,
    animalEmoji: canChi.animalEmoji,
    yinYang: canChi.yinYang,
    napAm: canChi.napAm,
    element: canChi.element,
    elementEmoji: canChi.elementEmoji,
    lifePathNumber: numerology.lifePathNumber,
    lifePathDisplay: numerology.lifePathDisplay,
    lifePathTitle: numerology.lifePathTitle,
    lifePathFormula: numerology.lifePathFormula,
    attitudeNumber: numerology.attitudeNumber,
    birthDayNumber: numerology.birthDayNumber,
    cungPhi: cungPhi ? `${cungPhi.name} (${cungPhi.element})` : null,
    cungPhiElement: cungPhi?.element || null,
    menhGroup: cungPhi?.group || null,
    birthHourChi: birthHourInfo?.label || null
  }
}

function getChiRelation(chi1: string, chi2: string) {
  const tamHopGroups = [
    ['Thân', 'Tý', 'Thìn'],
    ['Dần', 'Ngọ', 'Tuất'],
    ['Tỵ', 'Dậu', 'Sửu'],
    ['Hợi', 'Mão', 'Mùi']
  ]
  const lucHopPairs = [
    ['Tý', 'Sửu'], ['Dần', 'Hợi'], ['Mão', 'Tuất'],
    ['Thìn', 'Dậu'], ['Tỵ', 'Thân'], ['Ngọ', 'Mùi']
  ]
  const lucXungPairs = [
    ['Tý', 'Ngọ'], ['Sửu', 'Mùi'], ['Dần', 'Thân'],
    ['Mão', 'Dậu'], ['Thìn', 'Tuất'], ['Tỵ', 'Hợi']
  ]
  const lucHaiPairs = [
    ['Tý', 'Mùi'], ['Sửu', 'Ngọ'], ['Dần', 'Tỵ'],
    ['Mão', 'Thìn'], ['Thân', 'Hợi'], ['Dậu', 'Tuất']
  ]
  const tuHanhXungGroups = [
    ['Dần', 'Thân', 'Tỵ', 'Hợi'],
    ['Thìn', 'Tuất', 'Sửu', 'Mùi'],
    ['Tý', 'Ngọ', 'Mão', 'Dậu']
  ]
  const tuongHinhGroups = [
    ['Dần', 'Tỵ', 'Thân'],
    ['Sửu', 'Tuất', 'Mùi'],
    ['Tý', 'Mão']
  ]

  if (chi1 === chi2) {
    const tuHinh = ['Thìn', 'Ngọ', 'Dậu', 'Hợi'].includes(chi1)
    if (tuHinh) {
      return {
        type: 'Tương Hình' as const,
        label: `Tự Hình (${chi1} - ${chi2})`,
        scoreImpact: -4,
        description: `Cùng tuổi ${chi1} rơi vào Tự Hình — dễ có xu hướng tự tạo áp lực hoặc hai người quá giống cái tôi của nhau.`
      }
    }
    return {
      type: 'Bình Hòa' as const,
      label: `Đồng Tuổi (${chi1} - ${chi2})`,
      scoreImpact: 4,
      description: `Cùng con giáp ${chi1}, dễ thấu hiểu tâm lý thế hệ và nhịp sống tương đồng.`
    }
  }

  if (lucHopPairs.some(([a, b]) => (a === chi1 && b === chi2) || (a === chi2 && b === chi1))) {
    return {
      type: 'Lục Hợp' as const,
      label: `Lục Hợp (${chi1} - ${chi2})`,
      scoreImpact: 12,
      description: `${chi1} và ${chi2} thuộc cặp Lục Hợp (Quý nhân nhị hợp) — có lực hút tự nhiên, dễ bao dung và nâng đỡ nhau.`
    }
  }

  if (tamHopGroups.some(g => g.includes(chi1) && g.includes(chi2))) {
    const grp = tamHopGroups.find(g => g.includes(chi1) && g.includes(chi2))!
    return {
      type: 'Tam Hợp' as const,
      label: `Tam Hợp (${chi1} - ${chi2})`,
      scoreImpact: 10,
      description: `${chi1} và ${chi2} nằm trong bộ Tam Hợp (${grp.join('-')}) — hợp cạ tự nhiên, dễ chung mục tiêu và đồng hành lâu dài.`
    }
  }

  if (lucXungPairs.some(([a, b]) => (a === chi1 && b === chi2) || (a === chi2 && b === chi1))) {
    return {
      type: 'Lục Xung' as const,
      label: `Lục Xung (${chi1} - ${chi2})`,
      scoreImpact: -10,
      description: `${chi1} và ${chi2} thuộc cặp Lục Xung trực đối — lực hút ban đầu có thể mạnh nhưng quan điểm sống dễ đối nghịch gay gắt.`
    }
  }

  if (lucHaiPairs.some(([a, b]) => (a === chi1 && b === chi2) || (a === chi2 && b === chi1))) {
    return {
      type: 'Lục Hại' as const,
      label: `Lục Hại (${chi1} - ${chi2})`,
      scoreImpact: -7,
      description: `${chi1} và ${chi2} thuộc cặp Lục Hại — dễ vô tình làm tổn thương cảm xúc của nhau dù không có ác ý.`
    }
  }

  if (tuongHinhGroups.some(g => g.includes(chi1) && g.includes(chi2))) {
    return {
      type: 'Tương Hình' as const,
      label: `Tương Hình (${chi1} - ${chi2})`,
      scoreImpact: -6,
      description: `${chi1} và ${chi2} nằm trong nhóm Tương Hình — dễ khắt khe, xét nét nhau khi xảy ra áp lực.`
    }
  }

  if (tuHanhXungGroups.some(g => g.includes(chi1) && g.includes(chi2))) {
    return {
      type: 'Tứ Hành Xung' as const,
      label: `Tứ Hành Xung (${chi1} - ${chi2})`,
      scoreImpact: -5,
      description: `${chi1} và ${chi2} cùng bộ Tứ Hành Xung (xung nhẹ/khắc khẩu), hay tranh luận nhưng không đến mức Lục Xung trực diện.`
    }
  }

  return {
    type: 'Bình Hòa' as const,
    label: `Bình Hòa (${chi1} - ${chi2})`,
    scoreImpact: 2,
    description: `${chi1} và ${chi2} không xung không hợp quá mạnh — quan hệ hoàn toàn tự chủ bởi tính cách và cách cư xử thực tế.`
  }
}

function getWuxingRelation(el1: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ', el2: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ') {
  const sinhMap: Record<string, string> = {
    'Kim': 'Thủy',
    'Thủy': 'Mộc',
    'Mộc': 'Hỏa',
    'Hỏa': 'Thổ',
    'Thổ': 'Kim'
  }
  const khacMap: Record<string, string> = {
    'Kim': 'Mộc',
    'Mộc': 'Thổ',
    'Thổ': 'Thủy',
    'Thủy': 'Hỏa',
    'Hỏa': 'Kim'
  }

  if (el1 === el2) {
    return {
      type: 'Bình Hòa (Đồng Hành)' as const,
      label: `${el1} — ${el2} (Đồng Hành / Lưỡng ${el1})`,
      scoreImpact: 5,
      description: `Hai mệnh ${el1} gặp nhau tạo sự tương đồng năng lượng, dễ hiểu nhau nhưng nếu quá vượng có thể cùng bướng.`
    }
  }
  if (sinhMap[el1] === el2) {
    return {
      type: 'Tương Sinh' as const,
      label: `${el1} sinh ${el2} (Tương Sinh)`,
      scoreImpact: 12,
      description: `${el1} nuôi dưỡng và thúc đẩy ${el2} — Người 1 thường là chỗ dựa, người trao năng lượng và hỗ trợ Người 2 phát triển.`
    }
  }
  if (sinhMap[el2] === el1) {
    return {
      type: 'Tương Sinh' as const,
      label: `${el2} sinh ${el1} (Tương Sinh)`,
      scoreImpact: 12,
      description: `${el2} nuôi dưỡng và thúc đẩy ${el1} — Người 2 mang lại sinh khí, sự nâng đỡ và may mắn cho Người 1.`
    }
  }
  if (khacMap[el1] === el2) {
    return {
      type: 'Tương Khắc' as const,
      label: `${el1} khắc ${el2} (Tương Khắc)`,
      scoreImpact: -8,
      description: `${el1} khắc chế ${el2} — Người 1 có xu hướng áp chế hoặc kiểm soát Người 2 một cách vô thức, cần tiết chế cái tôi.`
    }
  }
  return {
    type: 'Tương Khắc' as const,
    label: `${el2} khắc ${el1} (Tương Khắc)`,
    scoreImpact: -8,
    description: `${el2} khắc chế ${el1} — Người 2 dễ tạo áp lực tâm lý hoặc làm Người 1 cảm thấy bị giới hạn nếu thiếu giao tiếp.`
  }
}

function getZodiacSynergy(p1: PersonCosmicProfile, p2: PersonCosmicProfile) {
  const e1 = p1.zodiacElement
  const e2 = p2.zodiacElement
  const combo = `${e1} × ${e2}`

  if (e1 === e2) {
    return {
      combo,
      impact: 8,
      desc: `Cùng nguyên tố ${e1}: ${p1.zodiacName} và ${p2.zodiacName} đồng tần số năng lượng, dễ bắt sóng cảm xúc nhanh.`
    }
  }
  const harmonious =
    (e1 === 'Lửa' && e2 === 'Khí') || (e1 === 'Khí' && e2 === 'Lửa') ||
    (e1 === 'Đất' && e2 === 'Nước') || (e1 === 'Nước' && e2 === 'Đất')

  if (harmonious) {
    return {
      combo,
      impact: 10,
      desc: `${e1} và ${e2} là cặp nguyên tố tương trợ hoàn hảo (${p1.zodiacName} × ${p2.zodiacName}), bổ khuyết cực tốt cho nhau.`
    }
  }

  const tense =
    (e1 === 'Lửa' && e2 === 'Nước') || (e1 === 'Nước' && e2 === 'Lửa') ||
    (e1 === 'Đất' && e2 === 'Khí') || (e1 === 'Khí' && e2 === 'Đất')

  if (tense) {
    return {
      combo,
      impact: -4,
      desc: `${e1} và ${e2} có nhịp độ khác biệt rõ (${p1.zodiacName} × ${p2.zodiacName}) — cần học cách tôn trọng cách xử lý cảm xúc của đối phương.`
    }
  }

  return {
    combo,
    impact: 2,
    desc: `${e1} và ${e2} (${p1.zodiacName} × ${p2.zodiacName}) vừa có điểm hút tò mò vừa có khoảng cách cần làm quen.`
  }
}

function getCanRelation(can1: string, can2: string) {
  const hopPairs: Array<[string, string, string]> = [
    ['Giáp', 'Kỷ', 'Hóa Thổ'],
    ['Ất', 'Canh', 'Hóa Kim'],
    ['Bính', 'Tân', 'Hóa Thủy'],
    ['Đinh', 'Nhâm', 'Hóa Mộc'],
    ['Mậu', 'Quý', 'Hóa Hỏa']
  ]
  const xungPairs: Array<[string, string]> = [
    ['Giáp', 'Canh'],
    ['Ất', 'Tân'],
    ['Bính', 'Nhâm'],
    ['Đinh', 'Quý']
  ]

  const hop = hopPairs.find(([a, b]) => (a === can1 && b === can2) || (a === can2 && b === can1))
  if (hop) {
    return {
      type: 'Thiên Can Hợp' as const,
      label: `Thiên Can Ngũ Hợp (${can1} – ${can2}, ${hop[2]})`,
      scoreImpact: 6,
      description: `Thiên Can ${can1} hợp ${can2} (${hop[2]}) — tư duy và chí hướng bên ngoài dễ bắt sóng, dễ đồng thuận mục tiêu chung.`
    }
  }

  const xung = xungPairs.some(([a, b]) => (a === can1 && b === can2) || (a === can2 && b === can1))
  if (xung) {
    return {
      type: 'Thiên Can Xung' as const,
      label: `Thiên Can Tương Xung (${can1} – ${can2})`,
      scoreImpact: -5,
      description: `Thiên Can ${can1} xung ${can2} — cách bộc lộ cái tôi và phản xạ bề mặt dễ va chạm trực tiếp khi tranh luận.`
    }
  }

  return {
    type: 'Bình Hòa' as const,
    label: `Bình Hòa (${can1} – ${can2})`,
    scoreImpact: 1,
    description: `Thiên Can ${can1} và ${can2} bình hòa, không hợp hóa cũng không trực xung.`
  }
}

export function buildPairCosmicCompatibility(p1: PersonCosmicProfile, p2: PersonCosmicProfile): PairCosmicCompatibility {
  const y1 = Number(p1.solarDate.split('/')[2])
  const y2 = Number(p2.solarDate.split('/')[2])
  const ageGapYears = Math.abs(y1 - y2)

  let ageGapVerdict = ''
  if (ageGapYears === 0) {
    ageGapVerdict = p1.lunarDate.year !== p2.lunarDate.year
      ? `Cùng năm dương lịch (${y1}) nhưng khác năm Âm lịch (${p1.canChiYear} vs ${p2.canChiYear}): Ngang hàng thế hệ nhưng năng lượng bản mệnh có độ lệch nhẹ.`
      : `Bằng tuổi (${y1} — ${p1.canChiYear}): Cùng thế hệ, ngang hàng dễ chia sẻ nhưng dễ tranh chấp vị thế ngang cơ.`
  } else if (ageGapYears <= 3) {
    ageGapVerdict = `Chênh nhau ${ageGapYears} tuổi (${y1} vs ${y2}): Khoảng cách vàng cùng thế hệ, vừa có sự khác biệt nhẹ vừa dễ đồng điệu.`
  } else if (ageGapYears <= 7) {
    ageGapVerdict = `Chênh nhau ${ageGapYears} tuổi (${y1} vs ${y2}): Tạo cảm giác trưởng thành — che chở rõ rệt hơn, cần chú ý cân bằng tiếng nói.`
  } else {
    ageGapVerdict = `Chênh nhau ${ageGapYears} tuổi (${y1} vs ${y2}): Khoảng cách thế hệ tương đối rõ, đòi hỏi sự thấu cảm sâu về trải nghiệm sống.`
  }

  const canRelation = getCanRelation(p1.canYear, p2.canYear)
  const chiRelation = getChiRelation(p1.chiYear, p2.chiYear)
  const wuxingRelation = getWuxingRelation(p1.element, p2.element)
  const zodiacSyn = getZodiacSynergy(p1, p2)

  const cungName1 = p1.cungPhi ? p1.cungPhi.split(' ')[0]! : null
  const cungName2 = p2.cungPhi ? p2.cungPhi.split(' ')[0]! : null
  const batTrachRelation = getDuNien(cungName1, cungName2)

  const yinYangCombo = p1.yinYang !== p2.yinYang
    ? `${p1.yinYang} – ${p2.yinYang} (Âm Dương cân bằng, một người tiến một người giữ nhịp)`
    : `${p1.yinYang} – ${p2.yinYang} (Thuần ${p1.yinYang}, đồng tần số nhưng dễ cùng cực khi căng thẳng)`

  const numerologyCombo = `Số Chủ Đạo ${p1.lifePathNumber} × ${p2.lifePathNumber} (Thái độ ${p1.attitudeNumber} × ${p2.attitudeNumber}, Ngày sinh ${p1.birthDayNumber} × ${p2.birthDayNumber})`

  // Thông tin năm hiện tại và năm tới để luận Vận hạn chính xác
  const currentSolarYear = new Date().getFullYear()
  const curCanChi = getCanChiYearInfo(currentSolarYear)
  const nextCanChi = getCanChiYearInfo(currentSolarYear + 1)
  const currentYearSummary = `Năm ${currentSolarYear} (${curCanChi.full} — ${curCanChi.napAm})`
  const nextYearSummary = `Năm ${currentSolarYear + 1} (${nextCanChi.full} — ${nextCanChi.napAm})`

  // Compute deterministic Cosmic Score centered around 66
  let rawCosmic = 66 + canRelation.scoreImpact + chiRelation.scoreImpact + wuxingRelation.scoreImpact + zodiacSyn.impact + batTrachRelation.scoreImpact
  if (p1.yinYang !== p2.yinYang) rawCosmic += 4
  const cosmicScore = Math.max(25, Math.min(98, Math.round(rawCosmic)))

  return {
    currentYearSummary,
    nextYearSummary,
    ageGapYears,
    ageGapVerdict,
    zodiacSynergy: zodiacSyn.desc,
    zodiacElementCombo: zodiacSyn.combo,
    canRelation,
    chiRelation,
    wuxingRelation,
    yinYangCombo,
    batTrachRelation,
    numerologyCombo,
    cosmicScore
  }
}
