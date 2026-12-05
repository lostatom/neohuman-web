export interface BlankFieldItem {
  label: string;
  value: string;
}

export interface BookData {
  coverImageUrl: string;
  metaFields: BlankFieldItem[];
  editorialBlocks: BlankFieldItem[];
}

export type WorkCategory = 'app' | 'media' | 'archive';

export interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  categoryLabel: string;
  featured?: boolean;
  platforms: string[];
  summary: string;
  description: string;
  highlights: string[];
  imageUrl?: string;
  iconUrl?: string;
  accentGradient: string;
  motif: 'sky' | 'dhamma' | 'window' | 'cosmos' | 'wheel' | 'lotus' | 'mandara' | 'cyber' | 'canon';
  liveUrl?: string;
  liveLabel?: string;
}

export interface CraftPillar {
  index: string;
  title: string;
  enTitle: string;
  summary: string;
  details: string[];
}

/**
 * NEOHUMAN 홈페이지 콘텐츠 설정 파일
 * - 신간 도서 정보(upcomingBook)와 문의/사업자 정보(contactChannels, companyInfo)는
 *   요청에 따라 항목명만 두고 값(value)을 비워 두었습니다.
 * - 추후 문자열만 채우면 화면에 즉시 반영됩니다.
 */
export const upcomingBook: BookData = {
  coverImageUrl: '',
  metaFields: [
    { label: '도서명', value: '' },
    { label: '부제', value: '' },
    { label: '저자 / 역자', value: '' },
    { label: '분야', value: '' },
    { label: '출간일', value: '' },
    { label: '판형 / 쪽수', value: '' },
    { label: 'ISBN', value: '' },
    { label: '정가', value: '' },
  ],
  editorialBlocks: [
    { label: '책 소개', value: '' },
    { label: '목차', value: '' },
    { label: '저자 · 역자 소개', value: '' },
    { label: '구매 및 예약 안내', value: '' },
  ],
};

export const contactChannels: BlankFieldItem[] = [
  { label: '대표 이메일', value: '' },
  { label: '출판 · 원고 투고 문의', value: '' },
  { label: '어플리케이션 고객지원', value: '' },
  { label: '제휴 · 라이선스 문의', value: '' },
  { label: '소재지', value: '' },
];

export const companyFooterInfo: BlankFieldItem[] = [
  { label: '상호명', value: '' },
  { label: '대표자', value: '' },
  { label: '사업자등록번호', value: '' },
  { label: '출판사 신고번호', value: '' },
  { label: '통신판매업 신고번호', value: '' },
  { label: '주소', value: '' },
  { label: '대표 전화', value: '' },
  { label: '이메일', value: '' },
];

export const worksPortfolio: WorkItem[] = [
  {
    id: 'sky-sketch',
    title: 'Sky Sketch',
    subtitle: '하늘에 띄워 보내는 마음 · Follow the Cloud',
    category: 'app',
    categoryLabel: '멀티플랫폼 명상 앱',
    featured: true,
    platforms: ['iOS · iPadOS', 'macOS', 'Apple TV', 'Windows', 'Android', 'WebGL2'],
    summary:
      '오늘의 하늘 빛깔을 고르고 그림이나 한 줄 마음을 적으면, 작은 복엽기가 하늘을 가로지르며 부드러운 연기로 그려 내는 인터랙티브 명상 어플리케이션입니다.',
    description:
      '새벽·노을·한낮·저녁 등 여덟 가지 시간대의 하늘 위에서 머릿속 상념이나 소망을 선으로 그려 날려 보냅니다. 연기가 하늘에 천천히 퍼지고 옅어지는 과정을 바라보며 호흡을 가다듬는 시각적 방하(放下) 경험을 선사합니다.',
    highlights: [
      '한글 11,172자 한 획 스트로크 서체 및 원스트로크 자유 드로잉 지원',
      '시간대별 하늘 셰이더와 5가닥 입체 연기 확산 시뮬레이션',
      '장조·오음계 기반 실시간 생성 명상 음악 및 바람의 움직임을 따라가는 공간 음향',
      '어디서든 웹 브라우저로 다시 감상할 수 있는 초소형 압축 공유 링크 제공',
    ],
    imageUrl: '/assets/works/sky-sketch-hero.jpg',
    iconUrl: '/assets/works/sky-sketch-icon.png',
    accentGradient: 'linear-gradient(135deg, #3c487a 0%, #9b7388 52%, #e4b199 100%)',
    motif: 'sky',
    liveUrl: 'https://sky-sketch.pages.dev',
    liveLabel: '웹 뷰어 열기',
  },
  {
    id: 'opendhamma',
    title: 'OpenDhamma',
    subtitle: '오픈담마 · 초기불교 삼장 서재와 성지 여정',
    category: 'app',
    categoryLabel: '경전 독서 · 수행 앱',
    featured: true,
    platforms: ['iOS', 'Android'],
    summary:
      '한국어와 영어 초기불교 경전 49권 서재, 빠알리어 원문 대조, 경전 속 성지 지도와 음성 낭독을 광고·가입 없이 고요하게 담아낸 독서 및 수행 어플리케이션입니다.',
    description:
      '종이책의 조판 감각을 살린 정갈한 리더 위에서 법구경·숫타니빠따·니까야 등 방대한 고전을 읽고, 문장마다 깃든 빠알리어 원어 뜻풀이와 설법 장소 지도를 한 화면에서 유기적으로 탐색할 수 있습니다.',
    highlights: [
      '한국어 25권 · 영어 24권 총 49권 규모의 삼장(율·경·논) 서재 및 14개 주제별 독서 여정',
      '단어 단위 빠알리어 원문 대조 사전 및 경전 설법지 인터랙티브 성지 지도 연결',
      '스님 낭독 음원 및 기기 내 TTS 이어 듣기, 서버 없는 온디바이스 노트·하이라이트 백업',
      '광고 없음 · 회원가입 없음 · 개인정보 수집 없음 원칙의 정갈한 읽기 환경',
    ],
    accentGradient: 'linear-gradient(135deg, #273c46 0%, #46666c 55%, #b8a382 100%)',
    motif: 'dhamma',
  },
  {
    id: 'my-virtual-window',
    title: 'My Virtual Window',
    subtitle: '가상의 창문 · 실시간 하늘과 공간 음향 풍경',
    category: 'app',
    categoryLabel: '앰비언트 웰니스 앱',
    featured: true,
    platforms: ['macOS', 'Apple TV', 'Metal HDR', 'Dolby Atmos'],
    summary:
      '창문이 없거나 답답한 실내 공간의 스크린을 실시간 현지 날씨·태양 고도·입체 자연음이 살아 숨 쉬는 탁 트인 창문으로 바꾸어 주는 앰비언트 어플리케이션입니다.',
    description:
      '천문 공식으로 계산한 일출·남중·노을·밤하늘의 색온도와 실시간 기상 데이터를 결합해 지금 창밖의 하늘, 바다, 산능선, 도심 풍경을 HDR로 그려 냅니다. 창문을 여닫는 정도에 따라 빗소리와 바람 소리의 음향 필터가 자연스럽게 반응합니다.',
    highlights: [
      '푸른 하늘 · 바다 윤슬 · 산과 운해 · 도심 스카이라인 4가지 실시간 HDR 전망',
      '현지 GPS 및 서울·제주·교토·인터라켄·레이캬비크 등 세계 명소의 실시간 기상·태양 시간 연동',
      '창문 개폐율(0%·50%·100%)에 연동되는 유리창 빗방울 굴절 및 로우패스 공간 음향 물리 모델',
      '7.1.4 Dolby Atmos 생성형 앰비언트 음악과 무루프 실시간 합성 자연 효과음(파도·산새·빗줄기)',
    ],
    accentGradient: 'linear-gradient(135deg, #214563 0%, #4d85a5 55%, #b7d7e4 100%)',
    motif: 'window',
  },
  {
    id: 'powers-of-ten',
    title: 'Powers of Ten',
    subtitle: '명상을 위한 84분 우주·미시 스케일 여정',
    category: 'media',
    categoryLabel: '인터랙티브 명상 여정',
    platforms: ['macOS', 'Apple TV', 'Unity 6'],
    summary:
      '10⁰ m 일상의 자리에서 10²⁵ m 거대 우주 거미줄을 거쳐 10⁻¹⁶ m 원자핵과 쿼크의 미시 세계까지, 84분간 끊김 없이 유영하는 명상 줌 아트워크입니다.',
    description:
      '거시와 미시의 끝을 오가는 41단계 스케일 전환마다 피치 시프트 싱잉볼이 은은히 울리고, 법구경과 숫타니파타의 사유 깊은 구절들이 공간의 깊이감을 따라 조용히 피어오릅니다.',
    highlights: [
      '지상·행성, 거시 우주(은하·초은하단), 미시 생명(세포·DNA·원자·쿼크) 41단계 연속 줌 곡선',
      '법구경 450절 · 숫타니파타 1,342절 3겹 깊이 타이포그래피 드리프트 및 낭독 나레이션',
      '스케일 단계별 공명 싱잉볼 타종과 -30 LUFS 정밀 정규화 저역 드론 사운드',
    ],
    imageUrl: '/assets/works/powers-of-ten.jpg',
    accentGradient: 'linear-gradient(135deg, #0f1829 0%, #1f3352 55%, #4a7490 100%)',
    motif: 'cosmos',
  },
  {
    id: 'dharma-wheel-flow',
    title: 'Dharma Wheel Flow',
    subtitle: '법륜 흐름 · 17악장 실시간 생성 음악 비주얼라이저',
    category: 'media',
    categoryLabel: '실시간 오디오비주얼 명상',
    platforms: ['Unity 6 URP', 'Generative DSP Synth'],
    summary:
      '따뜻한 빛이 감도는 스튜디오 공간 속에서 법륜 오브제가 17개 악장, 약 1시간의 흐름을 따라 변주되며 실시간 합성 앰비언트 음악과 호흡하는 명상 영상 작품입니다.',
    description:
      '깨어남·빛의 왕관·비단·귀환 등 17가지 장면이 적토·옥빛·연꽃·심해 색조로 물들며, 오디오 샘플 파일 없이 매 실행마다 새롭게 작곡·합성되는 패드와 탐부라 드론이 끊임없는 몰입 상태를 이끕니다.',
    highlights: [
      '17개 악장별 고유 조성(리디안·도리안·장단조)과 최소 성부 이동 보이싱 자동 작곡',
      '구멍 통과 · 초점 풀림 · 빛 번짐 등 9초간의 유기적인 카메라 시네마틱 전환',
      '실시간 오디오 콜백 기반 슈퍼소 패드 · 공명 드론 · 8줄 FDN 홀 리버브 합성기 내장',
    ],
    accentGradient: 'linear-gradient(135deg, #5a4236 0%, #9b7358 55%, #dfC3a4 100%)',
    motif: 'wheel',
  },
  {
    id: 'sutra-presentation',
    title: 'Sutra Presentation',
    subtitle: '경전 프리젠테이션 · 열한 겹 풍경 위의 낭독',
    category: 'media',
    categoryLabel: '시각 경전 명상 스크린',
    platforms: ['Unity 6 URP', 'Neural Narration'],
    summary:
      '연꽃 호수, 설산의 해돋이, 강물 위 연등, 밤숲길 등 11가지 서정적인 풍경과 계절의 날씨 위로 고전 경전의 문단과 낭독 음성이 고요히 흐르는 명상 스크린입니다.',
    description:
      '먹물 번짐, 안개, 물결, 연꽃 피어남 등 열 가지 자연스러운 전환 연출과 함께 비·바람·숲소리와 앰비언트 화음이 어우러져 공간 전체를 차분한 사유의 장으로 가꿉니다.',
    highlights: [
      '고요한 호수 · 설산 · 연등 · 우주 등 11개 실시간 대기·조명 씬 수록',
      '먹물 번짐 · 안개 · 물결 등 10종 서정적 셰이더 장면 전환',
      '경전 문단 호흡에 맞춘 음성 낭독 및 비·바람·숲 자연 사운드스케이프 합성',
    ],
    imageUrl: '/assets/works/sutra-presentation.png',
    accentGradient: 'linear-gradient(135deg, #233342 0%, #4b6878 55%, #b9c9cf 100%)',
    motif: 'lotus',
  },
  {
    id: 'mandara',
    title: 'Mandara',
    subtitle: '만다라 · 생멸과 순환의 만화경 생성 예술',
    category: 'media',
    categoryLabel: '제너레이티브 아트',
    platforms: ['Unity 6 URP', 'WebGL'],
    summary:
      '대칭을 이루는 수많은 꽃잎 셀이 피어남·자라남·물러남·사라짐의 주기를 완벽한 만화경 호흡으로 반복하며 무상(無常)과 조화를 시각화한 생성 예술 작품입니다.',
    description:
      '중심 허브에서 바깥 테두리로 번져 나가는 파동 위상과 일곱 가지 파스텔·새틴 골드 색채 팔레트 위로 카메라가 유유히 공전하며 눈의 피로 없이 깊은 시각적 안정을 전합니다.',
    highlights: [
      '중심에서 외곽으로 호흡하듯 번지는 N-분할 대칭 생멸(Birth & Vanish) 알고리즘',
      '절차적 꽃잎 메시 생성과 캔버스 질감 노멀맵 · 7종 감성 색채 팔레트',
      '조작 없이도 끝없이 순환 감상할 수 있는 무중력 오빗 카메라 연출',
    ],
    imageUrl: '/assets/works/mandara.png',
    accentGradient: 'linear-gradient(135deg, #6d465c 0%, #b57b99 52%, #f1d0dc 100%)',
    motif: 'mandara',
  },
  {
    id: 'cyber-meditation',
    title: 'Cyber Meditation',
    subtitle: '사이버 명상 · 디지털 도시 한가운데의 정중동',
    category: 'media',
    categoryLabel: '인터랙티브 3D 아트워크',
    platforms: ['Unity 6 URP', 'GLSL / HLSL Shader'],
    summary:
      '잠들지 않는 미래 도시의 불빛 한가운데에서 고요히 가부좌한 수행자와 등 뒤로 회전하는 빛의 기하학 만다라를 대비시켜 현대인의 내면적 고요를 그린 3D 명상 씬입니다.',
    description:
      '네오휴먼 브랜드 심볼의 모티프와도 맞닿아 있는 작품으로, 분주히 흐르는 외부 기술 문명 속에서도 흔들리지 않는 내면의 중심(靜中動)을 실시간 프래그먼트 셰이더와 빛 입자로 형상화했습니다.',
    highlights: [
      '픽셀 단위로 5중 극좌표 곡선을 실시간 연산하는 8분할 GPU 만다라 프래그먼트 셰이더',
      '절차적으로 구축되는 야경 도시 스카이라인과 부유하는 빛 먼지 · 오빗 카메라',
      '기술과 수행의 조화라는 네오휴먼의 시각적 정체성을 담은 오리지널 씬',
    ],
    accentGradient: 'linear-gradient(135deg, #142744 0%, #244b6b 52%, #59b4bd 100%)',
    motif: 'cyber',
  },
  {
    id: 'pali-tipitaka',
    title: 'Pāli Tipiṭaka Archive',
    subtitle: '빠알리 삼장 한국어 완역 디지털 아카이브',
    category: 'archive',
    categoryLabel: '출판 · 고전 번역 아카이브',
    platforms: ['Publishing Source', 'Structured Markdown'],
    summary:
      '빠알리 율장 전 5권과 디가·맛지마·상윳따·앙굿따라 4부 니까야 및 우다나를 정통 용어와 품격 있는 한국어 문체로 완역·구조화한 네오휴먼 출판·앱의 원천 텍스트 자산입니다.',
    description:
      '문단별 1:1 대역 검증과 일관된 용어 체계를 거쳐 다듬어진 대장경 본문은 네오휴먼이 펴내는 단행본 도서와 오픈담마·경전 프리젠테이션 등 디지털 프로덕트의 단단한 뿌리가 됩니다.',
    highlights: [
      '빠알리 율장 전 5권 및 4부 니까야(장부·중부·상응부·증지부)·소부 우다나 한국어 완역 구축',
      '문단 단위 정밀 파싱 · 용어 일관성 검증 파이프라인으로 도서 조판 및 앱 동시 연동',
      '종이책 출판과 디지털 서재를 하나로 잇는 네오휴먼 인문·지혜 연구의 핵심 토대',
    ],
    accentGradient: 'linear-gradient(135deg, #3c352b 0%, #6d5f4b 55%, #c5b69e 100%)',
    motif: 'canon',
  },
];

export const craftPillars: CraftPillar[] = [
  {
    index: '01',
    title: '사유를 여는 출판과 고전 아카이브',
    enTitle: 'Contemplative Publishing',
    summary:
      '오래 남을 문장과 깊이 있는 사유를 종이책과 전자 서재로 정성스럽게 엮어 냅니다. 원전에 대한 엄밀한 존중 위에서 오늘을 사는 독자에게 닿는 맑고 단정한 우리말을 고민합니다.',
    details: ['인문 · 명상 · 고전 지혜 단행본 기획 및 출간', '빠알리 원전 대조 및 현대 한국어 완역 아카이브 구축'],
  },
  {
    index: '02',
    title: '삶으로 이어지는 인터랙티브 몰입',
    enTitle: 'Interactive Mindfulness',
    summary:
      '화면 속의 경험이 화면 밖의 평온으로 이어지도록 설계합니다. 복잡한 알림이나 경쟁 대신, 그리기·읽기·바라보기 같은 단순하고 순수한 행위를 통해 자연스러운 몰입(Flow)에 이르게 합니다.',
    details: ['Apple Metal · Unity 6 · Kotlin Compose · WebGL2 멀티플랫폼 자체 구현', '광고 · 가입 · 데이터 추적 없는 고요하고 온전한 사용자 경험 지향'],
  },
  {
    index: '03',
    title: '매 순간 새로 피어나는 공간 사운드',
    enTitle: 'Generative & Spatial Audio',
    summary:
      '녹음된 짧은 루프를 반복 재생하는 대신, 실시간 신디사이저와 물리 모델이 매 순간 다른 화음과 바람·빗소리를 빚어냅니다. 7.1.4 공간 음향 기술로 방 안 전체에 고요한 여백을 채웁니다.',
    details: ['실시간 생성형 앰비언트 명상 음악 엔진 (장조 · 오음계 · 선법 보이싱)', 'VBAP 기반 5.1 / 7.1 / 7.1.4 Dolby Atmos 및 바이노럴 공간 음향 합성'],
  },
];
