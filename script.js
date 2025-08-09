'use strict';

const themeBtn = document.querySelector('.theme-toggle');
const body = document.querySelector('body');
const themeIcon = document.querySelector('.theme-toggle i');
const promptBtn = document.querySelector('.prompt-btn');
const generateBtn = document.querySelector('.generate-btn');
const promptInput = document.querySelector('.prompt-input');
const promptForm = document.querySelector('.prompt-form');
const modelSelect = document.querySelector('#model-select');
const countSelect = document.querySelector('#count-select');
const ratioSelect = document.querySelector('#ratio-select');
const gridGallery = document.querySelector('.gallery-grid');

// Some sample prompts
const prompts = [
  'A cyberpunk city skyline at night, glowing neon signs, flying cars, rain-soaked streets',
  'A fantasy castle floating on clouds, surrounded by glowing jellyfish-like airships',
  'An astronaut discovering a hidden forest on Mars, warm sunlight breaking through red dust',
  'A realistic portrait of a cat wearing a samurai helmet, hyper-detailed armor',
  'A post-apocalyptic gas station in the desert, overgrown with plants',
  'A serene Japanese garden with a koi pond, cherry blossoms falling, soft lighting',
  'A giant mechanical dragon perched on top of a skyscraper during sunset',
  'A steampunk train crossing a huge metal bridge over a lava river',
  'A mystical library with infinite bookshelves, glowing runes, and floating candles',
  'A futuristic sports car racing through a holographic tunnel',
  'A Viking warrior standing on a cliff, overlooking a stormy ocean',
  'An underwater cyberpunk city, glowing lights, and robotic sea creatures',
  'A tiny wizard brewing potions inside a hollowed-out mushroom house',
  'A photorealistic plate of sushi floating in space, Earth in the background',
  'A lone cowboy riding a horse through a glowing alien desert',
  'A massive tree with bioluminescent leaves, surrounded by fireflies at night',
  'A retro 80s arcade with neon lights, synthwave vibes, and vintage game machines',
  'A snow-covered mountain temple with floating lanterns and a red torii gate',
  'A cute robot serving coffee in a cozy cyberpunk café',
  'A portal opening in the middle of a quiet forest, swirling colors spilling out',
];

promptInput.focus();

// Initialize theme based on localStorage
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark-theme') {
  body.classList.add('dark-theme');
  themeIcon.classList.remove('fa-sun');
  themeIcon.classList.add('fa-moon');
} else {
  body.classList.remove('dark-theme');
  themeIcon.classList.remove('fa-moon');
  themeIcon.classList.add('fa-sun');
}

const changeTheme = function () {
  body.classList.toggle('dark-theme');
  themeIcon.classList.toggle('fa-moon');
  themeIcon.classList.toggle('fa-sun');
  if (body.classList.contains('dark-theme')) {
    localStorage.setItem('theme', 'dark-theme');
  } else {
    localStorage.setItem('theme', 'light-theme');
  }
};

// Randomly pick a prompt
const generatePrompt = function () {
  const randomIndex = Math.floor(Math.random() * prompts.length);
  promptInput.value = prompts[randomIndex];
  promptInput.focus();
};

// Calculate width and height based on aspect ratio and base size (multiples of 16)
const getImageDimensions = (aspectRatio, baseSize = 512) => {
  const [widthRatio, heightRatio] = aspectRatio.split('/').map(Number);
  const scaleFactor = baseSize / Math.sqrt(widthRatio * heightRatio);

  let width = Math.floor((widthRatio * scaleFactor) / 16) * 16;
  let height = Math.floor((heightRatio * scaleFactor) / 16) * 16;

  return { width, height };
};

// Removed Hugging Face generator entirely

// Build Pollinations URL (no key required)
const mapModelToPollinations = (model) => {
  if (!model) return '';
  const lower = model.toLowerCase();
  if (lower.includes('flux')) return 'flux';
  if (lower.includes('stable-diffusion')) return 'stable-diffusion';
  if (lower.includes('openjourney')) return 'openjourney';
  return '';
};

const generateImagesPollinations = async (
  model,
  count,
  aspectRatio,
  prompt
) => {
  const { width, height } = getImageDimensions(aspectRatio);
  const modelParam = mapModelToPollinations(model);
  const results = [];
  for (let i = 0; i < count; i++) {
    const seed = Math.floor(Math.random() * 1_000_000_000);
    const base = 'https://image.pollinations.ai/prompt/';
    const q = encodeURIComponent(prompt);
    const url = `${base}${q}?width=${width}&height=${height}&seed=${seed}${
      modelParam ? `&model=${encodeURIComponent(modelParam)}` : ''
    }&n=1&nostore=true&_=${Date.now()}${i}`;
    results[i] = { success: true, url };
  }
  return results;
};

// Update gallery UI with images or errors
const createImageCards = async (model, count, aspectRatio, prompt) => {
  gridGallery.innerHTML = '';

  // Show placeholders with loading spinner
  for (let i = 0; i < count; i++) {
    gridGallery.innerHTML += `
      <div class="img-card loading" id="img-card-${i}" style="aspect-ratio: ${aspectRatio}">
        <div class="status-container">
          <div class="spinner"></div>
          <i class="fa-solid fa-triangle-exclamation"></i>
          <p class="status-text">Generating...</p>
        </div>
        <img alt="Generated Image" class="result-img" />
        <div class="img-overlay">
          <button class="img-download-btn" data-index="${i}" title="Download">
            <i class="fa-solid fa-download"></i>
          </button>
        </div>
      </div>`;
  }

  // Start generating images using Pollinations (no key needed)
  const results = await generateImagesPollinations(
    model,
    count,
    aspectRatio,
    prompt
  );

  // Update each card with result
  results.forEach((result, i) => {
    const card = document.getElementById(`img-card-${i}`);
    const img = card.querySelector('img');
    const status = card.querySelector('.status-container');
    const warningIcon = status.querySelector('i');
    const statusText = status.querySelector('.status-text');

    if (result.success) {
      img.onload = () => {
        card.classList.remove('loading', 'error');
        status.style.display = 'none';
      };
      img.onerror = () => {
        card.classList.remove('loading');
        card.classList.add('error');
        warningIcon.style.display = 'block';
        statusText.textContent = 'Error: failed to load image';
      };
      img.src = result.url;
    } else {
      card.classList.remove('loading');
      card.classList.add('error');
      warningIcon.style.display = 'block';
      statusText.textContent = `Error: ${result.error}`;
    }
  });
};

// Handle form submission
const setLoadingState = (isLoading) => {
  if (!generateBtn) return;
  generateBtn.disabled = isLoading;
  generateBtn.classList.toggle('is-loading', isLoading);
  const icon = generateBtn.querySelector('i');
  const textSpan = generateBtn.querySelector('.btn-text');
  if (icon)
    icon.className = isLoading
      ? 'fa-solid fa-spinner fa-spin'
      : 'fa-solid fa-wand-sparkles';
  if (textSpan) textSpan.textContent = isLoading ? 'Generating' : 'Generate';
};

const handleFormSubmit = async (e) => {
  e.preventDefault();

  const selectedModel = modelSelect.value;
  const imageCount = parseInt(countSelect.value);
  const aspectRatio = ratioSelect.value || '1/1';
  const promptText = promptInput.value.trim();

  if (!selectedModel || !imageCount || !aspectRatio || !promptText) {
    alert('Please fill in all fields!');
    return;
  }

  try {
    setLoadingState(true);
    await createImageCards(selectedModel, imageCount, aspectRatio, promptText);
  } finally {
    setLoadingState(false);
  }
};

// Event listeners
if (promptForm) {
  promptForm.addEventListener('submit', handleFormSubmit);
}
if (promptBtn) {
  promptBtn.addEventListener('click', generatePrompt);
}
if (themeBtn) {
  themeBtn.addEventListener('click', changeTheme);
}

// Download handler (event delegation)
gridGallery?.addEventListener('click', (e) => {
  const target = e.target;
  const btn = target.closest?.('.img-download-btn');
  if (!btn) return;
  const card = btn.closest('.img-card');
  const img = card?.querySelector('img');
  const src = img?.src;
  if (!src) return;
  const a = document.createElement('a');
  a.href = src;
  a.download = 'ai-image.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
});
