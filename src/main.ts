import './style.css';
import {
  upcomingBook,
  contactChannels,
  companyFooterInfo,
  worksPortfolio,
  craftPillars,
  type WorkCategory,
  type WorkItem,
} from './data/siteConfig';
import { mountBreathingCanvas } from './components/breathingCanvas';
import { MeditationSoundController } from './components/meditationAudio';
import { renderWorkMotifSvg } from './components/workMotifs';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderWorkVisual(work: WorkItem): string {
  const media = work.imageUrl
    ? `<img class="work-visual-img" src="${escapeHtml(work.imageUrl)}" alt="${escapeHtml(work.title)}" loading="lazy" />`
    : renderWorkMotifSvg(work.motif);

  const icon = work.iconUrl
    ? `<img class="work-app-icon" src="${escapeHtml(work.iconUrl)}" alt="" loading="lazy" />`
    : '';

  return `
    <div class="work-visual" style="background: ${work.accentGradient};">
      ${media}
      <span class="work-badge">${escapeHtml(work.categoryLabel)}</span>
      ${icon}
    </div>
  `;
}

function renderWorkCard(work: WorkItem): string {
  return `
    <article
      class="work-card ${work.featured ? 'is-featured' : ''}"
      data-work-id="${escapeHtml(work.id)}"
      data-category="${escapeHtml(work.category)}"
      tabindex="0"
      role="button"
      aria-label="${escapeHtml(work.title)} 상세 보기"
    >
      ${renderWorkVisual(work)}
      <div class="work-body">
        <div class="work-title-row">
          <span class="work-subtitle">${escapeHtml(work.subtitle)}</span>
          <h3 class="work-title">${escapeHtml(work.title)}</h3>
        </div>
        <p class="work-summary">${escapeHtml(work.summary)}</p>
        <div class="work-platforms">
          ${work.platforms.map((p) => `<span class="platform-chip">${escapeHtml(p)}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

function renderApp(): void {
  const root = document.querySelector<HTMLDivElement>('#app');
  if (!root) return;

  const bookCoverContent = upcomingBook.coverImageUrl
    ? `<img class="book-cover-img" src="${escapeHtml(upcomingBook.coverImageUrl)}" alt="신간 표지" />`
    : `
      <div class="book-cover-inner-frame">
        <span class="book-cover-label">UPCOMING EDITION</span>
        <img class="book-cover-emblem" src="/assets/neohuman-logo.svg" alt="" />
        <span class="book-cover-label">NEOHUMAN PRESS</span>
      </div>
    `;

  root.innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a href="#top" class="brand-link" aria-label="NEOHUMAN 홈으로">
          <img class="brand-mark-mini" src="/assets/neohuman-logo.svg" alt="NEOHUMAN 로고" />
          <div class="brand-title-group">
            <span class="brand-en"><span class="neo">NEO</span>HUMAN</span>
            <span class="brand-ko">네오휴먼</span>
          </div>
        </a>

        <nav class="main-nav" aria-label="주요 메뉴">
          <a href="#about">소개</a>
          <a href="#publishing">신간 출판</a>
          <a href="#works">어플 · 미디어</a>
          <a href="#contact">문의</a>
        </nav>

        <div class="header-controls">
          <button type="button" id="sound-toggle" class="pill-control" aria-pressed="false">
            <span class="sound-wave-dot" aria-hidden="true"></span>
            <span id="sound-label">명상음 켜기</span>
          </button>
          <button type="button" id="theme-toggle" class="pill-control" aria-label="배경 분위기 전환">
            <span id="theme-label">고요한 밤</span>
          </button>
        </div>
      </div>
    </header>

    <main id="top">
      <!-- Hero -->
      <section class="hero-section">
        <canvas id="breathing-canvas" class="hero-canvas" aria-hidden="true"></canvas>
        <div class="container hero-content">
          <div class="hero-logo-wrap">
            <img class="hero-logo-img" src="/assets/neohuman-logo.svg" alt="NEOHUMAN 공식 심볼 및 로고" />
          </div>
          <span class="hero-eyebrow">Publishing &amp; Mindful Applications</span>
          <h1 class="hero-heading">
            깊은 사유를 담은 책과<br />
            일상 속 고요한 몰입을 짓습니다
          </h1>
          <p class="hero-lead">
            네오휴먼(NEOHUMAN)은 고전의 지혜와 오늘의 삶을 잇는 출판 활동과,
            보고 듣고 그리는 순수한 행위로 마음을 가다듬는 명상 어플리케이션을 만듭니다.
          </p>
          <div class="hero-actions">
            <a href="#publishing" class="btn-primary">출간 도서 안내</a>
            <a href="#works" class="btn-secondary">어플 · 미디어 작업 보기</a>
          </div>
          <div class="breath-caption" aria-hidden="true">
            <span class="breath-line"></span>
            <span>BREATHE IN · BREATHE OUT</span>
            <span class="breath-line"></span>
          </div>
        </div>
      </section>

      <!-- About / Philosophy -->
      <section id="about" class="section">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">About NeoHuman</span>
            <h2 class="section-title">문장과 기술이 만나는 고요한 자리</h2>
            <p class="section-desc">
              종이 위의 정갈한 활자부터 하늘을 가르는 한 줄기 연기, 방 안을 채우는 공간 음향까지—네오휴먼이 만드는 모든 결과물은 사용자의 실제 삶이 한결 맑고 평온해지는 경험을 지향합니다.
            </p>
          </div>

          <div class="pillars-grid">
            ${craftPillars
              .map(
                (p) => `
              <article class="pillar-card reveal">
                <div>
                  <div class="pillar-num">${escapeHtml(p.index)}</div>
                  <div class="pillar-en">${escapeHtml(p.enTitle)}</div>
                  <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
                  <p class="pillar-summary">${escapeHtml(p.summary)}</p>
                </div>
                <ul class="pillar-list">
                  ${p.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                </ul>
              </article>
            `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Publishing: Upcoming Book (Labels only, values intentionally blank) -->
      <section id="publishing" class="section section-alt">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">Publishing · New Release</span>
            <h2 class="section-title">신간 도서 소개</h2>
            <p class="section-desc">
              네오휴먼이 정성껏 준비하여 선보이는 새로운 책입니다.
            </p>
          </div>

          <div class="book-showcase reveal">
            <div class="book-cover-stage">
              <div class="book-object">
                ${bookCoverContent}
              </div>
              <span class="field-label">표지 이미지</span>
            </div>

            <div class="book-details-sheet">
              <div class="book-meta-grid" aria-label="도서 기본 서지 사항">
                ${upcomingBook.metaFields
                  .map(
                    (f, idx) => `
                  <div class="blank-field-row ${idx < 2 ? 'full-span' : ''}">
                    <span class="field-label">${escapeHtml(f.label)}</span>
                    <span class="field-value">${escapeHtml(f.value)}</span>
                  </div>
                `,
                  )
                  .join('')}
              </div>

              <div class="book-editorial-stack" aria-label="도서 상세 안내 항목">
                ${upcomingBook.editorialBlocks
                  .map(
                    (b) => `
                  <div class="editorial-box">
                    <span class="editorial-box-label">${escapeHtml(b.label)}</span>
                    <div class="editorial-box-body">${escapeHtml(b.value)}</div>
                  </div>
                `,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Applications & Interactive Media -->
      <section id="works" class="section">
        <div class="container">
          <div class="works-header-row reveal">
            <div class="section-head">
              <span class="section-kicker">Applications &amp; Interactive Media</span>
              <h2 class="section-title">어플리케이션 및 디지털 미디어</h2>
              <p class="section-desc">
                네이티브 명상·독서 어플리케이션부터 실시간 생성 음악과 셰이더로 구현한 인터랙티브 명상 아트워크까지 네오휴먼의 작업들을 소개합니다.
              </p>
            </div>

            <div class="filter-tabs" role="tablist" aria-label="작업 분류 필터">
              <button type="button" class="filter-tab is-active" data-filter="all">전체 (${worksPortfolio.length})</button>
              <button type="button" class="filter-tab" data-filter="app">출시 · 네이티브 앱</button>
              <button type="button" class="filter-tab" data-filter="media">명상 영상 · 미디어 아트</button>
              <button type="button" class="filter-tab" data-filter="archive">고전 번역 아카이브</button>
            </div>
          </div>

          <div id="works-grid" class="works-grid">
            ${worksPortfolio.map(renderWorkCard).join('')}
          </div>

          <div class="audio-banner reveal">
            <div>
              <span class="section-kicker">In-House Audio Craft</span>
              <h3>실시간 생성 명상음악 &amp; Dolby Atmos 공간 음향</h3>
              <p>
                네오휴먼의 주요 앱과 미디어 작업은 고정된 음원을 반복 재생하지 않고, 자체 설계한 실시간 신디사이저와 7.1.4 공간 음향 엔진을 공유하여 매 순간 살아 숨 쉬는 소리를 들려줍니다.
              </p>
            </div>
            <div class="audio-specs">
              <div class="audio-spec-box">
                <strong>생성형 앰비언트 엔진</strong>
                <span>장조 3화음 · 오음계 · 리디안 보이싱과 공명 드론을 실시간 합성</span>
              </div>
              <div class="audio-spec-box">
                <strong>7.1.4 공간 음향 &amp; 자연음</strong>
                <span>VBAP 서라운드 배치 및 빗소리·파도·산들바람 물리 모델 합성</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact (Labels only, values intentionally blank) -->
      <section id="contact" class="section section-alt">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-kicker">Contact &amp; Support</span>
            <h2 class="section-title">문의 및 안내</h2>
            <p class="section-desc">
              도서 출판, 어플리케이션 이용 지원, 협업 및 제휴와 관련한 문의를 남겨 주세요.
            </p>
          </div>

          <div class="contact-layout reveal">
            <div class="contact-sheet">
              <h3 class="contact-sheet-title">연락처 안내</h3>
              <div class="contact-channels-list">
                ${contactChannels
                  .map(
                    (c) => `
                  <div class="blank-field-row">
                    <span class="field-label">${escapeHtml(c.label)}</span>
                    <span class="field-value">${escapeHtml(c.value)}</span>
                  </div>
                `,
                  )
                  .join('')}
              </div>
            </div>

            <form id="inquiry-form" class="inquiry-form" novalidate>
              <div class="form-row-2">
                <div class="form-field">
                  <label for="inq-name">성함 / 소속</label>
                  <input id="inq-name" name="name" type="text" autocomplete="name" />
                </div>
                <div class="form-field">
                  <label for="inq-email">회신 받으실 이메일</label>
                  <input id="inq-email" name="email" type="email" autocomplete="email" />
                </div>
              </div>
              <div class="form-field">
                <label for="inq-type">문의 구분</label>
                <select id="inq-type" name="type">
                  <option value="publishing">도서 · 출판 문의</option>
                  <option value="app">어플리케이션 고객지원</option>
                  <option value="partnership">협업 · 제휴 문의</option>
                  <option value="other">기타 문의</option>
                </select>
              </div>
              <div class="form-field">
                <label for="inq-message">문의 내용</label>
                <textarea id="inq-message" name="message" rows="4"></textarea>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
                <span id="form-notice" class="form-notice" role="status" aria-live="polite"></span>
                <button type="submit" class="btn-primary">문의 보내기</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer (Labels only, values intentionally blank) -->
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div class="brand-link">
            <img class="brand-mark-mini" src="/assets/neohuman-logo.svg" alt="NEOHUMAN" />
            <div class="brand-title-group">
              <span class="brand-en"><span class="neo">NEO</span>HUMAN</span>
              <span class="brand-ko">네오휴먼</span>
            </div>
          </div>
          <span class="serif-kr" style="font-size:0.92rem; color:var(--ink-secondary);">
            출판 및 명상 어플리케이션 스튜디오
          </span>
        </div>

        <div class="footer-info-grid" aria-label="사업자 및 출판사 기본 정보">
          ${companyFooterInfo
            .map(
              (item) => `
            <div class="footer-field">
              <span class="footer-field-label">${escapeHtml(item.label)}</span>
              <span class="footer-field-value">${escapeHtml(item.value)}</span>
            </div>
          `,
            )
            .join('')}
        </div>

        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} NEOHUMAN. All rights reserved.</span>
          <a href="#top">맨 위로 ↑</a>
        </div>
      </div>
    </footer>

    <!-- Work Detail Modal -->
    <div id="work-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="modal-title">
      <div class="modal-dialog">
        <div id="modal-hero" class="modal-hero"></div>
        <div id="modal-body" class="modal-content"></div>
      </div>
    </div>
  `;

  setupInteractions();
}

function setupInteractions(): void {
  // 1. 호흡 캔버스 마운트
  const canvas = document.querySelector<HTMLCanvasElement>('#breathing-canvas');
  if (canvas) {
    mountBreathingCanvas(canvas);
  }

  // 2. 낮(한지) / 밤(고요한 밤) 테마 전환
  const themeBtn = document.querySelector<HTMLButtonElement>('#theme-toggle');
  const themeLabel = document.querySelector<HTMLSpanElement>('#theme-label');
  const savedTheme = localStorage.getItem('neohuman-theme');
  if (savedTheme === 'dusk' || savedTheme === 'paper') {
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (themeLabel) themeLabel.textContent = savedTheme === 'dusk' ? '한지 낮' : '고요한 밤';
  }

  themeBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dusk' ? 'dusk' : 'paper';
    const next = current === 'paper' ? 'dusk' : 'paper';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('neohuman-theme', next);
    if (themeLabel) {
      themeLabel.textContent = next === 'dusk' ? '한지 낮' : '고요한 밤';
    }
  });

  // 3. 명상 사운드 토글
  const soundCtrl = new MeditationSoundController();
  const soundBtn = document.querySelector<HTMLButtonElement>('#sound-toggle');
  const soundLabel = document.querySelector<HTMLSpanElement>('#sound-label');

  soundBtn?.addEventListener('click', async () => {
    const playing = await soundCtrl.toggle();
    soundBtn.classList.toggle('is-active', playing);
    soundBtn.setAttribute('aria-pressed', String(playing));
    if (soundLabel) {
      soundLabel.textContent = playing ? '명상음 끄기' : '명상음 켜기';
    }
  });

  // 4. 포트폴리오 카테고리 필터링
  const filterTabs = document.querySelectorAll<HTMLButtonElement>('.filter-tab');
  const workGrid = document.querySelector<HTMLDivElement>('#works-grid');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const filter = tab.dataset.filter as 'all' | WorkCategory;
      const filtered =
        filter === 'all' ? worksPortfolio : worksPortfolio.filter((w) => w.category === filter);
      if (workGrid) {
        workGrid.innerHTML = filtered.map(renderWorkCard).join('');
        bindWorkCards();
      }
    });
  });

  // 5. 작업 카드 상세 모달
  const modal = document.querySelector<HTMLDivElement>('#work-modal');
  const modalHero = document.querySelector<HTMLDivElement>('#modal-hero');
  const modalBody = document.querySelector<HTMLDivElement>('#modal-body');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openWorkModal = (id: string) => {
    const work = worksPortfolio.find((w) => w.id === id);
    if (!work || !modal || !modalHero || !modalBody) return;

    modalHero.style.background = work.accentGradient;
    modalHero.innerHTML = `
      ${
        work.imageUrl
          ? `<img class="work-visual-img" src="${escapeHtml(work.imageUrl)}" alt="${escapeHtml(work.title)}" />`
          : renderWorkMotifSvg(work.motif)
      }
      <button type="button" class="modal-close" id="modal-close-btn" aria-label="창 닫기">&times;</button>
    `;

    modalBody.innerHTML = `
      <span class="section-kicker">${escapeHtml(work.categoryLabel)}</span>
      <h3 id="modal-title">${escapeHtml(work.title)}</h3>
      <div class="modal-sub">${escapeHtml(work.subtitle)}</div>
      <p class="modal-desc">${escapeHtml(work.description)}</p>
      <ul class="modal-highlights">
        ${work.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>
      <div class="modal-footer-actions">
        <div class="work-platforms" style="border:none; padding:0;">
          ${work.platforms.map((p) => `<span class="platform-chip">${escapeHtml(p)}</span>`).join('')}
        </div>
        ${
          work.liveUrl
            ? `<a href="${escapeHtml(work.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">${escapeHtml(work.liveLabel || '바로가기')} ↗</a>`
            : ''
        }
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    document.querySelector<HTMLButtonElement>('#modal-close-btn')?.addEventListener('click', closeModal);
  };

  const bindWorkCards = () => {
    document.querySelectorAll<HTMLElement>('.work-card').forEach((card) => {
      const id = card.dataset.workId;
      if (!id) return;
      card.addEventListener('click', () => openWorkModal(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openWorkModal(id);
        }
      });
    });
  };
  bindWorkCards();

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeModal();
    }
  });

  // 6. 문의 양식 제출 안내 (대표 이메일 설정 시 mailto 자동 연결 지원)
  const form = document.querySelector<HTMLFormElement>('#inquiry-form');
  const notice = document.querySelector<HTMLSpanElement>('#form-notice');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const message = String(formData.get('message') || '').trim();
    if (!name || !message) {
      if (notice) notice.textContent = '성함과 문의 내용을 입력해 주세요.';
      return;
    }
    const primaryEmail = contactChannels[0]?.value?.trim();
    if (primaryEmail) {
      const subject = encodeURIComponent(`[NEOHUMAN 문의] ${name}`);
      const body = encodeURIComponent(message);
      window.location.href = `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
    } else if (notice) {
      notice.textContent = '대표 이메일 항목이 입력되면 메일 클라이언트로 바로 연결됩니다.';
    }
  });

  // 7. 스크롤 등장 애니메이션
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

renderApp();
