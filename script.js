/* =========================================================================
   DẤU ẤN 60 NĂM – script.js dùng chung cho index.html, album.html, mailbox.html
   Vanilla JavaScript thuần. Quản lý tập trung ảnh, album, modal, mailbox.
   ========================================================================= */
(function () {
  'use strict';

  /* =========================================================================
     1. CẤU HÌNH ĐƯỜNG DẪN ẢNH TẬP TRUNG (Chỉnh sửa tại đây để đổi ảnh)
     ========================================================================= */
  const IMAGE_CONFIG = {
    // Ảnh trường học ở khối phải Hero (tỷ lệ 3:4)
    school: './assets/images/AnhTruong.jpg',
    // Ảnh tập thể lớp ở hàng giữa Hero (tỷ lệ 4:3)
    classGroup: './assets/images/AnhLop.jpg',
    // Avatar tròn góc trên trái Quote Card (tỷ lệ 1:1)
    avatar: './assets/images/AvatarLop.jpg',
    // Logo trường hình tròn ở khu vực trung tâm Hero
    logo: './assets/images/LogoTruong.jpg',
    // Hai ảnh kỷ niệm ở hàng dưới Hero (tỷ lệ 4:3)
    heroGallery1: './assets/images/pic1.jpg',
    heroGallery2: './assets/images/pic2.jpg',
    // Ảnh PNG tách nền khu vực Lời tri ân (bó hoa & phong thư)
    tribute: './assets/images/anh-tri-an.png',
    // Ảnh PNG tách nền lá thư và bút lông vũ ở Footer
    letter: './assets/images/la-thu-but-long-vu.png?v=20261209c',
    // Ảnh SVG cuốn sổ lò xo cho 2 niên khóa
    notebookK31: './assets/images/so-lo-xo-k31.svg',
    notebookK32: './assets/images/so-lo-xo-k32.svg',
    // Ảnh SVG nền giấy viết thư trong trang Hộp thư
    letterPaper: './assets/images/giay-thu.svg'
  };

  // Danh sách ảnh tự động đổi cho 4 khung ảnh trên trang chủ (mỗi khung tốc độ khác nhau)
  const HOME_SLIDESHOWS = {
    school: {
      intervalMs: 4200,
      initialDelayMs: 2600,
      images: [
        './assets/images/home/anhtruong/01.jpg',
        './assets/images/home/anhtruong/02.jpg',
        './assets/images/home/anhtruong/03.jpg'
      ]
    },
    classGroup: {
      intervalMs: 5500,
      initialDelayMs: 3900,
      images: [
        './assets/images/home/anhlop/01.jpg',
        './assets/images/home/anhlop/02.jpg',
        './assets/images/home/anhlop/03.jpg',
        './assets/images/home/anhlop/04.jpg'
      ]
    },
    heroGallery1: {
      intervalMs: 3600,
      initialDelayMs: 1800,
      images: [
        './assets/images/home/pic1/01.jpg',
        './assets/images/home/pic1/02.jpg',
        './assets/images/home/pic1/03.jpg',
        './assets/images/home/pic1/04.jpg',
        './assets/images/home/pic1/05.jpg',
        './assets/images/home/pic1/06.jpg'
      ]
    },
    heroGallery2: {
      intervalMs: 4900,
      initialDelayMs: 3200,
      images: [
        './assets/images/home/pic2/01.jpg',
        './assets/images/home/pic2/02.jpg',
        './assets/images/home/pic2/03.jpg',
        './assets/images/home/pic2/04.jpg',
        './assets/images/home/pic2/05.jpg',
        './assets/images/home/pic2/06.jpg'
      ]
    }
  };

  /* =========================================================================
     2. DANH SÁCH CỰU HỌC SINH VINH DANH (Ảnh từ Product/Webpics/Vinh Danh,
        chức danh đối chiếu từ file Word KHOÁ 31.docx và KHOÁ 32.docx)
     ========================================================================= */
  const ALUMNI_DATA = {
    k31: [
      {
        image: './assets/images/alumni/k31/pgs-ts-le-khai-hoa-12g.jpg',
        name: 'PGS.TS Lê Khải Hòa',
        job: 'Phó Giáo sư – Tiến sĩ • 12G',
        className: 'Lớp 12G • K31 (1996-1999) • Sinh năm 1981',
        bio: 'Chủ nhiệm khoa – Học viện Hậu cần (Chuyên ngành: Cơ học Vật rắn)'
      },
      {
        image: './assets/images/alumni/k31/ts-nguyen-dang-tien-12g.jpg',
        name: 'TS. Nguyễn Đăng Tiến',
        job: 'Tiến sĩ • 12G',
        className: 'Lớp 12G • K31 (1996-1999) • Sinh năm 1980',
        bio: 'Giảng viên, Trưởng khoa Du lịch & Ngoại ngữ – Trường Đại học Sao Đỏ'
      },
      {
        image: './assets/images/alumni/k31/ts-nguyen-thi-thu-phuong-12a.jpg',
        name: 'TS. Nguyễn Thị Thu Phương',
        job: 'Tiến sĩ • 12A',
        className: 'Lớp 12A • K31 (1996-1999) • Sinh năm 1981',
        bio: 'Giảng viên, Tiến sĩ Hóa học – Trường Đại học Công nghiệp Hà Nội'
      },
      {
        image: './assets/images/alumni/k31/ts-nguyen-duc-thao.jpg',
        name: 'TS. Nguyễn Đức Thảo',
        job: 'Tiến sĩ • K31',
        className: 'K31 (1996-1999) • Sinh năm 1981',
        bio: 'Giám đốc đào tạo – Công ty TNHH Samsung Display Vietnam (Kỹ thuật điều khiển & Tự động hóa)'
      },
      {
        image: './assets/images/alumni/k31/ts-nguyen-thi-thu-nga.jpg',
        name: 'TS. Nguyễn Thị Thu Nga',
        job: 'Tiến sĩ • 12B',
        className: 'Lớp 12B • K31 (1996-1999)',
        bio: 'TS Lịch sử – Học viện Chính trị Quốc gia Hồ Chí Minh'
      },
      {
        image: './assets/images/alumni/k31/ts-phung-duc-manh.jpg',
        name: 'TS. Phùng Đức Mạnh',
        job: 'Tiến sĩ • K31',
        className: 'K31 (1996-1999) • Sinh năm 1981',
        bio: 'Tiến sĩ – Tổng cục Công nghiệp quốc phòng'
      }
    ],
    k32: [
      {
        image: './assets/images/alumni/k32/ts-le-thu-ha.jpg',
        name: 'TS. Lê Thu Hà',
        job: 'Tiến sĩ • K32',
        className: 'K32 (1997-2000) • Sinh năm 1982',
        bio: 'Phó Viện trưởng – Viện Báo chí - Truyền thông, Học viện Báo chí và Tuyên truyền'
      },
      {
        image: './assets/images/alumni/k32/ts-pham-thi-han.jpg',
        name: 'TS. Phạm Thị Hân',
        job: 'Tiến sĩ • K32',
        className: 'K32 (1997-2000) • Sinh năm 1982',
        bio: 'Phó Trưởng khoa – Khoa Giải phẫu bệnh - Sinh học phân tử Quán Sứ, Bệnh viện K'
      },
      {
        image: './assets/images/alumni/k32/ts-nguyen-thi-hong-khanh.jpg',
        name: 'TS. Nguyễn Thị Hồng Khánh',
        job: 'Tiến sĩ • 12A8',
        className: 'Lớp 12A8 (Bí thư) • K32 (1997-2000)',
        bio: 'Tiến sĩ – Giảng viên khoa Điện toán và công nghệ số năng lượng, Trường Đại học Điện Lực; Giám đốc công ty công nghệ và giáo dục Trí Anh'
      },
      {
        image: './assets/images/alumni/k32/ts-nguyen-phuc-hau.jpg',
        name: 'TS. Nguyễn Phúc Hậu',
        job: 'Tiến sĩ • K32',
        className: 'K32 (1997-2000) • Tiến sĩ (2021)',
        bio: 'Tiến sĩ, Giảng viên (2021) – Chuyên ngành: Tin học và Kỹ thuật tính toán – Trường Đại học Điện lực'
      }
    ]
  };

  /* =========================================================================
     3. CẤU HÌNH DỮ LIỆU ALBUM THEO NIÊN KHÓA VÀ TỪNG LỚP
     Lưu ý: Ảnh bắt đầu bằng "cn" (Giáo viên chủ nhiệm) luôn được xếp làm ảnh
     đầu tiên (001.jpg) của album lớp tương ứng. Danh sách lớp đang tiếp tục
     được bổ sung ảnh.
     ========================================================================= */
  const ALBUM_IMG_VER = '20261212a';

  function buildAlbumRange(khoa, cls, count, sets, gvcn, videos) {
    const list = [];
    const khoaLabel = khoa === 'k31' ? 'K31 (1996 - 1999)' : 'K32 (1997 - 2000)';
    const gvcnList = Array.isArray(gvcn) ? gvcn : gvcn ? [gvcn] : [];
    const gvcnCount = gvcnList.length;

    const pushVideos = () => {
      if (!Array.isArray(videos) || !videos.length) return;
      videos.forEach((v, idx) => {
        if (v.type === 'youtube') {
          list.push({
            type: 'youtube',
            videoId: v.videoId,
            src: `https://www.youtube.com/watch?v=${v.videoId}`,
            title: v.title || `Video kỷ niệm lớp ${cls} #${idx + 1}`,
            caption: v.caption || `Niên khóa ${khoaLabel} – Video kỷ niệm`
          });
        } else {
          list.push({
            type: 'video',
            src: v.src,
            title: v.title || `Video kỷ niệm lớp ${cls}${videos.length > 1 ? ` #${idx + 1}` : ''}`,
            caption: v.caption || `Niên khóa ${khoaLabel} – Thước phim thanh xuân`
          });
        }
      });
    };

    if (gvcnCount === 0) pushVideos();

    for (let i = 1; i <= count; i++) {
      const num = String(i).padStart(3, '0');
      if (i <= gvcnCount) {
        const entry = gvcnList[i - 1];
        const gvName = typeof entry === 'string' ? entry : entry.name;
        const gvNote = typeof entry === 'object' && entry.note ? ` • ${entry.note}` : '';
        const gvPos = typeof entry === 'object' && entry.objectPosition ? entry.objectPosition : '';
        const gvTall = Boolean(typeof entry === 'object' && entry.tall);
        list.push({
          type: 'image',
          src: `./assets/album/${khoa}/${cls}/${num}.jpg?v=${ALBUM_IMG_VER}`,
          title: `Giáo viên chủ nhiệm: ${gvName}`,
          caption: `Giáo viên chủ nhiệm lớp ${cls} • Niên khóa ${khoaLabel}${gvNote}`,
          isGvcn: true,
          tall: gvTall,
          objectPosition: gvPos
        });
        if (i === gvcnCount) pushVideos();
        continue;
      }
      let groupTitle = `Kỷ niệm lớp ${cls}`;
      if (Array.isArray(sets)) {
        for (let s = 0; s < sets.length; s++) {
          if (i >= sets[s].from && i <= sets[s].to) {
            groupTitle = sets[s].label;
            break;
          }
        }
      }
      const displayIdx = i - gvcnCount;
      list.push({
        type: 'image',
        src: `./assets/album/${khoa}/${cls}/${num}.jpg?v=${ALBUM_IMG_VER}`,
        title: `${groupTitle} • Ảnh #${displayIdx}`,
        caption: `Niên khóa ${khoaLabel} – Lưu giữ khoảnh khắc thanh xuân`
      });
    }
    return list;
  }

  const ALBUM_META = {
    k31: {
      code: 'K31',
      title: 'K31 (1996 - 1999)',
      subtitle: 'Hành trình thanh xuân rực rỡ của tập thể học sinh K31'
    },
    k32: {
      code: 'K32',
      title: 'K32 (1997 - 2000)',
      subtitle: 'Những trang lưu bút không phai của tập thể học sinh K32'
    }
  };

  const ALBUM_DATA = {
    k31: {
      '12A': buildAlbumRange(
        'k31',
        '12A',
        423,
        [
          { from: 2, to: 93, label: 'Kỷ niệm lớp 12A' },
          { from: 94, to: 176, label: 'Họp lớp 12A' },
          { from: 177, to: 423, label: 'Kỷ niệm 5 năm ra trường' }
        ],
        'Nguyễn Thị Phương'
      ),
      '12B': buildAlbumRange('k31', '12B', 60, null, 'Lê Thị Mai'),
      '12C': buildAlbumRange('k31', '12C', 57, null, 'Vũ Đức Quang', [
        { type: 'video', src: './assets/album/k31/12C/video-01.mp4', title: 'Video kỷ niệm lớp 12C' }
      ]),
      '12D': buildAlbumRange('k31', '12D', 21, null, 'Nguyễn Thị Lan'),
      '12E': buildAlbumRange('k31', '12E', 11, null, 'Phạm Hùng'),
      '12G': buildAlbumRange('k31', '12G', 15, null, {
        name: 'Tạ Thị Hồng',
        tall: true,
        objectPosition: 'center 82%'
      }),
      '12H': buildAlbumRange('k31', '12H', 21, null, {
        name: 'Phạm Thị Phiên',
        tall: true,
        objectPosition: 'center 75%'
      }, [
        { type: 'video', src: './assets/album/k31/12H/video-01.mp4', title: 'Video kỷ niệm lớp 12H' }
      ]),
      '12I': buildAlbumRange('k31', '12I', 20, null, 'Nguyễn Văn Hưng'),
      '12K': buildAlbumRange('k31', '12K', 7, null, {
        name: 'Đặng Văn Bình',
        tall: true,
        objectPosition: 'center 82%'
      }),
      '12Q': buildAlbumRange('k31', '12Q', 12, null, 'Phạm Khắc Tiệp')
    },
    k32: {
      A1: buildAlbumRange('k32', 'A1', 46, null, 'Lê Văn Thuần'),
      A2: buildAlbumRange('k32', 'A2', 2, null, 'Thầy Nguyễn Minh Tư'),
      A3: buildAlbumRange('k32', 'A3', 7, null, {
        name: 'Thái Thị Thanh Lam',
        tall: true,
        objectPosition: 'center 85%'
      }),
      A4: buildAlbumRange('k32', 'A4', 7, null, 'Trần Thị Khánh'),
      A5: buildAlbumRange('k32', 'A5', 4, null, null, [
        {
          type: 'youtube',
          videoId: 'E8pvue4J7OE',
          title: 'Video kỷ niệm lớp 12A5 (20 năm ra trường 2003 - 2023)',
          caption: 'Niên khóa K32 (1997 - 2000) – Thước phim hội khóa 12A5'
        }
      ]),
      A6: buildAlbumRange('k32', 'A6', 27, null, [
        'Thầy Nguyễn Ánh Dương và cô Vũ Thị Kim Oanh',
        { name: 'Nguyễn Ánh Dương', objectPosition: 'center 56%' }
      ]),
      A7: buildAlbumRange('k32', 'A7', 16),
      A8: buildAlbumRange('k32', 'A8', 7, null, {
        name: 'Đặng Thanh Phương',
        note: 'Phó trưởng ban đối ngoại – Kiều bào Ủy ban TW MTTQ Việt Nam'
      }),
      A9: buildAlbumRange('k32', 'A9', 9, null, 'Nguyễn Thu Hoài'),
      B1: buildAlbumRange('k32', 'B1', 18, null, 'Phạm Thị Hải'),
      B2: buildAlbumRange('k32', 'B2', 3, null, 'Đậu Văn Thông'),
      B3: buildAlbumRange('k32', 'B3', 6, null, 'Đỗ Đức Mạnh'),
      B4: buildAlbumRange('k32', 'B4', 3, null, null, [
        { type: 'video', src: './assets/album/k32/B4/video-01.mp4', title: 'Video kỷ niệm lớp B4 #1' },
        { type: 'video', src: './assets/album/k32/B4/video-02.mp4', title: 'Video kỷ niệm lớp B4 #2' }
      ]),
      B5: buildAlbumRange('k32', 'B5', 25, null, 'Nguyễn Sỹ Quý'),
      B6: buildAlbumRange('k32', 'B6', 6, null, 'Vũ Chí Cương')
    }
  };

  /* =========================================================================
     4. TIỆN ÍCH CHUNG
     ========================================================================= */
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tự động nhận diện máy cấu hình yếu / mạng chậm để tối ưu hiệu năng mượt mà
  const PERF_PROFILE = (() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && conn.saveData);
    const slowNet = Boolean(conn && /^(slow-2g|2g|3g)$/i.test(String(conn.effectiveType || '')));
    const lowRam = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 3;
    const lowCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
    return {
      isLite: Boolean(saveData || lowRam || lowCpu),
      isSaveData: Boolean(saveData || slowNet)
    };
  })();

  function applyPerformanceProfile() {
    document.body.classList.toggle('is-lite', PERF_PROFILE.isLite);
    const syncVisibility = () => {
      document.body.classList.toggle('is-tab-hidden', Boolean(document.hidden));
    };
    document.addEventListener('visibilitychange', syncVisibility);
    syncVisibility();
  }

  function nameFromPath(path) {
    if (!path) return 'Cựu học sinh';
    const file = path.split('/').pop().replace(/\.[^.]+$/, '');
    return file.replace(/[-_]+/g, ' ').trim() || 'Cựu học sinh';
  }

  function bindImage(img, src, containerOverride) {
    if (!img) return;
    const container = containerOverride || img.closest('.img-frame, .tribute-art, .letter-link');
    const markMissing = () => {
      if (container) {
        container.classList.remove('is-loaded');
        container.classList.add('is-missing');
      }
      console.warn('[IMAGE_CONFIG] Không tải được ảnh:', src);
    };
    const markLoaded = () => {
      if (container) {
        container.classList.remove('is-missing');
        container.classList.add('is-loaded');
      }
    };

    if (!src) {
      markMissing();
      return;
    }

    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markMissing, { once: true });
    img.src = src;

    if (img.complete) {
      if (img.naturalWidth > 0) markLoaded();
      else markMissing();
    }
  }

  function applyImageConfig() {
    document.querySelectorAll('img[data-img]').forEach((img) => {
      const key = img.getAttribute('data-img');
      if (Object.prototype.hasOwnProperty.call(IMAGE_CONFIG, key)) {
        bindImage(img, IMAGE_CONFIG[key]);
      }
    });
  }

  function lockScroll(lock) {
    document.documentElement.classList.toggle('is-locked', Boolean(lock));
  }

  function showToast(message, durationMs) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove('is-show');
    }, durationMs || 2800);
  }

  function spawnHearts(container, count) {
    if (!container) return;
    const total = count || 2;
    for (let i = 0; i < total; i++) {
      const span = document.createElement('span');
      const dx = total === 2 ? (i === 0 ? -24 : 24) : Math.round((Math.random() - 0.5) * 90);
      const rot = total === 2 ? (i === 0 ? -14 : 14) : Math.round((Math.random() - 0.5) * 36);
      const leftPct = total === 2 ? (i === 0 ? 38 : 56) : (28 + Math.random() * 44);
      const delay = (i * 0.14).toFixed(2);
      span.innerHTML = `<svg class="heart-particle${i % 2 ? ' heart-particle--alt' : ''}" aria-hidden="true"><use href="#ic-heart"/></svg>`;
      const svg = span.firstElementChild;
      svg.style.left = `${leftPct}%`;
      svg.style.top = '28%';
      svg.style.setProperty('--dx', `${dx}px`);
      svg.style.setProperty('--rot', `${rot}deg`);
      svg.style.animationDelay = `${delay}s`;
      container.appendChild(svg);
      svg.addEventListener('animationend', () => svg.remove(), { once: true });
    }
  }

  /* =========================================================================
     4.5. CẢNH BÁO WEBVIEW TRONG APP & LƯU ẢNH (WEB SHARE / READY-TO-SHARE / JSZIP)
     ========================================================================= */
  function initInAppBanner() {
    const banner = document.getElementById('inappBanner');
    if (!banner) return;
    const ua = navigator.userAgent || '';
    const isInAppBrowser = /FBAN|FBAV|Messenger|Zalo|Instagram|Line/i.test(ua);
    if (!isInAppBrowser) return;
    banner.hidden = false;
    const closeBtn = document.getElementById('inappBannerClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        banner.hidden = true;
      });
    }
  }

  function resolvePhotoFetchUrl(src) {
    if (!src) return '';
    try {
      const parsed = new URL(src, window.location.href);
      if (parsed.origin !== window.location.origin && /^https?:$/i.test(parsed.protocol)) {
        return `/api/photo?url=${encodeURIComponent(parsed.href)}`;
      }
      return parsed.href;
    } catch (_) {
      return src;
    }
  }

  function extractOriginalFilename(src, fallbackBase) {
    const cleanPath = String(src || '').split('?')[0].split('#')[0];
    let base = cleanPath.split('/').pop() || '';
    try {
      base = decodeURIComponent(base);
    } catch (_) { /* keep raw */ }
    base = base.replace(/[\\/:*?"<>|]/g, '_').trim();
    if (!base || base.startsWith('.')) {
      base = `${fallbackBase || 'anh-ky-niem'}.jpg`;
    }
    if (!/\.(jpe?g|png|webp|gif|heic)$/i.test(base)) {
      base += '.jpg';
    }
    return base;
  }

  function dedupeFilename(fileName, usedNames) {
    const key = fileName.toLowerCase();
    if (!usedNames.has(key)) {
      usedNames.add(key);
      return fileName;
    }
    const dotIdx = fileName.lastIndexOf('.');
    const stem = dotIdx > 0 ? fileName.slice(0, dotIdx) : fileName;
    const ext = dotIdx > 0 ? fileName.slice(dotIdx) : '.jpg';
    let counter = 2;
    while (usedNames.has(`${stem}_${counter}${ext}`.toLowerCase())) {
      counter += 1;
    }
    const unique = `${stem}_${counter}${ext}`;
    usedNames.add(unique.toLowerCase());
    return unique;
  }

  async function fetchPhotoAsFile(src, fileName, signal) {
    const fetchUrl = resolvePhotoFetchUrl(src);
    const res = await window.fetch(fetchUrl, { signal, cache: 'force-cache' });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    const rawBlob = await res.blob();
    const isPng = /\.png$/i.test(fileName) || rawBlob.type === 'image/png';
    const isWebp = /\.webp$/i.test(fileName) || rawBlob.type === 'image/webp';
    const mimeType = isPng ? 'image/png' : isWebp ? 'image/webp' : 'image/jpeg';
    return new File([rawBlob], fileName, { type: mimeType });
  }

  async function fetchFilesWithConcurrency(items, options) {
    const concurrency = Math.max(1, Math.min(8, (options && options.concurrency) || 8));
    const signal = options && options.signal;
    const onProgress = options && options.onProgress;
    const total = items.length;
    const usedNames = new Set();
    const planned = items.map((item, idx) => ({
      src: item.src,
      fileName: dedupeFilename(extractOriginalFilename(item.src, `anh-${idx + 1}`), usedNames)
    }));

    const results = new Array(total);
    let nextIdx = 0;
    let doneCount = 0;
    let firstError = null;

    async function worker() {
      while (nextIdx < total) {
        if (signal && signal.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }
        const idx = nextIdx;
        nextIdx += 1;
        const job = planned[idx];
        try {
          results[idx] = await fetchPhotoAsFile(job.src, job.fileName, signal);
          doneCount += 1;
          if (onProgress) onProgress(doneCount, total);
        } catch (err) {
          if (err && err.name === 'AbortError') throw err;
          if (!firstError) firstError = err;
          doneCount += 1;
          if (onProgress) onProgress(doneCount, total);
        }
      }
    }

    const workers = [];
    const workerCount = Math.min(concurrency, total);
    for (let w = 0; w < workerCount; w += 1) {
      workers.push(worker());
    }
    await Promise.all(workers);

    if (signal && signal.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    const files = results.filter(Boolean);
    if (!files.length && firstError) throw firstError;
    return files;
  }

  function canSharePhotoFiles(files) {
    if (!files || !files.length) return false;
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return false;
    if (typeof navigator.canShare !== 'function') return false;
    try {
      return navigator.canShare({ files });
    } catch (_) {
      return false;
    }
  }

  async function tryWebShareFiles(files, title) {
    if (!canSharePhotoFiles(files)) return 'fallback';
    try {
      await navigator.share({
        files,
        title: title || 'Ảnh kỷ niệm – Dấu Ấn 60 Năm'
      });
      return 'shared';
    } catch (err) {
      if (err && err.name === 'AbortError') return 'aborted';
      if (err && err.name === 'NotAllowedError') return 'not_allowed';
      return 'fallback';
    }
  }

  function triggerAnchorDownload(blob, fileName) {
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
  }

  async function downloadFilesFallback(files, zipName, onStatus) {
    if (!files || !files.length) return;
    if (files.length === 1) {
      triggerAnchorDownload(files[0], files[0].name);
      showToast('Đã tải ảnh về máy!', 2400);
      return;
    }
    if (typeof window.JSZip === 'function') {
      if (onStatus) onStatus(`Đang đóng gói ${files.length} ảnh (.zip)...`);
      const zip = new window.JSZip();
      files.forEach((file) => {
        zip.file(file.name, file, { compression: 'STORE' });
      });
      const zipBlob = await zip.generateAsync({
        type: 'blob',
        compression: 'STORE'
      });
      triggerAnchorDownload(zipBlob, zipName || 'dau-an-60-nam-album.zip');
      showToast(`Đã tải xong ${files.length} ảnh (.zip)!`, 2800);
      return;
    }
    // Fallback dự phòng nếu CDN JSZip chưa kịp tải
    files.forEach((file, idx) => {
      window.setTimeout(() => triggerAnchorDownload(file, file.name), idx * 250);
    });
    showToast(`Đang tải ${files.length} ảnh về máy...`, 2600);
  }

  /* =========================================================================
     5. LIGHTBOX DÙNG CHUNG (Hỗ trợ pinch zoom, chạm đúp, vuốt chuyển ảnh)
     ========================================================================= */
  function createLightbox() {
    const root = document.getElementById('lightbox');
    if (!root) return null;

    const stage = document.getElementById('lbStage');
    const imgEl = document.getElementById('lbImg');
    const downloadBtn = document.getElementById('lbDownload');
    const closeBtn = document.getElementById('lbClose');
    const prevBtn = document.getElementById('lbPrev');
    const nextBtn = document.getElementById('lbNext');
    const captionEl = document.getElementById('lbCaptionText');
    const counterEl = document.getElementById('lbCounter');

    let items = [];
    let currentIndex = 0;
    let scale = 1;
    let tx = 0;
    let ty = 0;
    let lastTapTime = 0;
    let lastFocus = null;
    let lbReadyToShare = null;

    function setLbDownloadLabel(text, isReady) {
      if (!downloadBtn) return;
      const span = downloadBtn.querySelector('span');
      if (span) span.textContent = text;
      downloadBtn.classList.toggle('is-ready-share', Boolean(isReady));
    }

    function resetLbReadyToShare() {
      lbReadyToShare = null;
      setLbDownloadLabel('Lưu ảnh', false);
    }

    const pointers = new Map();
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let pinchStartTx = 0;
    let pinchStartTy = 0;
    let pinchMid = { x: 0, y: 0 };

    let dragStart = null;
    let swipeDeltaX = 0;
    let swipeDeltaY = 0;
    let dragMode = ''; // 'pan' | 'swipeX' | 'swipeY'

    function applyTransform(animate) {
      imgEl.classList.toggle('is-animating', Boolean(animate));
      imgEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) translate(-50%, -50%)`;
    }

    function clampTranslation() {
      if (scale <= 1) {
        tx = 0;
        ty = 0;
        return;
      }
      const maxX = Math.max(0, (imgEl.offsetWidth * scale - stage.clientWidth) / 2);
      const maxY = Math.max(0, (imgEl.offsetHeight * scale - stage.clientHeight) / 2);
      tx = Math.max(-maxX, Math.min(maxX, tx));
      ty = Math.max(-maxY, Math.min(maxY, ty));
    }

    function resetZoom(animate) {
      scale = 1;
      tx = 0;
      ty = 0;
      applyTransform(animate);
    }

    function renderSlide() {
      if (!items.length) return;
      const item = items[currentIndex];
      resetZoom(false);
      resetLbReadyToShare();
      root.classList.add('is-loading');
      imgEl.style.opacity = '0';

      const onLoad = () => {
        root.classList.remove('is-loading');
        imgEl.style.opacity = '1';
      };
      const onError = () => {
        root.classList.remove('is-loading');
        imgEl.style.opacity = '0.3';
        console.warn('[Lightbox] Không tải được ảnh:', item.src);
      };

      imgEl.onload = onLoad;
      imgEl.onerror = onError;
      imgEl.src = item.src;
      imgEl.alt = item.caption || 'Ảnh kỷ niệm';
      if (imgEl.complete && imgEl.naturalWidth > 0) onLoad();

      captionEl.textContent = item.caption || '';
      counterEl.textContent = items.length > 1 ? `${currentIndex + 1} / ${items.length}` : '';
      const hideNav = items.length <= 1;
      prevBtn.hidden = hideNav;
      nextBtn.hidden = hideNav;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === items.length - 1;
    }

    function open(list, index) {
      if (!Array.isArray(list) || !list.length) return;
      lastFocus = document.activeElement;
      items = list;
      currentIndex = Math.max(0, Math.min(index || 0, list.length - 1));
      renderSlide();
      root.classList.add('is-open');
      root.setAttribute('aria-hidden', 'false');
      lockScroll(true);
      closeBtn.focus({ preventScroll: true });
    }

    function close() {
      if (!root.classList.contains('is-open')) return;
      root.classList.remove('is-open');
      root.setAttribute('aria-hidden', 'true');
      lockScroll(false);
      resetZoom(false);
      resetLbReadyToShare();
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
      }
    }

    function step(delta) {
      const next = currentIndex + delta;
      if (next < 0 || next >= items.length) return;
      currentIndex = next;
      renderSlide();
    }

    closeBtn.addEventListener('click', close);
    if (downloadBtn) {
      downloadBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const item = items[currentIndex];
        if (!item || !item.src) return;

        // Lần chạm thứ 2 sau NotAllowedError: gọi navigator.share() NGAY LẬP TỨC không qua await fetch
        if (lbReadyToShare && lbReadyToShare.length) {
          const readyFiles = lbReadyToShare;
          resetLbReadyToShare();
          const outcome = await tryWebShareFiles(readyFiles, item.caption || 'Ảnh kỷ niệm');
          if (outcome === 'fallback') {
            await downloadFilesFallback(readyFiles);
          }
          return;
        }

        downloadBtn.disabled = true;
        setLbDownloadLabel('Đang tải...', false);
        try {
          const originalName = extractOriginalFilename(item.src, 'dau-an-60-nam');
          const file = await fetchPhotoAsFile(item.src, originalName);
          const files = [file];
          const outcome = await tryWebShareFiles(files, item.caption || 'Ảnh kỷ niệm');
          if (outcome === 'not_allowed') {
            lbReadyToShare = files;
            setLbDownloadLabel('Bấm để Lưu vào Album', true);
            showToast('Ảnh đã sẵn sàng! Chạm "Bấm để Lưu vào Album" → chọn "Lưu hình ảnh".', 3400);
          } else if (outcome === 'fallback') {
            setLbDownloadLabel('Lưu ảnh', false);
            await downloadFilesFallback(files);
          } else {
            setLbDownloadLabel('Lưu ảnh', false);
          }
        } catch (_) {
          setLbDownloadLabel('Lưu ảnh', false);
          showToast('Không thể tải ảnh lúc này, vui lòng thử lại!', 2600);
        } finally {
          downloadBtn.disabled = false;
        }
      });
    }
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); step(-1); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); step(1); });

    // Cử chỉ chạm & chuột trên stage
    function distance(a, b) {
      return Math.hypot(a.x - b.x, a.y - b.y);
    }

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (stage.setPointerCapture) {
        try { stage.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      }

      if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        pinchStartDist = Math.max(10, distance(pts[0], pts[1]));
        pinchStartScale = scale;
        pinchStartTx = tx;
        pinchStartTy = ty;
        const rect = stage.getBoundingClientRect();
        pinchMid = {
          x: (pts[0].x + pts[1].x) / 2 - (rect.left + rect.width / 2),
          y: (pts[0].y + pts[1].y) / 2 - (rect.top + rect.height / 2)
        };
        dragMode = 'pinch';
        return;
      }

      if (pointers.size === 1) {
        dragStart = { x: e.clientX, y: e.clientY, tx, ty };
        swipeDeltaX = 0;
        swipeDeltaY = 0;
        dragMode = scale > 1 ? 'pan' : '';
      }
    });

    stage.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 2 && dragMode === 'pinch') {
        const pts = Array.from(pointers.values());
        const dist = distance(pts[0], pts[1]);
        const nextScale = Math.max(1, Math.min(4, pinchStartScale * (dist / pinchStartDist)));
        const ratio = nextScale / pinchStartScale;
        scale = nextScale;
        tx = pinchMid.x * (1 - ratio) + pinchStartTx * ratio;
        ty = pinchMid.y * (1 - ratio) + pinchStartTy * ratio;
        clampTranslation();
        applyTransform(false);
        return;
      }

      if (pointers.size === 1 && dragStart) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (dragMode === 'pan') {
          tx = dragStart.tx + dx;
          ty = dragStart.ty + dy;
          clampTranslation();
          applyTransform(false);
        } else {
          if (!dragMode && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
            dragMode = Math.abs(dx) >= Math.abs(dy) ? 'swipeX' : 'swipeY';
          }
          if (dragMode === 'swipeX') {
            swipeDeltaX = dx;
            tx = dx * 0.45;
            applyTransform(false);
          } else if (dragMode === 'swipeY' && dy > 0) {
            swipeDeltaY = dy;
            ty = dy * 0.6;
            applyTransform(false);
          }
        }
      }
    });

    function handlePointerEnd(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);

      if (dragMode === 'pinch' && pointers.size < 2) {
        if (scale <= 1.04) resetZoom(true);
        else {
          clampTranslation();
          applyTransform(true);
        }
        dragMode = '';
        dragStart = null;
        return;
      }

      if (pointers.size === 0 && dragStart) {
        const moved = Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y);
        if (dragMode === 'swipeX') {
          if (swipeDeltaX < -55 && currentIndex < items.length - 1) step(1);
          else if (swipeDeltaX > 55 && currentIndex > 0) step(-1);
          else resetZoom(true);
        } else if (dragMode === 'swipeY') {
          if (swipeDeltaY > 95) close();
          else resetZoom(true);
        } else if (moved < 10) {
          const now = Date.now();
          if (now - lastTapTime < 280) {
            if (scale > 1) {
              resetZoom(true);
            } else {
              const rect = stage.getBoundingClientRect();
              const cx = e.clientX - (rect.left + rect.width / 2);
              const cy = e.clientY - (rect.top + rect.height / 2);
              scale = 2.2;
              tx = -cx * 1.2;
              ty = -cy * 1.2;
              clampTranslation();
              applyTransform(true);
            }
            lastTapTime = 0;
          } else {
            lastTapTime = now;
          }
        }
        dragMode = '';
        dragStart = null;
      }
    }

    stage.addEventListener('pointerup', handlePointerEnd);
    stage.addEventListener('pointercancel', handlePointerEnd);

    document.addEventListener('keydown', (e) => {
      if (!root.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });

    return { open, close };
  }

  /* =========================================================================
     6. TRANG CHỦ (index.html)
     ========================================================================= */
  function initIndex(lightbox) {
    const hero = document.getElementById('hero');
    const heroTop = document.querySelector('.hero-top');
    const heroLeft = document.querySelector('.hero-left');
    const heroRight = document.querySelector('.hero-right');
    const heroShape = document.querySelector('.hero-shape');

    // Dựng đường cong chữ Z ngược mượt mà cho Header
    function updateHeroShape() {
      if (!heroTop || !heroLeft || !heroRight || !heroShape) return;
      const W = heroTop.clientWidth;
      const H = heroTop.clientHeight;
      if (!W || !H) return;

      const padBottom = 18;
      const yLeft = Math.round(heroLeft.offsetTop + heroLeft.offsetHeight + padBottom);
      const yRight = Math.round(H);
      const xSplit = Math.round(heroRight.offsetLeft + 2);
      const diff = Math.max(12, yRight - yLeft);
      const R = Math.min(24, Math.floor(diff / 2) - 1, Math.floor(xSplit / 3));

      heroShape.setAttribute('viewBox', `0 0 ${W} ${H}`);

      const fillPath =
        `M 0,0 L ${W},0 L ${W},${yRight} ` +
        `L ${xSplit + R},${yRight} Q ${xSplit},${yRight} ${xSplit},${yRight - R} ` +
        `L ${xSplit},${yLeft + R} Q ${xSplit},${yLeft} ${xSplit - R},${yLeft} ` +
        `L 0,${yLeft} Z`;

      const linePath =
        `M 0,${yLeft} L ${xSplit - R},${yLeft} ` +
        `Q ${xSplit},${yLeft} ${xSplit},${yLeft + R} ` +
        `L ${xSplit},${yRight - R} Q ${xSplit},${yRight} ${xSplit + R},${yRight} ` +
        `L ${W},${yRight}`;

      const innerOffset = 5;
      const innerPath =
        `M 0,${yLeft - innerOffset} L ${xSplit - R},${yLeft - innerOffset} ` +
        `Q ${xSplit - innerOffset},${yLeft - innerOffset} ${xSplit - innerOffset},${yLeft + R} ` +
        `L ${xSplit - innerOffset},${yRight - R} Q ${xSplit - innerOffset},${yRight - innerOffset} ${xSplit + R},${yRight - innerOffset} ` +
        `L ${W},${yRight - innerOffset}`;

      heroShape.querySelector('.hero-shape__fill').setAttribute('d', fillPath);
      heroShape.querySelector('.hero-shape__line').setAttribute('d', linePath);
      heroShape.querySelector('.hero-shape__inner').setAttribute('d', innerPath);

      heroTop.classList.add('is-shaped');
      if (hero) {
        const notch = Math.max(20, Math.round(yRight - yLeft));
        hero.style.setProperty('--hero-notch', `${notch}px`);
      }
    }

    updateHeroShape();
    window.addEventListener('resize', updateHeroShape);
    if (window.ResizeObserver && heroTop) {
      const ro = new ResizeObserver(updateHeroShape);
      ro.observe(heroTop);
      if (heroLeft) ro.observe(heroLeft);
      if (heroRight) ro.observe(heroRight);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateHeroShape);
    }

    // Hiệu ứng sao rơi nhẹ, chậm theo chiều dài trang từ Header xuống Footer và mờ dần ở cuối
    const starfallLayer = document.getElementById('starfallLayer');
    const indexPageEl = document.querySelector('.page--index');
    if (starfallLayer && indexPageEl) {
      const updateStarfallHeight = () => {
        const h = Math.max(2600, indexPageEl.scrollHeight + 40);
        starfallLayer.style.setProperty('--fall-h', `${h}px`);
      };
      const starPath = 'M12 1.2l3.15 6.85 7.45.88-5.52 5.1 1.48 7.37L12 17.72 5.44 21.4l1.48-7.37L1.4 8.93l7.45-.88z';
      const starSpecs = [
        // Sao nhỏ rõ cánh (14px–17px) – rơi chậm, nhẹ nhàng
        { x: 6,  sz: 14, dur: 38, delay: -6,  op: 0.56, drift: 18,  rot: 185,  cls: '' },
        { x: 20, sz: 15, dur: 76, delay: -22, op: 0.52, drift: -16, rot: -155, cls: 'starfall-star--sage' },
        { x: 35, sz: 16, dur: 46, delay: -18, op: 0.56, drift: 22,  rot: 210,  cls: 'starfall-star--blush' },
        { x: 52, sz: 14, dur: 84, delay: -48, op: 0.50, drift: -18, rot: -190, cls: '' },
        { x: 67, sz: 17, dur: 34, delay: -12, op: 0.56, drift: 16,  rot: 220,  cls: 'starfall-star--blush' },
        { x: 82, sz: 15, dur: 68, delay: -38, op: 0.52, drift: -14, rot: -165, cls: 'starfall-star--sage' },
        { x: 92, sz: 16, dur: 50, delay: -30, op: 0.54, drift: -18, rot: 175,  cls: '' },
        // Sao cỡ vừa (20px–28px)
        { x: 11, sz: 22, dur: 42, delay: -24, op: 0.50, drift: 24,  rot: 195,  cls: 'starfall-star--blush' },
        { x: 24, sz: 26, dur: 66, delay: -11, op: 0.48, drift: -22, rot: -160, cls: '' },
        { x: 39, sz: 20, dur: 36, delay: -19, op: 0.52, drift: 20,  rot: 225,  cls: 'starfall-star--sage' },
        { x: 55, sz: 28, dur: 80, delay: -44, op: 0.46, drift: -24, rot: -145, cls: 'starfall-star--blush' },
        { x: 70, sz: 21, dur: 52, delay: -9,  op: 0.50, drift: 18,  rot: 185,  cls: '' },
        { x: 85, sz: 25, dur: 88, delay: -60, op: 0.46, drift: -20, rot: -170, cls: 'starfall-star--blush' },
        { x: 16, sz: 24, dur: 60, delay: -41, op: 0.48, drift: 16,  rot: 165,  cls: '' },
        { x: 46, sz: 22, dur: 72, delay: -28, op: 0.48, drift: -18, rot: -180, cls: 'starfall-star--sage' },
        { x: 75, sz: 27, dur: 40, delay: -16, op: 0.48, drift: 22,  rot: 205,  cls: 'starfall-star--blush' },
        { x: 89, sz: 20, dur: 68, delay: -50, op: 0.50, drift: -16, rot: -155, cls: '' },
        { x: 61, sz: 24, dur: 54, delay: -36, op: 0.48, drift: 20,  rot: 170,  cls: 'starfall-star--sage' },
        // Sao lớn nổi bật rõ dáng ngôi sao (32px–42px)
        { x: 8,  sz: 34, dur: 74, delay: -16, op: 0.40, drift: 26,  rot: 140,  cls: 'starfall-star--blush' },
        { x: 28, sz: 32, dur: 48, delay: -34, op: 0.42, drift: -24, rot: -165, cls: '' },
        { x: 42, sz: 42, dur: 92, delay: -66, op: 0.36, drift: 28,  rot: 130,  cls: 'starfall-star--blush' },
        { x: 58, sz: 36, dur: 58, delay: -6,  op: 0.40, drift: -22, rot: -150, cls: '' },
        { x: 73, sz: 40, dur: 84, delay: -52, op: 0.36, drift: 24,  rot: 155,  cls: 'starfall-star--sage' },
        { x: 84, sz: 33, dur: 44, delay: -28, op: 0.42, drift: -26, rot: -185, cls: 'starfall-star--blush' },
        { x: 18, sz: 38, dur: 70, delay: -42, op: 0.38, drift: -20, rot: 145,  cls: '' },
        { x: 64, sz: 35, dur: 62, delay: -49, op: 0.40, drift: 22,  rot: -160, cls: 'starfall-star--blush' }
      ];
      const popStar = (svg, spec) => {
        if (svg.classList.contains('is-popped')) return;
        const layerRect = starfallLayer.getBoundingClientRect();
        const starRect = svg.getBoundingClientRect();
        const cx = starRect.left - layerRect.left + starRect.width / 2;
        const cy = starRect.top - layerRect.top + starRect.height / 2;
        const color =
          spec.cls === 'starfall-star--blush'
            ? '#D8A48F'
            : spec.cls === 'starfall-star--sage'
              ? '#8FA38B'
              : '#C9B462';

        svg.classList.add('is-popped');

        // Vòng sóng nổ bóng bay
        const ring = document.createElement('span');
        ring.className = 'star-pop-ring';
        ring.style.left = `${cx.toFixed(1)}px`;
        ring.style.top = `${cy.toFixed(1)}px`;
        ring.style.setProperty('--pop-sz', `${Math.max(26, spec.sz * 1.45)}px`);
        ring.style.setProperty('--pop-color', color);
        starfallLayer.appendChild(ring);
        ring.addEventListener('animationend', () => ring.remove(), { once: true });

        // 9 mảnh tia sáng (giảm còn 6 mảnh trên máy yếu để luôn giữ 60fps)
        const sparkCount = PERF_PROFILE.isLite ? 6 : 9;
        const palette = [color, '#FFE28A', '#F2B4A0', '#FFFFFF'];
        for (let k = 0; k < sparkCount; k++) {
          const angle = (Math.PI * 2 * k) / sparkCount + (Math.random() - 0.5) * 0.45;
          const dist = Math.max(22, spec.sz * 0.95) + Math.random() * 24;
          const tx = Math.cos(angle) * dist;
          const ty = Math.sin(angle) * dist + 10;
          const spark = document.createElement('span');
          spark.className = 'star-pop-spark';
          spark.style.left = `${cx.toFixed(1)}px`;
          spark.style.top = `${cy.toFixed(1)}px`;
          spark.style.setProperty('--tx', `${tx.toFixed(1)}px`);
          spark.style.setProperty('--ty', `${ty.toFixed(1)}px`);
          spark.style.setProperty('--sp-sz', `${(4 + Math.random() * 4).toFixed(1)}px`);
          spark.style.setProperty('--pop-color', palette[k % palette.length]);
          starfallLayer.appendChild(spark);
          spark.addEventListener('animationend', () => spark.remove(), { once: true });
        }

        // Sau 2.4 giây cho ngôi sao rơi lại từ đầu trang để bầu trời sao luôn sống động
        window.setTimeout(() => {
          svg.style.setProperty('--delay', '0s');
          svg.classList.remove('is-popped');
          void svg.offsetWidth;
        }, 2400);
      };

      const activeSpecs = PERF_PROFILE.isLite
        ? starSpecs.filter((_, idx) => idx % 3 === 0)
        : starSpecs.filter((_, idx) => idx % 3 !== 2);
      const starNodes = [];
      const frag = document.createDocumentFragment();
      activeSpecs.forEach((s) => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('class', `starfall-star${s.cls ? ' ' + s.cls : ''}`);
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', starPath);
        svg.appendChild(path);
        svg.style.setProperty('--x', `${s.x}%`);
        svg.style.setProperty('--sz', `${s.sz}px`);
        svg.style.setProperty('--dur', `${s.dur}s`);
        svg.style.setProperty('--delay', `${s.delay}s`);
        svg.style.setProperty('--op', String(s.op));
        svg.style.setProperty('--drift', `${s.drift}px`);
        svg.style.setProperty('--rot', `${s.rot}deg`);
        starNodes.push({ svg, spec: s });
        frag.appendChild(svg);
      });
      starfallLayer.appendChild(frag);
      updateStarfallHeight();
      window.addEventListener('resize', updateStarfallHeight);
      window.addEventListener('load', updateStarfallHeight, { once: true });
      if ('ResizeObserver' in window) {
        new ResizeObserver(updateStarfallHeight).observe(indexPageEl);
      }

      // Bắt chạm toàn trang (Header -> Footer) với bán kính nhận chạm rộng >= 38px quanh mỗi ngôi sao
      document.addEventListener(
        'pointerdown',
        (e) => {
          if (e.target && e.target.closest('a, button, input, textarea, [role="button"], .modal, .lightbox, .bottom-nav')) {
            return;
          }
          const px = e.clientX;
          const py = e.clientY;
          let best = null;
          let bestDist = Infinity;
          for (let i = 0; i < starNodes.length; i++) {
            const node = starNodes[i];
            if (node.svg.classList.contains('is-popped')) continue;
            const rect = node.svg.getBoundingClientRect();
            if (rect.bottom < -40 || rect.top > window.innerHeight + 40) continue;
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const hitRadius = Math.max(38, rect.width * 1.15);
            const dist = Math.hypot(px - cx, py - cy);
            if (dist <= hitRadius && dist < bestDist) {
              bestDist = dist;
              best = node;
            }
          }
          if (best) popStar(best.svg, best.spec);
        },
        { passive: true }
      );
    }

    // Tooltip avatar Quote Card
    const avatarBtn = document.getElementById('avatarBtn');
    const avatarWrap = avatarBtn ? avatarBtn.closest('.avatar-wrap') : null;
    let tooltipTimer = null;
    if (avatarBtn && avatarWrap) {
      avatarBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = avatarWrap.classList.toggle('is-tooltip');
        window.clearTimeout(tooltipTimer);
        if (open) {
          tooltipTimer = window.setTimeout(() => avatarWrap.classList.remove('is-tooltip'), 3500);
        }
      });
      document.addEventListener('click', (e) => {
        if (!avatarWrap.contains(e.target)) avatarWrap.classList.remove('is-tooltip');
      });
    }

    // Hiệu ứng thu nhỏ 20% rồi bật về kích thước cũ + vòng sóng kép khi chạm Logo trường
    const logoBtn = document.getElementById('logoBtn');
    const logoRing = document.getElementById('logoRippleRing');
    const logoRing2 = document.getElementById('logoRippleRing2');
    if (logoBtn) {
      logoBtn.addEventListener('click', () => {
        logoBtn.classList.remove('is-bouncing');
        void logoBtn.offsetWidth;
        logoBtn.classList.add('is-bouncing');
        [logoRing, logoRing2].forEach((ring) => {
          if (!ring) return;
          ring.classList.remove('is-active');
          void ring.offsetWidth;
          ring.classList.add('is-active');
        });
      });
    }

    // Nút Niên khóa K31 / K32 cuộn mượt xuống đúng quyển sổ Album
    document.querySelectorAll('[data-scroll-album]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selector = btn.getAttribute('data-scroll-album');
        const target = document.querySelector(selector);
        if (!target) return;
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'center'
        });
        target.classList.remove('is-highlight');
        void target.offsetWidth;
        target.classList.add('is-highlight');
        window.setTimeout(() => target.classList.remove('is-highlight'), 1400);
      });
    });

    // Hiệu ứng đổi ảnh mượt mà với tốc độ khác nhau cho 4 khung ảnh trang chủ
    // Tự tạm dừng khi phần Hero ra khỏi màn hình & tiết kiệm dữ liệu khi bật Save-Data / mạng chậm
    const heroSectionEl = document.getElementById('hero');
    let heroInView = true;
    if (heroSectionEl && 'IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          heroInView = entries[0] ? entries[0].isIntersecting : true;
        },
        { threshold: 0.05 }
      ).observe(heroSectionEl);
    }

    if (!PERF_PROFILE.isSaveData) Object.keys(HOME_SLIDESHOWS).forEach((key) => {
      const cfg = HOME_SLIDESHOWS[key];
      if (!cfg || !Array.isArray(cfg.images) || cfg.images.length < 2) return;
      const baseImg = document.querySelector(`img[data-img="${key}"]`);
      const frame = baseImg ? baseImg.closest('.img-frame') : null;
      if (!baseImg || !frame) return;

      const overlay = document.createElement('img');
      overlay.className = 'slideshow-layer';
      overlay.alt = '';
      overlay.decoding = 'async';
      overlay.setAttribute('aria-hidden', 'true');
      frame.appendChild(overlay);

      let currentIdx = 0;
      let isTransitioning = false;

      const advance = () => {
        if (document.hidden || !heroInView || isTransitioning) return;
        const lb = document.getElementById('lightbox');
        if (lb && lb.classList.contains('is-open')) return;

        const nextIdx = (currentIdx + 1) % cfg.images.length;
        const nextSrc = cfg.images[nextIdx];
        isTransitioning = true;

        const preloader = new Image();
        preloader.onload = () => {
          // Đặt ảnh mới sẵn sàng ngoài mép phải (không transition)
          overlay.classList.add('is-slide-reset');
          overlay.classList.remove('is-sliding-in');
          overlay.src = nextSrc;
          overlay.style.visibility = 'visible';
          void overlay.offsetWidth;

          // Trượt ảnh mới vào từ phải sang trái, đồng thời đẩy nhẹ ảnh cũ sang trái
          overlay.classList.remove('is-slide-reset');
          baseImg.classList.remove('is-slide-reset');
          baseImg.classList.add('is-sliding-out');
          overlay.classList.add('is-sliding-in');

          window.setTimeout(() => {
            baseImg.classList.add('is-slide-reset');
            overlay.classList.add('is-slide-reset');
            baseImg.src = nextSrc;
            baseImg.classList.remove('is-sliding-out');
            overlay.classList.remove('is-sliding-in');
            overlay.style.visibility = '';
            void baseImg.offsetWidth;
            baseImg.classList.remove('is-slide-reset');
            overlay.classList.remove('is-slide-reset');
            currentIdx = nextIdx;
            isTransitioning = false;
          }, 880);
        };
        preloader.onerror = () => {
          currentIdx = nextIdx;
          isTransitioning = false;
        };
        preloader.src = nextSrc;
      };

      const startCycle = () => {
        window.setTimeout(() => {
          advance();
          window.setInterval(advance, cfg.intervalMs);
        }, cfg.initialDelayMs + 1500);
      };
      if (document.readyState === 'complete') {
        startCycle();
      } else {
        window.addEventListener('load', startCycle, { once: true });
      }
    });

    // Lightbox cho nhóm ảnh Hero
    const heroTriggers = Array.from(document.querySelectorAll('[data-lightbox-group="hero"]'));
    const heroItems = heroTriggers.map((btn) => {
      const img = btn.querySelector('img');
      return {
        src: img ? img.currentSrc || img.getAttribute('src') || IMAGE_CONFIG[img.dataset.img] : '',
        caption: img ? img.dataset.caption || img.alt : ''
      };
    });
    heroTriggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (!lightbox) return;
        const liveItems = heroTriggers.map((el, i) => {
          const img = el.querySelector('img');
          return {
            src: (img && (img.getAttribute('src') || heroItems[i].src)) || '',
            caption: (img && (img.dataset.caption || img.alt)) || ''
          };
        });
        lightbox.open(liveItems, idx);
      });
    });

    // Scroll reveal mượt mà
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if ('IntersectionObserver' in window && !prefersReducedMotion()) {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revObs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Modal chi tiết cựu học sinh
    const alumniModal = document.getElementById('alumniModal');
    const alumniModalFrame = document.getElementById('alumniModalFrame');
    const alumniModalImg = document.getElementById('alumniModalImg');
    const alumniModalName = document.getElementById('alumniModalName');
    const alumniModalJob = document.getElementById('alumniModalJob');
    const alumniModalMeta = document.getElementById('alumniModalMeta');
    const alumniModalBio = document.getElementById('alumniModalBio');
    const alumniDownloadBtn = document.getElementById('alumniDownloadBtn');
    let currentAlumniPerson = null;
    let activeTrackPause = null;
    let modalLastFocus = null;
    let alumniReadyToShare = null;

    function resetAlumniDownloadBtn() {
      alumniReadyToShare = null;
      if (!alumniDownloadBtn) return;
      alumniDownloadBtn.classList.remove('is-ready-share');
      const span = alumniDownloadBtn.querySelector('span');
      if (span) span.textContent = 'Lưu ảnh về máy';
    }

    function openAlumniModal(person, resumeCb) {
      if (!alumniModal) return;
      modalLastFocus = document.activeElement;
      activeTrackPause = resumeCb || null;
      currentAlumniPerson = person;
      resetAlumniDownloadBtn();
      const displayName = person.name || nameFromPath(person.image);
      alumniModalName.textContent = displayName;
      alumniModalJob.textContent = person.job || '';
      alumniModalMeta.textContent = person.className || '';
      alumniModalMeta.hidden = !person.className;
      alumniModalBio.textContent = person.bio || '';
      alumniModalBio.hidden = !person.bio;
      bindImage(alumniModalImg, person.image, alumniModalFrame);

      alumniModal.classList.add('is-open');
      alumniModal.setAttribute('aria-hidden', 'false');
      lockScroll(true);
      const closeBtn = alumniModal.querySelector('[data-modal-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeAlumniModal() {
      if (!alumniModal || !alumniModal.classList.contains('is-open')) return;
      alumniModal.classList.remove('is-open');
      alumniModal.setAttribute('aria-hidden', 'true');
      lockScroll(false);
      resetAlumniDownloadBtn();
      if (typeof activeTrackPause === 'function') activeTrackPause();
      activeTrackPause = null;
      if (modalLastFocus && typeof modalLastFocus.focus === 'function') {
        modalLastFocus.focus({ preventScroll: true });
      }
    }

    if (alumniDownloadBtn) {
      alumniDownloadBtn.addEventListener('click', async () => {
        if (!currentAlumniPerson || !currentAlumniPerson.image) return;
        const shareTitle = currentAlumniPerson.name || 'Cựu học sinh – Dấu Ấn 60 Năm';

        if (alumniReadyToShare && alumniReadyToShare.length) {
          const readyFiles = alumniReadyToShare;
          resetAlumniDownloadBtn();
          const outcome = await tryWebShareFiles(readyFiles, shareTitle);
          if (outcome === 'fallback') {
            await downloadFilesFallback(readyFiles);
          }
          return;
        }

        alumniDownloadBtn.disabled = true;
        try {
          const originalName = extractOriginalFilename(currentAlumniPerson.image, 'cuu-hoc-sinh');
          const file = await fetchPhotoAsFile(currentAlumniPerson.image, originalName);
          const files = [file];
          const outcome = await tryWebShareFiles(files, shareTitle);
          if (outcome === 'not_allowed') {
            alumniReadyToShare = files;
            alumniDownloadBtn.classList.add('is-ready-share');
            const span = alumniDownloadBtn.querySelector('span');
            if (span) span.textContent = 'Bấm để Lưu vào Album';
            showToast('Ảnh đã sẵn sàng! Chạm "Bấm để Lưu vào Album" → chọn "Lưu hình ảnh".', 3400);
          } else if (outcome === 'fallback') {
            await downloadFilesFallback(files);
          }
        } catch (_) {
          showToast('Không thể tải ảnh lúc này, vui lòng thử lại!', 2600);
        } finally {
          alumniDownloadBtn.disabled = false;
        }
      });
    }

    if (alumniModal) {
      alumniModal.addEventListener('click', (e) => {
        if (e.target === alumniModal || e.target.closest('[data-modal-close]')) {
          closeAlumniModal();
        }
      });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && alumniModal.classList.contains('is-open')) closeAlumniModal();
      });
    }

    // Dựng 2 dải Vinh danh Cựu học sinh (Auto-scroll phải -> trái + Vuốt vô tận 2 chiều)
    function initHonorTrack(trackEl, list, speedPxPerSec) {
      if (!trackEl || !Array.isArray(list) || !list.length) return;

      // Nhân 4 lần danh sách để vuốt vô tận mượt cả trái & phải dù có ít thẻ
      const fragment = document.createDocumentFragment();
      for (let copy = 0; copy < 4; copy++) {
        list.forEach((person, idx) => {
          const name = person.name || nameFromPath(person.image);
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'alumni-card';
          card.setAttribute('aria-label', `${name} – ${person.job}`);
          card.dataset.personIdx = String(idx);

          const frame = document.createElement('span');
          frame.className = 'img-frame photo-frame--alumni';
          const img = document.createElement('img');
          img.alt = name;
          img.loading = 'lazy';
          const fallback = document.createElement('span');
          fallback.className = 'img-fallback';
          fallback.textContent = 'Chưa cập nhật ảnh';
          frame.append(img, fallback);
          bindImage(img, person.image, frame);

          const nameSpan = document.createElement('span');
          nameSpan.className = 'alumni-name';
          nameSpan.textContent = name;

          const jobSpan = document.createElement('span');
          jobSpan.className = 'alumni-job';
          jobSpan.textContent = person.job || '';

          card.append(frame, nameSpan, jobSpan);
          fragment.appendChild(card);
        });
      }
      trackEl.appendChild(fragment);

      let singleWidth = 0;
      let virtualLeft = 0;
      let paused = false;
      let resumeTimer = null;
      let isDragging = false;
      let startX = 0;
      let startScroll = 0;
      let dragDistance = 0;
      let modalPaused = false;
      let lastTime = performance.now();

      function measureLoop() {
        const cards = trackEl.querySelectorAll('.alumni-card');
        if (cards.length < list.length * 2) return;
        const firstCopy = cards[0];
        const secondCopy = cards[list.length];
        singleWidth = secondCopy.offsetLeft - firstCopy.offsetLeft;
        if (singleWidth > 0 && trackEl.scrollLeft < singleWidth * 0.25) {
          trackEl.scrollLeft = singleWidth;
          virtualLeft = singleWidth;
        }
      }

      function normalizeInfinite() {
        if (!singleWidth) return;
        if (trackEl.scrollLeft >= singleWidth * 2) {
          trackEl.scrollLeft -= singleWidth;
          virtualLeft = trackEl.scrollLeft;
        } else if (trackEl.scrollLeft <= singleWidth * 0.35) {
          trackEl.scrollLeft += singleWidth;
          virtualLeft = trackEl.scrollLeft;
        }
      }

      function pauseAndScheduleResume(delayMs) {
        paused = true;
        window.clearTimeout(resumeTimer);
        if (typeof delayMs === 'number') {
          resumeTimer = window.setTimeout(() => {
            if (!modalPaused && !isDragging) {
              virtualLeft = trackEl.scrollLeft;
              lastTime = performance.now();
              paused = false;
            }
          }, delayMs);
        }
      }

      // Auto-scroll bằng requestAnimationFrame với delta-time (tự tạm dừng khi cuộn khỏi màn hình)
      let trackInView = true;
      let rafId = 0;
      function scheduleTick() {
        if (!rafId && trackInView && !document.hidden) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      }
      function tick(now) {
        rafId = 0;
        if (!trackInView || document.hidden) return;
        const dt = Math.min(50, Math.max(0, now - lastTime));
        lastTime = now;
        if (!singleWidth) measureLoop();
        if (!paused && !modalPaused && !isDragging && singleWidth > 0) {
          virtualLeft += (speedPxPerSec * dt) / 1000;
          if (virtualLeft >= singleWidth * 2) {
            virtualLeft -= singleWidth;
          } else if (virtualLeft <= singleWidth * 0.35) {
            virtualLeft += singleWidth;
          }
          trackEl.scrollLeft = virtualLeft;
        }
        scheduleTick();
      }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(
          (entries) => {
            trackInView = entries[0] ? entries[0].isIntersecting : true;
            if (trackInView) scheduleTick();
          },
          { rootMargin: '80px 0px' }
        ).observe(trackEl);
      }
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && trackInView) scheduleTick();
      });

      // Sự kiện chạm/vuốt trên điện thoại và kéo chuột trên desktop
      trackEl.addEventListener('touchstart', () => {
        pauseAndScheduleResume();
      }, { passive: true });

      trackEl.addEventListener('touchend', () => {
        normalizeInfinite();
        pauseAndScheduleResume(700);
      }, { passive: true });

      trackEl.addEventListener('touchcancel', () => {
        pauseAndScheduleResume(700);
      }, { passive: true });

      trackEl.addEventListener('scroll', () => {
        if (paused || isDragging) normalizeInfinite();
      }, { passive: true });

      trackEl.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return;
        isDragging = true;
        dragDistance = 0;
        startX = e.clientX;
        startScroll = trackEl.scrollLeft;
        trackEl.classList.add('is-dragging');
        pauseAndScheduleResume();
      });

      window.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        dragDistance = Math.max(dragDistance, Math.abs(dx));
        trackEl.scrollLeft = startScroll - dx;
        normalizeInfinite();
      });

      window.addEventListener('pointerup', () => {
        if (!isDragging) return;
        isDragging = false;
        trackEl.classList.remove('is-dragging');
        pauseAndScheduleResume(700);
      });

      trackEl.addEventListener('click', (e) => {
        if (dragDistance > 8) {
          e.preventDefault();
          dragDistance = 0;
          return;
        }
        const card = e.target.closest('.alumni-card');
        if (!card) return;
        const person = list[Number(card.dataset.personIdx) || 0];
        if (!person) return;
        modalPaused = true;
        pauseAndScheduleResume();
        openAlumniModal(person, () => {
          modalPaused = false;
          pauseAndScheduleResume(700);
        });
      });

      if (window.ResizeObserver) {
        new ResizeObserver(measureLoop).observe(trackEl);
      }
      window.requestAnimationFrame(() => {
        measureLoop();
        scheduleTick();
      });
      window.addEventListener('resize', measureLoop);
    }

    // 2 dải chạy 2 tốc độ khác nhau (px/giây) từ phải sang trái để tự nhiên
    initHonorTrack(document.querySelector('[data-honor-track="k31"]'), ALUMNI_DATA.k31, 58);
    initHonorTrack(document.querySelector('[data-honor-track="k32"]'), ALUMNI_DATA.k32, 38);

    // Tự động tạm dừng các animation trang trí (sao nhấp nháy, bó hoa, lá thư) khi cuộn khỏi màn hình để máy luôn mát
    if ('IntersectionObserver' in window) {
      const animSections = ['#hero', '#loi-tri-an', '#hop-thu']
        .map((sel) => document.querySelector(sel))
        .filter(Boolean);
      const animVisObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
          });
        },
        { rootMargin: '120px 0px' }
      );
      animSections.forEach((sec) => animVisObs.observe(sec));
    }

    // Hiệu ứng Zoom in 25% rồi nhỏ lại cho cuốn sổ Album trước khi chuyển trang
    document.querySelectorAll('[data-album-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || prefersReducedMotion()) return;
        e.preventDefault();
        const notebook = link.querySelector('.notebook');
        const href = link.getAttribute('href');
        if (!notebook || link.dataset.navigating === '1') {
          window.location.href = href;
          return;
        }
        link.dataset.navigating = '1';
        notebook.classList.add('is-zooming');
        window.setTimeout(() => {
          window.location.href = href;
        }, 620);
      });
    });

    // Hiệu ứng phản hồi lá thư ở Footer trên điện thoại
    const letterLink = document.querySelector('.letter-link');
    if (letterLink) {
      letterLink.addEventListener('pointerdown', () => letterLink.classList.add('is-pressed'));
      const clearPress = () => letterLink.classList.remove('is-pressed');
      letterLink.addEventListener('pointerup', clearPress);
      letterLink.addEventListener('pointercancel', clearPress);
    }

    // Mở thẳng ứng dụng Facebook / TikTok trên điện thoại nếu đã cài app (tự fallback về web nếu chưa cài)
    document.querySelectorAll('a[data-social-app]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const ua = navigator.userAgent || '';
        const isAndroid = /Android/i.test(ua);
        const isIOS = /iPhone|iPad|iPod/i.test(ua) && !window.MSStream;
        if (!isAndroid && !isIOS) return; // Máy tính giữ nguyên mở tab web mới

        const app = link.getAttribute('data-social-app');
        const webUrl = link.getAttribute('href');
        if (!webUrl) return;

        if (app === 'facebook') {
          const fbId = link.getAttribute('data-fb-id') || '';
          if (!fbId) return;
          e.preventDefault();
          if (isAndroid) {
            const fallback = encodeURIComponent(webUrl);
            window.location.href = `intent://profile/${fbId}#Intent;package=com.facebook.katana;scheme=fb;S.browser_fallback_url=${fallback};end`;
            return;
          }
          // iOS: thử mở trực tiếp app Facebook, nếu chưa cài sau 1.2s tự mở web
          let openedApp = false;
          const onHide = () => {
            openedApp = true;
          };
          document.addEventListener('visibilitychange', onHide, { once: true });
          window.addEventListener('pagehide', onHide, { once: true });
          window.location.href = `fb://profile/${fbId}`;
          window.setTimeout(() => {
            document.removeEventListener('visibilitychange', onHide);
            window.removeEventListener('pagehide', onHide);
            if (!openedApp && !document.hidden) {
              window.location.href = webUrl;
            }
          }, 1200);
          return;
        }

        if (app === 'tiktok') {
          e.preventDefault();
          if (isAndroid) {
            const noProto = webUrl.replace(/^https?:\/\//i, '');
            const fallback = encodeURIComponent(webUrl);
            window.location.href = `intent://${noProto}#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=${fallback};end`;
            return;
          }
          // iOS Universal Link: điều hướng trực tiếp (không target="_blank") để iOS tự mở thẳng app TikTok nếu đã cài
          window.location.href = webUrl;
        }
      });
    });

    // Bottom Navigation: Scroll mượt không tải lại trang + Scroll-Spy
    const navItems = Array.from(document.querySelectorAll('.bottom-nav .nav-item[data-nav-target]'));
    const sections = navItems
      .map((item) => ({
        item,
        id: item.getAttribute('data-nav-target'),
        el: document.querySelector(item.getAttribute('data-nav-target'))
      }))
      .filter((s) => s.el);

    let spyLockUntil = 0;

    function setActiveNav(id) {
      navItems.forEach((item) => {
        item.classList.toggle('active', item.getAttribute('data-nav-target') === id);
      });
    }

    navItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        const targetId = item.getAttribute('data-nav-target');
        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;
        e.preventDefault();

        item.classList.remove('is-pressed');
        void item.offsetWidth;
        item.classList.add('is-pressed');
        window.setTimeout(() => item.classList.remove('is-pressed'), 340);

        setActiveNav(targetId);
        spyLockUntil = Date.now() + 850;
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start'
        });
      });
    });

    if ('IntersectionObserver' in window && sections.length) {
      const ratios = new Map();
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(`#${entry.target.id}`, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          if (Date.now() < spyLockUntil) return;
          if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) {
            setActiveNav('#hop-thu');
            return;
          }
          let bestId = '';
          let bestRatio = 0;
          ratios.forEach((ratio, id) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          });
          if (bestId && bestRatio >= 0.15) setActiveNav(bestId);
        },
        { threshold: [0.15, 0.35, 0.55] }
      );
      sections.forEach((s) => spyObs.observe(s.el));
    }
  }

  /* =========================================================================
     7. TRANG ALBUM (album.html)
     ========================================================================= */
  function initAlbum(lightbox) {
    const params = new URLSearchParams(window.location.search);
    function normalizeKhoa(val) {
      const raw = String(val || '').toLowerCase().trim();
      if (raw === 'k32' || raw === '1997' || raw === '32') return 'k32';
      return 'k31';
    }

    let currentKhoa = normalizeKhoa(params.get('khoa'));
    let currentClass = params.get('lop') || '';

    const headingEl = document.getElementById('albumHeading');
    const subEl = document.getElementById('albumSub');
    const tabsEl = document.getElementById('classTabs');
    const feedEl = document.getElementById('photoFeed');
    const switchBtns = Array.from(document.querySelectorAll('[data-switch-khoa]'));

    // Chế độ chọn nhiều ảnh để lưu về Album (Web Share) hoặc tải .zip (JSZip)
    const btnToggleSelect = document.getElementById('btnToggleSelect');
    const selectBar = document.getElementById('selectBar');
    const selectCountEl = document.getElementById('selectCount');
    const btnSelectAll = document.getElementById('btnSelectAll');
    const btnDeselectAll = document.getElementById('btnDeselectAll');
    const selectProgressEl = document.getElementById('selectProgress');
    const btnSaveSelected = document.getElementById('btnSaveSelected');
    const btnCancelSelect = document.getElementById('btnCancelSelect');

    let isSelectMode = false;
    let isDownloadingBatch = false;
    let currentImageItems = []; // [{ idx, src, title }]
    const selectedIndices = new Set();
    let activeAbortController = null;
    let readyToShareFiles = null;

    function clearReadyToShare() {
      readyToShareFiles = null;
      if (btnSaveSelected) btnSaveSelected.classList.remove('is-ready-share');
    }

    function setProgressText(msg) {
      if (!selectProgressEl) return;
      if (msg) {
        selectProgressEl.textContent = msg;
        selectProgressEl.hidden = false;
      } else {
        selectProgressEl.textContent = '';
        selectProgressEl.hidden = true;
      }
    }

    function syncCardSelectionStates() {
      if (!feedEl) return;
      feedEl.querySelectorAll('.album-photo[data-photo-idx]').forEach((fig) => {
        const idx = Number(fig.dataset.photoIdx);
        const selected = isSelectMode && selectedIndices.has(idx);
        fig.classList.toggle('is-selected', selected);
        const checkEl = fig.querySelector('.album-check');
        if (checkEl) checkEl.textContent = selected ? '✓' : '';
      });
    }

    function updateSelectUI() {
      document.body.classList.toggle('is-selecting', isSelectMode);
      if (btnToggleSelect) {
        btnToggleSelect.classList.toggle('is-active', isSelectMode);
        const span = btnToggleSelect.querySelector('span');
        if (span) span.textContent = isSelectMode ? 'Đang chọn nhiều ảnh' : 'Chọn nhiều ảnh để lưu';
      }
      if (selectBar) {
        selectBar.classList.toggle('is-open', isSelectMode);
        selectBar.setAttribute('aria-hidden', isSelectMode ? 'false' : 'true');
      }
      const count = selectedIndices.size;
      if (selectCountEl) {
        selectCountEl.textContent = `Đã chọn ${count} ảnh`;
      }
      if (btnSelectAll) {
        btnSelectAll.disabled = isDownloadingBatch || currentImageItems.length === 0 || count === currentImageItems.length;
      }
      if (btnDeselectAll) {
        btnDeselectAll.disabled = isDownloadingBatch || count === 0;
      }
      if (btnSaveSelected) {
        if (readyToShareFiles && readyToShareFiles.length) {
          btnSaveSelected.disabled = false;
          btnSaveSelected.classList.add('is-ready-share');
          btnSaveSelected.textContent = 'Bấm để Lưu vào Album';
        } else {
          btnSaveSelected.classList.remove('is-ready-share');
          btnSaveSelected.disabled = isDownloadingBatch || count === 0;
          btnSaveSelected.textContent = isDownloadingBatch
            ? 'Đang tải...'
            : count > 0
              ? `Lưu ${count} ảnh`
              : 'Lưu ảnh';
        }
      }
      if (btnCancelSelect) {
        btnCancelSelect.textContent = isDownloadingBatch ? 'Hủy tải' : 'Hủy';
      }
      syncCardSelectionStates();
    }

    function exitSelectMode() {
      if (activeAbortController) {
        activeAbortController.abort();
        activeAbortController = null;
      }
      isDownloadingBatch = false;
      isSelectMode = false;
      selectedIndices.clear();
      clearReadyToShare();
      setProgressText('');
      updateSelectUI();
    }

    function togglePhotoSelection(idx) {
      clearReadyToShare();
      setProgressText('');
      if (selectedIndices.has(idx)) selectedIndices.delete(idx);
      else selectedIndices.add(idx);
      updateSelectUI();
    }

    if (btnToggleSelect) {
      btnToggleSelect.addEventListener('click', () => {
        if (isSelectMode) {
          exitSelectMode();
        } else {
          if (!currentImageItems.length) {
            showToast('Lớp này chưa có ảnh để chọn!', 2200);
            return;
          }
          isSelectMode = true;
          selectedIndices.clear();
          clearReadyToShare();
          setProgressText('');
          updateSelectUI();
        }
      });
    }

    if (btnSelectAll) {
      btnSelectAll.addEventListener('click', () => {
        if (isDownloadingBatch) return;
        clearReadyToShare();
        setProgressText('');
        currentImageItems.forEach((it) => selectedIndices.add(it.idx));
        updateSelectUI();
      });
    }

    if (btnDeselectAll) {
      btnDeselectAll.addEventListener('click', () => {
        if (isDownloadingBatch) return;
        clearReadyToShare();
        setProgressText('');
        selectedIndices.clear();
        updateSelectUI();
      });
    }

    if (btnCancelSelect) {
      btnCancelSelect.addEventListener('click', () => {
        if (isDownloadingBatch && activeAbortController) {
          activeAbortController.abort();
          return;
        }
        exitSelectMode();
      });
    }

    if (btnSaveSelected) {
      btnSaveSelected.addEventListener('click', async () => {
        const zipName = `dau-an-60-nam-${currentKhoa}-${currentClass || 'album'}.zip`.toLowerCase();
        const shareTitle = `Album ${ALBUM_META[currentKhoa].title} – Lớp ${currentClass}`;

        // Lần chạm thứ 2 sau NotAllowedError trên iOS Safari: gọi navigator.share() NGAY LẬP TỨC không qua await
        if (readyToShareFiles && readyToShareFiles.length) {
          const files = readyToShareFiles;
          clearReadyToShare();
          setProgressText('');
          const outcome = await tryWebShareFiles(files, shareTitle);
          if (outcome === 'shared') {
            exitSelectMode();
            showToast('Đã mở bảng chia sẻ — chọn "Lưu hình ảnh" vào Album!', 3000);
          } else if (outcome === 'aborted') {
            updateSelectUI();
          } else {
            await downloadFilesFallback(files, zipName, setProgressText);
            exitSelectMode();
          }
          return;
        }

        if (isDownloadingBatch || selectedIndices.size === 0) return;

        const chosen = currentImageItems.filter((it) => selectedIndices.has(it.idx));
        if (!chosen.length) return;

        isDownloadingBatch = true;
        clearReadyToShare();
        activeAbortController = new AbortController();
        setProgressText(`Đang tải 0/${chosen.length} ảnh...`);
        updateSelectUI();

        try {
          const files = await fetchFilesWithConcurrency(chosen, {
            concurrency: 8,
            signal: activeAbortController.signal,
            onProgress: (done, total) => {
              setProgressText(`Đang tải ${done}/${total} ảnh...`);
            }
          });

          if (!files.length) {
            throw new Error('NO_FILES');
          }

          activeAbortController = null;
          isDownloadingBatch = false;

          if (canSharePhotoFiles(files)) {
            setProgressText('Đang mở bảng chia sẻ...');
            const outcome = await tryWebShareFiles(files, shareTitle);
            if (outcome === 'shared') {
              exitSelectMode();
              showToast(`Đã chuẩn bị ${files.length} ảnh — chọn "Lưu hình ảnh" vào Album!`, 3000);
              return;
            }
            if (outcome === 'aborted') {
              setProgressText('');
              updateSelectUI();
              return;
            }
            if (outcome === 'not_allowed') {
              readyToShareFiles = files;
              setProgressText(`Đã tải xong ${files.length} ảnh! Bấm nút bên dưới để lưu vào Album.`);
              updateSelectUI();
              showToast('Đã tải xong! Chạm "Bấm để Lưu vào Album" → chọn "Lưu hình ảnh".', 3600);
              return;
            }
          }

          await downloadFilesFallback(files, zipName, setProgressText);
          exitSelectMode();
        } catch (err) {
          activeAbortController = null;
          isDownloadingBatch = false;
          if (err && err.name === 'AbortError') {
            setProgressText('Đã hủy tải ảnh.');
            updateSelectUI();
            window.setTimeout(() => {
              if (!isDownloadingBatch && !readyToShareFiles) setProgressText('');
            }, 1800);
            return;
          }
          setProgressText('');
          updateSelectUI();
          showToast('Có lỗi khi tải ảnh. Vui lòng thử lại nhé!', 2800);
        }
      });
    }

    const BATCH_SIZE = PERF_PROFILE.isLite ? 8 : 12;
    let feedObserver = null;

    function updateHeader() {
      const meta = ALBUM_META[currentKhoa];
      document.body.dataset.khoa = currentKhoa;
      if (headingEl) headingEl.textContent = meta.title;
      if (subEl) subEl.textContent = meta.subtitle;
      document.title = `Album ${meta.title} – Dấu Ấn 60 Năm`;
      switchBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.switchKhoa === currentKhoa);
      });
    }

    function syncUrl() {
      const nextParams = new URLSearchParams(window.location.search);
      nextParams.set('khoa', currentKhoa);
      if (currentClass) nextParams.set('lop', currentClass);
      const nextUrl = `${window.location.pathname}?${nextParams.toString()}`;
      try {
        window.history.replaceState(null, '', nextUrl);
      } catch (_) { /* ignore */ }
    }

    function renderClassPhotos(className, shouldScroll) {
      if (!feedEl) return;
      if (feedObserver) {
        feedObserver.disconnect();
        feedObserver = null;
      }

      const khoaData = ALBUM_DATA[currentKhoa] || {};
      const photos = Array.isArray(khoaData[className]) ? khoaData[className] : [];
      const videoCount = photos.filter((p) => p.type === 'video' || p.type === 'youtube').length;
      const imageCount = photos.length - videoCount;
      const lightboxList = [];
      const itemToLightboxIdx = new Map();
      currentImageItems = [];
      photos.forEach((p, idx) => {
        if (p.type === 'video' || p.type === 'youtube') return;
        itemToLightboxIdx.set(idx, lightboxList.length);
        currentImageItems.push({ idx, src: p.src, title: p.title });
        lightboxList.push({
          src: p.src,
          caption: `${p.title}${p.caption ? ' — ' + p.caption : ''}`
        });
      });
      exitSelectMode();

      feedEl.classList.add('is-switching');

      window.setTimeout(() => {
        feedEl.innerHTML = '';

        const head = document.createElement('h2');
        head.className = 'feed-head';
        const countLabel = videoCount > 0 ? `${imageCount} ảnh • ${videoCount} video` : `${imageCount} ảnh`;
        head.innerHTML = `Lớp ${className} <span class="feed-head__count">(${countLabel})</span>`;
        feedEl.appendChild(head);

        if (!photos.length) {
          const empty = document.createElement('div');
          empty.className = 'feed-empty';
          empty.textContent = `Chưa có ảnh trong album lớp ${className}. Bạn có thể thêm đường dẫn vào ALBUM_DATA trong script.js.`;
          feedEl.appendChild(empty);
          feedEl.classList.remove('is-switching');
          return;
        }

        let rendered = 0;

        function appendBatch() {
          const end = Math.min(rendered + BATCH_SIZE, photos.length);
          const frag = document.createDocumentFragment();
          for (let i = rendered; i < end; i++) {
            const item = photos[i];
            const isVideo = item.type === 'video' || item.type === 'youtube';
            const figure = document.createElement('figure');
            figure.className = item.isGvcn
              ? `album-photo album-photo--gvcn${item.tall ? ' album-photo--tall' : ''}`
              : isVideo
                ? 'album-photo album-photo--video'
                : 'album-photo';

            let mediaEl;
            if (item.type === 'video') {
              const wrap = document.createElement('div');
              wrap.className = 'album-video-wrap';
              const vid = document.createElement('video');
              vid.className = 'album-video';
              vid.src = item.src;
              vid.controls = true;
              vid.playsInline = true;
              vid.setAttribute('playsinline', '');
              vid.preload = 'metadata';
              vid.addEventListener('play', () => {
                feedEl.querySelectorAll('video').forEach((other) => {
                  if (other !== vid && !other.paused) other.pause();
                });
              });
              wrap.appendChild(vid);
              mediaEl = wrap;
            } else if (item.type === 'youtube') {
              const wrap = document.createElement('div');
              wrap.className = 'album-video-wrap album-video-wrap--yt';
              const iframe = document.createElement('iframe');
              iframe.className = 'album-yt';
              iframe.src = `https://www.youtube.com/embed/${item.videoId}?rel=0`;
              iframe.title = item.title || 'Video kỷ niệm';
              iframe.loading = 'lazy';
              iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
              iframe.setAttribute('allowfullscreen', '');
              wrap.appendChild(iframe);
              mediaEl = wrap;
            } else {
              figure.dataset.photoIdx = String(i);
              const isSelectedNow = isSelectMode && selectedIndices.has(i);
              if (isSelectedNow) figure.classList.add('is-selected');

              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'img-frame album-frame tap-card';
              btn.setAttribute('aria-label', `Phóng to ${item.title}`);

              const img = document.createElement('img');
              img.alt = item.title;
              if (item.objectPosition) img.style.objectPosition = item.objectPosition;
              if (i > 0) img.loading = 'lazy';
              const fallback = document.createElement('span');
              fallback.className = 'img-fallback';
              fallback.textContent = 'Chưa cập nhật ảnh';
              const checkBadge = document.createElement('span');
              checkBadge.className = 'album-check';
              checkBadge.setAttribute('aria-hidden', 'true');
              checkBadge.textContent = isSelectedNow ? '✓' : '';

              btn.append(img, fallback, checkBadge);
              bindImage(img, item.src, btn);
              const lbIdx = itemToLightboxIdx.get(i);
              btn.addEventListener('click', () => {
                if (isSelectMode) {
                  togglePhotoSelection(i);
                  return;
                }
                if (lightbox && typeof lbIdx === 'number') lightbox.open(lightboxList, lbIdx);
              });
              mediaEl = btn;
            }

            const cap = document.createElement('figcaption');
            cap.className = 'album-caption';
            const info = document.createElement('div');
            info.className = 'album-caption__info';
            const t = document.createElement('span');
            t.className = 'album-caption__title';
            t.textContent = item.title;
            const d = document.createElement('span');
            d.className = 'album-caption__text';
            d.textContent = item.caption || '';
            info.append(t, d);

            if (item.type === 'youtube') {
              const ytLink = document.createElement('a');
              ytLink.className = 'album-save-btn';
              ytLink.href = item.src;
              ytLink.target = '_blank';
              ytLink.rel = 'noopener noreferrer';
              ytLink.setAttribute('aria-label', `Mở ${item.title} trên YouTube`);
              ytLink.textContent = 'YouTube';
              cap.append(info, ytLink);
            } else {
              cap.append(info);
            }

            figure.append(mediaEl, cap);
            frag.appendChild(figure);
          }

          const sentinel = feedEl.querySelector('.feed-sentinel');
          if (sentinel) feedEl.insertBefore(frag, sentinel);
          else feedEl.appendChild(frag);
          rendered = end;

          if (rendered >= photos.length && sentinel) {
            if (feedObserver) feedObserver.disconnect();
            sentinel.remove();
          }
        }

        if (photos.length > BATCH_SIZE) {
          const sentinel = document.createElement('div');
          sentinel.className = 'feed-sentinel';
          sentinel.setAttribute('aria-hidden', 'true');
          feedEl.appendChild(sentinel);

          if ('IntersectionObserver' in window) {
            feedObserver = new IntersectionObserver(
              (entries) => {
                if (entries[0].isIntersecting) appendBatch();
              },
              { rootMargin: '400px 0px' }
            );
            feedObserver.observe(sentinel);
          }
        }

        appendBatch();
        feedEl.classList.remove('is-switching');

        if (shouldScroll) {
          feedEl.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      }, prefersReducedMotion() ? 0 : 120);
    }

    function renderTabs(shouldScroll) {
      if (!tabsEl) return;
      const khoaData = ALBUM_DATA[currentKhoa] || {};
      const classNames = Object.keys(khoaData);
      if (!classNames.length) return;

      if (!Object.prototype.hasOwnProperty.call(khoaData, currentClass)) {
        currentClass = classNames[0];
      }

      tabsEl.innerHTML = '';
      classNames.forEach((cls) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'class-tab' + (cls === currentClass ? ' is-active' : '');
        btn.textContent = cls;
        btn.setAttribute('aria-pressed', cls === currentClass ? 'true' : 'false');
        btn.addEventListener('click', () => {
          if (cls === currentClass) return;
          currentClass = cls;
          tabsEl.querySelectorAll('.class-tab').forEach((tab) => {
            const active = tab.textContent === currentClass;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          syncUrl();
          renderClassPhotos(currentClass, true);
        });
        tabsEl.appendChild(btn);
      });

      syncUrl();
      renderClassPhotos(currentClass, Boolean(shouldScroll));
    }

    switchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextKhoa = btn.dataset.switchKhoa;
        if (!nextKhoa || nextKhoa === currentKhoa) return;
        currentKhoa = nextKhoa;
        currentClass = '';
        updateHeader();
        renderTabs(false);
      });
    });

    updateHeader();
    renderTabs(false);

    // Nút Lên đầu trang khi cuộn sâu trong Album
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      let topTick = false;
      const syncTopBtn = () => {
        topTick = false;
        backToTopBtn.classList.toggle('is-visible', window.scrollY > 420);
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!topTick) {
            topTick = true;
            window.requestAnimationFrame(syncTopBtn);
          }
        },
        { passive: true }
      );
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
      syncTopBtn();
    }
  }

  /* =========================================================================
     8. TRANG HỘP THƯ (mailbox.html)
     ========================================================================= */
  function initMailbox() {
    const STORAGE_KEY = 'k60_mailbox_messages';
    const SENT_KEY = 'k60_mailbox_sent';
    const SENT_EPOCH_KEY = 'k60_mailbox_sent_epoch';
    const ADMIN_USER = 'admin1201@cloud.com';
    const ADMIN_PASS = 'cloud1201k10';
    const API_URL = '/api/messages';
    const USE_CLOUD_API = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    let adminCreds = null;
    let adminMessages = [];
    let isLoadingAdmin = false;
    let currentResetEpoch = '0';

    const letterPaper = document.getElementById('letterPaper');
    const letterForm = document.getElementById('letterForm');
    const senderInput = document.getElementById('senderInput');
    const messageInput = document.getElementById('messageInput');
    const letterError = document.getElementById('letterError');
    const sendBtn = document.getElementById('sendBtn');
    const sentNoticeTitle = document.getElementById('sentNoticeTitle');
    const sentNoticeSub = document.getElementById('sentNoticeSub');

    const sendStage = document.getElementById('sendStage');
    const stageCaption = document.getElementById('stageCaption');
    const stageEnvelope = document.getElementById('stageEnvelope');
    const stagePaperFrom = document.getElementById('stagePaperFrom');
    const stagePaperText = document.getElementById('stagePaperText');
    const stageBoxSlot = document.getElementById('stageBoxSlot');
    const stageCarton = document.getElementById('stageCarton');

    const adminToggleBtn = document.getElementById('adminToggleBtn');
    const mailIntroTitle = document.getElementById('mailIntroTitle');
    const mailIntroSub = document.getElementById('mailIntroSub');
    const adminCount = document.getElementById('adminCount');
    const adminBoxBtn = document.getElementById('adminBoxBtn');
    const adminCarton = document.getElementById('adminCarton');
    const adminEmpty = document.getElementById('adminEmpty');
    const btnAdminExport = document.getElementById('btnAdminExport');
    const btnAdminRefresh = document.getElementById('btnAdminRefresh');
    const btnAdminClearAll = document.getElementById('btnAdminClearAll');

    const loginModal = document.getElementById('loginModal');
    const loginCard = document.getElementById('loginCard');
    const loginForm = document.getElementById('loginForm');
    const loginUser = document.getElementById('loginUser');
    const loginPass = document.getElementById('loginPass');
    const loginError = document.getElementById('loginError');

    const readModal = document.getElementById('readModal');
    const readCard = document.getElementById('readCard');
    const readFrom = document.getElementById('readFrom');
    const readDate = document.getElementById('readDate');
    const readContent = document.getElementById('readContent');
    const btnReadDelete = document.getElementById('btnReadDelete');
    const btnReadLater = document.getElementById('btnReadLater');

    // Áp dụng hình giấy viết thư từ IMAGE_CONFIG
    if (letterPaper && IMAGE_CONFIG.letterPaper) {
      letterPaper.style.backgroundImage = `url("${IMAGE_CONFIG.letterPaper}")`;
    }

    function readMessages() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        console.warn('[Mailbox] Không đọc được localStorage:', err);
        return [];
      }
    }

    function writeMessages(list) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } catch (err) {
        console.warn('[Mailbox] Không lưu được localStorage:', err);
      }
    }

    function hasSentOnDevice() {
      try {
        return window.localStorage.getItem(SENT_KEY) === '1';
      } catch (_) {
        return false;
      }
    }

    function markSentOnDevice() {
      try {
        window.localStorage.setItem(SENT_KEY, '1');
        window.localStorage.setItem(SENT_EPOCH_KEY, currentResetEpoch);
      } catch (err) {
        console.warn('[Mailbox] Không lưu được trạng thái đã gửi:', err);
      }
    }

    function clearSentOnDevice(newEpoch) {
      try {
        window.localStorage.removeItem(SENT_KEY);
        if (typeof newEpoch === 'string') {
          window.localStorage.setItem(SENT_EPOCH_KEY, newEpoch);
        }
      } catch (_) { /* ignore */ }
    }

    async function syncResetEpoch() {
      if (!USE_CLOUD_API) return;
      try {
        const res = await window.fetch(`${API_URL}?meta=1`, { method: 'GET', cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        const serverEpoch = String((data && data.epoch) || '0');
        currentResetEpoch = serverEpoch;
        const localEpoch = window.localStorage.getItem(SENT_EPOCH_KEY) || '0';
        if (serverEpoch !== '0' && localEpoch !== serverEpoch) {
          clearSentOnDevice(serverEpoch);
          applySentState(true);
        }
      } catch (_) { /* giữ nguyên trạng thái cục bộ nếu mất mạng */ }
    }

    function applySentState(isReturning) {
      const sent = hasSentOnDevice();
      document.body.classList.toggle('is-sent', sent);
      if (!sent) return;
      if (sentNoticeTitle) {
        sentNoticeTitle.textContent = isReturning
          ? 'Hộp thư kỷ niệm đã nhận lời chúc của bạn'
          : 'Cảm ơn bạn đã gửi lời chúc!';
      }
      if (sentNoticeSub) {
        sentNoticeSub.textContent = isReturning
          ? 'Đã gửi thư, bạn chỉ được gửi tối đa 1 lần'
          : 'Lời nhắn của bạn đã được cất giữ trong hộp thư kỷ niệm 60 năm.';
      }
    }

    async function clearAllCloudMessages() {
      if (!adminCreds) throw new Error('UNAUTHORIZED');
      const res = await window.fetch(`${API_URL}?all=1`, {
        method: 'DELETE',
        headers: {
          'x-admin-user': adminCreds.user,
          'x-admin-pass': adminCreds.pass
        }
      });
      if (!res.ok) throw new Error('DELETE_ALL_FAILED');
      return res.json();
    }

    function exportMessagesCsv(msgs) {
      const escapeCsv = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
      const header = ['STT', 'Người gửi', 'Thời gian gửi', 'Nội dung lời nhắn'];
      const rows = msgs.map((m, idx) => [
        String(idx + 1),
        m.from || 'Ẩn danh',
        m.createdAt ? formatTime(m.createdAt) : '',
        m.content || ''
      ]);
      const csv = '\uFEFF' + [header, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const stamp = new Date().toISOString().slice(0, 10);
      const a = document.createElement('a');
      a.href = url;
      a.download = `loi-chuc-60-nam-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 2500);
    }

    function formatTime(iso) {
      try {
        const d = new Date(iso);
        return d.toLocaleString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      } catch (_) {
        return '';
      }
    }

    function updateAdminCount() {
      const msgs = USE_CLOUD_API ? adminMessages : readMessages();
      if (adminCount) {
        adminCount.textContent = isLoadingAdmin
          ? 'Đang tải hộp thư...'
          : `${msgs.length} lời nhắn đang chờ đọc`;
      }
      if (adminEmpty) {
        adminEmpty.textContent = !isLoadingAdmin && msgs.length === 0 ? 'Hiện chưa có lời nhắn mới' : '';
      }
    }

    async function fetchCloudMessages(creds) {
      const auth = creds || adminCreds;
      if (!auth) throw new Error('UNAUTHORIZED');
      const res = await window.fetch(API_URL, {
        method: 'GET',
        cache: 'no-store',
        headers: {
          'x-admin-user': auth.user,
          'x-admin-pass': auth.pass
        }
      });
      if (res.status === 401) throw new Error('UNAUTHORIZED');
      if (!res.ok) throw new Error('SERVER_ERROR');
      const data = await res.json();
      return Array.isArray(data.messages) ? data.messages : [];
    }

    async function postCloudMessage(from, content) {
      const res = await window.fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, content })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Không gửi được lời nhắn. Vui lòng thử lại.');
      }
      return data.message;
    }

    async function deleteCloudMessage(msg) {
      if (!adminCreds || !msg) return;
      const target = msg.pathname || msg.id;
      if (!target) return;
      await window.fetch(`${API_URL}?pathname=${encodeURIComponent(target)}`, {
        method: 'DELETE',
        headers: {
          'x-admin-user': adminCreds.user,
          'x-admin-pass': adminCreds.pass
        }
      });
    }

    function wait(ms) {
      return new Promise((resolve) => window.setTimeout(resolve, ms));
    }

    function flyEnvelopeToBox() {
      return new Promise((resolve) => {
        if (!stageEnvelope || !stageCarton) {
          resolve();
          return;
        }
        const envRect = stageEnvelope.getBoundingClientRect();
        const boxRect = stageCarton.getBoundingClientRect();
        const startX = envRect.left + envRect.width / 2;
        const startY = envRect.top + envRect.height / 2;
        // Miệng hộp nằm khoảng 38% chiều cao của carton SVG
        const endX = boxRect.left + boxRect.width / 2;
        const endY = boxRect.top + boxRect.height * 0.38;

        const targetDx = endX - startX;
        const targetDy = endY - startY;
        const ctrlDx = targetDx + 68; // đường cong nhẹ sang phải trước khi rơi vào hộp
        const ctrlDy = targetDy * 0.35 - 32;

        const duration = 680;
        const t0 = performance.now();

        function frame(now) {
          const t = Math.min(1, (now - t0) / duration);
          const ease = 1 - Math.pow(1 - t, 3);
          const inv = 1 - ease;
          const x = 2 * inv * ease * ctrlDx + ease * ease * targetDx;
          const y = 2 * inv * ease * ctrlDy + ease * ease * targetDy;
          const scale = 1 - 0.68 * ease;
          const rot = Math.sin(ease * Math.PI) * 14;
          const opacity = t > 0.85 ? 1 - (t - 0.85) / 0.15 : 1;

          stageEnvelope.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
          stageEnvelope.style.opacity = String(opacity);

          if (t < 1) {
            window.requestAnimationFrame(frame);
          } else {
            resolve();
          }
        }

        window.requestAnimationFrame(frame);
      });
    }

    // Gửi thư + Chuỗi hoạt ảnh mở thùng carton, rơi cong vào hộp & tỏa trái tim (mỗi máy 1 lần)
    let isAnimatingSend = false;
    if (letterForm) {
      letterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isAnimatingSend) return;
        if (hasSentOnDevice()) {
          applySentState(true);
          return;
        }

        const fromVal = (senderInput.value || '').trim();
        const bodyVal = (messageInput.value || '').trim();
        letterError.textContent = '';

        if (!bodyVal) {
          letterError.textContent = 'Bạn hãy nhập nội dung lời chúc trước khi gửi nhé!';
          letterPaper.classList.remove('shake');
          void letterPaper.offsetWidth;
          letterPaper.classList.add('shake');
          messageInput.focus();
          return;
        }

        isAnimatingSend = true;
        sendBtn.disabled = true;
        sendBtn.classList.remove('btn-zoom');
        void sendBtn.offsetWidth;
        sendBtn.classList.add('btn-zoom');

        // Lưu lời nhắn lên máy chủ đám mây (hoặc localStorage nếu mở file://)
        let entry = {
          id: Date.now(),
          from: fromVal || 'Ẩn danh',
          content: bodyVal,
          createdAt: new Date().toISOString()
        };
        if (USE_CLOUD_API) {
          try {
            const saved = await postCloudMessage(entry.from, entry.content);
            if (saved) entry = saved;
          } catch (err) {
            letterError.textContent = err.message || 'Không kết nối được máy chủ. Vui lòng thử lại!';
            sendBtn.disabled = false;
            isAnimatingSend = false;
            return;
          }
        } else {
          const messages = readMessages();
          messages.push(entry);
          writeMessages(messages);
        }
        markSentOnDevice();
        updateAdminCount();

        if (sendStage) {
          // Chuẩn bị sân khấu hoạt ảnh với thùng carton mở sẵn bên dưới
          stagePaperFrom.textContent = `From: ${entry.from}`;
          stagePaperText.textContent = entry.content;
          stageEnvelope.style.transform = '';
          stageEnvelope.style.opacity = '';
          stageEnvelope.classList.remove('is-paper-in', 'is-closed');
          stageCarton.classList.remove('is-closed', 'is-wiggle');
          stageBoxSlot.classList.add('is-visible');

          await wait(140);
          letterPaper.classList.add('is-sending');
          stageCaption.textContent = 'Đang gấp gọn lời nhắn gửi vào hộp...';
          sendStage.classList.add('is-active');
          sendStage.setAttribute('aria-hidden', 'false');
          lockScroll(true);

          // Bước 1: Lời nhắn thu vào phong bì nhỏ & niêm phong trái tim
          await wait(140);
          stageEnvelope.classList.add('is-paper-in');
          await wait(560);
          stageEnvelope.classList.add('is-closed');
          stageCaption.textContent = 'Đang gửi vào hộp carton kỷ niệm...';

          // Bước 2: Chuyển động cong rơi vào trong thùng carton đang mở
          await wait(240);
          await flyEnvelopeToBox();

          // Bước 3: Thùng carton rung nhẹ & tỏa 2 hình trái tim bay lên
          stageCarton.classList.add('is-wiggle');
          spawnHearts(stageBoxSlot, 2);
          stageCaption.textContent = 'Cảm ơn bạn đã gửi lời chúc yêu thương!';
          await wait(1250);

          // Tắt sân khấu & giữ nguyên màn hình cố định tại thùng carton
          sendStage.classList.remove('is-active');
          sendStage.setAttribute('aria-hidden', 'true');
          lockScroll(false);
          await wait(200);
          letterPaper.classList.remove('is-sending');
        }

        letterForm.reset();
        sendBtn.disabled = false;
        isAnimatingSend = false;
        applySentState(false);
        showToast('Cảm ơn bạn đã gửi lời chúc yêu thương đến Dấu ấn 60 năm!', 3600);
      });
    }

    // Quản lý Modal dùng chung cho Login & Read
    let modalLastFocus = null;
    function openModal(modal, focusEl) {
      if (!modal) return;
      modalLastFocus = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      lockScroll(true);
      if (focusEl) window.setTimeout(() => focusEl.focus({ preventScroll: true }), 60);
    }

    function closeModal(modal) {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      lockScroll(false);
      if (modalLastFocus && typeof modalLastFocus.focus === 'function') {
        modalLastFocus.focus({ preventScroll: true });
      }
    }

    // Chuyển đổi chế độ Admin / Thoát chế độ Admin
    function setAdminMode(isAdmin) {
      document.body.classList.toggle('is-admin', isAdmin);
      if (adminToggleBtn) {
        adminToggleBtn.textContent = isAdmin ? 'Thoát chế độ Admin' : 'Log in';
        adminToggleBtn.classList.toggle('btn--primary', !isAdmin);
        adminToggleBtn.classList.toggle('btn--neutral', isAdmin);
      }
      if (mailIntroTitle && mailIntroSub) {
        if (isAdmin) {
          mailIntroTitle.textContent = 'Chế độ Admin đọc thư';
          mailIntroSub.textContent = 'Chạm vào hộp thư để nhận ngẫu nhiên một lời nhắn kỷ niệm';
        } else {
          mailIntroTitle.textContent = 'Nhắn gửi yêu thương';
          mailIntroSub.textContent = 'Viết đôi dòng kỷ niệm và lời chúc gửi về mái trường thân yêu';
        }
      }
      updateAdminCount();
    }

    if (adminToggleBtn) {
      adminToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('is-admin')) {
          adminCreds = null;
          adminMessages = [];
          setAdminMode(false);
          showToast('Đã thoát chế độ Admin', 2000);
        } else {
          loginError.textContent = '';
          loginForm.reset();
          openModal(loginModal, loginUser);
        }
      });
    }

    if (loginModal) {
      loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal || e.target.closest('[data-modal-close]')) {
          closeModal(loginModal);
        }
      });
    }

    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = (loginUser.value || '').trim();
        const pass = loginPass.value || '';
        const submitBtn = loginForm.querySelector('button[type="submit"]');

        if (USE_CLOUD_API) {
          loginError.textContent = '';
          if (submitBtn) submitBtn.disabled = true;
          isLoadingAdmin = true;
          try {
            const list = await fetchCloudMessages({ user, pass });
            adminCreds = { user, pass };
            adminMessages = list;
            isLoadingAdmin = false;
            closeModal(loginModal);
            setAdminMode(true);
            showToast(`Đăng nhập Admin thành công (${list.length} lời nhắn)!`, 2400);
          } catch (err) {
            isLoadingAdmin = false;
            loginError.textContent =
              err.message === 'UNAUTHORIZED'
                ? 'Sai Username hoặc Password. Vui lòng thử lại.'
                : 'Không tải được hộp thư từ máy chủ. Vui lòng thử lại.';
            loginCard.classList.remove('shake');
            void loginCard.offsetWidth;
            loginCard.classList.add('shake');
            loginPass.focus();
          } finally {
            if (submitBtn) submitBtn.disabled = false;
          }
          return;
        }

        if (user === ADMIN_USER && pass === ADMIN_PASS) {
          loginError.textContent = '';
          closeModal(loginModal);
          setAdminMode(true);
          showToast('Đăng nhập Admin thành công!', 2200);
        } else {
          loginError.textContent = 'Sai Username hoặc Password. Vui lòng thử lại.';
          loginCard.classList.remove('shake');
          void loginCard.offsetWidth;
          loginCard.classList.add('shake');
          loginPass.focus();
        }
      });
    }

    // Admin chạm vào hộp carton để mở ngẫu nhiên 1 bức thư
    let currentMessage = null;
    if (adminBoxBtn) {
      adminBoxBtn.addEventListener('click', async () => {
        if (USE_CLOUD_API && adminCreds && adminMessages.length === 0) {
          isLoadingAdmin = true;
          updateAdminCount();
          try {
            adminMessages = await fetchCloudMessages();
          } catch (_) {
            /* giữ mảng rỗng */
          } finally {
            isLoadingAdmin = false;
            updateAdminCount();
          }
        }
        const msgs = USE_CLOUD_API ? adminMessages : readMessages();
        if (!msgs.length) {
          updateAdminCount();
          adminCarton.classList.remove('is-wiggle');
          void adminCarton.offsetWidth;
          adminCarton.classList.add('is-wiggle');
          showToast('Hiện chưa có lời nhắn mới', 2200);
          return;
        }

        adminCarton.classList.remove('is-wiggle');
        void adminCarton.offsetWidth;
        adminCarton.classList.add('is-wiggle');
        spawnHearts(adminBoxBtn, 2);

        const picked = msgs[Math.floor(Math.random() * msgs.length)];
        currentMessage = picked;
        readFrom.textContent = `From: ${picked.from || 'Ẩn danh'}`;
        readDate.textContent = picked.createdAt ? `Gửi lúc ${formatTime(picked.createdAt)}` : '';
        readContent.textContent = picked.content || '';
        readCard.classList.remove('is-folding', 'is-fading');

        await wait(prefersReducedMotion() ? 0 : 280);
        openModal(readModal, btnReadDelete);
      });
    }

    if (readModal) {
      readModal.addEventListener('click', (e) => {
        if (e.target === readModal || e.target.closest('[data-modal-close]')) {
          closeModal(readModal);
        }
      });
    }

    // Nút "Xem sau": đóng thu gọn lại, giữ nguyên trong hộp thư
    if (btnReadLater) {
      btnReadLater.addEventListener('click', () => {
        if (prefersReducedMotion()) {
          closeModal(readModal);
          return;
        }
        readCard.classList.add('is-folding');
        window.setTimeout(() => {
          closeModal(readModal);
          readCard.classList.remove('is-folding');
        }, 420);
      });
    }

    // Nút "Đã đọc": xóa lời nhắn khỏi hộp thư đám mây (hoặc localStorage)
    if (btnReadDelete) {
      btnReadDelete.addEventListener('click', async () => {
        const targetMsg = currentMessage;
        currentMessage = null;
        if (targetMsg) {
          if (USE_CLOUD_API) {
            adminMessages = adminMessages.filter((m) => m.id !== targetMsg.id);
            deleteCloudMessage(targetMsg).catch((err) =>
              console.warn('[Mailbox] Lỗi xóa lời nhắn trên máy chủ:', err)
            );
          } else {
            const remaining = readMessages().filter((m) => m.id !== targetMsg.id);
            writeMessages(remaining);
          }
        }
        const finalize = () => {
          closeModal(readModal);
          readCard.classList.remove('is-fading');
          updateAdminCount();
        };
        if (prefersReducedMotion()) {
          finalize();
          return;
        }
        readCard.classList.add('is-fading');
        window.setTimeout(finalize, 460);
      });
    }

    // Nút Admin: Tải toàn bộ lời nhắn (.csv), Làm mới, Xóa toàn bộ lời nhắn cũ
    if (btnAdminExport) {
      btnAdminExport.addEventListener('click', () => {
        const msgs = USE_CLOUD_API ? adminMessages : readMessages();
        if (!msgs.length) {
          showToast('Chưa có lời nhắn nào để tải về', 2200);
          return;
        }
        exportMessagesCsv(msgs);
        showToast(`Đã tải về ${msgs.length} lời nhắn (.csv)!`, 2400);
      });
    }

    if (btnAdminRefresh) {
      btnAdminRefresh.addEventListener('click', async () => {
        if (!USE_CLOUD_API) {
          updateAdminCount();
          showToast('Đã làm mới danh sách lời nhắn', 1800);
          return;
        }
        if (!adminCreds) return;
        btnAdminRefresh.disabled = true;
        isLoadingAdmin = true;
        updateAdminCount();
        try {
          adminMessages = await fetchCloudMessages();
          showToast(`Đã cập nhật: ${adminMessages.length} lời nhắn`, 2000);
        } catch (_) {
          showToast('Không thể làm mới lúc này, thử lại sau nhé!', 2400);
        } finally {
          isLoadingAdmin = false;
          btnAdminRefresh.disabled = false;
          updateAdminCount();
        }
      });
    }

    if (btnAdminClearAll) {
      btnAdminClearAll.addEventListener('click', async () => {
        const msgs = USE_CLOUD_API ? adminMessages : readMessages();
        if (!msgs.length) {
          showToast('Hộp thư hiện đang trống', 2000);
          return;
        }
        const ok = window.confirm(
          `Bạn có chắc chắn muốn xóa toàn bộ ${msgs.length} lời nhắn cũ không? Hành động này không thể hoàn tác.`
        );
        if (!ok) return;

        btnAdminClearAll.disabled = true;
        try {
          if (USE_CLOUD_API) {
            const res = await clearAllCloudMessages();
            adminMessages = [];
            const nextEpoch = String((res && res.epoch) || Date.now());
            currentResetEpoch = nextEpoch;
            clearSentOnDevice(nextEpoch);
          } else {
            writeMessages([]);
            clearSentOnDevice(String(Date.now()));
          }
          applySentState(true);
          updateAdminCount();
          showToast('Đã xóa toàn bộ lời nhắn cũ & reset lượt gửi cho mọi thiết bị!', 3000);
        } catch (_) {
          showToast('Lỗi khi xóa lời nhắn. Vui lòng thử lại!', 2400);
        } finally {
          btnAdminClearAll.disabled = false;
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (loginModal && loginModal.classList.contains('is-open')) closeModal(loginModal);
      if (readModal && readModal.classList.contains('is-open')) closeModal(readModal);
    });

    updateAdminCount();
    applySentState(true);
    syncResetEpoch();
  }

  /* =========================================================================
     9. KHỞI CHẠY THEO TRANG
     ========================================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    applyPerformanceProfile();
    initInAppBanner();
    applyImageConfig();
    const page = document.body.dataset.page;
    const lightbox = createLightbox();

    if (page === 'index') initIndex(lightbox);
    else if (page === 'album') initAlbum(lightbox);
    else if (page === 'mailbox') initMailbox();
  });
})();
