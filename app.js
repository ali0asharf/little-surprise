/*
  Personalize this page here. The password is a front-end gate only;
  anyone with the site files can inspect it. See README.md before publishing.
*/
const SITE_CONFIG = {
  // Password chosen by the user.
  password: "1412",
  // Replace with a relative MP3 path, for example: "assets/our-song.mp3"
  musicFile: "assets/our-song.mp3",
  // These are clearly temporary starter lines, not personal memories.
  typedMessage: "",
  longMessage: "بحبك وبحب نفسي معاكي انتي الحاجه الوحيده الي فخور بيها بجد ربنا يخليكي ليا يحبيبتي",
  galleryItems: [
    { type: "image", src: "assets/photo-01.jpg" },
    { type: "image", src: "assets/photo-02.jpg" },
    { type: "image", src: "assets/photo-03.png" },
    { type: "image", src: "assets/photo-04.jpg" },
    { type: "image", src: "assets/photo-05.jpg" },
    { type: "image", src: "assets/photo-06.jpg" },
    { type: "image", src: "assets/photo-07.jpg" },
    { type: "image", src: "assets/photo-08.jpg" },
    { type: "image", src: "assets/photo-09.jpg" },
    { type: "image", src: "assets/photo-10.jpg" },
    { type: "image", src: "assets/photo-11.jpg" },
    { type: "image", src: "assets/photo-12.jpg" },
    { type: "image", src: "assets/photo-13.jpg" },
    { type: "image", src: "assets/photo-14.jpg" },
    { type: "image", src: "assets/photo-15.jpg" },
    { type: "image", src: "assets/photo-16.jpg" },
    { type: "image", src: "assets/photo-17.jpg" },
    { type: "image", src: "assets/photo-18.jpg" },
    { type: "image", src: "assets/photo-19.jpg" },
    { type: "image", src: "assets/photo-20.jpg" },
    { type: "image", src: "assets/photo-21.jpg" },
    { type: "image", src: "assets/photo-22.jpg" },
    { type: "image", src: "assets/photo-23.jpg" },
    { type: "image", src: "assets/photo-24.jpg" },
    { type: "image", src: "assets/photo-25.jpg" },
    { type: "image", src: "assets/photo-26.jpg" },
    { type: "image", src: "assets/photo-27.jpg" },
    { type: "image", src: "assets/photo-28.jpg" },
    { type: "image", src: "assets/photo-29.jpg" },
    { type: "video", src: "assets/video-01.mp4" },
    { type: "video", src: "assets/video-02.mp4" },
    { type: "video", src: "assets/video-03.mp4" },
    { type: "video", src: "assets/video-04.mp4" },
    { type: "video", src: "assets/video-05.mp4" },
    { type: "video", src: "assets/video-06.mp4" },
    { type: "video", src: "assets/video-07.mp4" },
    { type: "video", src: "assets/video-08.mp4" },
    { type: "video", src: "assets/video-09.mp4" },
    { type: "video", src: "assets/video-10.mp4" },
    { type: "video", src: "assets/video-11.mp4" },
    { type: "video", src: "assets/video-12.mp4" },
    { type: "video", src: "assets/video-13.mp4" },
    { type: "video", src: "assets/video-14.mp4" },
    { type: "video", src: "assets/video-15.mp4" },
    { type: "video", src: "assets/video-16.mp4" },
    { type: "video", src: "assets/video-17.mp4" },
    { type: "video", src: "assets/video-18.mp4" },
    { type: "video", src: "assets/video-19.mp4" },
    { type: "video", src: "assets/video-20.mp4" },
    { type: "video", src: "assets/video-21.mp4" }
  ]
};

const gate = document.querySelector("#gate");
const surprise = document.querySelector("#surprise");
const passwordForm = document.querySelector("#passwordForm");
const passwordInput = document.querySelector("#passwordInput");
const formMessage = document.querySelector("#formMessage");
const togglePassword = document.querySelector("#togglePassword");
const music = document.querySelector("#backgroundMusic");
const playButton = document.querySelector("#playButton");
const topMusicButton = document.querySelector("#topMusicButton");
const topMusicLabel = document.querySelector("#topMusicLabel");
const musicStatus = document.querySelector("#musicStatus");
const volumeSlider = document.querySelector("#volumeSlider");

const typedMessageElement = document.querySelector("#typedMessage");
document.querySelector("#longMessage").textContent = SITE_CONFIG.longMessage;

togglePassword.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePassword.setAttribute("aria-label", showing ? "إظهار كلمة المرور" : "إخفاء كلمة المرور");
  togglePassword.title = showing ? "إظهار كلمة المرور" : "إخفاء كلمة المرور";
  passwordInput.focus();
});

passwordInput.addEventListener("input", () => {
  passwordInput.removeAttribute("aria-invalid");
  formMessage.textContent = "";
  formMessage.classList.remove("is-visible");
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value === SITE_CONFIG.password) {
    formMessage.textContent = "";
    passwordInput.blur();
    openSurprise();
    return;
  }
  passwordInput.setAttribute("aria-invalid", "true");
  formMessage.textContent = "قريبة جدًا… جرّبي كلمة المرور مرة ثانية يا جميلة ♡";
  formMessage.classList.add("is-visible");
  passwordInput.classList.remove("shake");
  requestAnimationFrame(() => passwordInput.classList.add("shake"));
  passwordInput.select();
});

function openSurprise() {
  gate.classList.add("gate--leaving");
  window.setTimeout(() => {
    gate.hidden = true;
    surprise.hidden = false;
    document.body.classList.add("is-unlocked");
    window.scrollTo(0, 0);
    renderGallery();
    observeVideoPreviews();
    observeReveals();
    makeHearts();
    typeIntroMessage();
    startMusicAfterUnlock();
    document.querySelector("#home").focus?.({ preventScroll: true });
  }, 650);
}

function typeIntroMessage() {
  if (!typedMessageElement || !SITE_CONFIG.typedMessage.trim()) return;
  typedMessageElement.closest(".typing-line").hidden = false;
  const characters = Array.from(SITE_CONFIG.typedMessage);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedMessageElement.textContent = characters.join("");
    return;
  }
  typedMessageElement.textContent = "";
  let position = 0;
  const typeNext = () => {
    if (position >= characters.length) return;
    typedMessageElement.textContent += characters[position];
    position += 1;
    window.setTimeout(typeNext, 62);
  };
  window.setTimeout(typeNext, 470);
}

function renderGallery() {
  const gallery = document.querySelector("#galleryGrid");
  if (!SITE_CONFIG.galleryItems.length) return;
  gallery.classList.remove("gallery-empty");
  gallery.classList.add("gallery-grid");
  gallery.replaceChildren();

  let photoNumber = 0;
  let videoNumber = 0;
  SITE_CONFIG.galleryItems.forEach((item, index) => {
    const isVideo = item.type === "video";
    const number = String(isVideo ? ++videoNumber : ++photoNumber).padStart(2, "0");
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card reveal";
    card.dataset.type = item.type;
    card.dataset.caption = isVideo ? `فيديو ${number}` : `صورة ${number}`;
    if (isVideo) card.dataset.video = item.src;
    else card.dataset.image = item.src;
    card.setAttribute("aria-label", `معاينة ${isVideo ? "الفيديو" : "الصورة"} ${number}`);

    const frame = document.createElement("span");
    frame.className = "memory-image";
    if (isVideo) {
      frame.classList.add("video-cover", `video-cover--${(index % 4) + 1}`);
      const preview = document.createElement("video");
      preview.className = "video-preview";
      preview.dataset.src = item.src;
      preview.muted = true;
      preview.playsInline = true;
      preview.preload = "none";
      preview.setAttribute("aria-hidden", "true");
      const videoLabel = document.createElement("span");
      videoLabel.className = "video-label";
      videoLabel.textContent = "VIDEO";
      const playMark = document.createElement("span");
      playMark.className = "video-play-mark";
      playMark.setAttribute("aria-hidden", "true");
      playMark.textContent = "▶";
      frame.append(preview, videoLabel, playMark);
    } else {
      const image = document.createElement("img");
      image.src = item.src;
      image.alt = `صورة ${number}`;
      image.loading = "lazy";
      frame.append(image);
    }

    const zoom = document.createElement("span");
    zoom.className = "image-zoom";
    zoom.setAttribute("aria-hidden", "true");
    zoom.textContent = "↗";
    frame.append(zoom);

    const caption = document.createElement("span");
    caption.className = "memory-caption";
    const captionText = document.createElement("span");
    const indexBadge = document.createElement("b");
    indexBadge.textContent = number;
    captionText.append(indexBadge, document.createTextNode(isVideo ? " فيديو" : " صورة"));
    const heart = document.createElement("span");
    heart.className = "caption-heart";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = "♡";
    caption.append(captionText, heart);

    card.append(frame, caption);
    gallery.append(card);
  });
}

function observeVideoPreviews() {
  const previews = document.querySelectorAll(".video-preview");
  const loadPreview = (video) => {
    video.preload = "metadata";
    video.addEventListener("loadedmetadata", () => {
      const frameTime = Math.min(0.45, Math.max(0, video.duration / 3));
      const showFrame = () => {
        video.pause();
        video.classList.add("is-ready");
        video.closest(".video-cover").classList.add("is-video-ready");
      };
      if (frameTime > 0 && Number.isFinite(frameTime)) {
        video.addEventListener("seeked", showFrame, { once: true });
        video.currentTime = frameTime;
      } else {
        video.addEventListener("loadeddata", showFrame, { once: true });
      }
    }, { once: true });
    video.src = video.dataset.src;
    video.load();
  };

  if (!("IntersectionObserver" in window)) {
    previews.forEach(loadPreview);
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        loadPreview(entry.target);
        currentObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "240px 0px" });
  previews.forEach((video) => observer.observe(video));
}

// Music is not loaded or attempted until the correct password is entered.
function startMusicAfterUnlock() {
  const file = SITE_CONFIG.musicFile.trim();
  if (!file) {
    musicStatus.textContent = "ستكون أغنيتكِ المفضّلة رفيقة هذه اللحظة.";
    playButton.disabled = true;
    topMusicButton.disabled = true;
    return;
  }
  music.src = file;
  music.volume = Number(volumeSlider.value);
  playButton.disabled = false;
  topMusicButton.disabled = false;
  musicStatus.textContent = "نحاول تشغيل أغنيتكِ… إذا لم تبدأ، اضغطي زر التشغيل.";
  music.play().then(() => setPlaying(true)).catch(() => {
    musicStatus.textContent = "الأغنية جاهزة. اضغطي زر التشغيل عندما تكونين مستعدة.";
  });
}

function setPlaying(playing) {
  playButton.classList.toggle("is-playing", playing);
  playButton.setAttribute("aria-label", playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى");
  topMusicLabel.textContent = playing ? "إيقاف الموسيقى" : "الموسيقى";
  topMusicButton.setAttribute("aria-label", playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى");
  musicStatus.textContent = playing ? "ترافقكِ أغنيتكِ الآن. خذي وقتكِ ♡" : "الأغنية جاهزة. اضغطي زر التشغيل عندما تكونين مستعدة.";
  document.body.classList.toggle("music-playing", playing);
}

async function toggleMusic() {
  if (!music.src || !SITE_CONFIG.musicFile.trim()) return;
  if (music.paused) {
    try {
      await music.play();
      setPlaying(true);
    } catch {
      musicStatus.textContent = "تعذّر تشغيل الملف. تأكدي من وجود ملف MP3 في المسار المحدّد.";
    }
  } else {
    music.pause();
    setPlaying(false);
  }
}

playButton.addEventListener("click", toggleMusic);
topMusicButton.addEventListener("click", toggleMusic);
volumeSlider.addEventListener("input", () => { music.volume = Number(volumeSlider.value); });
music.addEventListener("ended", () => setPlaying(false));
music.addEventListener("error", () => {
  if (document.body.classList.contains("is-unlocked") && SITE_CONFIG.musicFile.trim()) {
    musicStatus.textContent = "لم نعثر على ملف الأغنية. راجعي المسار في app.js.";
  }
});

// Gentle reveal on scroll, with a visible fallback when IntersectionObserver is unavailable.
function observeReveals() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  items.forEach((item) => observer.observe(item));
}

function makeHearts() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.querySelector("#heartsLayer");
  const symbols = ["♡", "·", "✦", "♥"];
  for (let i = 0; i < 12; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[i % symbols.length];
    heart.style.setProperty("--left", `${(i * 37 + 9) % 100}%`);
    heart.style.setProperty("--delay", `${(i % 6) * -1.7}s`);
    heart.style.setProperty("--duration", `${17 + (i % 5) * 2}s`);
    heart.style.setProperty("--size", `${10 + (i % 4) * 4}px`);
    layer.append(heart);
  }
}

const galleryGrid = document.querySelector("#galleryGrid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxVideo = document.querySelector("#lightboxVideo");
const lightboxCaption = document.querySelector("#lightboxCaption");
galleryGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".memory-card");
  if (!card || !galleryGrid.contains(card)) return;
  const isVideo = card.dataset.type === "video";
  lightboxImage.hidden = isVideo;
  lightboxVideo.hidden = !isVideo;
  if (isVideo) {
    lightboxVideo.src = card.dataset.video;
    lightboxVideo.poster = card.dataset.poster || "";
  } else {
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.querySelector("img").alt;
  }
  lightboxCaption.textContent = card.dataset.caption;
  lightbox.showModal();
});
function resetLightboxVideo() {
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();
}
document.querySelector("#lightboxClose").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("close", resetLightboxVideo);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
