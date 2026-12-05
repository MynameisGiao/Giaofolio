import type { ImageMetadata } from 'astro';

import citadelCover from '../assets/citadel/formation-1.jpg';
import citadelF2 from '../assets/citadel/formation-2.jpg';
import citadelF3 from '../assets/citadel/formation-3.jpg';
import citadelF4 from '../assets/citadel/formation-4.jpg';
import citadelF5 from '../assets/citadel/formation-5.jpg';
import citadelBattle from '../assets/citadel/battle-editor.jpg';
import citadelS1 from '../assets/citadel/screen-1.jpg';
import citadelS2 from '../assets/citadel/screen-2.jpg';
import citadelS3 from '../assets/citadel/screen-3.jpg';
import citadelS4 from '../assets/citadel/screen-4.jpg';
import shootS1 from '../assets/shooting/screen-1.jpg';
import shootS2 from '../assets/shooting/screen-2.jpg';
import shootS3 from '../assets/shooting/screen-3.jpg';
import shootS4 from '../assets/shooting/screen-4.jpg';
import ncRoom from '../assets/nightmare/gameplay-room.jpg';
import ncBeforeAfter from '../assets/nightmare/before-after.jpg';
import ncMinigames from '../assets/nightmare/minigames.jpg';
import ncKeyArt from '../assets/nightmare/key-art.jpg';
import ncStory from '../assets/nightmare/story.jpg';
import ncBanner from '../assets/nightmare/banner-16x10.jpg';
import gmS1 from '../assets/goodsmatch/screen-1.jpg';
import gmIcon from '../assets/goodsmatch/icon.png';
import ppIntro from '../assets/tools/planner-intro.jpg';
import ppOverview from '../assets/tools/planner-overview.jpg';
import ppFeatures from '../assets/tools/planner-features.jpg';
import ppQa from '../assets/tools/planner-qa.jpg';
import peMain from '../assets/tools/prompt-enhancer.jpg';
import peInput from '../assets/tools/prompt-enhancer-input.jpg';
import peTextResult from '../assets/tools/pe-text-result.jpg';
import peImageResult from '../assets/tools/pe-image-result.jpg';
import midiSelector from '../assets/tools/midi-track-selector.png';
import midiBytes from '../assets/tools/midi-bytes-converter.png';

export type Lang = 'en' | 'vi';
export type T = { en: string; vi: string };
export const tr = (v: T | string, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

export const LINKS = {
  email: '2004phuonggiao@gmail.com',
  phone: '0869 070 465',
  phoneHref: 'tel:0869070465',
  linkedin: 'https://www.linkedin.com/in/duong-phuong-giao-077225253/',
  github: 'https://github.com/MynameisGiao',
  itch: 'https://mynameisgiao.itch.io',
};

export const UI = {
  nav: { about: { en: 'About', vi: 'Giới thiệu' }, experience: { en: 'Experience', vi: 'Kinh nghiệm' }, projects: { en: 'Projects', vi: 'Dự án' }, tools: { en: 'Tools', vi: 'Công cụ' }, talk: { en: "Let's talk", vi: 'Liên hệ' }, menu: { en: 'Menu', vi: 'Menu' } },
  hello: { en: "Hi! I'm Giao", vi: 'Xin chào, mình là Giao' },
  heroTitleA: { en: 'Game', vi: 'Game' },
  heroTitleB: { en: 'Developer', vi: 'Developer' },
  heroTitleC: { en: '', vi: '' },
  heroSub: {
    en: 'I make mobile games, playable ads, UA creatives and the tools that help teams produce faster.',
    vi: 'Mình làm game mobile, playable ads, UA creatives và những công cụ giúp team sản xuất nhanh hơn.',
  },
  explore: { en: 'Explore my work', vi: 'Xem dự án' },
  aboutMe: { en: 'About me', vi: 'Về mình' },
  pickCard: { en: 'Pick a card!', vi: 'Chọn một thẻ nhé!' },
  aboutTitle: { en: 'About me', vi: 'Về mình' },
  about: {
    en: "I'm Giao, a Game Developer working mainly in Unity and C# for mobile. I build playable ads and UA creatives — turning concepts into interactive scenes and tuning game feel through fast iterations — as well as complete mobile games, from core systems to release. I enjoy spotting the steps a team keeps repeating and turning them into tools that make production faster and more consistent.",
    vi: 'Mình là Giao, Game Developer làm việc chủ yếu với Unity và C# trên nền tảng mobile. Mình làm playable ads và UA creatives — biến concept thành scene tương tác, tinh chỉnh cảm giác chơi qua nhiều vòng lặp nhanh — và cả game mobile hoàn chỉnh, từ hệ thống core đến lúc phát hành. Mình thích nhìn ra những bước team hay phải lặp lại và biến chúng thành công cụ, giúp việc sản xuất nhanh và ổn định hơn.',
  },
  experienceTitle: { en: 'Experience', vi: 'Kinh nghiệm' },
  now: { en: 'NOW', vi: 'HIỆN TẠI' },
  headlines: { en: 'Headline games', vi: 'Game đã làm' },
  workTitle: { en: 'Selected work', vi: 'Dự án nổi bật' },
  featured: { en: 'Featured · Graduation thesis 2026', vi: 'Nổi bật · Khóa luận tốt nghiệp 2026' },
  readCase: { en: 'Read the case study', vi: 'Xem chi tiết' },
  afterWave: { en: 'After every wave', vi: 'Sau mỗi wave' },
  toolsTitle: { en: 'Tools I built', vi: 'Công cụ mình làm' },
  toolsSub: { en: 'Small helpers that make production faster.', vi: 'Những công cụ nhỏ giúp sản xuất nhanh hơn.' },
  stack: { en: 'Tech stack', vi: 'Công nghệ' },
  contactTitle: { en: "Let's make something playable", vi: 'Cùng làm gì đó chơi được nhé' },
  contactSub: { en: 'Open to playable, creative and gameplay roles.', vi: 'Sẵn sàng cho các vị trí playable, creative và gameplay.' },
  back: { en: 'Back to home', vi: 'Về trang chủ' },
  role: { en: 'Role', vi: 'Vai trò' },
  engine: { en: 'Engine', vi: 'Engine' },
  duration: { en: 'Timeline', vi: 'Thời gian' },
  builtWith: { en: 'Built with', vi: 'Công nghệ' },
  overview: { en: 'Overview', vi: 'Tổng quan' },
  gameplay: { en: 'Gameplay features', vi: 'Gameplay' },
  tech: { en: 'Technical highlights', vi: 'Điểm kỹ thuật' },
  gallery: { en: 'Gallery', vi: 'Hình ảnh' },
  credits: { en: 'Asset credits', vi: 'Asset sử dụng' },
  workflow: { en: 'How it works', vi: 'Cách hoạt động' },
  features: { en: 'Key features', vi: 'Tính năng chính' },
  more: { en: 'More projects', vi: 'Dự án khác' },
  notFound: { en: "Oops — this level doesn't exist.", vi: 'Ối — màn này không tồn tại.' },
  notFoundSub: { en: 'Bip dropped the controller. Let\'s head back.', vi: 'Bíp làm rơi tay cầm rồi. Mình quay lại nhé.' },
  loading: { en: 'Loading…', vi: 'Đang tải…' },
  skip: { en: 'Skip to content', vi: 'Bỏ qua tới nội dung' },
  switchLang: { en: 'Tiếng Việt', vi: 'English' },
};

export const EXPERIENCE = [
  {
    company: 'Supercent Vietnam',
    current: true,
    time: { en: '04/2026 — Present', vi: '04/2026 — Hiện tại' },
    title: { en: 'Game Developer (Playable Developer)', vi: 'Game Developer (Playable Developer)' },
    desc: {
      en: 'Build playable ads and ad creatives — scenario-driven Unity scenes set up from a concept and script, with hooks, effects and multiple variants that become the source for UA videos.',
      vi: 'Làm playable ads và creative — dựng scene Unity theo concept và kịch bản, với hook, hiệu ứng và nhiều biến thể kịch bản, dùng làm nguồn quay video chạy UA.',
    },
    games: ['Pizza Ready', 'XP Hero', 'Snake Clash!', 'Bulldozer Master', 'Arrow Fever: Tap Out Puzzle'],
    tone: 'orange',
  },
  {
    company: 'Uplive (Amanotes)',
    current: false,
    time: { en: '04/2025 — 01/2026', vi: '04/2025 — 01/2026' },
    title: { en: 'Game Developer (Playable Developer)', vi: 'Game Developer (Playable Developer)' },
    desc: {
      en: 'High-volume playables in Unity and Luna Playworks with music- and rhythm-based mechanics, including MIDI-driven timing. Worked closely with artists, tuned game feel through fast iteration, and built reusable tools to speed up production.',
      vi: 'Làm số lượng lớn playable bằng Unity và Luna Playworks với cơ chế theo nhạc và nhịp điệu, gồm timing chạy bằng MIDI. Phối hợp chặt với artist, tinh chỉnh cảm giác chơi qua nhiều vòng lặp nhanh, và tự xây dựng công cụ dùng chung để tăng tốc sản xuất.',
    },
    games: ['KPOP Piano Beat', 'Piano 7: Tiles Music Games', 'Tiles Hop: EDM Rush'],
    tone: 'blue',
  },
  {
    company: 'Mopa Games',
    current: false,
    time: { en: '05/2024 — 01/2025', vi: '05/2024 — 01/2025' },
    title: { en: 'Game Developer (Partner)', vi: 'Game Developer (Partner)' },
    desc: {
      en: 'Developed a mobile puzzle game end to end — from core systems and gameplay to publishing — with support from a mentor.',
      vi: 'Phát triển trọn vẹn một game puzzle mobile — từ hệ thống core, gameplay đến publish — với sự hỗ trợ của mentor.',
    },
    games: ['Goods Match: Sort n Ship'],
    tone: 'purple',
  },
];

export type Link = { label: T; href: string; primary?: boolean; download?: boolean };
export type Project = {
  slug: string;
  kind: 'game' | 'tool';
  title: string;
  category: T;
  short: T;
  cover?: ImageMetadata;
  coverAlt: T;
  tone: 'orange' | 'blue' | 'purple';
  meta: { label: T; value: T | string }[];
  links: Link[];
  overview: T;
  lists: { title: T; items: T[] }[];
  steps?: { title: T; text: T }[];
  gallery: { img: ImageMetadata; alt: T }[];
  credits?: string[];
  note?: T;
  intro?: string;
  video?: { src: string; poster: string; caption: T };
};

export const PROJECTS: Project[] = [
  {
    slug: 'citadel-defense',
    kind: 'game',
    title: 'Citadel Defense',
    category: { en: 'Mobile Game · Tower Defense', vi: 'Game Mobile · Tower Defense' },
    short: { en: 'Card-based tower defense · Solo', vi: 'Tower defense thẻ bài · Tự phát triển' },
    cover: citadelCover,
    coverAlt: { en: 'Citadel Defense hero cards formation', vi: 'Đội hình thẻ anh hùng trong Citadel Defense' },
    tone: 'orange',
    meta: [
      { label: UI.role, value: { en: 'Solo developer — design, code, playtest', vi: 'Tự phát triển toàn bộ — thiết kế, lập trình, playtest' } },
      { label: UI.engine, value: 'Unity · C#' },
      { label: UI.duration, value: { en: 'Mar – Apr 2024', vi: '03 – 04/2024' } },
    ],
    links: [
      { label: { en: 'Play on itch.io', vi: 'Chơi trên itch.io' }, href: 'https://mynameisgiao.itch.io/citadeldefense', primary: true },
      { label: { en: 'Source code', vi: 'Mã nguồn' }, href: 'https://github.com/MynameisGiao/DropCardGame' },
    ],
    overview: {
      en: 'A card-based tower defense game inspired by Plants vs. Zombies: players deploy hero cards to defend their base against waves of enemies. It later became the testbed for my graduation thesis.',
      vi: 'Game tower defense dạng thẻ bài lấy cảm hứng từ Plants vs. Zombies: người chơi thả thẻ anh hùng để bảo vệ căn cứ trước các đợt quân địch. Sau này game trở thành môi trường thử nghiệm cho khóa luận tốt nghiệp của mình.',
    },
    lists: [
      { title: UI.gameplay, items: [
        { en: 'Drag-and-drop card deployment', vi: 'Kéo thả thẻ để triệu hồi unit' },
        { en: 'Gold & gem economy to buy and upgrade heroes', vi: 'Kinh tế vàng và gem để mua, nâng cấp anh hùng' },
        { en: 'Hero types with unique skills and progression', vi: 'Nhiều loại anh hùng với kỹ năng và đường nâng cấp riêng' },
        { en: 'Difficulty that rises wave by wave', vi: 'Độ khó tăng dần theo từng wave' },
      ] },
      { title: UI.tech, items: [
        { en: 'Card-based unit deployment system', vi: 'Hệ thống triệu hồi unit bằng thẻ' },
        { en: 'Upgrade & stat scaling per hero level', vi: 'Nâng cấp và scale chỉ số theo cấp anh hùng' },
        { en: 'Modular hero and enemy architecture (FSM + NavMesh)', vi: 'Kiến trúc hero/enemy dạng module (FSM + NavMesh)' },
      ] },
    ],
    gallery: [
      { img: citadelBattle, alt: { en: 'Battle in the Unity editor with the card bar', vi: 'Trận đấu trong Unity editor với thanh thẻ bài' } },
      { img: citadelF2, alt: { en: 'Hero formation', vi: 'Đội hình anh hùng' } },
      { img: citadelF5, alt: { en: 'Hero formation', vi: 'Đội hình anh hùng' } },
      { img: citadelS1, alt: { en: 'Gameplay screen', vi: 'Màn hình gameplay' } },
      { img: citadelS3, alt: { en: 'Gameplay screen', vi: 'Màn hình gameplay' } },
      { img: citadelS4, alt: { en: 'Gameplay screen', vi: 'Màn hình gameplay' } },
    ],
    credits: ['Modular RPG Heroes PolyArt', 'Toony Tiny RTS Set', 'Polygon Knights', 'All Sky Free', 'GUI Pro – Fantasy RPG'],
  },
  {
    slug: 'nightmare-clean',
    kind: 'game',
    title: 'Nightmare Clean',
    category: { en: 'Mobile Game · Casual 3D', vi: 'Game Mobile · Casual 3D' },
    short: { en: 'Game jam · Team of 5 · Developer', vi: 'Game jam · Team 5 người · Developer' },
    video: {
      src: '/videos/nightmare-clean.mp4',
      poster: '/videos/nightmare-clean-poster.jpg',
      caption: { en: 'Gameplay walkthrough', vi: 'Video gameplay' },
    },
    cover: ncBanner,
    coverAlt: { en: 'Nightmare Clean banner: the little character runs from the nightmare', vi: 'Banner Nightmare Clean: nhân vật nhỏ chạy trốn cơn ác mộng' },
    tone: 'purple',
    meta: [
      { label: UI.role, value: { en: 'Game developer in a team of 5 (Girls Got Game)', vi: 'Game developer trong team 5 người (Girls Got Game)' } },
      { label: UI.engine, value: 'Unity 6 · C#' },
      { label: { en: 'Event', vi: 'Sự kiện' }, value: { en: 'Game jam', vi: 'Game jam' } },
    ],
    links: [],
    overview: {
      en: 'A casual 3D mobile game made for a game jam with the team Girls Got Game. A little character is kept awake by nightmares: players spot odd objects in the bedroom, finish quick mini-games to lower the nightmare meter, and help them finally sleep. It keeps the familiar clean-up and room-restoration loop of decor and makeover games, but turns it into a playful light-horror world with ASMR touches. I handled the game development.',
      vi: 'Game mobile 3D thể loại casual, làm trong một cuộc thi game jam cùng team Girls Got Game. Nhân vật nhỏ bị ác mộng làm mất ngủ: người chơi tìm những đồ vật bất thường trong phòng, hoàn thành các minigame ngắn để hạ thanh ác mộng và giúp nhân vật ngủ ngon. Game giữ vòng lặp dọn dẹp, khôi phục căn phòng quen thuộc của dòng game decor/makeover, nhưng đổi sang thế giới kinh dị nhẹ nhàng, vui nhộn kèm chút ASMR. Mình phụ trách phần phát triển game.',
    },
    steps: [
      { title: { en: 'Find a clue', vi: 'Tìm manh mối' }, text: { en: 'Tap an unusual object in the room', vi: 'Chạm vào đồ vật bất thường trong phòng' } },
      { title: { en: 'Play the mini-game', vi: 'Chơi minigame' }, text: { en: 'Swipe, drag, sort, colour or stitch', vi: 'Vuốt, kéo, sắp xếp, tô màu hoặc khâu' } },
      { title: { en: 'Clear the nightmare', vi: 'Xua tan ác mộng' }, text: { en: 'Finish each task to lower the meter', vi: 'Hoàn thành từng việc để hạ thanh ác mộng' } },
    ],
    lists: [
      { title: { en: 'What I built', vi: 'Phần mình xây dựng' }, items: [
        { en: 'A reusable interaction system — Tap, Swipe, Drag and camera Focus — where each object triggers small response components (animation, SFX, VFX, snap, start a mini-game…)', vi: 'Hệ thống tương tác tái sử dụng — Tap, Swipe, Drag và Focus camera — mỗi đồ vật kích hoạt các response nhỏ (animation, âm thanh, VFX, snap, mở minigame…)' },
        { en: 'A mini-game framework built on an interface, with one controller managing every mini-game’s lifecycle', vi: 'Framework minigame dùng interface, một controller quản lý vòng đời của mọi minigame' },
        { en: 'Four mini-games with different mechanics: drawing (stitching the teddy), image reveal, colour selection and a cube puzzle', vi: '4 minigame với cơ chế khác nhau: vẽ (khâu gấu bông), hé lộ hình ảnh, chọn màu và giải đố khối lập phương' },
        { en: 'Event-driven gameplay progress: objectives, the nightmare meter and win conditions', vi: 'Quản lý tiến trình gameplay theo hướng event-driven: objective, thanh ác mộng và điều kiện chiến thắng' },
      ] },
      { title: UI.tech, items: [
        { en: 'UI, contextual hints and tutorial hand, feedback animations and the win sequence', vi: 'UI, gợi ý theo ngữ cảnh và bàn tay hướng dẫn, animation phản hồi và chuỗi hiệu ứng chiến thắng' },
        { en: 'Sound and visual effects wired into gameplay feedback', vi: 'Tích hợp âm thanh và hiệu ứng hình ảnh vào phản hồi gameplay' },
        { en: 'Mobile-ready: touch input handling and UI that adapts to phone screens', vi: 'Sẵn sàng cho mobile: xử lý touch input và UI thích ứng màn hình điện thoại' },
      ] },
    ],
    gallery: [
      { img: ncRoom, alt: { en: 'Gameplay: a haunted bedroom with a tap hint on the window', vi: 'Gameplay: căn phòng bị ác mộng ám, có gợi ý chạm vào cửa sổ' } },
      { img: ncBeforeAfter, alt: { en: 'Before and after: the nightmare room restored', vi: 'Trước và sau: căn phòng ác mộng được dọn sạch' } },
      { img: ncMinigames, alt: { en: 'Mini-games: stitching the teddy, crayon drawing, nail colours', vi: 'Các minigame: khâu gấu bông, vẽ sáp màu, sơn móng' } },
      { img: ncKeyArt, alt: { en: 'Key art', vi: 'Key art' } },
      { img: ncStory, alt: { en: 'Story art: the nightmare at the bedside', vi: 'Hình cốt truyện: ác mộng bên giường ngủ' } },
    ],
    note: { en: 'A team project: art and branding by my teammates; I was the developer.', vi: 'Dự án làm theo team: hình ảnh và branding do các bạn trong team thực hiện, mình là developer.' },
  },
  {
    slug: 'goods-match',
    kind: 'game',
    title: 'Goods Match: Sort n Ship',
    category: { en: 'Mobile Game · Puzzle', vi: 'Game Mobile · Puzzle' },
    short: { en: 'Shipped puzzle game · Mopa Games', vi: 'Game puzzle đã phát hành · Mopa Games' },
    cover: gmS1,
    coverAlt: { en: 'Goods Match: Sort n Ship store art', vi: 'Hình store của Goods Match: Sort n Ship' },
    tone: 'blue',
    meta: [
      { label: UI.role, value: { en: 'Partner developer — full development', vi: 'Partner developer — phát triển toàn bộ' } },
      { label: UI.engine, value: 'Unity · C#' },
      { label: UI.duration, value: { en: 'May 2024 – Jan 2025', vi: '05/2024 – 01/2025' } },
    ],
    links: [],
    overview: {
      en: 'My first shipped game, built as a partner developer with Mopa Games: a casual sort-and-match puzzle released on Google Play. I handled the development from core systems and gameplay through to publishing, with support from a mentor.',
      vi: 'Game đầu tiên mình phát hành, làm với vai trò partner developer cùng Mopa Games: một game puzzle sắp xếp và ghép đồ trên Google Play. Mình đảm nhận phần phát triển từ hệ thống core, gameplay đến publish, có mentor hỗ trợ.',
    },
    lists: [
      { title: { en: 'What I did', vi: 'Mình đã làm' }, items: [
        { en: 'Core systems and puzzle gameplay', vi: 'Hệ thống core và gameplay puzzle' },
        { en: 'Game feel and UX polish through iteration', vi: 'Trau chuốt cảm giác chơi và UX qua nhiều vòng lặp' },
        { en: 'Build and publishing to Google Play', vi: 'Build và publish lên Google Play' },
        { en: 'Updates within the publishing pipeline', vi: 'Cập nhật bản phát hành theo quy trình' },
      ] },
    ],
    gallery: [],
    note: { en: 'The game has since been retired from Google Play — the image shows its store page while it was live.', vi: 'Game hiện đã ngừng phát hành trên Google Play — hình là trang store khi game còn hoạt động.' },
  },
  {
    slug: 'shooting-game',
    kind: 'game',
    title: 'Shooting Game',
    category: { en: 'Mobile Game · FPS', vi: 'Game Mobile · FPS' },
    short: { en: 'First-person shooter · My first game', vi: 'Bắn súng góc nhìn thứ nhất · Game đầu tay' },
    cover: shootS1,
    coverAlt: { en: 'Shooting Game first-person view', vi: 'Góc nhìn thứ nhất trong Shooting Game' },
    tone: 'purple',
    meta: [
      { label: UI.role, value: { en: 'Solo developer — design, code, playtest', vi: 'Tự phát triển toàn bộ — thiết kế, lập trình, playtest' } },
      { label: UI.engine, value: 'Unity · C#' },
      { label: UI.duration, value: { en: 'Nov 2023 – Feb 2024', vi: '11/2023 – 02/2024' } },
    ],
    links: [
      { label: { en: 'Play on itch.io', vi: 'Chơi trên itch.io' }, href: 'https://mynameisgiao.itch.io/shooting', primary: true },
      { label: { en: 'Source code', vi: 'Mã nguồn' }, href: 'https://github.com/MynameisGiao/FPS_Game' },
    ],
    overview: {
      en: 'My first game: a first-person shooter with three playable levels, where players equip different weapons and fight through combat-focused stages.',
      vi: 'Game đầu tay của mình: bắn súng góc nhìn thứ nhất với ba màn chơi, người chơi trang bị nhiều loại vũ khí và vượt qua các màn chiến đấu.',
    },
    lists: [
      { title: UI.gameplay, items: [
        { en: 'First-person shooter controls', vi: 'Điều khiển bắn súng góc nhìn thứ nhất' },
        { en: 'Weapon equip and switching', vi: 'Trang bị và đổi vũ khí' },
        { en: 'Three distinct levels', vi: 'Ba màn chơi khác nhau' },
        { en: 'Enemy AI with basic combat behaviours', vi: 'AI kẻ địch với hành vi chiến đấu cơ bản' },
      ] },
      { title: UI.tech, items: [
        { en: 'FPS controller and shooting mechanics', vi: 'FPS controller và cơ chế bắn' },
        { en: 'Weapon system architecture', vi: 'Kiến trúc hệ thống vũ khí' },
        { en: 'Level-based game flow and progression', vi: 'Luồng game và tiến trình theo màn' },
      ] },
    ],
    gallery: [
      { img: shootS2, alt: { en: 'Gameplay screen', vi: 'Màn hình gameplay' } },
      { img: shootS3, alt: { en: 'Gameplay screen', vi: 'Màn hình gameplay' } },
      { img: shootS4, alt: { en: 'Gameplay screen', vi: 'Màn hình gameplay' } },
    ],
    credits: ['Polygon Battle Royale', 'All Sky Free', 'Toon Soldier', 'Toon Zombie', 'FPS Lowpoly Gun Pack', 'Modern Shooting UI Pack'],
  },
  {
    slug: 'production-planner',
    kind: 'tool',
    title: 'Production Planner',
    category: { en: 'AI Tool', vi: 'Công cụ AI' },
    short: { en: 'From creative brief to QA-ready iteration', vi: 'Từ creative brief tới vòng QA rõ ràng' },
    cover: ppOverview,
    coverAlt: { en: 'Production Planner project overview', vi: 'Màn hình tổng quan dự án trong Production Planner' },
    tone: 'blue',
    meta: [
      { label: UI.role, value: { en: 'Solo — design & build', vi: 'Tự thiết kế & phát triển' } },
      { label: UI.builtWith, value: { en: 'Web app · Node.js local bridge · Codex', vi: 'Web app · Node.js local bridge · Codex' } },
      { label: { en: 'Runs', vi: 'Chạy' }, value: { en: 'On your computer', vi: 'Trên máy của bạn' } },
    ],
    links: [
      { label: { en: 'Try the demo', vi: 'Dùng thử bản demo' }, href: '/production-planner/app/', primary: true },
      { label: { en: 'Download source (.zip · 0.9 MB)', vi: 'Tải mã nguồn (.zip · 0,9 MB)' }, href: '/downloads/ProductionPlanner.zip', download: true },
    ],
    overview: {
      en: 'An AI-powered production workspace for playable ads. It turns a creative brief into a feature plan with dependencies, then reads each QA round against everything the project already knows and writes a structured Fix Brief per issue. Nothing is applied automatically — people accept, edit or reject every suggestion.',
      vi: 'Workspace sản xuất playable ads có AI hỗ trợ. Công cụ biến creative brief thành danh sách tính năng và quan hệ phụ thuộc, rồi đọc từng vòng QA dựa trên toàn bộ thông tin dự án để viết Fix Brief cho mỗi lỗi. Không có gì được áp dụng tự động — con người duyệt, sửa hoặc từ chối mọi đề xuất.',
    },
    steps: [
      { title: { en: 'Brief', vi: 'Brief' }, text: { en: 'Paste a brief or import a PDF / PPTX', vi: 'Dán brief hoặc import PDF / PPTX' } },
      { title: { en: 'Features', vi: 'Tính năng' }, text: { en: 'AI proposes features and dependencies', vi: 'AI đề xuất tính năng và phụ thuộc' } },
      { title: { en: 'QA round', vi: 'Vòng QA' }, text: { en: 'Paste QA feedback as-is', vi: 'Dán nguyên phản hồi QA' } },
      { title: { en: 'Fix Briefs', vi: 'Fix Brief' }, text: { en: 'Investigate · Fix · Verify per issue', vi: 'Kiểm tra · Sửa · Xác nhận cho từng lỗi' } },
    ],
    lists: [
      { title: UI.features, items: [
        { en: 'Creative brief analysis into overview, core gameplay and open questions', vi: 'Phân tích brief thành tổng quan, core gameplay và câu hỏi mở' },
        { en: 'Dependency map between features', vi: 'Bản đồ phụ thuộc giữa các tính năng' },
        { en: 'QA analysis with severity and impacted features', vi: 'Phân tích QA kèm mức độ và tính năng bị ảnh hưởng' },
        { en: 'Cross-round links: regression, recurrence, follow-up', vi: 'Liên kết giữa các vòng: regression, lặp lại, follow-up' },
        { en: 'Certainty levels on every statement', vi: 'Mức độ chắc chắn cho từng nhận định' },
        { en: 'Human review — nothing changes until you click Apply', vi: 'Con người duyệt — chỉ thay đổi khi bấm Apply' },
      ] },
    ],
    gallery: [
      { img: ppFeatures, alt: { en: 'Features view with dependency graph', vi: 'Màn Features với sơ đồ phụ thuộc' } },
      { img: ppQa, alt: { en: 'QA analysis view', vi: 'Màn phân tích QA' } },
      { img: ppIntro, alt: { en: 'Service introduction page', vi: 'Trang giới thiệu dịch vụ' } },
    ],
    note: { en: 'Screens show the built-in demo project with sample data.', vi: 'Hình chụp từ project demo có sẵn, dùng dữ liệu mẫu.' },
    intro: '/production-planner/',
  },
  {
    slug: 'midi-parser',
    kind: 'tool',
    title: 'Unity MIDI Parser',
    category: { en: 'Unity Tool', vi: 'Công cụ Unity' },
    short: { en: '.mid files → gameplay-ready note data', vi: 'File .mid → dữ liệu note cho gameplay' },
    cover: midiSelector,
    coverAlt: { en: 'MIDI Track Selector editor window: config, parsed tracks and note details', vi: 'Cửa sổ MIDI Track Selector: config, danh sách track và chi tiết note' },
    tone: 'orange',
    meta: [
      { label: UI.role, value: { en: 'Personal initiative — design & build', vi: 'Sáng kiến cá nhân — tự đề xuất & phát triển' } },
      { label: UI.builtWith, value: 'Unity · C# · DryWetMIDI' },
      { label: { en: 'Used for', vi: 'Dùng cho' }, value: { en: 'Music-based playables & games', vi: 'Playable & game theo nhạc' } },
    ],
    links: [
      { label: { en: 'Download .unitypackage (0.3 MB)', vi: 'Tải .unitypackage (0,3 MB)' }, href: '/downloads/MidiParserTool.unitypackage', download: true, primary: true },
    ],
    overview: {
      en: 'At Uplive, every new music game meant rebuilding the system that turns MIDI into gameplay data. I noticed those rebuilds shared a common core and very similar output parameters, so I proposed and built MIDI Parser on my own: a reusable Unity package that reads .mid files into structured note data — pitch, timing, duration and velocity per track, plus tempo changes. It is designed to be shared: each game’s developer picks the tracks and the output their game needs.',
      vi: 'Ở Uplive, mỗi game nhạc mới lại phải dựng lại hệ thống chuyển MIDI thành dữ liệu gameplay. Mình nhận thấy các lần dựng lại đều có phần lõi chung và thông số output khá giống nhau, nên tự đề xuất và xây dựng MIDI Parser: một package Unity dùng lại được, đọc file .mid thành dữ liệu note có cấu trúc — cao độ, thời điểm, độ dài, velocity theo từng track, cùng các thay đổi tempo. Tool được thiết kế để dùng chung: dev của từng game tự chọn track và kiểu output mà game mình cần.',
    },
    steps: [
      { title: { en: 'Configure', vi: 'Cấu hình' }, text: { en: 'Pick tracks by exact name or regex in a ScriptableObject', vi: 'Chọn track theo tên chính xác hoặc regex trong một ScriptableObject' } },
      { title: { en: 'Load & parse', vi: 'Mở & phân tích' }, text: { en: 'Tools → MIDI Track Selector, browse a .mid file', vi: 'Tools → MIDI Track Selector, chọn file .mid' } },
      { title: { en: 'Inspect', vi: 'Kiểm tra' }, text: { en: 'Toggle tracks, read every note per track', vi: 'Bật/tắt track, xem từng note theo track' } },
      { title: { en: 'Export', vi: 'Xuất' }, text: { en: 'Copy / save JSON, or convert to .bytes for runtime', vi: 'Copy / lưu JSON, hoặc chuyển sang .bytes cho runtime' } },
    ],
    lists: [
      { title: UI.features, items: [
        { en: 'Parsing powered by DryWetMIDI, with real-time seconds from the tempo map', vi: 'Phân tích bằng DryWetMIDI, quy đổi ra giây theo tempo map' },
        { en: 'Track filter by exact names and regex patterns (MidiParserConfig)', vi: 'Lọc track theo tên chính xác và regex (MidiParserConfig)' },
        { en: 'Per note: pitch (e.g. C4), note number, start / end / duration, velocity, channel, track', vi: 'Mỗi note: cao độ (vd. C4), note number, bắt đầu / kết thúc / độ dài, velocity, channel, track' },
        { en: 'Tempo changes (BPM + time) and ticks per quarter note', vi: 'Các lần đổi tempo (BPM + thời điểm) và ticks per quarter note' },
      ] },
      { title: { en: 'Runtime', vi: 'Runtime' }, items: [
        { en: 'Load from StreamingAssets (Android-safe via UnityWebRequest)', vi: 'Đọc từ StreamingAssets (an toàn trên Android qua UnityWebRequest)' },
        { en: 'Download and parse from a URL', vi: 'Tải và phân tích từ URL' },
        { en: 'Parse a TextAsset or raw bytes', vi: 'Phân tích từ TextAsset hoặc byte thô' },
        { en: 'Sample scene with test scripts for each source', vi: 'Scene mẫu có script test cho từng nguồn' },
      ] },
    ],
    gallery: [{ img: midiBytes, alt: { en: 'MIDI to Bytes converter window', vi: 'Cửa sổ chuyển MIDI sang Bytes' } }],
    note: { en: 'Editor windows recreated from the tool’s EditorWindow code — sample song and track names are illustrative.', vi: 'Giao diện Editor được dựng lại từ code EditorWindow của tool — tên bài hát và track chỉ là ví dụ.' },
  },
  {
    slug: 'prompt-enhancer',
    kind: 'tool',
    title: 'Prompt Enhancer',
    category: { en: 'Web Tool', vi: 'Công cụ Web' },
    short: { en: 'Ideas or images in, clean AI-image prompts out', vi: 'Ý tưởng hoặc ảnh vào, prompt chuẩn ra' },
    cover: peMain,
    coverAlt: { en: 'Prompt Enhancer with a generated prompt', vi: 'Prompt Enhancer với một prompt đã tạo' },
    tone: 'purple',
    meta: [
      { label: UI.role, value: { en: 'Solo — design & build', vi: 'Tự thiết kế & phát triển' } },
      { label: UI.builtWith, value: { en: 'Next.js · LLM prompt logic', vi: 'Next.js · logic tạo prompt bằng LLM' } },
      { label: { en: 'Status', vi: 'Trạng thái' }, value: { en: 'Live on Vercel', vi: 'Đang chạy trên Vercel' } },
    ],
    links: [{ label: { en: 'Open the tool', vi: 'Mở công cụ' }, href: 'https://giao-prompt-enhancer.vercel.app/', primary: true }],
    overview: {
      en: '“Using AI to direct AI.” A web tool that turns a rough idea in any language — or a reference image — into precise, production-ready English prompts for image generators, so artists and game teams get consistent results without learning prompt jargon.',
      vi: '“Dùng AI để điều khiển AI.” Công cụ web biến một ý tưởng thô bằng bất kỳ ngôn ngữ nào — hoặc một ảnh tham chiếu — thành prompt tiếng Anh chính xác, dùng ngay cho các AI tạo ảnh, giúp artist và team game có kết quả đồng đều mà không cần học thuật ngữ prompt.',
    },
    steps: [
      { title: { en: 'Input', vi: 'Đầu vào' }, text: { en: 'Text idea or reference image', vi: 'Ý tưởng dạng chữ hoặc ảnh tham chiếu' } },
      { title: { en: 'Preset', vi: 'Preset' }, text: { en: 'Logo, UI icon, background, splash…', vi: 'Logo, UI icon, background, splash…' } },
      { title: { en: 'Generate', vi: 'Tạo' }, text: { en: 'Clean · Detailed · Extreme · Negative', vi: 'Clean · Detailed · Extreme · Negative' } },
      { title: { en: 'Use anywhere', vi: 'Dùng ở đâu cũng được' }, text: { en: 'Midjourney, Stable Diffusion, DALL·E…', vi: 'Midjourney, Stable Diffusion, DALL·E…' } },
    ],
    lists: [
      { title: { en: 'Why prompts, not images', vi: 'Vì sao tạo prompt thay vì ảnh' }, items: [
        { en: 'Platform independence — no vendor lock-in', vi: 'Không phụ thuộc nền tảng' },
        { en: 'Editing text is faster and cheaper than regenerating images', vi: 'Sửa chữ nhanh và rẻ hơn tạo lại ảnh' },
        { en: 'Prompts as visual blueprints keep a team consistent', vi: 'Prompt là bản thiết kế giúp cả team đồng nhất' },
      ] },
    ],
    gallery: [
      { img: peTextResult, alt: { en: 'Text → Prompt: a rough idea with the Chibi preset, turned into a detailed prompt', vi: 'Text → Prompt: ý tưởng thô với preset Chibi, thành prompt chi tiết' } },
      { img: peImageResult, alt: { en: 'Image → Prompt: a reference image recreated as a prompt', vi: 'Image → Prompt: tạo lại prompt từ một ảnh tham chiếu' } },
      { img: peInput, alt: { en: 'Choosing a Chibi preset', vi: 'Chọn preset Chibi' } },
    ],
    note: { en: 'Built when image models still struggled to follow beginners’ prompts — today it’s more of a time capsule than a necessity.', vi: 'Làm ra khi các model AI chưa tạo ảnh đúng ý người mới — giờ thì nó giống một kỷ niệm hơn là một nhu cầu.' },
  },
];

export const GAMES = PROJECTS.filter((p) => p.kind === 'game');
export const TOOLS = PROJECTS.filter((p) => p.kind === 'tool');
export const STACK = ['Unity', 'C#', 'Luna Playworks', 'Git'];
