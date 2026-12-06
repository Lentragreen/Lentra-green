let galleryCurrentIndex = 0;

function getGalleryVisibleCount() {
  if (window.innerWidth <= 560) return 1;
  if (window.innerWidth <= 900) return 2;
  return 4;
}

function pauseAllGalleryVideos(track) {
  const videos = track.querySelectorAll("video");
  videos.forEach((video) => {
    video.pause();
  });
}

function applyGalleryTransform(track, slides, index) {
  const targetSlide = slides[index] || slides[0];
  const rawOffset = Math.abs(targetSlide.offsetLeft - slides[0].offsetLeft);

  const isRtl =
    track.closest('[dir="rtl"]') !== null ||
    window.getComputedStyle(track).direction === "rtl";

  // في RTL بنحرك لإظهار العناصر التالية؛ لو عكس اللي تحبه بدّل الإشارة بين +rawOffset و -rawOffset
  const translateValue = isRtl ? rawOffset : -rawOffset;
  track.style.transform = `translateX(${translateValue}px)`;
}

function moveSlide(direction) {
  const track = document.getElementById("sliderTrack");
  if (!track) return;

  const slides = track.querySelectorAll(".slide-item");
  if (!slides.length) return;

  const visible = getGalleryVisibleCount();
  const maxIndex = Math.max(0, slides.length - visible);

  galleryCurrentIndex += direction;

  if (galleryCurrentIndex > maxIndex) {
    galleryCurrentIndex = 0;
  } else if (galleryCurrentIndex < 0) {
    galleryCurrentIndex = maxIndex;
  }

  pauseAllGalleryVideos(track);
  applyGalleryTransform(track, slides, galleryCurrentIndex);
}

window.addEventListener("resize", () => {
  galleryCurrentIndex = 0;
  const track = document.getElementById("sliderTrack");
  if (!track) return;

  const slides = track.querySelectorAll(".slide-item");
  if (!slides.length) return;

  pauseAllGalleryVideos(track);
  track.style.transform = "translateX(0px)";
});
