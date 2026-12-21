export type ProductStatus = 'Live' | 'Beta' | 'Open Source' | 'Lab'

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  year: string
  status: ProductStatus
  category: string
  tech: string[]
  demoUrl: string
  repoUrl?: string
  accentColor: string
  icon: string
  highlights: string[]
  initialLikes: number
}

export interface SocialLink {
  id: 'facebook' | 'instagram' | 'tiktok' | 'github' | 'x' | 'email'
  label: string
  handle: string
  url: string
  color: string
}

export interface TimelineItem {
  period: string
  role: string
  place: string
  note: string
}

export interface RadioChannel {
  id: string
  freq: string
  name: string
  mood: string
  bpm: number
  chordProfile: 'saigon-rain' | 'hanoi-autumn' | 'midnight-crt'
}

export const PROFILE = {
  handle: 'thangnct',
  displayName: 'thangnct',
  fullName: 'Thắng Nguyễn',
  role: 'Creative Developer & Indie Maker',
  location: 'Hà Nội, Việt Nam',
  email: 'hello@thangnct.dev',
  bio: [
    'Mình là một lập trình viên thích kết hợp kỹ thuật phần mềm với cảm xúc thị giác. Thay vì làm những công cụ khô khan, mình thích tạo ra những sản phẩm nhỏ gọn, mượt mà và có một chút "hồn" riêng.',
    'Góc làm việc này là nơi mình lưu giữ những sản phẩm đã làm, những thử nghiệm công nghệ, và một chút không khí hoài niệm của phố xá Việt Nam những buổi chiều mưa.',
  ],
  philosophy:
    'Sản phẩm tốt là sản phẩm giải quyết đúng việc — sản phẩm đáng nhớ là sản phẩm khiến người dùng mỉm cười ngay từ lần bấm đầu tiên.',
  now: {
    status: 'Đang build sản phẩm mới bên ly cà phê phin',
    building: 'Góc làm việc Retro Web & bộ công cụ Creative Dev',
    listening: 'Lofi Hà Nội chiều mưa · 98.5 MHz',
    reading: 'Designing Data-Intensive Applications',
    updatedAt: 'Tháng 12, 2026',
  },
  skills: [
    { group: 'Frontend & Đồ họa', items: ['TypeScript', 'React', 'Vite', 'Canvas / WebGL', 'Tailwind CSS', 'Framer Motion'] },
    { group: 'Backend & Cloud', items: ['Firebase', 'Node.js', 'PostgreSQL', 'Edge Functions', 'Realtime DB'] },
    { group: 'Craft & Design', items: ['UI Interaction', 'Shader / GLSL', 'Sound Design', 'System Architecture'] },
  ],
  timeline: [
    {
      period: '2025 — Nay',
      role: 'Indie Maker & Creative Engineer',
      place: 'thangnct Studio',
      note: 'Tự thiết kế và phát triển các ứng dụng web tương tác, micro-SaaS và công cụ hỗ trợ sáng tạo.',
    },
    {
      period: '2023 — 2025',
      role: 'Senior Frontend / Full-stack Engineer',
      place: 'Product Tech Team',
      note: 'Xây dựng hệ thống web thời gian thực, tối ưu hiệu năng 60fps và thiết kế Design System.',
    },
    {
      period: '2021 — 2023',
      role: 'Software Engineer',
      place: 'Startup công nghệ',
      note: 'Bắt đầu hành trình làm sản phẩm từ con số 0, học cách đưa ý tưởng ra mắt người dùng thật.',
    },
  ] as TimelineItem[],
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'fb.com/thangnct',
    url: 'https://facebook.com/thangnct',
    color: '#1877F2',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@thangnct',
    url: 'https://instagram.com/thangnct',
    color: '#E4405F',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@thangnct',
    url: 'https://tiktok.com/@thangnct',
    color: '#25F4EE',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/thangnct',
    url: 'https://github.com/thangnct',
    color: '#E6EDF3',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@thangnct',
    url: 'https://x.com/thangnct',
    color: '#F5F5F5',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'hello@thangnct.dev',
    url: 'mailto:hello@thangnct.dev',
    color: '#F59E0B',
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'phin-focus',
    name: 'PhinFocus',
    tagline: 'Pomodoro & âm thanh phố xá Việt Nam giúp tập trung sâu',
    description:
      'Ứng dụng tập trung theo phương pháp Pomodoro kết hợp bộ trộn âm thanh môi trường đặc trưng Việt Nam: tiếng mưa rơi mái tôn, tiếng cà phê phin nhỏ giọt, tiếng quạt máy và lofi ấm áp.',
    year: '2026',
    status: 'Live',
    category: 'Productivity',
    tech: ['React', 'Web Audio API', 'Firebase', 'PWA'],
    demoUrl: 'https://phinfocus.thangnct.dev',
    repoUrl: 'https://github.com/thangnct/phinfocus',
    accentColor: '#f59e0b',
    icon: '☕',
    highlights: [
      'Bộ trộn âm thanh đa lớp chạy hoàn toàn trên Web Audio API',
      'Đồng bộ chuỗi ngày tập trung (streak) realtime qua Firebase',
      'Hỗ trợ offline 100% dưới dạng PWA siêu nhẹ',
    ],
    initialLikes: 142,
  },
  {
    id: 'lich-viet-mini',
    name: 'Lịch Việt Retro',
    tagline: 'Widget lịch âm dương & nhắc ngày lễ kiểu lịch bloc cổ điển',
    description:
      'Ứng dụng lịch âm dương tối giản lấy cảm hứng từ tờ lịch bloc đỏ truyền thống. Tính toán chính xác lịch âm Việt Nam, Can Chi, tiết khí và đồng bộ sự kiện cá nhân.',
    year: '2026',
    status: 'Open Source',
    category: 'Utility',
    tech: ['TypeScript', 'Tailwind CSS', 'Lunar Engine'],
    demoUrl: 'https://lichviet.thangnct.dev',
    repoUrl: 'https://github.com/thangnct/lich-viet-retro',
    accentColor: '#dc2626',
    icon: '📅',
    highlights: [
      'Thuật toán chuyển đổi Âm - Dương lịch thuần TypeScript không phụ thuộc thư viện nặng',
      'Hiệu ứng xé tờ lịch bằng vật lý lò xo mượt 60fps',
      'Cho phép nhúng thành widget lên Notion hoặc màn hình chờ',
    ],
    initialLikes: 98,
  },
  {
    id: 'pixel-shader-lab',
    name: 'Kính Vạn Hoa Lab',
    tagline: 'Trình soạn thảo GLSL Shader & hiệu ứng Pixel HD-2D trên trình duyệt',
    description:
      'Sân chơi đồ họa chạy trực tiếp bằng GPU cho phép thử nghiệm hiệu ứng CRT, ánh sáng hoàng hôn, hạt mưa và bộ lọc film 35mm rồi xuất ra code CSS/GLSL dùng ngay.',
    year: '2025',
    status: 'Lab',
    category: 'Creative Tech',
    tech: ['WebGL', 'GLSL', 'Canvas 2D', 'Vite'],
    demoUrl: 'https://shaderlab.thangnct.dev',
    repoUrl: 'https://github.com/thangnct/kinh-van-hoa-lab',
    accentColor: '#10b981',
    icon: '🎞️',
    highlights: [
      'Biên dịch shader realtime với báo lỗi từng dòng',
      '12 preset màu phim cổ điển lấy cảm hứng từ điện ảnh Đông Á',
      'Xuất nhanh thành React component chỉ với 1 click',
    ],
    initialLikes: 116,
  },
  {
    id: 'ghi-chu-ban-giay',
    name: 'Sổ Tay Bàn Giấy',
    tagline: 'Không gian ghi chú dạng canvas vô tận hỗ trợ đồng bộ nhiều người',
    description:
      'Công cụ ghi chú trực quan kiểu bảng ghim (corkboard) cho phép kéo thả thẻ ý tưởng, vẽ sơ đồ nhanh và cộng tác theo thời gian thực với con trỏ đa người dùng.',
    year: '2025',
    status: 'Beta',
    category: 'Workspace',
    tech: ['React', 'Firebase RTDB', 'Canvas', 'CRDT'],
    demoUrl: 'https://sotay.thangnct.dev',
    repoUrl: 'https://github.com/thangnct/so-tay-ban-giay',
    accentColor: '#38bdf8',
    icon: '📓',
    highlights: [
      'Pan & zoom vô tận 60fps với minimap thông minh',
      'Hiển thị con trỏ realtime qua Firebase Realtime Database',
      'Xuất toàn bộ bảng ý tưởng ra Markdown hoặc PNG sắc nét',
    ],
    initialLikes: 84,
  },
  {
    id: 'tram-radio-dem',
    name: 'Trạm Radio Đêm',
    tagline: 'Máy phát nhạc generative lofi không bao giờ lặp lại',
    description:
      'Thay vì phát file MP3 lặp đi lặp lại, Trạm Radio Đêm tự tổng hợp hòa âm piano điện, tiếng lạo xạo đĩa than và tiếng mưa theo thời tiết thực tế nơi bạn đang ngồi.',
    year: '2024',
    status: 'Live',
    category: 'Audio / Art',
    tech: ['Web Audio', 'TypeScript', 'Open-Meteo API'],
    demoUrl: 'https://radio.thangnct.dev',
    accentColor: '#a855f7',
    icon: '📻',
    highlights: [
      'Tự biến đổi giai điệu dựa trên giờ giấc và thời tiết thật',
      'Không cần tải file âm thanh lớn, khởi chạy tức thì',
      'Giao diện kim dò sóng FM có phản hồi rung nhẹ',
    ],
    initialLikes: 165,
  },
]

export const RADIO_CHANNELS: RadioChannel[] = [
  {
    id: 'hanoi-rain',
    freq: '98.5 MHz',
    name: 'Hà Nội Chiều Mưa',
    mood: 'Lofi ấm áp · Hòa âm chậm',
    bpm: 72,
    chordProfile: 'hanoi-autumn',
  },
  {
    id: 'saigon-night',
    freq: '101.2 MHz',
    name: 'Sài Gòn Hẻm Nhỏ',
    mood: 'Jazz nhẹ · Phin cà phê',
    bpm: 82,
    chordProfile: 'saigon-rain',
  },
  {
    id: 'crt-midnight',
    freq: '104.8 MHz',
    name: 'Đêm Code 2 Giờ Sáng',
    mood: 'Synth mềm · Tĩnh lặng',
    bpm: 66,
    chordProfile: 'midnight-crt',
  },
]

export const CALENDAR_QUOTES: string[] = [
  'Chậm lại một nhịp bên ly cà phê phin, ý tưởng hay thường đến khi ta không vội.',
  'Làm từng thứ nhỏ thật chỉn chu, rồi những điều lớn sẽ tự thành hình.',
  'Code tốt giải quyết bài toán; code có tâm mang lại cảm xúc.',
  'Mỗi ngày hoàn thiện thêm 1% — cuối năm nhìn lại là cả một hành trình.',
  'Ngoài trời có thể mưa, nhưng đèn bàn cứ bật lên là đủ ấm.',
  'Đừng đợi hoàn hảo mới ra mắt — hãy ra mắt rồi mài giũa mỗi ngày.',
  'Một góc bàn gọn gàng, một ly trà nóng, một ý tưởng đủ khiến tim đập nhanh.',
  'Sự tinh tế nằm ở những chi tiết nhỏ mà người dùng không nói ra nhưng cảm nhận được.',
]

export interface ShelfBook {
  id: string
  title: string
  author: string
  spineColor: string
  note: string
  status: 'Đã đọc' | 'Đang đọc' | 'Gối đầu giường'
}

export const SHELF_BOOKS: ShelfBook[] = [
  {
    id: 'ddia',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    spineColor: '#8f2920',
    note: 'Cuốn sách gối đầu giường về hệ thống phân tán, lưu trữ và tư duy kiến trúc phần mềm bền vững.',
    status: 'Đang đọc',
  },
  {
    id: 'design-everyday',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    spineColor: '#2c5947',
    note: 'Nhắc mình nhớ rằng một chiếc công tắc đèn hay núm vặn tốt là thứ nhìn vào biết dùng ngay không cần hướng dẫn.',
    status: 'Gối đầu giường',
  },
  {
    id: 'hanoi-36',
    title: 'Hà Nội băm sáu phố phường',
    author: 'Thạch Lam',
    spineColor: '#284673',
    note: 'Đọc những buổi chiều mưa để giữ lại chút nhịp chậm và hương vị Hà Nội cũ trong từng sản phẩm.',
    status: 'Đã đọc',
  },
  {
    id: 'creative-selection',
    title: 'Creative Selection',
    author: 'Ken Kocienda',
    spineColor: '#9c5a23',
    note: 'Câu chuyện làm prototype liên tục và tinh chỉnh từng mili-giây cảm giác tương tác.',
    status: 'Đã đọc',
  },
]

export interface FilmPhoto {
  id: string
  frameNo: string
  title: string
  caption: string
  filmStock: string
  dateStamp?: string
  imageUrl?: string
  palette: [string, string, string]
  scene: 'ho-guom' | 'tap-the' | 'pho-co' | 'ban-den'
}

export const FILM_PHOTOS: FilmPhoto[] = [
  {
    id: 'f1',
    frameNo: 'EXP 01A',
    title: 'Hồ Gươm sáng sương',
    caption: '6 giờ sáng quanh bờ hồ, mặt nước phẳng lặng trước khi phố bắt đầu đông.',
    filmStock: 'KODAK GOLD 200',
    palette: ['#d8c49e', '#8fa39b', '#3d4f49'],
    scene: 'ho-guom',
  },
  {
    id: 'f2',
    frameNo: 'EXP 07A',
    title: 'Khu tập thể chiều mưa',
    caption: 'Cầu thang cũ, dây phơi và ánh đèn vàng hắt ra từ ô cửa chớp xanh.',
    filmStock: 'FUJI SUPERIA 400',
    palette: ['#9ea9ad', '#5e6b70', '#2b3236'],
    scene: 'tap-the',
  },
  {
    id: 'f3',
    frameNo: 'EXP 14A',
    title: 'Mái ngói phố cổ hoàng hôn',
    caption: 'Nắng cuối ngày nhuộm cam cả dãy tường vôi và giàn hoa giấy.',
    filmStock: 'KODAK PORTRA 400',
    palette: ['#f2ba77', '#c96f55', '#4a2e2c'],
    scene: 'pho-co',
  },
  {
    id: 'f4',
    frameNo: 'EXP 22A',
    title: 'Góc bàn 2 giờ sáng',
    caption: 'Chỉ còn đèn chụp sắt xanh, chén trà ấm và tiếng đài nhỏ li ti.',
    filmStock: 'ILFORD HP5 400',
    palette: ['#cfc9bc', '#6e6a62', '#1f1e1b'],
    scene: 'ban-den',
  },
]

export interface NewspaperItem {
  id: string
  tag: string
  headline: string
  date: string
  body: string
}

export const NEWSPAPER_NOTES: NewspaperItem[] = [
  {
    id: 'n1',
    tag: 'TIN MỚI',
    headline: 'Góc làm việc tại nhà thêm máy tính CRT, quạt con cóc & mèo mướp',
    date: '21/12/2026',
    body: 'Khách ghé chơi nay vào thẳng bàn làm việc, có thể mở máy tính đời cũ, bật quạt Điện Cơ, vuốt ve mèo ngủ bên bậu cửa sổ và bật tắt đèn tuýp trần.',
  },
  {
    id: 'n2',
    tag: 'KHÍ TƯỢNG',
    headline: 'Nối trạm thời tiết trực tiếp Hà Nội & TP. Hồ Chí Minh',
    date: '21/12/2026',
    body: 'Khung cửa sổ tự đổi sáng – chiều – mưa – đêm theo giờ thật, kèm dự báo nhiệt độ cao/thấp nhất và 5 ngày tới.',
  },
  {
    id: 'n3',
    tag: 'KỸ THUẬT',
    headline: 'Tối ưu đồ họa nhẹ mượt cho điện thoại',
    date: '21/12/2026',
    body: 'Tự động giảm tải bộ lọc nặng trên màn hình cảm ứng để kéo vuốt ngang mượt mà, giữ trọn chất màu hoài cổ.',
  },
]

export const CAT_LINES: string[] = [
  '🐱 Mướp: “Meo~ Đừng tắt đèn bàn nhé, chỗ này đang ấm lắm...”',
  '🐱 Mướp dụi đầu vào tay bạn rồi lại cuộn tròn ngủ tiếp.',
  '🐱 Mướp kêu rừ rừ khe khẽ bên chậu cây trên bậu cửa sổ.',
  '🐱 Mướp hé mắt nhìn ra cây bàng ngoài sân: “Hôm nay trời đẹp đấy!”',
]
