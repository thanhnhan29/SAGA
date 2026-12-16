/**
 * SAGA: Stable Acceleration Guidance for Autoregressive Video Generation
 * Interactive Client Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initAbstractDisclosure();
  initComparisonTheater();
  initGalleryFilters();
  initLightbox();
  initBibtexCopy();
  initScrollspy();
});

function initMobileNav() {
  const nav = document.querySelector('.site-nav');
  const toggle = document.getElementById('navToggle');
  if (!nav || !toggle) return;

  const setOpen = (open) => {
    nav.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.innerHTML = `<i class="fas ${open ? 'fa-xmark' : 'fa-bars'}" aria-hidden="true"></i>`;
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('nav-open')));
  nav.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

function initAbstractDisclosure() {
  const toggle = document.getElementById('abstractToggle');
  const content = document.getElementById('abstractContent');
  const label = document.getElementById('abstractToggleLabel');
  if (!toggle || !content || !label) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    content.hidden = !open;
    label.textContent = open ? 'Hide abstract' : 'Show abstract';
  };

  // Open by default on wide screens; keep collapsed on phones.
  setOpen(window.matchMedia('(min-width: 769px)').matches);

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
}

// ============================================================================
// 1. Comparison Theater & Synchronized Video Player
// ============================================================================

const PRESETS = [
  {
    id: 'dandelion_macro',
    name: 'Hyper-Speed Train Window',
    length: '10s',
    baseline: './static/videos/comparisons/10s/baseline/dandelion_macro.mp4',
    saga: './static/videos/comparisons/10s/saga/dandelion_macro.mp4',
    prompt: 'A hyper-realistic digital art piece capturing an internal window view inside a high-speed train moving through an old European city. The train interior is sleek and modern, with passengers seated in comfortable leather seats, some reading books or using laptops. The window frame is clear, showing the bustling streets and historic buildings of the city rushing past at incredible speed. The cityscape features ancient cobblestone streets, ornate facades, and spires of medieval churches, with people walking hurriedly and horse-drawn carriages passing by. The train\'s motion is vividly depicted, creating a sense of dynamic movement and adventure. The background is richly detailed, with the cityscape blurred and streaked, emphasizing the train\'s speed. The overall atmosphere is both futuristic and nostalgic, blending modern technology with historical charm. A wide-angle shot from inside the train, capturing the motion and the cityscape outside.'
  },
  {
    id: 'cyberpunk_robot',
    name: 'Parisian Café Portrait',
    length: '5s',
    baseline: './static/videos/comparisons/5s/baseline/cyberpunk_robot.mp4',
    saga: './static/videos/comparisons/5s/saga/cyberpunk_robot.mp4',
    prompt: 'A cinematic 35mm film-style extreme close-up of a gray-haired man in his 60s, deeply engrossed in thought about the history of the universe as he sits at a Parisian café. His weathered face, adorned with a full beard, conveys a professorial air. His eyes are fixed on people walking off-screen, lost in contemplation. He is dressed in a woolen suit coat and a button-down shirt, wearing a brown beret and glasses. The background showcases the bustling Parisian streets and cityscape, with golden light illuminating the scene. The depth of field creates a sense of depth, and the lighting is cinematic, highlighting his subtle, closed-mouth smile as if he has just discovered the answer to life\'s mysteries. A medium shot with a slight overhead angle.'
  },
  {
    id: 'alley_tsunami',
    name: 'Cliffside Castle FPV',
    length: '5s',
    baseline: './static/videos/comparisons/5s/baseline/alley_tsunami.mp4',
    saga: './static/videos/comparisons/5s/saga/alley_tsunami.mp4',
    prompt: 'An FPV drone shot capturing a majestic castle perched on a rocky cliff. The camera moves swiftly, revealing intricate stone walls, towering towers, and detailed gargoyles. The castle is partially shrouded in mist, adding a sense of mystery and grandeur. The cliff backdrop features jagged rocks and lush greenery, with patches of sunlight breaking through the clouds. The overall scene has a vivid and dynamic feel, with the camera angle emphasizing the height and imposing presence of the castle.'
  },
  {
    id: 'corgi_beach',
    name: 'Tabby Cat in Garden',
    length: '10s',
    baseline: './static/videos/comparisons/10s/baseline/corgi_beach.mp4',
    saga: './static/videos/comparisons/10s/saga/corgi_beach.mp4',
    prompt: 'A cinematic and grainy photograph captures a white and orange tabby cat joyfully darting through a dense garden, as if chasing something. The cat’s eyes are wide and filled with happiness as it jogs forward, scanning the branches, flowers, and leaves. The narrow path winds between the lush greenery, and the scene is captured from a ground-level angle, providing a low and intimate perspective. The image has warm tones and a subtle grainy texture, with scattered daylight filtering through the leaves and plants above, creating a warm contrast that highlights the cat’s orange fur. The shot is clear and sharp, with a shallow depth of field that focuses solely on the cat’s movements and expressions.'
  },
  {
    id: 'floating_balloon',
    name: 'Underwater Tunnel FPV',
    length: '5s',
    baseline: './static/videos/comparisons/5s/baseline/floating_balloon.mp4',
    saga: './static/videos/comparisons/5s/saga/floating_balloon.mp4',
    prompt: 'A first-person view (FPV) shot zooming through a narrow tunnel, transitioning into a vibrant underwater world. The tunnel walls are illuminated by colorful lights, creating a mesmerizing effect. Inside the tunnel, bubbles rise gently, and seaweed sways gracefully. The underwater space is filled with a variety of colorful fish swimming around, including neon blue tangs and vibrant orange clownfish. Coral reefs in shades of pink, purple, and green add depth and texture to the scene. The water is clear, allowing visibility of the diverse marine life. The camera angle is slightly tilted, capturing the excitement and adventure of the journey.'
  },
  {
    id: 'underwater_city',
    name: 'Blooming Warehouse',
    length: '5s',
    baseline: './static/videos/comparisons/5s/baseline/underwater_city.mp4',
    saga: './static/videos/comparisons/5s/saga/underwater_city.mp4',
    prompt: 'A dynamic and surreal scene from a conceptual digital art piece, showcasing an empty warehouse where flora suddenly bursts forth from the ground, transforming the space. The warehouse walls remain exposed brick, but green vines and flowers rapidly cover the floors and walls, creating a chaotic yet vibrant explosion of nature. The camera angle is from a low, sweeping perspective, capturing the full extent of the transformation. The background features a mix of old machinery and newer plant life, with sunlight filtering through gaps in the roof, casting a dappled light pattern on the scene. The overall style is hyper-realistic with a touch of magical realism, emphasizing the sudden and dramatic change.'
  }
];

function initComparisonTheater() {
  const sideVideoBase = document.getElementById('sideVideoBase');
  const sideVideoSaga = document.getElementById('sideVideoSaga');
  if (!sideVideoBase || !sideVideoSaga) return;

  // Controls
  const btnPlayPause = document.getElementById('btnPlayPause');
  const seekSlider = document.getElementById('seekSlider');
  const timeDisplay = document.getElementById('timeDisplay');
  const activePromptText = document.getElementById('activePromptText');
  const presetTabs = document.getElementById('presetTabs');
  const promptMore = document.getElementById('promptMore');
  const promptContent = activePromptText ? activePromptText.parentElement : null;

  let currentSpeed = 1.0;
  let isPlaying = false;

  // Build preset pills
  if (presetTabs) {
    presetTabs.innerHTML = '';
    PRESETS.forEach((preset, idx) => {
      const pill = document.createElement('button');
      pill.className = `preset-pill ${idx === 0 ? 'active' : ''}`;
      pill.innerHTML = `
        <span>${preset.name}</span>
        <span class="badge-length">${preset.length}</span>
      `;
      pill.addEventListener('click', () => selectPreset(idx));
      presetTabs.appendChild(pill);
    });
  }

  function selectPreset(idx) {
    const preset = PRESETS[idx];

    // Update active pill
    const pills = presetTabs.querySelectorAll('.preset-pill');
    pills.forEach((p, i) => p.classList.toggle('active', i === idx));

    // Update Prompt
    if (activePromptText) {
      activePromptText.textContent = preset.prompt;
      updatePromptClamp();
    }

    // Set video sources
    loadVideoPair(preset.baseline, preset.saga);
  }

  function loadVideoPair(baseSrc, sagaSrc) {
    // Set video sources
    sideVideoBase.src = baseSrc;
    sideVideoSaga.src = sagaSrc;

    sideVideoBase.load();
    sideVideoSaga.load();

    // Reset seek
    if (seekSlider) seekSlider.value = 0;
    if (timeDisplay) timeDisplay.textContent = '0.00 / 0.00s';

    // Synchronize play once loaded
    let loadedCount = 0;
    const onLoaded = () => {
      loadedCount++;
      if (loadedCount >= 2) {
        setPlaybackSpeed(currentSpeed);
        playAll();
      }
    };

    sideVideoBase.addEventListener('loadeddata', onLoaded, { once: true });
    sideVideoSaga.addEventListener('loadeddata', onLoaded, { once: true });
  }

  // Long prompts collapse to three lines with a "Show more" toggle.
  function setPromptExpanded(expanded) {
    promptContent.classList.toggle('is-clamped', !expanded);
    promptMore.setAttribute('aria-expanded', String(expanded));
    promptMore.textContent = expanded ? 'Show less' : 'Show more';
  }

  function updatePromptClamp() {
    if (!promptMore || !promptContent) return;
    setPromptExpanded(false);
    promptMore.hidden = activePromptText.scrollHeight <= activePromptText.clientHeight + 1;
    if (promptMore.hidden) promptContent.classList.remove('is-clamped');
  }

  if (promptMore) {
    promptMore.addEventListener('click', () => {
      setPromptExpanded(promptMore.getAttribute('aria-expanded') !== 'true');
    });
  }

  function getActiveVideos() {
    return [sideVideoBase, sideVideoSaga];
  }

  function playAll() {
    const active = getActiveVideos();
    Promise.all(active.map(v => v.play().catch(() => {}))).then(() => {
      isPlaying = true;
      if (btnPlayPause) btnPlayPause.innerHTML = '<i class="fas fa-pause"></i>';
    });
  }

  function pauseAll() {
    const active = getActiveVideos();
    active.forEach(v => v.pause());
    isPlaying = false;
    if (btnPlayPause) btnPlayPause.innerHTML = '<i class="fas fa-play"></i>';
  }

  function togglePlayPause() {
    if (isPlaying) {
      pauseAll();
    } else {
      playAll();
    }
  }

  if (btnPlayPause) {
    btnPlayPause.addEventListener('click', togglePlayPause);
  }

  // Synchronized Loop & Timeupdate
  function syncVideos() {
    const active = getActiveVideos();
    const primary = active[0];
    const secondary = active[1];

    if (!primary || !secondary) return;

    // Drastic drift correction (> 0.08s)
    if (Math.abs(primary.currentTime - secondary.currentTime) > 0.08) {
      secondary.currentTime = primary.currentTime;
    }

    // Update seek bar
    if (primary.duration && !isDraggingSeek) {
      const progress = (primary.currentTime / primary.duration) * 100;
      if (seekSlider) seekSlider.value = progress;
      if (timeDisplay) {
        timeDisplay.textContent = `${primary.currentTime.toFixed(2)} / ${primary.duration.toFixed(2)}s`;
      }
    }
  }

  let isDraggingSeek = false;
  if (seekSlider) {
    seekSlider.addEventListener('input', (e) => {
      isDraggingSeek = true;
      const active = getActiveVideos();
      const primary = active[0];
      if (primary && primary.duration) {
        const targetTime = (e.target.value / 100) * primary.duration;
        active.forEach(v => v.currentTime = targetTime);
        if (timeDisplay) {
          timeDisplay.textContent = `${targetTime.toFixed(2)} / ${primary.duration.toFixed(2)}s`;
        }
      }
    });

    seekSlider.addEventListener('change', () => {
      isDraggingSeek = false;
    });
  }

  sideVideoBase.addEventListener('timeupdate', syncVideos);

  // Seamless synchronized loop
  sideVideoBase.addEventListener('ended', () => {
    sideVideoBase.currentTime = 0;
    sideVideoSaga.currentTime = 0;
    playAll();
  });

  // Playback speed buttons
  const speedButtons = document.querySelectorAll('.speed-btn');
  speedButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const speed = parseFloat(e.target.dataset.speed);
      setPlaybackSpeed(speed);
      speedButtons.forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  function setPlaybackSpeed(speed) {
    currentSpeed = speed;
    getActiveVideos().forEach(v => v.playbackRate = speed);
  }

  // Load initial preset
  selectPreset(0);
}

// ============================================================================
// 2. Qualitative Gallery Filters & Video Playback
// ============================================================================

function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.gallery-tab-btn');
  const cards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.toggle('active', b === btn));

      cards.forEach(card => {
        const category = card.dataset.category || '';
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Play videos while they are in view (works on touch screens, unlike hover)
  const videos = Array.from(cards).map(card => card.querySelector('video')).filter(Boolean);
  if (!('IntersectionObserver' in window)) {
    videos.forEach(video => video.play().catch(() => {}));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    });
  }, { threshold: 0.5 });

  videos.forEach(video => observer.observe(video));
}

// ============================================================================
// 3. High-Resolution Figure Lightbox
// ============================================================================

function initLightbox() {
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const zoomTriggers = document.querySelectorAll('[data-zoomable]');

  if (!lightboxModal || !lightboxImg) return;

  zoomTriggers.forEach(el => {
    el.addEventListener('click', () => {
      const img = el.querySelector('img') || el;
      if (img && img.src) {
        lightboxImg.src = img.src;
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });
}

// ============================================================================
// 4. BibTeX Citation Copy Button with Toast
// ============================================================================

function initBibtexCopy() {
  const btnCopy = document.getElementById('btnCopyBibtex');
  const bibtexCode = document.getElementById('bibtexCode');
  const toastMsg = document.getElementById('toastMsg');

  if (!btnCopy || !bibtexCode) return;

  btnCopy.addEventListener('click', () => {
    const textToCopy = bibtexCode.innerText.trim();
    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalHTML = btnCopy.innerHTML;
      btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
      btnCopy.style.background = '#15803d';

      showToast('BibTeX citation copied to clipboard!');

      setTimeout(() => {
        btnCopy.innerHTML = originalHTML;
        btnCopy.style.background = '';
      }, 2500);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  });
}

function showToast(msg) {
  const toast = document.getElementById('toastMsg');
  if (!toast) return;
  toast.querySelector('.toast-text').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// ============================================================================
// 5. Scrollspy Navigation
// ============================================================================

function initScrollspy() {
  const nav = document.querySelector('.site-nav');
  const links = document.querySelectorAll('.nav-link');
  const sections = Array.from(links).map(link => {
    const href = link.getAttribute('href');
    return href.startsWith('#') ? document.querySelector(href) : null;
  }).filter(Boolean);

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;

    // Sticky nav elevation
    if (nav) {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }

    // Scrollspy section active highlight
    let currentId = '';
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }, { passive: true });
}
