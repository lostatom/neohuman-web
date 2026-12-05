# NEOHUMAN 공식 홈페이지 (`neohuman-web`)

**네오휴먼(NEOHUMAN)** — 출판 및 명상·인터랙티브 어플리케이션 스튜디오 공식 홈페이지 프로젝트입니다.

## 빠른 시작

```bash
cd neohuman-web
npm install
npm run dev      # 로컬 개발 서버 실행 (http://localhost:5173)
npm run build    # 프로덕션 정적 빌드 (dist/ 생성)
```

## 비워 둔 항목 채우는 방법

[src/data/siteConfig.ts](./src/data/siteConfig.ts) 파일 상단의 세 객체에서 빈 문자열(`''`)만 채우면 화면에 바로 반영됩니다.

1. **`upcomingBook`** — 신간 도서 소개 섹션
   - `coverImageUrl`: 표지 이미지 경로 (예: `'/assets/book-cover.jpg'`)
   - `metaFields`: 도서명, 부제, 저자 / 역자, 분야, 출간일, 판형 / 쪽수, ISBN, 정가
   - `editorialBlocks`: 책 소개, 목차, 저자 · 역자 소개, 구매 및 예약 안내
2. **`contactChannels`** — 문의 및 안내 연락처 항목 (대표 이메일을 채우면 문의 폼 제출 시 자동 `mailto:` 연동)
3. **`companyFooterInfo`** — 하단 푸터 사업자 · 출판사 정보 (상호명, 대표자, 사업자등록번호, 출판사 신고번호, 통신판매업 신고번호, 주소, 대표 전화, 이메일)

## 주요 구성

- **테마 전환**: 따뜻한 종이 질감의 **한지 낮** 모드와 명상적인 **고요한 밤** 모드 지원
- **호흡 파동 & 명상음**: 10초 호흡 주기의 수면 파동 배경 캔버스 및 Web Audio API 기반 실시간 오음계 드론·싱잉볼 사운드(선택 시 재생)
- **전체 포트폴리오 수록**: `Sky Sketch`, `OpenDhamma`, `My Virtual Window`, `Powers of Ten`, `Dharma Wheel Flow`, `Sutra Presentation`, `Mandara`, `Cyber Meditation`, `Pāli Tipiṭaka Archive`
