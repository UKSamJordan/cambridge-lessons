// ============================================================================
// Mr Sam's Cambridge Primary AI Resource Builder — Data & Configuration
// Easily edit RELATED_TOOLS or CURRICULUM to link new sites or add new units.
// ============================================================================

const RELATED_TOOLS = [
  {
    id: 'portal',
    url: '../',
    icon: '🏫',
    titleEn: 'Class Lessons & Parent Guides',
    titleVn: 'Bài Giảng Lớp Học & Cổng Phụ Huynh',
    descEn: 'Weekly lessons, SPaG studios, 3D labs & PDFs',
    descVn: 'Bài giảng hàng tuần, SPaG studio, phòng thí nghiệm 3D & PDF',
    current: false
  },
  {
    id: 'builder',
    url: './',
    icon: '✨',
    titleEn: 'Parent AI Resource Builder',
    titleVn: 'Công Cụ Tạo Tài Liệu AI Cho Phụ Huynh',
    descEn: 'Create custom worksheets, revision notes & games',
    descVn: 'Tạo phiếu bài tập, tóm tắt ôn tập & trò chơi học tập',
    current: true
  }
  // Add more tools here anytime, e.g.:
  // {
  //   id: 'writing',
  //   url: 'https://uksamjordan.github.io/writing-academy/',
  //   icon: '✍️',
  //   titleEn: 'Writing Academy',
  //   titleVn: 'Học Viện Tập Viết',
  //   descEn: 'Interactive writing studio',
  //   descVn: 'Luyện viết tiếng Anh tương tác',
  //   current: false
  // }
];

const UI_TEXT = {
  hdrTitle: {
    en: "Mr Sam's Cambridge AI Resource Builder",
    vn: 'Công Cụ Tạo Tài Liệu AI Cambridge — Thầy Sam'
  },
  hdrSub: {
    en: 'Personalised Home Practice for Cambridge Primary Stage 5 & Stage 6',
    vn: 'Tạo Tài Liệu Ôn Tập Tại Nhà Cá Nhân Hóa Cho Cambridge Stage 5 & 6'
  },
  friendshipLabel: {
    en: 'UK – Vietnam',
    vn: 'Anh – Việt Nam'
  },
  moreToolsBtn: {
    en: 'Mr Sam’s Tools',
    vn: 'Các Công Cụ Khác'
  },
  howItWorksBtn: {
    en: 'How it works',
    vn: 'Hướng dẫn'
  },
  heroTitle: {
    en: 'Build a tailored study resource in 30 seconds',
    vn: 'Tạo tài liệu học tập cá nhân hóa chỉ trong 30 giây'
  },
  heroSub: {
    en: 'Pick your child’s subject, topic, level and confidence — then launch straight into your own ChatGPT, Claude or Gemini account.',
    vn: 'Chọn môn học, chủ đề, trình độ và mức độ tự tin của con — sau đó mở trực tiếp trên tài khoản ChatGPT, Claude hoặc Gemini của phụ huynh.'
  },
  presetsLabel: {
    en: 'Quick Starter Recipes',
    vn: 'Gợi Ý Tạo Nhanh'
  },
  step1Title: {
    en: '1. Stage, Subject & Topic',
    vn: '1. Cấp Độ, Môn Học & Chủ Đề'
  },
  stageLabel: {
    en: 'Cambridge Stage / Year Group',
    vn: 'Cấp Độ Cambridge / Khối Lớp'
  },
  subjectLabel: {
    en: 'Subject',
    vn: 'Môn Học'
  },
  topicLabel: {
    en: 'Curriculum Topic (Pre-loaded or Custom)',
    vn: 'Chủ Đề Chương Trình (Có Sẵn hoặc Tự Nhập)'
  },
  customTopicToggle: {
    en: 'Enter my own custom topic instead',
    vn: 'Hoặc tự nhập chủ đề riêng'
  },
  customTopicPlaceholder: {
    en: 'e.g. Comparing fractions with different denominators, or Past Simple vs Present Perfect...',
    vn: 'VD: So sánh phân số khác mẫu số, hoặc phân biệt Quá khứ đơn và Hiện tại hoàn thành...'
  },
  extraFocusLabel: {
    en: 'Specific focus or tricky area (optional)',
    vn: 'Điểm con hay nhầm hoặc muốn tập trung thêm (không bắt buộc)'
  },
  extraFocusPlaceholder: {
    en: 'e.g. Keeps forgetting to line up decimal points, or needs more speaking/sentence practice...',
    vn: 'VD: Con hay quên đặt thẳng dấu thập phân, hoặc cần thêm câu ví dụ thực tế...'
  },
  step2Title: {
    en: '2. Choose Resource Type & Language',
    vn: '2. Chọn Loại Tài Liệu & Ngôn Ngữ'
  },
  resourceTypeLabel: {
    en: 'What would you like AI to create?',
    vn: 'Phụ huynh muốn AI tạo loại tài liệu nào?'
  },
  outputLangLabel: {
    en: 'Output Language Rule',
    vn: 'Quy Tắc Ngôn Ngữ Tài Liệu'
  },
  outputLangAutoNote: {
    en: 'Smart default applied — worksheets stay in English for your child, while revision & parent guides include Vietnamese.',
    vn: 'Tự động chọn tối ưu — phiếu bài tập của con luôn bằng tiếng Anh, còn tài liệu ôn tập & hướng dẫn phụ huynh có kèm tiếng Việt.'
  },
  step3Title: {
    en: '3. Tailor to Your Child',
    vn: '3. Điều Chỉnh Theo Năng Lực Của Con'
  },
  workingLevelLabel: {
    en: 'Current Working Level',
    vn: 'Mức Độ Học Tập Hiện Tại'
  },
  challengeLabel: {
    en: 'Confidence & Challenge Goal',
    vn: 'Mức Độ Thử Thách & Tự Tin'
  },
  sessionLengthLabel: {
    en: 'Session Length',
    vn: 'Thời Lượng Học'
  },
  step4Title: {
    en: '4. Engagement & Learning Supports (Optional)',
    vn: '4. Chủ Đề Yêu Thích & Hỗ Trợ Học Tập (Tùy Chọn)'
  },
  themeLabel: {
    en: 'Child’s Interest / Theme',
    vn: 'Sở Thích / Chủ Đề Gợi Hứng Thú'
  },
  customThemePlaceholder: {
    en: 'Or type a favourite topic (e.g. Pokémon, K-pop, dinosaurs, badminton...)',
    vn: 'Hoặc nhập sở thích của con (VD: Pokémon, bóng đá, khủng long, nấu ăn...)'
  },
  scaffoldsLabel: {
    en: 'Helpful Extras to Include',
    vn: 'Hỗ Trợ Bổ Sung Nên Kèm Theo'
  },
  launchTitle: {
    en: 'Your AI Launch Pad',
    vn: 'Bảng Khởi Chạy AI'
  },
  launchSub: {
    en: 'Ready to generate using your own AI account — zero login or cost here.',
    vn: 'Sẵn sàng tạo ngay bằng tài khoản AI của phụ huynh — hoàn toàn miễn phí.'
  },
  summaryHeading: {
    en: 'Resource Blueprint',
    vn: 'Tóm Tắt Tài Liệu Sẽ Tạo'
  },
  launchButtonsLabel: {
    en: 'Send directly to your AI',
    vn: 'Mở trực tiếp bằng AI của bạn'
  },
  openGemini: {
    en: 'Open in Gemini',
    vn: 'Mở bằng Gemini'
  },
  sheetFormatLabel: {
    en: 'How should the AI present the sheet?',
    vn: 'AI nên trình bày phiếu theo kiểu nào?'
  },
  openGeminiSub: {
    en: 'Copies prompt & opens Gemini — just Paste & Send!',
    vn: 'Sao chép sẵn & mở Gemini — chỉ cần Dán và Gửi!'
  },
  openChatGPT: {
    en: 'Open in ChatGPT',
    vn: 'Mở bằng ChatGPT'
  },
  openChatGPTSub: {
    en: 'Pre-fills prompt straight into ChatGPT',
    vn: 'Điền sẵn câu lệnh trực tiếp vào ChatGPT'
  },
  openClaude: {
    en: 'Open in Claude',
    vn: 'Mở bằng Claude'
  },
  openClaudeSub: {
    en: 'Pre-fills prompt straight into Claude',
    vn: 'Điền sẵn câu lệnh trực tiếp vào Claude'
  },
  claudeRecBadge: {
    en: '⭐ Auto-runs live!',
    vn: '⭐ Tự chạy ngay!'
  },
  copyPromptBtn: {
    en: 'Copy Prompt Only',
    vn: 'Chỉ Sao Chép Câu Lệnh'
  },
  previewToggleShow: {
    en: 'Preview / Edit Prompt',
    vn: 'Xem trước / Chỉnh sửa câu lệnh'
  },
  previewToggleHide: {
    en: 'Hide Prompt Preview',
    vn: 'Ẩn khung xem trước câu lệnh'
  },
  resetEditBtn: {
    en: 'Reset to auto-generated',
    vn: 'Khôi phục câu lệnh tự động'
  },
  editedBadge: {
    en: 'Custom edited',
    vn: 'Đã chỉnh sửa thủ công'
  },
  resetAllBtn: {
    en: 'Reset selections',
    vn: 'Đặt lại tất cả'
  },
  aiTipCleanSheet: {
    en: 'Easy 1-Click Printing: Works straight in Gemini, ChatGPT & Claude with zero code! In Gemini, scroll to the bottom of the reply and click Share & Export → Export to Docs (or Copy) to print or Save as PDF — the Answer Sheet is kept in its own separate section.',
    vn: 'In ấn cực dễ (không hiện mã code!): Mở trực tiếp trên Gemini, ChatGPT hoặc Claude. Trong Gemini, bấm Chia sẻ & xuất → Xuất sang Google Tài liệu (Export to Docs) để in hoặc lưu PDF — Tờ Đáp Án đã được tách thành phần riêng.'
  },
  aiTipHtmlSheet: {
    en: 'A4 Print-to-PDF HTML Mode: Claude opens this live automatically! If Gemini shows code, just click Copy in Gemini and use the blue "Paste & Launch Here" button below to print or save as PDF.',
    vn: 'Chế độ Phiếu A4 HTML: Claude sẽ tự động hiển thị trang in! Nếu Gemini hiện mã code, chỉ cần Sao chép rồi bấm nút xanh "Dán & Mở Tại Đây" bên dưới để in hoặc lưu PDF.'
  },
  aiTipWebApp: {
    en: 'Interactive App Tip: Claude automatically launches playable Web Apps & Learning Portals live with zero extra clicks! If you use Gemini and it shows code, just Copy it and tap the blue "Paste & Launch Here" button below to play right away.',
    vn: 'Mẹo chạy Ứng dụng / Trò chơi: Claude sẽ tự động mở và chạy trực tiếp! Nếu dùng Gemini và thấy hiện mã code, chỉ cần Sao chép rồi bấm nút xanh "Dán & Mở Tại Đây" bên dưới để chơi ngay.'
  },
  openRunnerText: {
    en: 'Got code from Gemini? Paste & Launch / Print Here',
    vn: 'Gemini hiện mã code? Dán & Mở / In Ngay Tại Đây'
  },
  runnerTitle: {
    en: 'Instant App & Printable PDF Sheet Launcher',
    vn: 'Trình Mở Nhanh Ứng Dụng & Phiếu In PDF'
  },
  runnerIntro: {
    en: 'Did Gemini or ChatGPT reply with HTML code? Click "Copy" on the AI’s reply, paste it below, and click Launch — your playable mini-game, learning portal, or A4 Print-to-PDF sheet will open full-screen right away!',
    vn: 'Nếu Gemini hoặc ChatGPT trả về mã code HTML, hãy bấm "Sao chép" câu trả lời của AI, dán vào khung dưới đây và nhấn Mở — trò chơi, cổng học tập hoặc phiếu in PDF A4 sẽ chạy toàn màn hình ngay lập tức!'
  },
  runnerPlaceholder: {
    en: 'Paste the AI’s reply (or HTML code) here...',
    vn: 'Dán câu trả lời (hoặc mã HTML) từ AI vào đây...'
  },
  runnerClearBtn: {
    en: 'Clear',
    vn: 'Xóa'
  },
  runnerGoBtn: {
    en: 'Launch Live / Print PDF ↗',
    vn: 'Mở Trực Tiếp / In PDF ↗'
  },
  runnerNoHtmlToast: {
    en: 'Could not find HTML code in what you pasted — please copy the AI’s full code reply first.',
    vn: 'Không tìm thấy mã HTML trong nội dung vừa dán — vui lòng sao chép đầy đủ phần mã code từ AI.'
  },
  footerNote: {
    en: 'Built for Cambridge Primary Stage 5 & 6 families · Works with free or paid Gemini, ChatGPT & Claude accounts.',
    vn: 'Thiết kế riêng cho phụ huynh Cambridge Primary Stage 5 & 6 · Dùng tốt với Gemini, ChatGPT & Claude bản miễn phí hoặc trả phí.'
  },
  modalTitle: {
    en: 'How to use this tool in 3 easy steps',
    vn: 'Hướng dẫn sử dụng trong 3 bước đơn giản'
  },
  modalStep1Title: {
    en: '1. Choose your child’s topic, format & level',
    vn: '1. Chọn chủ đề, loại tài liệu & trình độ của con'
  },
  modalStep1Body: {
    en: 'Pick Stage 5 or 6, subject, topic (pre-loaded or custom), and whether you want a reviewable Printable Sheet (with a separate Answer Sheet) or a live Interactive Web App / Learning Portal.',
    vn: 'Chọn Stage 5 hoặc 6, môn học, chủ đề (có sẵn hoặc tự nhập), rồi chọn Phiếu bài tập (đáp án tách riêng) hoặc Ứng dụng / Cổng học tập tương tác.'
  },
  modalStep2Title: {
    en: '2. Click Gemini, ChatGPT, or Claude',
    vn: '2. Nhấn chọn Gemini, ChatGPT hoặc Claude'
  },
  modalStep2Body: {
    en: 'ChatGPT and Claude pre-fill your prompt automatically. For Gemini, it’s copied automatically — simply Paste (Ctrl+V) and press Send! Worksheets render cleanly right in the chat with zero code.',
    vn: 'ChatGPT và Claude tự động điền sẵn câu lệnh. Với Gemini, câu lệnh đã được sao chép sẵn — chỉ cần Dán (Ctrl+V) và Gửi! Phiếu bài tập sẽ hiển thị sạch đẹp ngay lập tức, không hiện mã code.'
  },
  modalStep3Title: {
    en: '3. Print, Export to Docs, or Play Live!',
    vn: '3. In, Xuất sang Docs hoặc Chơi trực tiếp!'
  },
  modalStep3Body: {
    en: 'In Gemini, click Share & Export → Export to Docs to print or save as PDF cleanly. For Interactive Web Apps & Learning Portals, Claude runs them automatically — or paste Gemini’s code into our built-in "Paste & Launch" button!',
    vn: 'Trong Gemini, bấm Chia sẻ & xuất → Xuất sang Google Tài liệu để in hoặc lưu PDF. Với Ứng dụng / Trò chơi tương tác, Claude tự chạy ngay — hoặc dán mã code từ Gemini vào nút "Dán & Mở Tại Đây" của trang!'
  },
  modalClose: {
    en: 'Got it, let’s build!',
    vn: 'Đã hiểu, bắt đầu tạo ngay!'
  },
  toastCopied: {
    en: 'Prompt copied to clipboard!',
    vn: 'Đã sao chép câu lệnh vào bộ nhớ tạm!'
  },
  toastGemini: {
    en: 'Prompt copied! Opening Gemini — just click the box, Paste (Ctrl+V) & Send.',
    vn: 'Đã sao chép! Đang mở Gemini — chỉ cần bấm vào ô nhập tin, Dán (Ctrl+V) & Gửi.'
  },
  toastChatGPT: {
    en: 'Opening ChatGPT (also copied to clipboard as backup).',
    vn: 'Đang mở ChatGPT (đã sao chép dự phòng vào bộ nhớ tạm).'
  },
  toastClaude: {
    en: 'Opening Claude (also copied to clipboard as backup).',
    vn: 'Đang mở Claude (đã sao chép dự phòng vào bộ nhớ tạm).'
  },
  toastLongPrompt: {
    en: 'Prompt was long so we copied it to clipboard — just Paste in the new tab!',
    vn: 'Câu lệnh khá dài nên đã được sao chép sẵn — chỉ cần Dán vào tab mới mở!'
  },
  missingTopicAlert: {
    en: 'Please enter your custom topic first (or switch back to a pre-loaded topic).',
    vn: 'Vui lòng nhập tên chủ đề trước (hoặc chọn lại chủ đề có sẵn).'
  }
};

const STAGES = [
  {
    id: 'stage5',
    badge: 'Stage 5',
    en: 'Cambridge Stage 5 (Grade 4 · Age 9–10)',
    vn: 'Cambridge Stage 5 (Lớp 4 · 9–10 tuổi)'
  },
  {
    id: 'stage6',
    badge: 'Stage 6',
    en: 'Cambridge Stage 6 (Grade 5 · Age 10–11)',
    vn: 'Cambridge Stage 6 (Lớp 5 · 10–11 tuổi)'
  }
];

const SUBJECTS = [
  {
    id: 'english',
    icon: '📖',
    color: '#be123c',
    bgSoft: '#fff1f2',
    borderSoft: '#fda4af',
    en: 'English (ESL)',
    vn: 'Tiếng Anh (ESL)'
  },
  {
    id: 'maths',
    icon: '📐',
    color: '#1d4ed8',
    bgSoft: '#eff6ff',
    borderSoft: '#93c5fd',
    en: 'Mathematics',
    vn: 'Toán Học'
  },
  {
    id: 'science',
    icon: '🔬',
    color: '#0f766e',
    bgSoft: '#f0fdfa',
    borderSoft: '#5eead4',
    en: 'Science',
    vn: 'Khoa Học'
  }
];

// Pre-loaded Cambridge Primary Stage 5 & 6 Curriculum aligned with Mr Sam's Portal
const CURRICULUM = {
  stage6: {
    english: [
      {
        unitEn: 'Unit 1: My World',
        unitVn: 'Chủ Điểm 1: Thế Giới Của Em',
        topics: [
          { id: 's6-e-1-1', en: '1.1–1.2 Connections & Where in the World (Present Perfect & Geography Vocab)', vn: '1.1–1.2 Kết nối & Địa lý thế giới (Hiện tại hoàn thành & Từ vựng)' },
          { id: 's6-e-1-2', en: '1.3–1.4 Inspiring People & First Times (Past Simple vs Present Perfect)', vn: '1.3–1.4 Nhân vật truyền cảm hứng & Lần đầu tiên (Quá khứ đơn & HTHT)' },
          { id: 's6-e-1-3', en: '1.5 Reading Fiction: Character & Feelings (A Girl Called Owl)', vn: '1.5 Đọc hiểu truyện: Nhân vật & Cảm xúc (A Girl Called Owl)' },
          { id: 's6-e-1-4', en: '1.6 Unit 1 My World Review & Biography Writing', vn: '1.6 Ôn tập Chủ điểm 1 & Viết tiểu sử ngắn' }
        ]
      },
      {
        unitEn: 'Unit 2: Sport',
        unitVn: 'Chủ Điểm 2: Thể Thao',
        topics: [
          { id: 's6-e-2-1', en: '2.1–2.2 Sport Equipment & First Conditionals (If + Present, will)', vn: '2.1–2.2 Dụng cụ thể thao & Câu điều kiện loại 1' },
          { id: 's6-e-2-2', en: '2.3–2.4 Ready to Go: Sport Modals (need to, should, must) & Biographies', vn: '2.3–2.4 Động từ khuyết thiếu trong thể thao & Tiểu sử vận động viên' },
          { id: 's6-e-2-3', en: '2.5–2.6 Reading & Grammar: Sport Modals & First Conditionals Consolidation', vn: '2.5–2.6 Đọc hiểu & Củng cố Động từ khuyết thiếu, Điều kiện loại 1' }
        ]
      },
      {
        unitEn: 'Unit 3: Living Things',
        unitVn: 'Chủ Điểm 3: Thế Giới Sinh Vật',
        topics: [
          { id: 's6-e-3-1', en: '3.1–3.2 Living Things: Present Passive & Relative Clauses (which, who, where)', vn: '3.1–3.2 Thế giới sinh vật: Câu bị động hiện tại & Mệnh đề quan hệ' },
          { id: 's6-e-3-2', en: '3.3–3.4 Living Things & Question Forms (Wh- questions & Subject Questions)', vn: '3.3–3.4 Sinh vật & Các dạng câu hỏi tiếng Anh' },
          { id: 's6-e-3-3', en: '3.5–3.6 Marine Sanctuaries, Collective Nouns & Persuasive Writing', vn: '3.5–3.6 Khu bảo tồn biển, Danh từ tập hợp & Viết thuyết phục' }
        ]
      },
      {
        unitEn: 'Unit 4: Inventions',
        unitVn: 'Chủ Điểm 4: Phát Minh',
        topics: [
          { id: 's6-e-4-1', en: '4.1–4.2 Inventions & Past Simple Passive (was/were invented by)', vn: '4.1–4.2 Phát minh & Câu bị động quá khứ đơn' },
          { id: 's6-e-4-2', en: '4.3–4.4 Technology & Future Forms (will, going to, might)', vn: '4.3–4.4 Công nghệ & Các thì tương lai (will, going to, might)' },
          { id: 's6-e-4-3', en: '4.5–4.6 Inventions & Prepositional Verbs (depend on, consist of, look for)', vn: '4.5–4.6 Phát minh & Động từ đi kèm giới từ' }
        ]
      },
      {
        unitEn: 'Unit 5: Money',
        unitVn: 'Chủ Điểm 5: Tiền Tệ',
        topics: [
          { id: 's6-e-5-1', en: '5.1–5.2 Money: Adverbs & Quantifiers (much, many, a few, plenty of)', vn: '5.1–5.2 Tiền tệ: Trạng từ & Lượng từ' },
          { id: 's6-e-5-2', en: '5.3–5.4 Money: Making Suggestions & Reflexive Pronouns (myself, themselves)', vn: '5.3–5.4 Đưa ra gợi ý & Đại từ phản thân' },
          { id: 's6-e-5-3', en: '5.5–5.6 Reading Stories: Idioms & Well-Structured Paragraphs (Billionaire Boy)', vn: '5.5–5.6 Đọc truyện: Thành ngữ & Viết đoạn văn mạch lạc' }
        ]
      },
      {
        unitEn: 'Semester 2 & Core Cambridge Stage 6 Skills',
        unitVn: 'Học Kỳ 2 & Kỹ Năng Trọng Tâm Stage 6',
        topics: [
          { id: 's6-e-6-1', en: 'Unit 6: People & Work — Compound Adjectives & Reported Speech', vn: 'Chủ điểm 6: Con người & Nghề nghiệp — Tính từ ghép & Câu tường thuật' },
          { id: 's6-e-6-2', en: 'Unit 7: Nature’s Power — Past Continuous & Narrative Tension', vn: 'Chủ điểm 7: Sức mạnh thiên nhiên — Quá khứ tiếp diễn & Kể chuyện' },
          { id: 's6-e-6-3', en: 'Unit 8–9: Entertainment & Art — Comparatives, Superlatives & Reviews', vn: 'Chủ điểm 8–9: Giải trí & Nghệ thuật — So sánh & Viết bài đánh giá' },
          { id: 's6-e-6-4', en: 'SPaG Revision: Punctuation, Sentence Types & Common Vietnamese ESL Errors', vn: 'Ôn tập SPaG: Dấu câu, Cấu trúc câu & Các lỗi ngữ pháp học sinh Việt hay gặp' },
          { id: 's6-e-6-5', en: 'Cambridge Checkpoint Style Reading Comprehension & Inference', vn: 'Đọc hiểu & Suy luận theo định dạng Cambridge Checkpoint' }
        ]
      }
    ],
    maths: [
      {
        unitEn: 'Unit 1: The Number System',
        unitVn: 'Chương 1: Hệ Thống Số',
        topics: [
          { id: 's6-m-1-1', en: '1.1 Place Value (Thousandths, Regrouping & Multiply/Divide by 10, 100, 1000)', vn: '1.1 Giá trị hàng (Hàng phần nghìn, Nhân/Chia cho 10, 100, 1000)' },
          { id: 's6-m-1-2', en: '1.2 Rounding Decimal Numbers (Nearest Whole & Nearest Tenth)', vn: '1.2 Làm tròn số thập phân (Đến hàng đơn vị & hàng phần mười)' }
        ]
      },
      {
        unitEn: 'Unit 2: Numbers & Sequences',
        unitVn: 'Chương 2: Số & Dãy Số',
        topics: [
          { id: 's6-m-2-1', en: '2.1 Counting, Sequences & Position-to-Term Rules', vn: '2.1 Đếm, Dãy số & Quy luật vị trí - số hạng' },
          { id: 's6-m-2-2', en: '2.2–2.3 Special Numbers (Square & Cube) & Common Multiples / Factors', vn: '2.2–2.3 Số chính phương, lập phương & Bội chung / Ước chung' }
        ]
      },
      {
        unitEn: 'Unit 3: Averages',
        unitVn: 'Chương 3: Giá Trị Trung Bình',
        topics: [
          { id: 's6-m-3-1', en: '3.1 Mode, Median, Mean and Range', vn: '3.1 Mốt (Mode), Trung vị (Median), Trung bình cộng (Mean) & Khoảng biến thiên (Range)' }
        ]
      },
      {
        unitEn: 'Unit 4: Addition & Subtraction (Integers & Algebra)',
        unitVn: 'Chương 4: Số Nguyên & Đại Số Cơ Bản',
        topics: [
          { id: 's6-m-4-1', en: '4.1 Positive and Negative Integers (Adding, Subtracting & Differences)', vn: '4.1 Số nguyên dương và số nguyên âm' },
          { id: 's6-m-4-2', en: '4.2 Using Letters to Represent Unknown Numbers (Intro to Algebra)', vn: '4.2 Dùng chữ cái đại diện cho ẩn số (Làm quen Đại số)' }
        ]
      },
      {
        unitEn: 'Unit 5: 2D Shapes & Symmetry',
        unitVn: 'Chương 5: Hình Học Phẳng 2D',
        topics: [
          { id: 's6-m-5-1', en: '5.1 Quadrilaterals & 5.2 Parts of a Circle (Radius, Diameter, Circumference)', vn: '5.1 Tứ giác & 5.2 Đường tròn (Bán kính, Đường kính, Chu vi)' },
          { id: 's6-m-5-2', en: '5.3 Rotational Symmetry (Order of Rotation)', vn: '5.3 Đối xứng quay (Bậc đối xứng quay)' }
        ]
      },
      {
        unitEn: 'Unit 6: Fractions & Percentages',
        unitVn: 'Chương 6: Phân Số & Phần Trăm',
        topics: [
          { id: 's6-m-6-1', en: '6.1 Fractions as Operators & 6.2 Percentages of Quantities', vn: '6.1 Phân số của một số & 6.2 Tính phần trăm' },
          { id: 's6-m-6-2', en: '6.3 Equivalence & Comparison of Fractions, Decimals and Percentages (FDP)', vn: '6.3 Quy đổi & So sánh Phân số – Thập phân – Phần trăm (FDP)' }
        ]
      },
      {
        unitEn: 'Unit 7–8: Area, Time & Operations with Decimals / Fractions',
        unitVn: 'Chương 7–8: Diện Tích, Thời Gian & Cộng Trừ Thập Phân / Phân Số',
        topics: [
          { id: 's6-m-7-1', en: '7.1 Area & Perimeter of Rectangles, Right-Angled Triangles & Compound Shapes', vn: '7.1 Diện tích & Chu vi Hình chữ nhật, Tam giác vuông & Hình ghép' },
          { id: 's6-m-7-2', en: '7.2 Time Intervals, 24-Hour Clock & Timetables', vn: '7.2 Khoảng thời gian, Đồng hồ 24 giờ & Bảng lịch trình' },
          { id: 's6-m-8-1', en: '8.1 Addition and Subtraction of Decimals', vn: '8.1 Cộng và Trừ số thập phân' },
          { id: 's6-m-8-2', en: '8.2 Addition and Subtraction of Fractions (Different Denominators)', vn: '8.2 Cộng và Trừ phân số khác mẫu số' }
        ]
      },
      {
        unitEn: 'Semester 2 Stage 6 Topics & Checkpoint Prep',
        unitVn: 'Học Kỳ 2 Stage 6 & Ôn Thi Checkpoint',
        topics: [
          { id: 's6-m-9-1', en: 'Probability & Likelihood Scales (Equally Likely & Mutually Exclusive Events)', vn: 'Xác suất & Thang đo khả năng xảy ra' },
          { id: 's6-m-9-2', en: 'Multiplication & Division of Large Numbers and Decimals', vn: 'Nhân và Chia số lớn & số thập phân' },
          { id: 's6-m-9-3', en: 'Ratio and Proportion Word Problems', vn: 'Bài toán có lời văn về Tỉ số và Tỉ lệ' },
          { id: 's6-m-9-4', en: 'Angles in Triangles, Straight Lines & Coordinates (4 Quadrants)', vn: 'Góc trong tam giác, Đường thẳng & Hệ tọa độ 4 góc phần tư' },
          { id: 's6-m-9-5', en: 'Mixed Cambridge Stage 6 Word Problems & Reasoning Review', vn: 'Tổng hợp Bài toán có lời văn & Tư duy lập luận Stage 6' }
        ]
      }
    ],
    science: [
      {
        unitEn: 'Unit 1: The Human Body',
        unitVn: 'Chương 1: Cơ Thể Người',
        topics: [
          { id: 's6-s-1-1', en: '1.1 The Circulatory System (Heart, Blood Vessels, Pulse & Oxygen)', vn: '1.1 Hệ tuần hoàn (Tim, Mạch máu, Nhịp tim & Oxy)' },
          { id: 's6-s-1-2', en: '1.2 The Respiratory System (Lungs, Diaphragm & Breathing)', vn: '1.2 Hệ hô hấp (Phổi, Cơ hoành & Quá trình thở)' },
          { id: 's6-s-1-3', en: '1.3–1.4 Body Systems, Puberty/Growth & Diseases / Hygiene Defences', vn: '1.3–1.4 Các hệ cơ quan, Bệnh truyền nhiễm & Cách phòng bệnh' }
        ]
      },
      {
        unitEn: 'Unit 2: Materials — Properties & Changes',
        unitVn: 'Chương 2: Vật Liệu — Tính Chất & Biến Đổi',
        topics: [
          { id: 's6-s-2-1', en: '2.1 Properties of Substances (Melting & Boiling Points)', vn: '2.1 Tính chất của chất (Nhiệt độ nóng chảy & nhiệt độ sôi)' },
          { id: 's6-s-2-2', en: '2.2 Thermal and Electrical Conductors & Insulators', vn: '2.2 Chất dẫn nhiệt, dẫn điện & chất cách nhiệt, cách điện' },
          { id: 's6-s-2-3', en: '2.3 Reversible Changes (Dissolving, Filtering, Evaporating)', vn: '2.3 Biến đổi thuận nghịch (Hòa tan, Lọc, Bay hơi)' },
          { id: 's6-s-2-4', en: '2.4 Chemical Changes (Irreversible Reactions & Reactants/Products)', vn: '2.4 Biến đổi hóa học (Phản ứng không thuận nghịch)' }
        ]
      },
      {
        unitEn: 'Unit 5: Forces & Electricity',
        unitVn: 'Chương 5: Lực & Điện',
        topics: [
          { id: 's6-s-5-1', en: '5.1 Mass (kg/g) vs Weight (Newtons) & Gravity', vn: '5.1 Khối lượng (kg/g) khác Trọng lượng (Newton) & Trọng lực' },
          { id: 's6-s-5-2', en: '5.2 Effects of Forces (Balanced vs Unbalanced Force Diagrams)', vn: '5.2 Tác dụng của lực (Lực cân bằng & Lực không cân bằng)' },
          { id: 's6-s-5-3', en: '5.3 Floating and Sinking (Upthrust vs Weight)', vn: '5.3 Sự nổi và sự chìm (Lực đẩy Ác-si-mét & Trọng lượng)' },
          { id: 's6-s-5-4', en: '5.4 Electrical Circuits, Circuit Symbols & Series vs Parallel Circuits', vn: '5.4 Mạch điện, Ký hiệu mạch điện & Mạch nối tiếp / song song' }
        ]
      },
      {
        unitEn: 'Semester 2 Stage 6 Topics & Scientific Enquiry',
        unitVn: 'Học Kỳ 2 Stage 6 & Kỹ Năng Thí Nghiệm Khoa Học',
        topics: [
          { id: 's6-s-3-1', en: 'Unit 3: Rocks, Igneous/Sedimentary/Metamorphic, Rock Cycle & Soil', vn: 'Chương 3: Các loại đá, Chu trình đá & Đất' },
          { id: 's6-s-4-1', en: 'Unit 4: Food Chains, Food Webs & Bioaccumulation of Toxins', vn: 'Chương 4: Chuỗi thức ăn, Lưới thức ăn & Tích tụ độc tố' },
          { id: 's6-s-6-1', en: 'Unit 6: Light (Reflection, Refraction) & The Solar System / Phases of the Moon', vn: 'Chương 6: Ánh sáng (Phản xạ, Khúc xạ) & Hệ Mặt Trời / Các pha Mặt Trăng' },
          { id: 's6-s-7-1', en: 'Scientific Enquiry: Fair Tests, Variables (Independent/Dependent/Control) & Graphs', vn: 'Phương pháp khoa học: Thí nghiệm công bằng, Các loại biến số & Đọc biểu đồ' }
        ]
      }
    ]
  },
  stage5: {
    english: [
      {
        unitEn: 'Cambridge Stage 5 Global English Units',
        unitVn: 'Các Chủ Điểm Cambridge Global English Stage 5',
        topics: [
          { id: 's5-e-1', en: 'Unit 1: Talking About People (Personality Adjectives & Present Simple/Continuous)', vn: 'Chủ điểm 1: Miêu tả con người (Tính từ tính cách & Hiện tại đơn/tiếp diễn)' },
          { id: 's5-e-2', en: 'Unit 2: Food and Health (Quantifiers, Countable/Uncountable & Giving Advice)', vn: 'Chủ điểm 2: Thức ăn & Sức khỏe (Danh từ đếm được/không đếm được & Lời khuyên)' },
          { id: 's5-e-3', en: 'Unit 3: Places & Homes (Comparatives, Superlatives & Descriptive Writing)', vn: 'Chủ điểm 3: Địa điểm & Nhà ở (So sánh hơn/nhất & Viết miêu tả)' },
          { id: 's5-e-4', en: 'Unit 4: Special Occasions (Past Simple Regular/Irregular & Time Connectives)', vn: 'Chủ điểm 4: Dịp đặc biệt (Quá khứ đơn & Từ nối thời gian)' },
          { id: 's5-e-5', en: 'Unit 5: Our Brains & Learning (Zero Conditional & Modal Verbs of Possibility)', vn: 'Chủ điểm 5: Bộ não & Học tập (Câu điều kiện loại 0 & Động từ khuyết thiếu)' },
          { id: 's5-e-6', en: 'Unit 6: Great Stories (Past Continuous vs Past Simple & Direct Speech)', vn: 'Chủ điểm 6: Những câu chuyện hay (Quá khứ tiếp diễn vs Quá khứ đơn & Lời thoại)' },
          { id: 's5-e-7', en: 'Unit 7–9: Ancient Civilisations, Rainforests & Animal Kingdom (Non-Fiction & Reports)', vn: 'Chủ điểm 7–9: Nền văn minh cổ đại, Rừng mưa & Thế giới động vật (Viết báo cáo)' }
        ]
      },
      {
        unitEn: 'Core Stage 5 SPaG & Skills',
        unitVn: 'Ngữ Pháp, Chính Tả (SPaG) & Kỹ Năng Stage 5',
        topics: [
          { id: 's5-e-s1', en: 'Grammar Boost: Tenses (Present Simple, Continuous, Past Simple, Future)', vn: 'Củng cố Ngữ pháp: Các thì cơ bản trong tiếng Anh' },
          { id: 's5-e-s2', en: 'Writing Sentences: Conjunctions, Adverbs & Fronted Adverbials', vn: 'Luyện viết câu: Liên từ, Trạng từ & Mở rộng câu sinh động' },
          { id: 's5-e-s3', en: 'Reading Comprehension: Finding Evidence & Inference Practice', vn: 'Đọc hiểu: Tìm dẫn chứng & Luyện kỹ năng suy luận' }
        ]
      }
    ],
    maths: [
      {
        unitEn: 'Number & Calculation (Stage 5)',
        unitVn: 'Số Học & Tính Toán (Stage 5)',
        topics: [
          { id: 's5-m-1', en: 'Place Value, Rounding & Multiplying/Dividing by 10, 100, 1000', vn: 'Giá trị hàng, Làm tròn & Nhân/Chia với 10, 100, 1000' },
          { id: 's5-m-2', en: 'Number Sequences, Prime, Square & Negative Numbers', vn: 'Dãy số, Số nguyên tố, Số chính phương & Số âm' },
          { id: 's5-m-3', en: 'Written Multiplication & Division (with Remainders)', vn: 'Phép nhân & Phép chia đặt tính (có số dư)' },
          { id: 's5-m-4', en: 'Fractions, Equivalent Fractions, Decimals & Simple Percentages', vn: 'Phân số, Phân số bằng nhau, Số thập phân & Phần trăm cơ bản' },
          { id: 's5-m-5', en: 'Adding & Subtracting Decimals and Related Fractions', vn: 'Cộng & Trừ số thập phân và phân số cùng/khác mẫu đơn giản' }
        ]
      },
      {
        unitEn: 'Geometry, Measure & Data (Stage 5)',
        unitVn: 'Hình Học, Đo Lường & Thống Kê (Stage 5)',
        topics: [
          { id: 's5-m-6', en: 'Perimeter & Area of Rectangles and Compound Shapes', vn: 'Chu vi & Diện tích Hình chữ nhật và Hình ghép' },
          { id: 's5-m-7', en: 'Angles (Acute, Obtuse, Reflex & Angles on a Straight Line) & Triangles', vn: 'Các loại góc (Nhọn, Tù, Phản, Đường thẳng) & Phân loại tam giác' },
          { id: 's5-m-8', en: 'Time, 12/24-Hour Clock & Reading Timetables', vn: 'Thời gian, Đồng hồ 12/24 giờ & Đọc bảng giờ tàu xe' },
          { id: 's5-m-9', en: 'Averages (Mode & Median), Line Graphs & Simple Probability', vn: 'Mốt & Trung vị, Biểu đồ đường & Xác suất cơ bản' }
        ]
      }
    ],
    science: [
      {
        unitEn: 'Unit 1: Life Cycles of Flowering Plants',
        unitVn: 'Chương 1: Vòng Đời Thực Vật Có Hoa',
        topics: [
          { id: 's5-s-1-1', en: '1.1 Flowering and Non-Flowering Plants & Parts of a Flower', vn: '1.1 Thực vật có hoa / không có hoa & Cấu tạo bông hoa' },
          { id: 's5-s-1-2', en: '1.2 Pollination, Fertilisation, Fruits and Seeds', vn: '1.2 Thụ phấn, Thụ tinh, Tạo quả và Hạt' },
          { id: 's5-s-1-3', en: '1.3–1.4 Seed Dispersal Methods & Seed Germination Conditions', vn: '1.3–1.4 Các cách phát tán hạt & Điều kiện nảy mầm' }
        ]
      },
      {
        unitEn: 'Unit 2: Sound',
        unitVn: 'Chương 2: Âm Thanh',
        topics: [
          { id: 's5-s-2-1', en: '2.1 How Are Sounds Made? (Vibrations & Travelling Through Media)', vn: '2.1 Âm thanh được tạo ra như thế nào? (Sự rung động & Truyền âm)' },
          { id: 's5-s-2-2', en: '2.2–2.3 Volume (Decibels) & Muffling / Changing Volume', vn: '2.2–2.3 Độ to âm thanh (Đề-xi-ben) & Cách thay đổi độ to' },
          { id: 's5-s-2-3', en: '2.4 Pitch (High vs Low Pitch in Musical Instruments)', vn: '2.4 Độ cao (Âm cao và âm trầm trong nhạc cụ)' }
        ]
      },
      {
        unitEn: 'Unit 3: States & Properties of Matter',
        unitVn: 'Chương 3: Các Thể & Tính Chất Vật Chất',
        topics: [
          { id: 's5-s-3-1', en: '3.1 Gases, Atmosphere & Particle Model of Solids, Liquids, Gases', vn: '3.1 Chất khí, Khí quyển & Mô hình hạt Rắn – Lỏng – Khí' },
          { id: 's5-s-3-2', en: '3.2–3.3 Properties of Water, Evaporation, Condensation & Water Cycle', vn: '3.2–3.3 Tính chất của nước, Bay hơi, Ngưng tụ & Vòng tuần hoàn nước' },
          { id: 's5-s-3-3', en: '3.4 Solutions (Soluble vs Insoluble, Solute, Solvent & Separating)', vn: '3.4 Dung dịch (Chất tan, Dung môi & Cách tách chất)' }
        ]
      },
      {
        unitEn: 'Unit 4–6: Digestive System, Forces & Adaptations',
        unitVn: 'Chương 4–6: Hệ Tiêu Hóa, Lực & Sự Thích Nghi',
        topics: [
          { id: 's5-s-4-1', en: '4.1 The Human Digestive System & Balanced Diet', vn: '4.1 Hệ tiêu hóa ở người & Chế độ ăn cân bằng' },
          { id: 's5-s-5-1', en: 'Unit 5: Forces (Gravity, Friction, Air/Water Resistance) & Magnetism', vn: 'Chương 5: Các loại lực (Trọng lực, Ma sát, Lực cản) & Từ tính' },
          { id: 's5-s-6-1', en: 'Unit 6: Earth’s Orbit, Seasons & Plant/Animal Adaptations', vn: 'Chương 6: Quỹ đạo Trái Đất, Các mùa & Sự thích nghi của sinh vật' }
        ]
      }
    ]
  }
};

const RESOURCE_TYPES = [
  {
    id: 'worksheet',
    icon: '📝',
    isPrintable: true,
    defaultOutputLang: 'en_child_bi_key',
    en: 'Printable A4 Worksheet (PDF)',
    vn: 'Phiếu Bài Tập A4 (Xuất PDF)',
    descEn: 'Real A4 English sheet + Separate Answer Sheet & PDF button',
    descVn: 'Phiếu A4 tiếng Anh thật + Tờ Đáp Án tách riêng & nút xuất PDF'
  },
  {
    id: 'revision',
    icon: '🗂️',
    isPrintable: true,
    defaultOutputLang: 'bi_support',
    en: 'Bilingual Revision Sheet (PDF)',
    vn: 'Tóm Tắt Ôn Tập Song Ngữ (PDF)',
    descEn: 'A4 visual cheat sheet (EN + VI) + Separate Answer Sheet',
    descVn: 'Tờ tóm tắt A4 trực quan (Anh–Việt) + Đáp án tự kiểm tra tách trang'
  },
  {
    id: 'webapp',
    icon: '🎮',
    isPrintable: false,
    defaultOutputLang: 'en_child_only',
    en: 'Interactive Web App / Game',
    vn: 'Trò Chơi / Web App Tương Tác',
    descEn: 'Auto-builds a playable HTML5 mini-game in Canvas / Artifacts',
    descVn: 'Tự động dựng trò chơi HTML5 tương tác ngay trên Canvas / Artifacts'
  },
  {
    id: 'portal',
    icon: '🌐',
    isPrintable: false,
    defaultOutputLang: 'bi_support',
    en: 'Interactive Learning Portal',
    vn: 'Cổng Học Tập Tương Tác (Song Ngữ)',
    descEn: 'Auto-builds a mini portal: Learn + UK Audio Vocab + Quiz',
    descVn: 'Tự dựng cổng học tập: Bài học + Từ vựng phát âm Anh-Anh + Trắc nghiệm'
  },
  {
    id: 'slides',
    icon: '📽️',
    isPrintable: false,
    defaultOutputLang: 'bi_support',
    en: 'Interactive Slides & Flashcards',
    vn: 'Slide Tương Tác & Thẻ Ghi Nhớ',
    descEn: 'Live clickable slide deck + flippable study cards & print view',
    descVn: 'Bộ slide trình chiếu tương tác + thẻ lật ôn tập & chế độ in'
  },
  {
    id: 'reading',
    icon: '📚',
    isPrintable: true,
    defaultOutputLang: 'en_child_bi_key',
    en: 'Reading & Comprehension (PDF)',
    vn: 'Bài Đọc Hiểu & Từ Vựng (PDF)',
    descEn: 'A4 English reading sheet + Separate Parent Answer Sheet',
    descVn: 'Phiếu đọc hiểu A4 tiếng Anh + Tờ Đáp Án tách riêng'
  },
  {
    id: 'parent_guide',
    icon: '🤝',
    isPrintable: true,
    defaultOutputLang: 'bi_support',
    en: 'Parent Coaching Handout (PDF)',
    vn: 'Cẩm Nang Phụ Huynh Kèm Con (PDF)',
    descEn: 'Printable bilingual A4 guide: methods, pitfalls & 5-min games',
    descVn: 'Tài liệu A4 song ngữ in được: cách giảng, lỗi hay gặp & câu hỏi tại nhà'
  }
];

const SHEET_FORMATS = [
  {
    id: 'clean_doc',
    icon: '📄',
    en: 'Clean Reviewable Sheet (Recommended)',
    vn: 'Phiếu Đọc Trực Tiếp — Không Mã Code (Khuyên dùng)',
    descEn: 'Renders cleanly in Gemini, ChatGPT & Claude immediately — click Export to Docs or Copy to print',
    descVn: 'Hiển thị sạch đẹp ngay trên Gemini, ChatGPT & Claude — bấm Xuất sang Docs hoặc Sao chép để in'
  },
  {
    id: 'html_print',
    icon: '🖨️',
    en: 'A4 Auto-Print HTML Sheet (Advanced)',
    vn: 'Phiếu A4 HTML Có Nút In PDF Riêng (Nâng cao)',
    descEn: 'Includes 1-click Print Student Sheet / Separate Answer Sheet buttons (auto-runs in Claude or via Paste & Launch)',
    descVn: 'Có sẵn nút in Đề riêng / Đáp án riêng (tự chạy trên Claude hoặc mở bằng nút Dán & Mở Tại Đây)'
  }
];

const OUTPUT_LANG_MODES = [
  {
    id: 'en_child_only',
    en: '100% English (Child Immersion)',
    vn: '100% Tiếng Anh (Cho con luyện tập hoàn toàn)',
    hintEn: 'Everything in clear Cambridge British English.',
    hintVn: 'Toàn bộ nội dung bằng tiếng Anh chuẩn Anh-Anh.'
  },
  {
    id: 'en_child_bi_key',
    en: 'English Task + Bilingual Parent Key',
    vn: 'Đề Tiếng Anh + Đáp Án / Giải Thích Song Ngữ',
    hintEn: 'Child’s section stays strictly in English; separate parent answer sheet includes Vietnamese.',
    hintVn: 'Phiếu làm bài của con 100% tiếng Anh; tờ đáp án tách riêng cho phụ huynh có tiếng Việt.'
  },
  {
    id: 'bi_support',
    en: 'English + Vietnamese Revision Support',
    vn: 'Song Ngữ Anh – Việt (Giải thích & Ghi chú)',
    hintEn: 'Cambridge English terms paired with clear Vietnamese explanations and tips.',
    hintVn: 'Thuật ngữ chuẩn Cambridge tiếng Anh đi kèm giải thích chi tiết bằng tiếng Việt.'
  }
];

const WORKING_LEVELS = [
  {
    id: 'developing',
    icon: '🌱',
    en: 'Developing (Needs Support)',
    vn: 'Đang Xây Nền (Cần Hỗ Trợ)',
    descEn: 'Step-by-step scaffolding, simpler English & visual hints',
    descVn: 'Chia nhỏ từng bước, câu tiếng Anh ngắn gọn & có gợi ý'
  },
  {
    id: 'secure',
    icon: '🎯',
    en: 'Secure (At Expected Level)',
    vn: 'Vững Kiến Thức (Đúng Chuẩn)',
    descEn: 'Core Cambridge Stage 5/6 expectations & solid practice',
    descVn: 'Bám sát chuẩn Cambridge Stage 5/6, luyện tập cân bằng'
  },
  {
    id: 'exceeding',
    icon: '🚀',
    en: 'Exceeding (Ready for Mastery)',
    vn: 'Vượt Chuẩn (Nâng Cao)',
    descEn: 'Multi-step reasoning, deeper vocabulary & trickier twists',
    descVn: 'Tư duy nhiều bước, từ vựng sâu & câu hỏi mở rộng'
  }
];

const CHALLENGE_LEVELS = [
  {
    id: 'confidence',
    icon: '💛',
    en: 'Confidence Builder',
    vn: 'Xây Dựng Sự Tự Tin',
    descEn: 'Gentle warm-up, quick wins & encouraging tone',
    descVn: 'Khởi động nhẹ nhàng, dễ đạt điểm cao, tạo tâm lý tích cực'
  },
  {
    id: 'steady',
    icon: '⚖️',
    en: 'Steady Practice',
    vn: 'Luyện Tập Đều Đặn',
    descEn: 'Gradual climb from easy warm-up to solid core tasks',
    descVn: 'Tăng dần độ khó từ cơ bản đến chuẩn bài kiểm tra'
  },
  {
    id: 'stretch',
    icon: '🔥',
    en: 'Stretch & Challenge',
    vn: 'Thử Thách & Bứt Phá',
    descEn: 'Checkpoint-style puzzles, "explain why" & bonus boss question',
    descVn: 'Câu hỏi tư duy kiểu Checkpoint, giải thích lập luận & câu thử thách'
  }
];

const SESSION_LENGTHS = [
  {
    id: '10min',
    en: '10 mins · Quick Boost',
    vn: '10 phút · Ôn nhanh'
  },
  {
    id: '20min',
    en: '20 mins · Standard',
    vn: '20 phút · Tiêu chuẩn'
  },
  {
    id: '35min',
    en: '30–40 mins · Deep Dive',
    vn: '30–40 phút · Chuyên sâu'
  }
];

const THEMES = [
  { id: 'none', icon: '🎓', en: 'Classic Cambridge', vn: 'Chuẩn Cambridge' },
  { id: 'football', icon: '⚽', en: 'Football & Sports', vn: 'Bóng đá & Thể thao' },
  { id: 'gaming', icon: '🕹️', en: 'Minecraft / Gaming', vn: 'Minecraft / Trò chơi' },
  { id: 'animals', icon: '🐼', en: 'Animals & Nature', vn: 'Động vật & Thiên nhiên' },
  { id: 'space', icon: '🚀', en: 'Space & Robots', vn: 'Vũ trụ & Robot' },
  { id: 'vietnam', icon: '🇻🇳', en: 'Everyday Vietnam Life', vn: 'Đời sống Việt Nam' },
  { id: 'food', icon: '🍜', en: 'Food & Cooking', vn: 'Ẩm thực & Nấu ăn' }
];

const SCAFFOLDS = [
  {
    id: 'worked_example',
    defaultOn: true,
    en: 'Step-by-step worked example first',
    vn: 'Có 1 bài ví dụ mẫu giải từng bước'
  },
  {
    id: 'word_bank',
    defaultOn: true,
    en: 'Key vocabulary / word bank box',
    vn: 'Khung từ vựng trọng tâm (Word Bank)'
  },
  {
    id: 'answer_key',
    defaultOn: true,
    en: 'Separate Answer Sheet (prints on its own page)',
    vn: 'Tờ Đáp Án tách riêng (in sang trang mới)'
  },
  {
    id: 'common_mistakes',
    defaultOn: true,
    en: '“Watch out!” common mistakes box',
    vn: 'Mục lưu ý lỗi học sinh hay mắc phải'
  },
  {
    id: 'sentence_starters',
    defaultOn: false,
    en: 'Sentence starters for written answers',
    vn: 'Khung câu gợi ý (Sentence Starters)'
  },
  {
    id: 'checkpoint_style',
    defaultOn: false,
    en: 'Include 1–2 Cambridge Checkpoint exam-style questions',
    vn: 'Thêm 1–2 câu hỏi theo định dạng thi Cambridge Checkpoint'
  }
];

const QUICK_PRESETS = [
  {
    id: 'preset-confidence',
    icon: '💛',
    en: '10-Min Confidence PDF Sheet',
    vn: 'Phiếu PDF 10 Phút Tăng Tự Tin',
    apply: {
      resourceType: 'worksheet',
      outputLang: 'en_child_bi_key',
      workingLevel: 'developing',
      challenge: 'confidence',
      sessionLength: '10min',
      scaffolds: ['worked_example', 'word_bank', 'answer_key', 'sentence_starters']
    }
  },
  {
    id: 'preset-revision',
    icon: '🗂️',
    en: 'Pre-Test Bilingual Revision PDF',
    vn: 'Tóm Tắt Song Ngữ PDF Trước Thi',
    apply: {
      resourceType: 'revision',
      outputLang: 'bi_support',
      workingLevel: 'secure',
      challenge: 'steady',
      sessionLength: '20min',
      scaffolds: ['worked_example', 'word_bank', 'answer_key', 'common_mistakes', 'checkpoint_style']
    }
  },
  {
    id: 'preset-portal',
    icon: '🌐',
    en: 'Bilingual Learning Portal + Audio',
    vn: 'Cổng Học Tập Song Ngữ + Phát Âm',
    apply: {
      resourceType: 'portal',
      outputLang: 'bi_support',
      workingLevel: 'secure',
      challenge: 'steady',
      sessionLength: '20min',
      scaffolds: ['worked_example', 'word_bank', 'common_mistakes']
    }
  },
  {
    id: 'preset-game',
    icon: '🎮',
    en: 'Weekend Interactive Mini-Game',
    vn: 'Trò Chơi Tương Tác Cuối Tuần',
    apply: {
      resourceType: 'webapp',
      outputLang: 'en_child_only',
      workingLevel: 'secure',
      challenge: 'steady',
      sessionLength: '20min',
      scaffolds: ['worked_example', 'word_bank']
    }
  },
  {
    id: 'preset-stretch',
    icon: '🚀',
    en: 'Checkpoint Stretch PDF Pack',
    vn: 'Phiếu PDF Nâng Cao Checkpoint',
    apply: {
      resourceType: 'worksheet',
      outputLang: 'en_child_bi_key',
      workingLevel: 'exceeding',
      challenge: 'stretch',
      sessionLength: '35min',
      scaffolds: ['answer_key', 'common_mistakes', 'checkpoint_style']
    }
  }
];
