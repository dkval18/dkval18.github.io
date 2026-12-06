const progressBar = document.querySelector('.story-progress span');
const chapters = [...document.querySelectorAll('.poem-chapter')];
const visual = document.querySelector('.story-visual');

if (chapters.length && visual && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const chapter = entry.target;
            chapters.forEach((item) => item.classList.toggle('is-active', item === chapter));
            visual.dataset.scene = chapter.dataset.scene;
        });
    }, { rootMargin: '-38% 0px -38% 0px' });

    chapters.forEach((chapter) => observer.observe(chapter));
} else {
    chapters.forEach((chapter) => chapter.classList.add('is-active'));
}

if (progressBar) {
    let scheduled = false;
    const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
        scheduled = false;
    };

    window.addEventListener('scroll', () => {
        if (!scheduled) {
            window.requestAnimationFrame(updateProgress);
            scheduled = true;
        }
    }, { passive: true });
    updateProgress();
}
