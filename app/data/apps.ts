export interface FormField {
  key: string
  label: string
  placeholder?: string
  type: 'text' | 'date' | 'time' | 'select' | 'image'
  options?: string[]
  dynamicOptions?: (formData: Record<string, any>) => string[]
  optional?: boolean
  multiple?: boolean
  allowOther?: boolean
  group?: string
  hint?: string
  advanced?: boolean
  showIf?: (formData: Record<string, any>) => boolean
}

export interface MiniApp {
  slug: string
  title: string
  description: string
  icon: string
  category: string
  badge?: 'hot' | 'new' | null
  formFields: FormField[]
  loadingTexts?: string[]
}

export const APP_CATEGORIES = [
  'Tất cả',
  '🔮 Tâm linh & Tử vi',
  '💘 Tình yêu & Mối quan hệ',
  '🎭 Tính cách & Tâm lý',
  '😂 Hài hước & Troll',
  '🚀 Tương lai & Vận mệnh',
  '💼 Sự nghiệp & Tài chính',
  '📚 Học tập & Trí tuệ',
  '🎨 Sáng tạo & Nghệ thuật',
  '🏃 Sức khoẻ & Lối sống',
  '🤳 Mạng xã hội & Viral',
  '🎮 Game & Thử thách',
  '🤖 AI & Công nghệ'
]

const zodiacOptions = ['Bạch Dương', 'Kim Ngưu', 'Song Tử', 'Cự Giải', 'Sư Tử', 'Xử Nữ', 'Thiên Bình', 'Bọ Cạp', 'Nhân Mã', 'Ma Kết', 'Bảo Bình', 'Song Ngư']
const relationshipOptions = ['Chưa từng nói chuyện', 'Lén lút nhìn nhau', 'Bạn bè bình thường', 'Đang mập mờ', 'Oan gia ngõ hẹp']
const financeOptions = ['Giàu ngầm', 'Đủ ăn đủ tiêu', 'Thẻ tín dụng gánh còng lưng', 'Đáy xã hội']
const badHabitOptions = ['Thức khuya lướt tóp tóp', 'Hay Overthink', 'Lười tập thể dục', 'Ăn vô tội vạ', 'Nghiện mua sắm', 'Hứa lèo', 'Dễ nổi nóng']
const loveOptions = ['Độc thân bền vững', 'Đang mập mờ', 'Lụy tình', 'Đã có chủ']
const genderOptions = ['Nam', 'Nữ', 'Bí ẩn']
const platformOptions = ['Facebook', 'Instagram', 'Tinder', 'LinkedIn', 'Zalo', 'Threads']
const purposeOptions = ['Săn người yêu (Thả thính)', 'Đi xin việc', 'Vay tiền bạn bè', 'Phông bạt sống ảo', 'Ẩn dật theo dõi NYC']
const moodOptions = ['Tự tin rạng ngời', 'Suy vl', 'Cố tỏ ra ngầu', 'Gương mặt bất ổn', 'Thả thính sương sương']
const focusOptions = ['Tình duyên lận đận', 'Sự nghiệp & Tiền tài', 'Nghiệp chướng & Thị phi']
const struggleOptions = ['Đang nợ nần', 'Đang thất nghiệp', 'Lụy tình', 'Overthink mỗi đêm', 'Mất phương hướng', 'Áp lực đồng trang lứa (Peer pressure)']
const initiateOptions = ['Tôi chủ động', 'Crush chủ động', 'Cả hai', 'Chờ sung rụng']

// Mới cho Personality DNA
const stressOptions = ['Khóc lóc rồi ngủ', 'Ăn hết tủ lạnh', 'Lên MXH xả', 'Thu mình lại như rùa', 'Tìm ai đó nói chuyện', 'Làm việc gấp đôi để quên']
const socialEnergyOptions = ['Là tâm điểm, nói không ngừng', 'Quan sát lặng lẽ rồi comment sắc bén', 'Tìm góc yên tĩnh ngồi lướt điện thoại', 'Chỉ nói khi có người hỏi', 'Tuỳ tâm trạng — lúc tràn năng lượng lúc muốn biến mất']
const conflictOptions = ['Cãi tới cùng cho ra lẽ', 'Im lặng rồi cold war', 'Nhường cho xong chuyện', 'Phân tích logic đúng sai', 'Lảng tránh vì ghét drama']
const decisionOptions = ['Theo bản năng/cảm xúc', 'Lập bảng so sánh Excel', 'Hỏi ý kiến 10 người rồi vẫn phân vân', 'Bốc đại, sai thì sửa sau', 'Trì hoãn đến phút cuối']
const hiddenDesireOptions = ['Được công nhận và ngưỡng mộ', 'Yên ổn — không drama, không áp lực', 'Tự do tuyệt đối, không ai kiểm soát', 'Được yêu thương vô điều kiện', 'Quyền lực và ảnh hưởng', 'Hiểu rõ bản thân mình thực sự là ai']
const weekendOptions = ['Nằm nhà xem phim/đọc sách cả ngày', 'Đi chơi với nhóm bạn', 'Khám phá nơi mới một mình', 'Ngủ bù đến 3h chiều', 'Làm side project hoặc học kỹ năng mới']
const bloodTypeOptions = ['A', 'B', 'AB', 'O', 'Không rõ']
const contactTimeOptions = ['Mới lướt qua đời nhau', 'Dưới 3 tháng', '3 - 6 tháng', 'Hơn 1 năm', 'Thanh mai trúc mã']

// Mới cho Duo Match
const relationshipTypeOptions = ['Crush (đơn phương)', 'Đang tìm hiểu / Mập mờ', 'Đang hẹn hò', 'Yêu nhau chính thức', 'Vợ/Chồng', 'Bạn thân', 'Đồng nghiệp / Đối tác', 'Oan gia ngõ hẹp', 'Mới chia tay / Người yêu cũ']
const isNonRomantic = (f: Record<string, any>) => ['Bạn thân', 'Đồng nghiệp / Đối tác', 'Oan gia ngõ hẹp'].includes(f.relationshipType)
const isRomantic = (f: Record<string, any>) => !isNonRomantic(f)
function getMainConcernOptions(f: Record<string, any>): string[] {
  const rel = f.relationshipType || ''
  if (isNonRomantic(f)) {
    return [
      'Tổng quan độ hợp & khả năng đồng hành lâu dài',
      'Có hợp làm ăn, khởi nghiệp hay cộng tác cùng nhau không?',
      'Mối quan hệ này có thực sự bền và đáng tin cậy không?',
      'Làm sao bớt khắc khẩu & hiểu nhau hơn?'
    ]
  }
  if (rel === 'Mới chia tay / Người yêu cũ') {
    return [
      'Tổng quan độ hợp & bài học cốt lõi sau chia tay',
      'Còn duyên quay lại không, hay nên dứt khoát buông bỏ?',
      'Nguyên nhân sâu xa khiến hai đứa rạn nứt là gì?'
    ]
  }
  if (rel === 'Crush (đơn phương)' || rel === 'Đang tìm hiểu / Mập mờ') {
    return [
      'Tổng quan độ hợp & tiềm năng phát triển',
      'Có nên chủ động tiến tới / tỏ tình lúc này không?',
      'Họ có thật lòng hay mình chỉ đang tự suy diễn?',
      'Cách ghi điểm và kết nối với họ hiệu quả nhất?'
    ]
  }
  return [
    'Tổng quan độ hợp & tiềm năng đi đường dài',
    'Có hợp để tính chuyện kết hôn / sống chung lâu dài không?',
    'Làm sao hoá giải mâu thuẫn & khác biệt giữa hai đứa?',
    'Ai đang chịu thiệt nhiều hơn và cán cân quan hệ có ổn không?'
  ]
}
const howMetOptions = ['Bạn bè giới thiệu', 'Cùng trường/công ty', 'App hẹn hò', 'MXH (Facebook, Insta...)', 'Tình cờ ngoài đời', 'Qua game online', 'Bạn từ nhỏ']
const durationOptions = ['Chưa quen (mới biết mặt)', 'Dưới 1 tháng', '1-6 tháng', '6-12 tháng', '1-3 năm', 'Trên 3 năm', 'Thanh mai trúc mã']
const conflictDuoOptions = ['Cãi nhau to rồi làm hoà', 'Cold war im lặng cả tuần', 'Một người nhường cho xong', 'Ngồi nói chuyện nghiêm túc', 'Gọi bạn bè vào phân xử']
const personalityOptions = ['Hướng nội (I)', 'Hướng ngoại (E)', 'Cân bằng nội ngoại (Ambivert)', 'Bất ổn tuỳ mood']
const personalityDetailOptions = ['Nhạy cảm, dễ xúc động', 'Lý trí, logic là trên hết', 'Quyết đoán, thích dẫn đầu', 'Hiền lành, hay nhường nhịn', 'Nóng tính nhưng mau hết giận', 'Lạnh lùng nhưng tình cảm bên trong', 'Hài hước, vô tư lạc quan', 'Cầu toàn, hay lo xa']
const financePerspectiveOptions = ['Cùng tiết kiệm, cùng đầu tư', 'Ai xài tiền nấy, sòng phẳng', 'Một người kiếm, một người quản', 'Cả hai đều xài không nghĩ', 'Hay mâu thuẫn về tiền bạc', 'Chưa bao giờ bàn về tiền']
const familyImportanceOptions = ['Gia đình là số 1, ý kiến bố mẹ rất quan trọng', 'Coi trọng nhưng vẫn tự quyết', 'Độc lập hoàn toàn, ít phụ thuộc gia đình', 'Hai bên gia đình có nhiều khác biệt', 'Chưa ra mắt / chưa tiếp xúc gia đình']
const futureVisionOptions = ['Cùng lên kế hoạch rõ ràng', 'Sống cho hiện tại, tương lai tính sau', 'Mỗi người mỗi hướng nhưng vẫn cố', 'Chưa bao giờ bàn về tương lai', 'Một người muốn ổn định, người kia thích tự do']
const intimacyStyleOptions = ['Dính nhau 24/7, rất gần gũi', 'Cần không gian riêng nhưng vẫn thân mật', 'Ít thể hiện tình cảm bên ngoài', 'Một người cần nhiều hơn người kia', 'Chưa tới giai đoạn đó']
const childrenViewOptions = ['Cả hai đều muốn có con', 'Cả hai đều không muốn', 'Chưa bàn tới', 'Một người muốn, một người chưa chắc', 'Đã có con chung/riêng']
const hobbyOptions = ['Lướt TikTok', 'Ngủ nướng', 'Ăn vặt', 'Tập gym', 'Chơi game', 'Shopping', 'Đọc sách', 'Chill nhạc', 'Gossip']
const sleepHabitOptions = ['Ngủ sớm dậy sớm', 'Cú đêm', 'Ngủ bất cứ lúc nào', 'Mất ngủ triền miên']
const socialStyleOptions = ['Nói nhiều hơn nghĩ', 'Nghĩ nhiều hơn nói', 'Im lặng là vàng', 'Drama Queen']
const personalityTraitOptions = ['Lạc quan vô đối', 'Bi quan chuyên nghiệp', 'Lạnh lùng bí ẩn', 'Hài hước tự nhiên', 'Nóng tính nhưng thương người', 'Mơ mộng viển vông']
const biggestRegretOptions = ['Không học hành đàng hoàng', 'Để tuột mất người yêu', 'Chọn sai ngành', 'Không dám liều', 'Tin nhầm người', 'Chưa có gì để hối tiếc']
const favoriteGenreOptions = ['Hành động', 'Kinh dị', 'Tình cảm', 'Hài hước', 'Viễn tưởng', 'Cổ trang', 'Anime', 'Trinh thám']
const dangerReactionOptions = ['Lao vào chiến', 'Chạy trước tính sau', 'Đứng im phân tích', 'Gọi người khác giúp', 'Giả chết', 'Quay TikTok']
const lifeMottoOptions = ['YOLO - sống hết mình', 'An phận thủ thường', 'Revenge is best served cold', 'Tiền là tất cả', 'Tình yêu chiến thắng tất cả', 'Không tin ai cả']
const loveLanguageOptions = ['Lời nói ngọt ngào', 'Quà tặng bất ngờ', 'Ôm ấp & chạm', 'Dành thời gian bên nhau', 'Hành động thiết thực']
const idealDateOptions = ['Cà phê chill & nói chuyện', 'Đi ăn nhà hàng sang', 'Picnic công viên', 'Xem phim ôm nhau', 'Phiêu lưu mạo hiểm', 'Ở nhà nấu ăn cùng nhau']
const dealBreakerOptions = ['Nói dối', 'Lạnh nhạt vô tâm', 'Kiểm soát quá mức', 'Không có chí tiến thủ', 'Mê game quên đời', 'Flirt với người khác']
const loveHistoryOptions = ['FA lâu năm (chưa từng yêu)', 'Mới chia tay', 'Đã yêu vài lần nhưng không bền', 'Đang crush ai đó', 'Tâm hồn đã chai sạn']
const conflictStyleOptions = ['Im lặng chiến tranh lạnh', 'Nói thẳng luôn', 'Khóc trước đã', 'Giả vờ không có gì', 'Block rồi tính sau', 'Viết story bóng gió']
const textingHabitOptions = ['Reply ngay lập tức', 'Seen rồi trả lời sau', 'Chỉ gọi, không nhắn', 'Nhắn dài như tiểu thuyết', 'Chỉ gửi meme và sticker', 'Online nhưng không rep']
const jealousyLevelOptions = ['Giấu trong lòng', 'Tra hỏi nhẹ nhàng', 'Stalk toàn bộ MXH', 'Kiểm tra điện thoại', 'Ghen xong tự hết', 'Ghen ngược cho đối phương biết mùi']
const partnerFriendsOptions = ['Hoà đồng, ai cũng chơi', 'Ghen với bạn khác giới', 'Muốn người yêu chỉ có mình', 'Tôn trọng không gian riêng', 'Thích đi chơi chung nhóm', 'Không quan tâm lắm']
const breakupStyleOptions = ['Nói chuyện văn minh', 'Ghost luôn', 'Khóc lóc van xin', 'Unfriend xong pretend stranger', 'Revenge era', 'Chia tay nhưng vẫn follow']

const platformPostOptions = ['Instagram', 'TikTok', 'Facebook', 'Tinder', 'LinkedIn', 'Threads']
const postPurposeOptions = ['Sống ảo flex', 'Thả thính', 'Kỷ niệm', 'Bán hàng', 'Xin việc', 'Troll bạn bè']
const photoStyleOptions = ['Selfie', 'Ảnh chụp người khác', 'Phong cảnh', 'Đồ ăn', 'OOTD (Outfit)', 'Group photo', 'Meme/Troll']

export const miniApps: MiniApp[] = [
  {
    slug: 'do-hop-doi',
    title: '💞 AI Độ Hợp Đôi',
    description: 'Báo cáo tương thích toàn diện 15 phương diện: Tâm lý học, Thần số học chuẩn xác, Bát tự Ngũ hành & Cung Phi Bát Trạch.',
    icon: 'i-lucide-git-merge',
    category: '💘 Tình yêu & Mối quan hệ',
    badge: 'hot',
    formFields: [
      // ═══ BƯỚC 1: NGỮ CẢNH & HỒ SƠ CỦA BẠN ═══
      { key: 'relationshipType', label: '🔗 Mối quan hệ hiện tại giữa hai người', type: 'select', options: relationshipTypeOptions, allowOther: true, group: 'step1', hint: 'Chọn đúng loại quan hệ để hệ thống điều chỉnh góc phân tích phù hợp nhất' },
      { key: 'name1', label: '👤 Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text', group: 'step1' },
      { key: 'birthday1', label: 'Ngày sinh Dương lịch của bạn', type: 'date', group: 'step1', hint: 'Tự động quy đổi Âm lịch, Can Chi, Mệnh Nạp Âm, Cung Phi & Số Chủ Đạo' },
      { key: 'birthTime1', label: 'Giờ sinh của bạn (nếu nhớ)', type: 'time', optional: true, group: 'step1', hint: 'Nhập giờ:phút (VD: 07:00 sáng, 19:30 tối) — bỏ trống nếu không rõ' },
      { key: 'gender1', label: 'Giới tính của bạn', type: 'select', options: genderOptions, group: 'step1', hint: 'Dùng để lập quẻ Cung Phi Bát Trạch (Đông/Tây Tứ Mệnh)' },
      { key: 'personality1', label: 'Xu hướng tính cách của bạn', type: 'select', options: personalityOptions, allowOther: true, group: 'step1' },
      { key: 'personalityDetail1', label: 'Nét tính cách nổi bật của bạn', type: 'select', options: personalityDetailOptions, allowOther: true, group: 'step1' },
      { key: 'loveLanguage1', label: 'Ngôn ngữ tình yêu của bạn', type: 'select', options: loveLanguageOptions, allowOther: true, group: 'step1', showIf: isRomantic },
      { key: 'stressReaction1', label: 'Khi áp lực hoặc stress nặng, bạn thường...', type: 'select', options: stressOptions, allowOther: true, group: 'step1' },
      { key: 'photo1', label: 'Ảnh chân dung của bạn (để AI soi khí chất & tướng mạo)', type: 'image', optional: true, group: 'step1' },

      // ═══ BƯỚC 2: HỒ SƠ ĐỐI PHƯƠNG ═══
      { key: 'name2', label: '👥 Tên đối phương', placeholder: 'VD: Hoàng Nam', type: 'text', group: 'step2' },
      { key: 'birthday2', label: 'Ngày sinh Dương lịch đối phương', type: 'date', group: 'step2' },
      { key: 'birthTime2', label: 'Giờ sinh đối phương (nếu nhớ)', type: 'time', optional: true, group: 'step2', hint: 'Nhập giờ:phút chính xác để lập Tứ Trụ đầy đủ — bỏ trống nếu không rõ' },
      { key: 'gender2', label: 'Giới tính đối phương', type: 'select', options: genderOptions, group: 'step2' },
      { key: 'personality2', label: 'Xu hướng tính cách của họ', type: 'select', options: personalityOptions, allowOther: true, group: 'step2' },
      { key: 'personalityDetail2', label: 'Nét tính cách nổi bật của họ', type: 'select', options: personalityDetailOptions, allowOther: true, optional: true, group: 'step2' },
      { key: 'loveLanguage2', label: 'Ngôn ngữ tình yêu của họ (nếu biết)', type: 'select', options: loveLanguageOptions, allowOther: true, optional: true, group: 'step2', showIf: isRomantic },
      { key: 'stressReaction2', label: 'Khi họ stress, họ thường... (nếu biết)', type: 'select', options: stressOptions, allowOther: true, optional: true, group: 'step2' },
      { key: 'photo2', label: 'Ảnh đối phương (để soi tướng hợp đôi)', type: 'image', optional: true, group: 'step2' },

      // ═══ BƯỚC 3: ĐỘNG LỰC & ĐIỀU TRĂN TRỞ ═══
      { key: 'howMet', label: 'Hai người quen nhau bằng cách nào?', type: 'select', options: howMetOptions, allowOther: true, group: 'step3' },
      { key: 'duration', label: 'Đã quen / gắn bó bao lâu?', type: 'select', options: durationOptions, allowOther: true, group: 'step3' },
      { key: 'conflictStyle', label: 'Khi xảy ra bất đồng, cả hai thường...', type: 'select', options: conflictDuoOptions, allowOther: true, group: 'step3' },
      { key: 'mainConcern', label: '🎯 Điều bạn băn khoăn muốn AI giải đáp nhất lúc này?', type: 'select', dynamicOptions: getMainConcernOptions, allowOther: true, group: 'step3' },
      { key: 'admire', label: 'Điều bạn thích / ấn tượng nhất ở họ?', placeholder: 'VD: Sống có trách nhiệm, cười duyên, thông minh...', type: 'text', group: 'step3' },
      { key: 'annoy', label: 'Điều khiến bạn khó chịu / lấn cấn nhất ở họ?', placeholder: 'VD: Hay im lặng khi cãi nhau, hay trễ hẹn, hơi kiểm soát...', type: 'text', group: 'step3' },

      // Tuỳ chọn nâng cao trong Bước 3
      { key: 'financePerspective', label: 'Quan điểm tiền bạc của cả hai', type: 'select', options: financePerspectiveOptions, allowOther: true, optional: true, group: 'step3', advanced: true },
      { key: 'futureVision', label: 'Tầm nhìn tương lai chung', type: 'select', options: futureVisionOptions, allowOther: true, optional: true, group: 'step3', advanced: true },
      { key: 'familyImportance', label: 'Mức độ ảnh hưởng từ gia đình hai bên', type: 'select', options: familyImportanceOptions, allowOther: true, optional: true, group: 'step3', advanced: true, showIf: isRomantic },
      { key: 'intimacyStyle', label: 'Mức độ gần gũi / thân mật', type: 'select', options: intimacyStyleOptions, allowOther: true, optional: true, group: 'step3', advanced: true, showIf: isRomantic },
      { key: 'childrenView', label: 'Quan điểm về con cái', type: 'select', options: childrenViewOptions, allowOther: true, optional: true, group: 'step3', advanced: true, showIf: isRomantic }
    ],
    loadingTexts: [
      'Đang quy đổi Lịch Âm & lập Bát Tự Can Chi...',
      'Đang tính Thần Số Học & Cung Phi Bát Trạch...',
      'Đang soi Ngũ Hành Nạp Âm & Du Niên...',
      'Đang giải mã 15 phương diện tâm lý tương thích...',
      'Đang đối chiếu điểm sáng & vùng xung đột tiềm ẩn...',
      'Đang tổng hợp báo cáo hợp đôi hoàn chỉnh...'
    ]
  },
  {
    slug: 'at-chu-bai',
    title: '🃏 AI Đoán Con Át Chủ Bài',
    description: 'AI khám phá "con át chủ bài" của bạn — điểm mạnh đặc biệt có thể giúp bạn tạo lợi thế trong cuộc sống.',
    icon: 'i-lucide-award',
    category: '🎭 Tính cách & Tâm lý',
    badge: 'new',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions },
      { key: 'personality', label: 'Tính cách nổi bật nhất?', type: 'select', options: personalityTraitOptions, allowOther: true },
      { key: 'weakness', label: 'Điểm yếu lớn nhất?', type: 'select', options: badHabitOptions, allowOther: true },
      { key: 'dangerReaction', label: 'Phản xạ khi gặp biến cố lớn?', type: 'select', options: dangerReactionOptions, allowOther: true },
      { key: 'conflictStyle', label: 'Khi cãi nhau, bạn thường?', type: 'select', options: conflictStyleOptions, allowOther: true },
      { key: 'motto', label: 'Khẩu hiệu sống của bạn?', type: 'select', options: lifeMottoOptions, allowOther: true }
    ],
    loadingTexts: [
      'Đang xào bài Tarot...', 
      'Đang phân tích hồ sơ tâm lý...', 
      'Đang mô phỏng tình huống sinh tử...', 
      'Đang tính toán độ sát thương...',
      'Đang rút lá bài lật ngược thế cờ...'
    ]
  },
  {
    slug: 'nguoi-yeu-tuong-lai',
    title: '💘 AI Người Yêu Tương Lai',
    description: 'AI sẽ gán ghép cho bạn một hồ sơ người yêu hoàn hảo (hoặc dở khóc dở cười) với điểm tương hợp và dự đoán tình yêu!',
    icon: 'i-lucide-heart-handshake',
    category: '💘 Tình yêu & Mối quan hệ',
    badge: 'hot',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 22', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: ['Nam', 'Nữ', 'Bí ẩn'] },
      { key: 'loveLanguage', label: 'Ngôn ngữ tình yêu của bạn', type: 'select', options: loveLanguageOptions, allowOther: true },
      { key: 'idealDate', label: 'Buổi hẹn lý tưởng', type: 'select', options: idealDateOptions, allowOther: true },
      { key: 'dealBreaker', label: 'Điều KHÔNG thể chấp nhận', type: 'select', options: dealBreakerOptions, multiple: true, allowOther: true },
      { key: 'loveHistory', label: 'Tình trạng tình yêu', type: 'select', options: loveHistoryOptions, allowOther: true }
    ],
    loadingTexts: [
      'Đang quét radar tình yêu...',
      'Đang tìm kiếm nửa kia của bạn...',
      'Đang phân tích độ tương hợp...',
      'Đang viết kịch bản meet-cute...',
      'Sắp tìm thấy rồi...'
    ]
  },
  {
    slug: 'cham-anh-social',
    title: '📸 AI Chấm Ảnh Social',
    description: 'Upload ảnh, AI chấm vibe, bố cục, độ nổi bật và mức độ phù hợp để đăng MXH.',
    icon: 'i-lucide-camera',
    category: '🤳 Mạng xã hội & Viral',
    badge: 'hot',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'platform', label: 'Định đăng ảnh ở đâu?', type: 'select', options: platformPostOptions },
      { key: 'purpose', label: 'Mục đích đăng ảnh?', type: 'select', options: postPurposeOptions, allowOther: true },
      { key: 'style', label: 'Phong cách ảnh?', type: 'select', options: photoStyleOptions, allowOther: true },
      { key: 'photo', label: 'Tải ảnh cần chấm lên', type: 'image' }
    ],
    loadingTexts: [
      'Đang soi ánh sáng...', 
      'Đang ngắm bố cục...', 
      'Đang đếm like tương lai...', 
      'Đang suy nghĩ caption...',
      'Đang chuẩn bị lời phán xét...'
    ]
  },
  {
    slug: 'roast-my-face',
    title: 'AI Roast Khuôn Mặt',
    description: 'Upload ảnh selfie và để AI "phán xét" khuôn mặt bạn một cách hài hước nhất!',
    icon: 'i-lucide-flame',
    category: '😂 Hài hước & Troll',
    badge: 'hot',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 18', type: 'text', optional: true },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions, optional: true },
      { key: 'mood', label: 'Trạng thái muốn thể hiện?', type: 'select', options: moodOptions, optional: true, allowOther: true },
      { key: 'photo', label: 'Tải ảnh khuôn mặt của bạn lên', type: 'image' }
    ],
    loadingTexts: ['Đang phân tích góc cạnh...', 'Đang đo độ dày mặt...', 'Đang tìm kiếm điểm vàng (mà không thấy)...', 'Đang vắt óc nghĩ lời chê...']
  },
  {
    slug: 'ten-tuoi-van-menh',
    title: '🔮 Tên Tuổi Vận Mệnh',
    description: 'Nhập tên và ngày sinh, AI sẽ phân tích vận mệnh và tính cách bạn.',
    icon: 'i-lucide-sparkles',
    category: '🔮 Tâm linh & Tử vi',
    badge: 'hot',
    formFields: [
      { key: 'name', label: 'Họ và tên', placeholder: 'VD: Nguyễn Văn A', type: 'text' },
      { key: 'birthday', label: 'Ngày sinh', type: 'date' },
      { key: 'birthTime', label: 'Giờ sinh (Tuỳ chọn)', type: 'time', optional: true },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions },
      { key: 'bloodType', label: 'Nhóm máu (Tuỳ chọn)', type: 'select', options: bloodTypeOptions, optional: true },
      { key: 'focus', label: 'Điều bạn muốn bói nhất?', type: 'select', options: focusOptions, allowOther: true }
    ],
    loadingTexts: ['Đang thắp hương gọi AI...', 'Đang xin đài âm dương...', 'Đang lật bài Tarot...', 'Đang bấm quẻ tử vi...', 'Sắp ra quẻ rồi...']
  },
  {
    slug: 'cham-diem-doi',
    title: '💯 Chấm Điểm Cuộc Đời',
    description: 'Trả lời vài câu hỏi, AI sẽ chấm điểm cuộc đời bạn trên thang 100.',
    icon: 'i-lucide-trophy',
    category: '🚀 Tương lai & Vận mệnh',
    badge: 'new',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'birthday', label: 'Ngày sinh', type: 'date' },
      { key: 'job', label: 'Ngành học / Nghề nghiệp', placeholder: 'VD: Sinh viên IT', type: 'text' },
      { key: 'financeStatus', label: 'Tình trạng túi tiền', type: 'select', options: financeOptions, allowOther: true },
      { key: 'loveStatus', label: 'Tình trạng yêu đương', type: 'select', options: loveOptions, allowOther: true },
      { key: 'struggle', label: 'Nỗi đau nhức nhối hiện tại', type: 'select', options: struggleOptions, multiple: true, allowOther: true },
      { key: 'photo', label: 'Tải ảnh bạn lên (Tuỳ chọn - Để AI soi sắc diện)', type: 'image', optional: true }
    ]
  },
  {
    slug: 'tinh-cach-qua-avatar',
    title: '🎭 Tính Cách Qua Avatar',
    description: 'AI đọc vị tính cách bạn chỉ qua ảnh avatar mạng xã hội.',
    icon: 'i-lucide-user-circle',
    category: '🎭 Tính cách & Tâm lý',
    badge: null,
    formFields: [
      { key: 'name', label: 'Biệt danh của bạn', placeholder: 'VD: Cậu Út', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 25', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions },
      { key: 'socialPlatform', label: 'Dùng ảnh này trên nền tảng nào?', type: 'select', options: platformOptions },
      { key: 'platformPurpose', label: 'Mục đích thầm kín là gì?', type: 'select', options: purposeOptions, allowOther: true },
      { key: 'photo', label: 'Tải ảnh Avatar lên (Bắt buộc)', type: 'image', optional: false }
    ]
  },
  {
    slug: 'doi-song-2050',
    title: '🚀 Cuộc Sống Năm 2050',
    description: 'Nhập thông tin cá nhân và AI sẽ dự đoán cuộc sống của bạn năm 2050.',
    icon: 'i-lucide-rocket',
    category: '🚀 Tương lai & Vận mệnh',
    badge: 'new',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi hiện tại', placeholder: 'VD: 22', type: 'text' },
      { key: 'job', label: 'Nghề nghiệp hiện tại', placeholder: 'VD: Lập trình viên', type: 'text' },
      { key: 'financeStatus', label: 'Tình trạng túi tiền', type: 'select', options: financeOptions, allowOther: true },
      { key: 'currentAsset', label: 'Tài sản hiện có (Tuỳ chọn)', placeholder: 'VD: 1 chiếc xe wave và 20k', type: 'text', optional: true },
      { key: 'badHabit', label: 'Thói quen xấu nhất (Có thể chọn nhiều)', type: 'select', options: badHabitOptions, multiple: true, allowOther: true },
      { key: 'dream', label: 'Ước mơ lớn nhất', placeholder: 'VD: Mua nhà mặt đất', type: 'text' },
      { key: 'photo', label: 'Tải ảnh của bạn (Bắt buộc)', type: 'image', optional: false }
    ],
    loadingTexts: ['Đang chế tạo cỗ máy thời gian...', 'Đang tua nhanh đến 2050...', 'Đang xem số dư tài khoản tương lai...']
  },
  {
    slug: 'crush-nghi-gi',
    title: '💘 Crush Nghĩ Gì Về Bạn',
    description: 'Nhập tên bạn và tên crush, AI sẽ "bói" crush đang nghĩ gì về bạn.',
    icon: 'i-lucide-heart',
    category: '💘 Tình yêu & Mối quan hệ',
    badge: null,
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'zodiac', label: 'Cung hoàng đạo của bạn', type: 'select', options: zodiacOptions },
      { key: 'userPhoto', label: 'Tải ảnh bạn (Tuỳ chọn)', type: 'image', optional: true },
      { key: 'crushName', label: 'Tên crush', placeholder: 'VD: Thuý Kiều', type: 'text' },
      { key: 'crushZodiac', label: 'Cung hoàng đạo crush', type: 'select', options: zodiacOptions },
      { key: 'crushPhoto', label: 'Tải ảnh crush (Tuỳ chọn)', type: 'image', optional: true },
      { key: 'relationship', label: 'Trạng thái hiện tại', type: 'select', options: relationshipOptions, allowOther: true },
      { key: 'contactTime', label: 'Đã quen nhau bao lâu?', type: 'select', options: contactTimeOptions, allowOther: true },
      { key: 'whoInitiates', label: 'Ai thường chủ động nhắn tin trước?', type: 'select', options: initiateOptions, allowOther: true }
    ],
    loadingTexts: ['Đang dò sóng não crush...', 'Đang bói bài tình yêu...', 'Đang soi tin nhắn cũ...', 'Đang đọc vị ánh mắt...']
  },
  {
    slug: 'dong-vat-cua-ban',
    title: '🐾 AI Động Vật Của Bạn',
    description: 'Bản đồ "Thú vật hóa" của riêng bạn. AI sẽ phân tích xem bạn mang bản năng của sinh vật nào!',
    icon: 'i-lucide-paw-print',
    category: '🎭 Tính cách & Tâm lý',
    badge: 'new',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 18', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions, optional: true },
      { key: 'personality', label: 'Tính cách nổi bật', type: 'select', options: personalityOptions, allowOther: true },
      { key: 'hobby', label: 'Sở thích (Chọn nhiều)', type: 'select', options: hobbyOptions, multiple: true, allowOther: true },
      { key: 'sleepHabit', label: 'Thói quen ngủ', type: 'select', options: sleepHabitOptions, allowOther: true },
      { key: 'socialStyle', label: 'Phong cách giao tiếp', type: 'select', options: socialStyleOptions, optional: true, allowOther: true },
      { key: 'photo', label: 'Tải ảnh khuôn mặt của bạn lên', type: 'image' }
    ],
    loadingTexts: [
      'Đang quét ADN sinh học...',
      'Đang tra cứu Bách khoa Thú vật...',
      'Đang so sánh với 8 triệu loài...',
      'Đang phân tích bản năng hoang dã...',
      'Sắp tìm ra bạn là loài gì rồi...'
    ]
  },
  {
    slug: 'vu-tru-khac',
    title: '🌌 AI Bạn Ở Vũ Trụ Khác',
    description: 'Bạn sẽ làm gì, trông như thế nào ở 5 vũ trụ song song? Mở cổng đa vũ trụ để khám phá ngay!',
    icon: 'i-lucide-orbit',
    category: '🎭 Tính cách & Tâm lý',
    badge: 'new',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 22', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions, optional: true },
      { key: 'job', label: 'Nghề nghiệp hiện tại', placeholder: 'VD: Kế toán', type: 'text' },
      { key: 'personalityTrait', label: 'Tính cách nổi bật', type: 'select', options: personalityTraitOptions, allowOther: true },
      { key: 'biggestRegret', label: 'Hối tiếc lớn nhất trong đời', type: 'select', options: biggestRegretOptions, allowOther: true },
      { key: 'photo', label: 'Tải ảnh khuôn mặt của bạn lên', type: 'image' }
    ],
    loadingTexts: [
      'Đang quét tần số đa vũ trụ...',
      'Đang mở cổng chiều không gian...',
      'Đang liên lạc với phiên bản khác của bạn...',
      'Đang đồng bộ dữ liệu xuyên vũ trụ...',
      'Cổng đa vũ trụ sắp mở...'
    ]
  },
  {
    slug: 'nhan-vat-phim',
    title: '🎬 AI Nếu Bạn Là Nhân Vật Phim',
    description: 'AI sẽ casting bạn vào một bộ phim bom tấn với vai diễn, kỹ năng, điểm yếu và câu thoại "để đời"!',
    icon: 'i-lucide-film',
    category: '😂 Hài hước & Troll',
    badge: 'new',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 22', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions, optional: true },
      { key: 'favoriteGenre', label: 'Thể loại phim yêu thích', type: 'select', options: favoriteGenreOptions, multiple: true, allowOther: true },
      { key: 'dangerReaction', label: 'Khi gặp nguy hiểm, bạn sẽ?', type: 'select', options: dangerReactionOptions, allowOther: true },
      { key: 'lifeMotto', label: 'Phương châm sống', type: 'select', options: lifeMottoOptions, allowOther: true },
      { key: 'photo', label: 'Tải ảnh khuôn mặt của bạn lên', type: 'image' }
    ],
    loadingTexts: [
      'Đang casting bạn vào Hollywood...',
      'Đang viết kịch bản phim bom tấn...',
      'Đang dựng cảnh quay huyền thoại...',
      'Đang chọn nhạc nền epic...',
      'Phim sắp chiếu rồi...'
    ]
  },
  {
    slug: 'red-flag-green-flag',
    title: '🚩 Phiếu Kiểm Định Tình Yêu',
    description: 'AI sẽ khám bệnh tình yêu và dán nhãn Green Flag hay Red Flag cho từng hành vi của bạn!',
    icon: 'i-lucide-flag',
    category: '💘 Tình yêu & Mối quan hệ',
    badge: 'new',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 22', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: ['Nam', 'Nữ', 'Bí ẩn'], optional: true },
      { key: 'conflictStyle', label: 'Khi cãi nhau, bạn thường?', type: 'select', options: conflictStyleOptions, multiple: true, allowOther: true },
      { key: 'textingHabit', label: 'Thói quen nhắn tin', type: 'select', options: textingHabitOptions, allowOther: true },
      { key: 'jealousyLevel', label: 'Khi ghen, bạn sẽ?', type: 'select', options: jealousyLevelOptions, allowOther: true },
      { key: 'partnerFriends', label: 'Thái độ với bạn bè người yêu', type: 'select', options: partnerFriendsOptions, allowOther: true },
      { key: 'breakupStyle', label: 'Nếu chia tay, bạn sẽ?', type: 'select', options: breakupStyleOptions, allowOther: true }
    ],
    loadingTexts: [
      'Đang scan hành vi yêu của bạn...',
      'Đang dán nhãn Red Flag...',
      'Đang đếm Green Flag...',
      'Đang viết phiếu kiểm định...',
      'Kết quả sắp ra rồi...'
    ]
  },
  {
    slug: 'personality-dna',
    title: '🧬 Personality DNA',
    description: 'Trả lời câu hỏi và nhận một bản đồ trực quan về các đặc điểm tính cách nổi bật, điểm mù và gen ẩn.',
    icon: 'i-lucide-dna',
    category: '🎭 Tính cách & Tâm lý',
    badge: 'hot',
    formFields: [
      { key: 'name', label: 'Tên của bạn', placeholder: 'VD: Minh Anh', type: 'text' },
      { key: 'age', label: 'Tuổi', placeholder: 'VD: 25', type: 'text' },
      { key: 'gender', label: 'Giới tính', type: 'select', options: genderOptions },
      { key: 'stressReaction', label: 'Khi bạn stress nặng, bạn thường...', type: 'select', options: stressOptions, allowOther: true },
      { key: 'socialEnergy', label: 'Ở giữa đám đông, bạn thường...', type: 'select', options: socialEnergyOptions, allowOther: true },
      { key: 'conflictStyle', label: 'Khi bất đồng ý kiến, bạn...', type: 'select', options: conflictOptions, allowOther: true, multiple: true },
      { key: 'decisionStyle', label: 'Khi phải chọn quyết định lớn, bạn...', type: 'select', options: decisionOptions, allowOther: true },
      { key: 'hiddenDesire', label: 'Điều bạn thầm mong muốn nhất?', type: 'select', options: hiddenDesireOptions, allowOther: true },
      { key: 'weekendChoice', label: 'Một ngày cuối tuần lý tưởng?', type: 'select', options: weekendOptions, allowOther: true }
    ],
    loadingTexts: ['Đang giải mã gen...', 'Phân tích tần sóng não...', 'Đọc thấu tâm can...']
  },
]
