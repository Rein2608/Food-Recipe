let recipes = [
  {
    id: 1,
    title: "Шарсан улаан лоолинтой паста",
    category: "Dinner",
    time: "30 min",
    nutrition: { calories: 480, protein: 14, carbs: 68, fat: 16 },
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=85",
    description: "Шарсан улаан лооль, саримс, хонгорзон пастатай амттай холилдсон гэрийн хоол.",
    ingredients: ["Паста", "Жижиг улаан лооль", "Саримс", "Базилик", "Пармезан"],
    steps: ["Улаан лооль, саримсыг шарах", "Пастаа бэлтгэх", "Базилктай хольж гуйвуулах", "Пармезанаар дүүргэнэ"]
  },
  {
    id: 15,
    title: "Цөцгийтэй паста",
    category: "Dinner",
    time: "30 мин",
    nutrition: { calories: 620, protein: 19, carbs: 67, fat: 31 },
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=700&q=85",
    description: "Саримс, цөцгий, пармезан бяслагтай өтгөн соустай зөөлөн паста.",
    ingredients: ["Паста", "Саримс", "Цөцгий", "Пармезан бяслаг", "Яншуй"],
    steps: ["Пастагаа давстай усанд чанана", "Саримсаа бага зэрэг хуурна", "Цөцгий, бяслагаар соус бэлтгэнэ", "Пастагаа соустай хольж яншуйгаар чимнэ"],
    cookingAnimation: true
  },
  {
    id: 2,
    title: "Авокадотой өглөөний талх",
    category: "Breakfast",
    time: "10 min",
    nutrition: { calories: 320, protein: 9, carbs: 38, fat: 16 },
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=85",
    description: "Шарсан талханд зөөлөн авокадо, амттай ургамал, бага зэрэг чинжүү нэмнэ.",
    ingredients: ["Шарсан талх", "Авокадо", "Лемон", "Чинжүү", "Шинэхэн ургамал"],
    steps: ["Талхаа шарах", "Авокадо, лемон хольж нунтаглах", "Талханд түрхэх", "Ургамал, чинжүүгээр чимэх"]
  },
  {
    id: 3,
    title: "Golden Pumpkin Soup",
    category: "Lunch",
    time: "40 min",
    nutrition: { calories: 240, protein: 5, carbs: 31, fat: 12 },
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=85",
    description: "A velvety pumpkin soup with warm spices and a swirl of cream.",
    ingredients: ["Pumpkin", "Onion", "Vegetable stock", "Cream", "Warm spices"],
    steps: ["Sauté the onion", "Add pumpkin and stock", "Simmer until tender", "Blend smooth and finish with cream"]
  },
  {
    id: 4,
    title: "Berry Cloud Pancakes",
    category: "Breakfast",
    time: "20 min",
    nutrition: { calories: 420, protein: 10, carbs: 64, fat: 14 },
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=85",
    description: "Fluffy pancakes piled high with seasonal berries and maple syrup.",
    ingredients: ["Flour", "Milk", "Eggs", "Mixed berries", "Maple syrup"],
    steps: ["Mix the pancake batter", "Cook on a warm griddle", "Stack the pancakes", "Add berries and maple syrup"]
  },
  {
    id: 5,
    title: "Citrus Herb Chicken",
    category: "Dinner",
    time: "45 min",
    nutrition: { calories: 480, protein: 42, carbs: 18, fat: 26 },
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85",
    description: "Juicy oven-roasted chicken layered with lemon, garlic and garden herbs.",
    ingredients: ["Chicken", "Lemon", "Garlic", "Rosemary", "Olive oil"],
    steps: ["Marinate chicken with citrus and herbs", "Arrange in a roasting dish", "Roast until golden", "Rest before serving"]
  },
  {
    id: 6,
    title: "Chocolate Olive Oil Cake",
    category: "Dessert",
    time: "55 min",
    nutrition: { calories: 430, protein: 6, carbs: 48, fat: 25 },
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",
    description: "Rich chocolate cake with a tender crumb and delicate olive oil flavor.",
    ingredients: ["Dark chocolate", "Olive oil", "Flour", "Cocoa", "Eggs"],
    steps: ["Mix dry ingredients", "Fold in chocolate and olive oil", "Bake until just set", "Cool before slicing"]
  },
  {
    id: 7,
    title: "Summer Harvest Bowl",
    category: "Lunch",
    time: "25 min",
    nutrition: { calories: 390, protein: 13, carbs: 54, fat: 15 },
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=85",
    description: "A colorful grain bowl filled with crisp vegetables, avocado and fresh greens.",
    ingredients: ["Quinoa", "Avocado", "Tomatoes", "Cucumber", "Green dressing"],
    steps: ["Cook and cool the quinoa", "Chop the vegetables", "Arrange in a bowl", "Drizzle with green dressing"]
  },
  {
    id: 9,
    title: "Монгол бууз",
    category: "Dinner",
    time: "45 мин",
    nutrition: { calories: 450, protein: 22, carbs: 48, fat: 18 },
    difficulty: "Дунд",
    image: "https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=122147495072912437",
    description: "Үхрийн мах, сонгиноо жигнэсэн Монголын уламжлалт бууз.",
    ingredients: ["Үхрийн мах", "Буузны гурил", "Сонгино", "Ус", "Давс"],
    steps: ["Гурилаас зуурмаг зуурна", "Махтай сонгиноо холино", "Буузны дугуйлан хийнэ", "Уураганд жигнэж хэрэглэнэ"]
  },
  {
    id: 10,
    title: "Хуушуу (Мантуу)",
    category: "Lunch",
    time: "50 мин",
    nutrition: { calories: 520, protein: 21, carbs: 55, fat: 24 },
    difficulty: "Дунд",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8d/MongoliaLastDay_153.JPG",
    description: "Ааруултай махтай амттай уураганд жигнэсэн Монголын хуушуу.",
    ingredients: ["Гурил", "Үхрийн мах", "Сонгино", "Ус", "Давс"],
    steps: ["Гурилыг зуурна", "Мах, сонгиноо орхиулна", "Хуушууны амыг битүүлэн хаана", "Уурганд жигнэж бөөртэй нь адил хэрэглэнэ"]
  },
  {
    id: 11,
    title: "Цуйван",
    category: "Lunch",
    time: "40 мин",
    nutrition: { calories: 560, protein: 25, carbs: 65, fat: 22 },
    difficulty: "Easy",
    image: "https://www.cooksgazette.com/wp-content/uploads/2016/07/Tsuivan-690x505.jpg",
    description: "Гурилын ширхэгтэй хадагтай мах, ногоотой ширээр шарсан Монголын цуйван.",
    ingredients: ["Гурил", "Үхрийн мах", "Лууван", "Сонгино", "Байцаа"],
    steps: ["Гурилын ширхэгийг нарийвлан хэрчнэ", "Махыг шарна", "Ногоо нэмнэ", "Гурилыг уулж амтанд нь хийж гатална"]
  },
  {
    id: 12,
    title: "Банштай цай",
    category: "Lunch",
    time: "35 мин",
    nutrition: { calories: 380, protein: 14, carbs: 42, fat: 17 },
    difficulty: "Easy",
    image: "https://assets.st-note.com/img/1793618170-SZxMcaR1UyGwF6K3QrvpID0t.png",
    description: "Жижиг банштай бяслаг, сүүтэй дулаахан Монголын цай.",
    ingredients: ["Банш", "Усны цай", "Сүү", "Бяслаг", "Давс"],
    steps: ["Цайныхоо усанд гоолыг буцалгаана", "Баншаа шатаагүйгээ уусгана", "Сүү, бяслаг нэмнэ", "Дулаан болж амттай хэрэглэнэ"]
  },
  {
    id: 13,
    title: "Хуурга",
    category: "Dinner",
    time: "30 мин",
    nutrition: { calories: 490, protein: 28, carbs: 30, fat: 27 },
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    description: "Хатаасан махыг ногоотой нь ширэгтэн шарсан уламжлалт хуурга.",
    ingredients: ["Хатаасан мах", "Сонгино", "Байцаа", "Боловсуулсан шарц", "Чинжүү"],
    steps: ["Махыг ногоо хооронд нь хатуурна", "Махыг ширээр шарна", "Ногоог нэмнэ", "Манхиар зөвлөгөөтэй амттайгаар хэрэглэнэ"]
  },
  {
    id: 14,
    title: "Боодог",
    category: "Dinner",
    time: "120 мин",
    nutrition: { calories: 650, protein: 38, carbs: 5, fat: 51 },
    difficulty: "Hard",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    description: "Хоньны махыг малын арьсандаа бээрж шарж бэлтгэдэг баярын сонирхолтой хоол.",
    ingredients: ["Бүтэн хонины мах", "Төмс", "Лууван", "Сонгино", "Давс"],
    steps: ["Мах, үндэс ногоог бэлднэ", "Боодогт хамгийн их нойргүй дулаанаа хадгална", "Болтлай дулаантайгаар зуухаар шарна", "Холимог ногоотой хамт хэрэглэнэ"]
  },
  {
    id: 8,
    title: "Honey Pear Tart",
    category: "Dessert",
    time: "50 min",
    nutrition: { calories: 390, protein: 5, carbs: 52, fat: 19 },
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a7?auto=format&fit=crop&w=700&q=85",
    description: "Buttery pastry layered with thinly sliced pears and sweet honey.",
    ingredients: ["Puff pastry", "Pears", "Honey", "Almonds", "Butter"],
    steps: ["Score the pastry", "Layer over sliced pears", "Brush with honey", "Bake until deeply golden"]
  }
];

const storage = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

const customRecipes = storage.get("taste-custom-recipes", []);
recipes = [...customRecipes, ...recipes];

const ratings = storage.get("taste-ratings", {});
const saved = new Set(storage.get("taste-saved", []));
let currentUser = storage.get("taste-current-user", null);
let authMode = "login";

const grid = document.getElementById("recipeGrid");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const savedCount = document.getElementById("savedCount");
const dialog = document.getElementById("recipeDialog");
const dialogContent = document.getElementById("dialogContent");

let activeCategory = "All";
let activeDifficulty = "All";
let query = "";
let showSavedOnly = false;
let cookingSceneIndex = 0;
let cookingPaused = false;
let activeCookingScenes = [];
let cookingAdvanceTimer = null;
const cookingStepDuration = 5000;

const cookingScenes = [
  { title: "1-р алхам · Орцоо бэлдэх", description: "Тогооч орцуудаа бэлдэж, паста, саримс, цөцгий, бяслагийг ширээн дээр өрнө." },
  { title: "2-р алхам · Пастагаа чанах", description: "Ус буцалмагц пастагаа хийж, зөөлөртөл нь жигд чанана." },
  { title: "3-р алхам · Соусаа бэлтгэх", description: "Саримсаа хуурч, цөцгий нэмээд пармезан бяслагаа хайлуулна." },
  { title: "4-р алхам · Пастагаа соустай холих", description: "Чанасан пастагаа соусандаа хийж, сайтар хутган холино." },
  { title: "5-р алхам · Таваглах", description: "Пастагаа таваглаж, бяслаг болон яншуйгаар чимэглээд баярлаарай." }
];

const difficultyLabels = {
  Easy: "Амархан",
  Medium: "Дунд",
  Hard: "Хэцүү"
};

function getCinematicProfile(recipe) {
  const text = `${recipe.title} ${recipe.ingredients.join(" ")}`.toLowerCase();
  if (/паста|pasta|цуйван|цуйван/.test(text)) return { name: "pasta", accent: "#e1ad4d", label: "Пармезан норох · соус гулсах" };
  if (/pancake|панкейк|talx|талх/.test(text)) return { name: "pancake", accent: "#b96f32", label: "Сироп гулсах · жимс сэлдэх" };
  if (/soup|шөл|pumpkin/.test(text)) return { name: "soup", accent: "#d78738", label: "Шөлийн дулаан · сүү нь эргэх" };
  if (/cake|тарт|tart|шоколад/.test(text)) return { name: "dessert", accent: "#7d4a35", label: "Шоколад гялсах · чирэх" };
  if (/chicken|тахиа/.test(text)) return { name: "grill", accent: "#c9773d", label: "Галын тортожих · шүүслэх" };
  if (/бууз|хуушуу|мантуу/.test(text)) return { name: "dumpling", accent: "#c59a5f", label: "Уур өргөх · гадаргуу гялсах" };
  if (/цай|банш/.test(text)) return { name: "tea", accent: "#ede1c4", label: "Цай эргэх · уур үүсэх" };
  if (/хуурга|боодог|bowl|салат/.test(text)) return { name: "wok", accent: "#a85f3d", label: "Ногоо сэлгэх · мах шаргах" };
  return { name: "fresh", accent: "#66805a", label: "Орц эргэх · гялалзах" };
}

function renderCinematicAtmosphere(recipe) {
  const profile = getCinematicProfile(recipe);
  return `
    <div class="cinematic-atmosphere profile-${profile.name}" style="--dish-accent:${profile.accent}" aria-hidden="true">
      <span class="cinematic-glint"></span>
      <span class="steam steam-a"></span><span class="steam steam-b"></span><span class="steam steam-c"></span>
      <span class="motion-drop drop-a"></span><span class="motion-drop drop-b"></span>
      <span class="ingredient-mote mote-a"></span><span class="ingredient-mote mote-b"></span><span class="ingredient-mote mote-c"></span>
    </div>
  `;
}

function renderCinematicFeature(recipe) {
  const profile = getCinematicProfile(recipe);
  return `
    <div class="cinematic-feature profile-${profile.name}" style="--dish-accent:${profile.accent}">
      <div class="cinematic-frame">
        <img src="${recipe.image}" alt="${recipe.title}" />
        ${renderCinematicAtmosphere(recipe)}
        <span class="cinematic-vignette"></span>
      </div>
      <div class="cinematic-caption">
        <span>Кинематик хяналт</span>
        <strong>${profile.label}</strong>
      </div>
    </div>
  `;
}

function getRating(recipeId) {
  const votes = ratings[recipeId] || [];
  if (!votes.length) return { average: 0, count: 0 };
  const total = votes.reduce((sum, vote) => sum + vote.value, 0);
  return { average: total / votes.length, count: votes.length };
}

function renderGenericCookingScenes(recipe) {
  const sceneActions = ["prep", "add", "stir", "cook", "serve"];
  return recipe.steps.map((_, index) => `
    <g class="cooking-scene generic-cooking-scene action-${sceneActions[index % sceneActions.length]}" data-scene="${index}">
      <g class="generic-ingredients">
        <path class="ingredient-leaf" d="M431 206q-8-28 19-38 8 28-19 38m1-2 14-22" />
        <circle class="ingredient-piece piece-one" cx="476" cy="194" r="11" />
        <path class="ingredient-piece piece-two" d="m511 182 14 8-7 16-14-8z" />
        <circle class="ingredient-piece piece-three" cx="547" cy="194" r="9" />
      </g>
      <g class="generic-cooking-pan">
        <path d="M420 252q93-28 186 0l-15 54q-78 20-156 0z" fill="url(#generic-pan-metal)" stroke="#483a31" stroke-width="5" />
        <path d="M601 261h63" stroke="#483a31" stroke-width="11" stroke-linecap="round" />
        <ellipse cx="513" cy="253" rx="94" ry="19" fill="var(--generic-accent)" />
        <path class="generic-food-swirl" d="M451 253q18-17 36 0t36 0 36 0 30 0" fill="none" stroke="#ffe8a0" stroke-width="6" stroke-linecap="round" />
      </g>
      <g class="generic-spoon">
        <path d="m575 166-63 87" stroke="#9b6542" stroke-width="8" stroke-linecap="round" />
        <ellipse cx="580" cy="160" rx="11" ry="17" transform="rotate(35 580 160)" fill="#f4e3c2" stroke="#8c694d" stroke-width="3" />
      </g>
      <path class="generic-flame" d="M456 319q-12-17 0-29 12 13 0 29m40 0q-12-17 0-29 12 13 0 29m40 0q-12-17 0-29 12 13 0 29" />
      <g class="generic-steam">
        <path d="M465 231q-14-20 1-37t0-33" />
        <path d="M513 229q-14-20 1-37t0-33" />
        <path d="M561 231q-14-20 1-37t0-33" />
      </g>
    </g>
  `).join("");
}

function renderCookingAnimation(recipe) {
  if (!recipe.steps?.length) return "";
  const generic = recipe.cookingAnimation ? "" : `
    <svg class="cooking-art generic-cooking-art" viewBox="0 0 800 430" role="img" aria-label="${recipe.title} хийх алхмуудын хөдөлгөөнт дүрслэл"
      style="--generic-accent:${getCinematicProfile(recipe).accent}">
      <defs>
        <linearGradient id="generic-kitchen-bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#fff8e9" />
          <stop offset="1" stop-color="#f3dfb7" />
        </linearGradient>
        <linearGradient id="generic-pan-metal" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#8999a0" />
          <stop offset="1" stop-color="#4f626d" />
        </linearGradient>
        <g id="generic-chef-character" stroke="#483a31" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">
          <path d="M37 121h105l10 121H26z" fill="#e76e55" />
          <path d="M54 129h70l10 100H45z" fill="#fffaf0" />
          <path d="M44 69c-8-12 0-28 15-30 2-17 26-21 36-8 12-15 36-7 35 12 16 4 20 25 6 35H52z" fill="#fffaf0" />
          <path d="M49 73c-4 17 2 49 15 62 12 13 34 14 48 1 14-13 18-44 13-62z" fill="#f3bd91" />
          <path d="M68 97h2m39 0h2" fill="none" stroke-width="6" />
          <path d="M81 114q9 8 18 0" fill="none" stroke-width="3" />
          <path d="M30 147 8 171m140-24 23 19" fill="none" stroke-width="11" />
          <path d="m60 241-4 43m73-43 5 43" fill="none" stroke="#536846" stroke-width="13" />
        </g>
      </defs>
      <rect width="800" height="430" rx="26" fill="url(#generic-kitchen-bg)" />
      <circle cx="694" cy="77" r="42" fill="#fffdf2" opacity=".8" />
      <path d="M0 316h800v114H0z" fill="#d9b78c" />
      <path d="M0 326h800" stroke="#bf9870" stroke-width="8" />
      <use class="generic-chef" href="#generic-chef-character" x="85" y="45" />
      <path d="M216 288h500" stroke="#8c694d" stroke-width="8" stroke-linecap="round" />
      ${renderGenericCookingScenes(recipe)}
    </svg>
  `;
  return `
    <section class="cooking-animation" aria-label="${recipe.title} хийх анимейшн">
      <div class="cooking-animation-heading">
        <div>
          <p class="eyebrow">Хамтдаа хийцгээе</p>
          <h3 class="cooking-scene-title" data-scene-title></h3>
        </div>
        <span class="cooking-scene-count" data-scene-count></span>
      </div>
      <div class="cooking-stage" data-cooking-stage>
        ${generic || `
        <svg class="cooking-art" viewBox="0 0 800 430" role="img" aria-label="Тогооч, гал тогооны хэрэгсэл болон пастаг дүрсэлсэн хөдөлгөөнт зураг">
          <defs>
            <linearGradient id="kitchen-bg" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stop-color="#fff5df" />
              <stop offset="1" stop-color="#f8dcae" />
            </linearGradient>
            <linearGradient id="pot-metal" x1="0" x2="0.9" y1="0" y2="1">
              <stop offset="0" stop-color="#8696a0" />
              <stop offset="1" stop-color="#586b76" />
            </linearGradient>
            <linearGradient id="cream-sauce" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#ffe89a" />
              <stop offset="1" stop-color="#f5b64e" />
            </linearGradient>
            <g id="chef-character" stroke="#483a31" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">
              <path d="M37 121h105l10 121H26z" fill="#e76e55" />
              <path d="M54 129h70l10 100H45z" fill="#fffaf0" />
              <path d="M44 69c-8-12 0-28 15-30 2-17 26-21 36-8 12-15 36-7 35 12 16 4 20 25 6 35H52z" fill="#fffaf0" />
              <path d="M49 73c-4 17 2 49 15 62 12 13 34 14 48 1 14-13 18-44 13-62z" fill="#f3bd91" />
              <path d="M68 97h2m39 0h2" fill="none" stroke-width="6" />
              <path d="M81 114q9 8 18 0" fill="none" stroke-width="3" />
              <path d="M30 147 8 171m140-24 23 19" fill="none" stroke-width="11" />
              <path d="m60 241-4 43m73-43 5 43" fill="none" stroke="#536846" stroke-width="13" />
            </g>
            <g id="pasta-strand" fill="none" stroke="#f0c45f" stroke-linecap="round" stroke-width="7">
              <path d="M0 10c17-17 34 18 50 0s34 17 50 0" />
              <path d="M0 24c17-17 34 18 50 0s34 17 50 0" />
            </g>
          </defs>
          <rect x="0" y="0" width="800" height="430" rx="26" fill="url(#kitchen-bg)" />
          <circle cx="689" cy="85" r="44" fill="#fff8e9" opacity=".8" />
          <path d="M0 316h800v114H0z" fill="#d9b78c" />
          <path d="M0 326h800" stroke="#bf9870" stroke-width="8" />

          <g class="cooking-scene is-active" data-scene="0">
            <use href="#chef-character" x="85" y="50" />
            <path d="M219 288h497" stroke="#8c694d" stroke-width="8" stroke-linecap="round" />
            <g class="ingredient ingredient-pasta">
              <ellipse cx="310" cy="265" rx="56" ry="17" fill="#fffaf0" stroke="#8c694d" stroke-width="4" />
              <use href="#pasta-strand" x="263" y="246" />
            </g>
            <g class="ingredient ingredient-garlic" stroke="#8c694d" stroke-width="3">
              <path d="M395 251c-28 8-24 37 0 41 25-2 29-34 0-41z" fill="#fff7df" />
              <path d="M395 252c-4 13-4 26 0 39m0-39c-12 8-13 23 0 39m0-39c11 9 11 22 0 39" fill="none" />
              <path d="M393 251q-4-10 5-15" fill="none" />
            </g>
            <g class="ingredient ingredient-cream">
              <path d="m467 232 51 0 8 54q-33 18-67 0z" fill="#fffaf0" stroke="#8c694d" stroke-width="4" />
              <path d="m470 246 47 0 3 19h-47z" fill="#f0c45f" />
              <path d="M482 232v-13h21v13" fill="#d99652" stroke="#8c694d" stroke-width="4" />
            </g>
            <g class="ingredient ingredient-cheese">
              <path d="m580 281 8-42 45 12 17 38z" fill="#f4c85d" stroke="#8c694d" stroke-width="4" />
              <circle cx="605" cy="266" r="4" fill="#d89d39" /><circle cx="628" cy="281" r="5" fill="#d89d39" />
            </g>
            <text x="310" y="311" text-anchor="middle" class="svg-label">ПАСТА</text>
            <text x="492" y="311" text-anchor="middle" class="svg-label">ЦӨЦГИЙ</text>
          </g>

          <g class="cooking-scene" data-scene="1">
            <path d="M289 222h223l-17 90q-4 22-26 22H332q-22 0-26-22z" fill="url(#pot-metal)" stroke="#483a31" stroke-width="6" />
            <path d="M281 224h239v18H281z" rx="8" fill="#aab7b9" stroke="#483a31" stroke-width="5" />
            <path d="M276 253h-32v34h35m246-34h32v34h-35" fill="none" stroke="#483a31" stroke-width="9" stroke-linecap="round" />
            <ellipse cx="400" cy="239" rx="111" ry="20" fill="#6ec7d0" stroke="#483a31" stroke-width="4" />
            <path class="water-wave" d="M318 241q21-13 43 0t43 0 43 0 40 0" fill="none" stroke="#baf2ec" stroke-width="6" />
            <g class="pasta-entering"><use href="#pasta-strand" x="350" y="133" /></g>
            <g class="boiling-pasta"><use href="#pasta-strand" x="335" y="219" /><use href="#pasta-strand" x="371" y="228" /></g>
            <g class="water-bubbles" fill="#e7fffb">
              <circle cx="346" cy="225" r="7" /><circle cx="390" cy="214" r="5" /><circle cx="432" cy="226" r="8" /><circle cx="464" cy="214" r="4" />
            </g>
            <g class="steam steam-one"><path d="M347 205q-14-20 1-37t0-34" /></g>
            <g class="steam steam-two"><path d="M400 204q-14-20 1-37t0-34" /></g>
            <g class="steam steam-three"><path d="M453 205q-14-20 1-37t0-34" /></g>
            <text x="400" y="378" text-anchor="middle" class="svg-label">БУЦАЛЖ БУЙ УСАНД ПАСТАГАА ХИЙНЭ</text>
          </g>

          <g class="cooking-scene" data-scene="2">
            <path d="M283 255q0-65 117-65t117 65" fill="#596b76" stroke="#483a31" stroke-width="6" />
            <path d="M278 253h245" stroke="#483a31" stroke-width="8" stroke-linecap="round" />
            <path d="M280 260q118-25 242 0l-17 49q-6 18-29 18H324q-23 0-29-18z" fill="#606f79" stroke="#483a31" stroke-width="5" />
            <ellipse cx="401" cy="255" rx="117" ry="18" fill="url(#cream-sauce)" />
            <path class="sauce-swirl" d="M331 254q31-23 57 0t59 0 33 0" fill="none" stroke="#fff1bc" stroke-width="7" stroke-linecap="round" />
            <g class="garlic-drop">
              <path d="M386 225c-14 3-13 20 0 22 13-1 14-19 0-22z" fill="#fff7df" stroke="#8c694d" stroke-width="3" />
              <path d="M385 226v19" stroke="#d7bb8c" stroke-width="2" />
            </g>
            <g class="cream-pour">
              <path d="m338 139 54 0 7 50q-34 14-68 0z" fill="#fffaf0" stroke="#8c694d" stroke-width="4" />
              <path d="M362 189q-3 17 3 30" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round" />
            </g>
            <g class="stirring-spoon">
              <path d="m475 202-50 62" stroke="#9b6542" stroke-width="9" stroke-linecap="round" />
              <ellipse cx="425" cy="264" rx="13" ry="20" transform="rotate(32 425 264)" fill="#f4e3c2" stroke="#8c694d" stroke-width="4" />
            </g>
            <g class="cheese-shreds" fill="#ffe17b">
              <path d="m380 214 6-14 5 15zM399 200l7-15 4 17zM417 214l6-14 5 15z" />
            </g>
            <g class="steam steam-one"><path d="M342 185q-12-17 0-32t0-30" /></g>
            <g class="steam steam-two"><path d="M432 185q-12-17 0-32t0-30" /></g>
            <text x="400" y="379" text-anchor="middle" class="svg-label">САРИМС · ЦӨЦГИЙ · ПАРМЕЗАН</text>
          </g>

          <g class="cooking-scene" data-scene="3">
            <ellipse cx="400" cy="275" rx="190" ry="65" fill="#fffaf0" stroke="#8c694d" stroke-width="6" />
            <ellipse cx="400" cy="263" rx="157" ry="45" fill="url(#cream-sauce)" />
            <g class="mixing-pasta">
              <path d="M294 261q25-40 51 0t51 0 51 0 51 0 43 0" fill="none" stroke="#f4d06e" stroke-width="12" stroke-linecap="round" />
              <path d="M318 279q25-40 51 0t51 0 51 0 51 0" fill="none" stroke="#f4d06e" stroke-width="10" stroke-linecap="round" />
              <circle cx="356" cy="245" r="6" fill="#fff8df" /><circle cx="435" cy="281" r="6" fill="#fff8df" />
            </g>
            <g class="mixing-spoon">
              <path d="m527 143-108 113" stroke="#9b6542" stroke-width="11" stroke-linecap="round" />
              <ellipse cx="535" cy="137" rx="17" ry="25" transform="rotate(42 535 137)" fill="#f4e3c2" stroke="#8c694d" stroke-width="4" />
            </g>
            <path class="pasta-drop" d="M350 121q-12 24 0 48t0 42" fill="none" stroke="#edbe54" stroke-width="12" stroke-linecap="round" />
            <path d="M188 272q-18 6-29 18m453-18q19 6 30 18" fill="none" stroke="#8c694d" stroke-width="10" stroke-linecap="round" />
            <text x="400" y="379" text-anchor="middle" class="svg-label">ЗӨӨЛӨН ХУТГАЖ СОУСАНД БҮРХҮҮЛНЭ</text>
          </g>

          <g class="cooking-scene" data-scene="4">
            <ellipse cx="402" cy="270" rx="199" ry="85" fill="#fffdf8" stroke="#8c694d" stroke-width="6" />
            <ellipse cx="402" cy="263" rx="146" ry="58" fill="#f4d06e" />
            <g class="final-pasta">
              <path d="M323 264q0-49 57-49 58 0 58 49t-58 48q-57 0-57-48zm23 0q0 27 34 27 35 0 35-27t-35-27q-34 0-34 27" fill="none" stroke="#d79c43" stroke-width="10" />
              <path d="M362 225q14 14 0 28t0 27m45-45q-15 14 0 28t0 27" fill="none" stroke="#fff0b5" stroke-width="7" stroke-linecap="round" />
            </g>
            <g class="garnish garnish-cheese" fill="#fff2b0">
              <path d="m355 145 8-20 7 21zm36-16 8-20 7 21zm39 14 8-20 7 21z" />
            </g>
            <g class="garnish garnish-herb" fill="#54834e">
              <path d="M442 130q-19-19 0-28 14 12 0 28zm16-8q-5-26 17-24 4 19-17 24zm-17 18q-26-7-15-26 21 5 15 26z" />
            </g>
            <use class="final-chef" href="#chef-character" x="82" y="82" transform="translate(0 25) scale(.72)" />
            <g class="sparkles" fill="#efaa45">
              <path d="m584 161 7 18 18 7-18 7-7 18-7-18-18-7 18-7z" />
              <path d="m245 181 5 12 12 5-12 5-5 12-5-12-12-5 12-5z" />
              <circle cx="574" cy="246" r="5" /><circle cx="236" cy="250" r="4" />
            </g>
            <text x="402" y="379" text-anchor="middle" class="svg-label">САЙХАН ХООЛЛООРОЙ!</text>
          </g>
        </svg>
        `}
      </div>
      <p class="cooking-scene-description" data-scene-description aria-live="polite"></p>
      <div class="cooking-progress" role="progressbar" aria-label="Хийх дарааллын явц" aria-valuemin="1" aria-valuemax="5" aria-valuenow="1">
        <span data-progress-bar></span>
      </div>
      <div class="cooking-controls">
        <button class="cooking-control cooking-previous" type="button" data-cooking-previous>Өмнөх</button>
        <div class="cooking-playback">
          <button class="cooking-control" type="button" data-cooking-pause aria-pressed="false">Түр зогсоох</button>
          <button class="cooking-control" type="button" data-cooking-replay>Дахин тоглуулах</button>
        </div>
        <button class="cooking-control cooking-next" type="button" data-cooking-next>Дараах</button>
      </div>
    </section>
  `;
}

function updateCookingScene({ replay = false } = {}) {
  const stage = dialogContent.querySelector("[data-cooking-stage]");
  if (!stage || !activeCookingScenes.length) return;

  const scenes = stage.querySelectorAll("[data-scene]");
  const activeScene = scenes[cookingSceneIndex];
  if (replay && activeScene) {
    activeScene.classList.remove("is-active");
    void activeScene.getBoundingClientRect();
  }
  scenes.forEach((scene, index) => scene.classList.toggle("is-active", index === cookingSceneIndex));
  stage.classList.toggle("is-paused", cookingPaused);

  const scene = activeCookingScenes[cookingSceneIndex] || activeCookingScenes[0];
  dialogContent.querySelector("[data-scene-title]").textContent = scene.title;
  dialogContent.querySelector("[data-scene-description]").textContent = scene.description;
  dialogContent.querySelector("[data-scene-count]").textContent = `${cookingSceneIndex + 1} / ${activeCookingScenes.length}`;
  dialogContent.querySelector(".cooking-progress").setAttribute("aria-valuenow", String(cookingSceneIndex + 1));
  dialogContent.querySelector(".cooking-progress").setAttribute("aria-valuemax", String(activeCookingScenes.length));
  dialogContent.querySelector("[data-progress-bar]").style.width = `${((cookingSceneIndex + 1) / activeCookingScenes.length) * 100}%`;
  dialogContent.querySelector("[data-cooking-previous]").disabled = cookingSceneIndex === 0;
  dialogContent.querySelector("[data-cooking-next]").disabled = cookingSceneIndex === activeCookingScenes.length - 1;
  const pauseButton = dialogContent.querySelector("[data-cooking-pause]");
  pauseButton.textContent = cookingPaused ? "Үргэлжлүүлэх" : "Түр зогсоох";
  pauseButton.setAttribute("aria-pressed", String(cookingPaused));

  if (replay && activeScene) {
    requestAnimationFrame(() => activeScene.classList.add("is-active"));
  }
}

function stopCookingAdvance() {
  clearTimeout(cookingAdvanceTimer);
  cookingAdvanceTimer = null;
}

function scheduleCookingAdvance() {
  stopCookingAdvance();
  const animation = dialogContent.querySelector(".cooking-animation");
  if (cookingPaused || !dialog.open || !animation || animation.hidden || !activeCookingScenes.length) return;

  cookingAdvanceTimer = setTimeout(() => {
    cookingAdvanceTimer = null;
    cookingSceneIndex = (cookingSceneIndex + 1) % activeCookingScenes.length;
    updateCookingScene({ replay: true });
    scheduleCookingAdvance();
  }, cookingStepDuration);
}

function renderRecipes() {
  const filtered = recipes.filter((recipe) => {
    const matchesCategory = activeCategory === "All" || recipe.category === activeCategory;
    const matchesDifficulty = activeDifficulty === "All" || recipe.difficulty === activeDifficulty;
    const searchable = `${recipe.title} ${recipe.category} ${recipe.ingredients.join(" ")}`.toLowerCase();
    const matchesSaved = !showSavedOnly || saved.has(recipe.id);
    return matchesCategory && matchesDifficulty && matchesSaved && searchable.includes(query.toLowerCase());
  });

  grid.innerHTML = filtered.map((recipe) => `
    <article class="recipe-card" data-id="${recipe.id}">
      <div class="card-image cinematic-card profile-${getCinematicProfile(recipe).name}" role="button" tabindex="0" aria-label="View ${recipe.title}">
        <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
        ${renderCinematicAtmosphere(recipe)}
        <span class="cinematic-vignette"></span>
        <button class="save-recipe ${saved.has(recipe.id) ? "saved" : ""}" type="button" data-save="${recipe.id}" aria-label="${saved.has(recipe.id) ? "Remove" : "Save"} ${recipe.title}">
          ${saved.has(recipe.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="card-body" role="button" tabindex="0">
        <span class="card-category">${recipe.category}</span>
        <h3>${recipe.title}</h3>
        <div class="card-meta">
          <span>${recipe.time}</span>
          <span>${difficultyLabels[recipe.difficulty] || recipe.difficulty}</span>
        </div>
        ${(() => {
          const rating = getRating(recipe.id);
          return rating.count
            ? `<div class="rating-summary">★ ${rating.average.toFixed(1)} <small>(${rating.count})</small></div>`
            : `<div class="rating-summary"><small>Одоогүй үнэлэгдээгүй</small></div>`;
        })()}
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length !== 0;
  savedCount.textContent = saved.size;
}

function openRecipe(id) {
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) return;
  stopCookingAdvance();
  cookingPaused = false;
  activeCookingScenes = recipe.cookingAnimation
    ? cookingScenes
    : recipe.steps.map((step, index) => ({
        title: `${index + 1}-р алхам`,
        description: step
      }));
  const rating = getRating(recipe.id);
  const userVote = currentUser
    ? (ratings[recipe.id] || []).find((vote) => vote.email === currentUser.email)
    : null;

  dialogContent.innerHTML = `
    ${renderCinematicFeature(recipe)}
    <div class="dialog-body">
      <span class="card-category">${recipe.category}</span>
      <h2>${recipe.title}</h2>
      ${recipe.author ? `<p>Shared by ${recipe.author}</p>` : ""}
      <p>${recipe.description}</p>
      <section class="nutrition-panel" aria-label="Шим тэжээлийн мэдээлэл">
        <div class="nutrition-heading">
          <h3>Шим тэжээл</h3>
          <span>1 порцод ойролцоогоор</span>
        </div>
        <dl class="nutrition-grid">
          <div><dt>Калори</dt><dd>${recipe.nutrition?.calories ?? "—"}<small>ккал</small></dd></div>
          <div><dt>Уураг</dt><dd>${recipe.nutrition?.protein ?? "—"}<small>г</small></dd></div>
          <div><dt>Нүүрс ус</dt><dd>${recipe.nutrition?.carbs ?? "—"}<small>г</small></dd></div>
          <div><dt>Өөх тос</dt><dd>${recipe.nutrition?.fat ?? "—"}<small>г</small></dd></div>
        </dl>
      </section>
      ${recipe.steps?.length ? `
        <button class="primary-button cooking-start" type="button" data-cooking-start>Хийх дараалал</button>
        ${renderCookingAnimation(recipe)}
      ` : ""}
      <div class="dialog-details">
        <div>
          <h3>Орц</h3>
          <ul>${recipe.ingredients.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Хийх арга</h3>
          <ol>${recipe.steps.map((item) => `<li>${item}</li>`).join("")}</ol>
        </div>
      </div>
      <div class="recipe-rating">
        <h3>Энэ жорыг үнэлэх</h3>
        <div class="star-rating" role="radiogroup" aria-label="Recipe rating">
          ${[5, 4, 3, 2, 1].map((value) => `
            <input type="radio" name="recipeRating" id="star-${recipe.id}-${value}" value="${value}" ${userVote?.value === value ? "checked" : ""} />
            <label for="star-${recipe.id}-${value}" title="${value} stars">★</label>
          `).join("")}
        </div>
        <p class="rating-message">${rating.count ? `Дундаж үнэлгээ ${rating.average.toFixed(1)} · ${rating.count} санал` : "Энэ жорыг эхэлж үнэлээрэй"}</p>
      </div>
    </div>
  `;
  const animation = dialogContent.querySelector(".cooking-animation");
  if (animation) animation.hidden = true;
  if (!dialog.open) dialog.showModal();
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  filters.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.category;
  renderRecipes();
});

document.getElementById("difficultyFilters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-difficulty]");
  if (!button) return;
  document.querySelectorAll("#difficultyFilters button").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  activeDifficulty = button.dataset.difficulty;
  renderRecipes();
});

grid.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    event.stopPropagation();
    const id = Number(saveButton.dataset.save);
    saved.has(id) ? saved.delete(id) : saved.add(id);
    storage.set("taste-saved", [...saved]);
    renderRecipes();
    return;
  }

  const card = event.target.closest(".recipe-card");
  if (card) openRecipe(Number(card.dataset.id));
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".recipe-card");
  if (card) {
    event.preventDefault();
    openRecipe(Number(card.dataset.id));
  }
});

document.getElementById("searchButton").addEventListener("click", () => {
  query = searchInput.value.trim();
  renderRecipes();
  document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim();
  renderRecipes();
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", stopCookingAdvance);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.getElementById("savedButton").addEventListener("click", () => {
  showSavedOnly = !showSavedOnly;
  activeCategory = "All";
  activeDifficulty = "All";
  query = "";
  searchInput.value = "";
  filters.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item.dataset.category === "All"));
  document.querySelectorAll("#difficultyFilters button").forEach((item) => item.classList.toggle("active", item.dataset.difficulty === "All"));
  renderRecipes();
  document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
});

dialogContent.addEventListener("change", (event) => {
  const ratingInput = event.target.closest('input[name="recipeRating"]');
  if (!ratingInput) return;

  if (!currentUser) {
    ratingInput.checked = false;
    dialog.close();
    openAuthDialog("login");
    document.getElementById("authError").textContent = "Жор үнэлэхийн тулд нэвтрэнэ үү.";
    document.getElementById("authError").hidden = false;
    return;
  }

  const recipeId = Number(ratingInput.id.match(/star-(\d+)-/)[1]);
  ratings[recipeId] ||= [];
  const existing = ratings[recipeId].find((vote) => vote.email === currentUser.email);
  if (existing) {
    existing.value = Number(ratingInput.value);
  } else {
    ratings[recipeId].push({ email: currentUser.email, value: Number(ratingInput.value) });
  }
  storage.set("taste-ratings", ratings);
  renderRecipes();
  openRecipe(recipeId);
});

dialogContent.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.matches("[data-cooking-start]")) {
    const animation = dialogContent.querySelector(".cooking-animation");
    cookingSceneIndex = 0;
    cookingPaused = false;
    animation.hidden = false;
    updateCookingScene({ replay: true });
    animation.scrollIntoView({ behavior: "smooth", block: "nearest" });
    scheduleCookingAdvance();
    return;
  }
  if (button.matches("[data-cooking-previous]") && cookingSceneIndex > 0) {
    cookingSceneIndex -= 1;
    updateCookingScene({ replay: true });
    scheduleCookingAdvance();
  } else if (button.matches("[data-cooking-next]") && cookingSceneIndex < activeCookingScenes.length - 1) {
    cookingSceneIndex += 1;
    updateCookingScene({ replay: true });
    scheduleCookingAdvance();
  } else if (button.matches("[data-cooking-pause]")) {
    cookingPaused = !cookingPaused;
    updateCookingScene();
    if (cookingPaused) stopCookingAdvance();
    else scheduleCookingAdvance();
  } else if (button.matches("[data-cooking-replay]")) {
    cookingPaused = false;
    cookingSceneIndex = 0;
    updateCookingScene({ replay: true });
    scheduleCookingAdvance();
  }
});

const authDialog = document.getElementById("authDialog");
const authForm = document.getElementById("authForm");
const authModeButton = document.getElementById("authModeButton");
const accountButton = document.getElementById("accountButton");

function updateAccountButton() {
  accountButton.textContent = currentUser ? currentUser.name : "Нэвтрэх";
  accountButton.classList.toggle("logged-in", Boolean(currentUser));
  accountButton.title = currentUser ? "Гарах" : "Нэвтрэх эсвэл бүртгүүлэх";
}

async function hashPassword(password) {
  if (!window.crypto?.subtle) return password;
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function openAuthDialog(mode = "login") {
  authMode = mode;
  document.getElementById("authEyebrow").textContent = mode === "login" ? "Тавтай морилно уу" : "Октo Recipe-д нэгдээрэй";
  document.getElementById("authTitle").textContent = mode === "login" ? "Нэвтрэх" : "Бүртгүүлэх";
  document.getElementById("authSubmit").textContent = mode === "login" ? "Нэвтрэх" : "Бүртгүүлэх";
  authModeButton.textContent = mode === "login" ? "Бүртгүүлэх" : "Бүртгэлтэй юу?";
  document.getElementById("nameField").hidden = mode === "login";
  document.getElementById("nameField").querySelector("input").required = mode === "register";
  document.querySelector('#authForm input[name="password"]').autocomplete = mode === "login" ? "current-password" : "new-password";
  document.getElementById("authError").hidden = true;
  authDialog.showModal();
}

accountButton.addEventListener("click", () => {
  if (currentUser) {
    if (window.confirm(`Log out of ${currentUser.name}?`)) {
      currentUser = null;
      storage.set("taste-current-user", null);
      updateAccountButton();
    }
    return;
  }
  openAuthDialog("login");
});

authModeButton.addEventListener("click", () => {
  openAuthDialog(authMode === "login" ? "register" : "login");
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(authForm);
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password"));
  const name = String(formData.get("name") || "").trim();
  const error = document.getElementById("authError");
  const users = storage.get("taste-users", []);
  const passwordHash = await hashPassword(password);

  if (authMode === "register") {
    if (!name) {
      error.textContent = "Please enter your name.";
      error.hidden = false;
      return;
    }
    if (users.some((user) => user.email === email)) {
      error.textContent = "An account with this email already exists.";
      error.hidden = false;
      return;
    }
    const user = { name, email, passwordHash };
    users.push(user);
    storage.set("taste-users", users);
    currentUser = { name, email };
  } else {
    const user = users.find((item) => item.email === email && item.passwordHash === passwordHash);
    if (!user) {
      error.textContent = "И-мейл эсвэл нууц үг буруу байна.";
      error.hidden = false;
      return;
    }
    currentUser = { name: user.name, email: user.email };
  }

  storage.set("taste-current-user", currentUser);
  updateAccountButton();
  authDialog.close();
  authForm.reset();
});

const recipeFormDialog = document.getElementById("recipeFormDialog");
const recipeForm = document.getElementById("recipeForm");

document.getElementById("submitRecipeButton").addEventListener("click", () => {
  if (!currentUser) {
    openAuthDialog("register");
    document.getElementById("authError").textContent = "Create an account or login to share a recipe.";
    document.getElementById("authError").hidden = false;
    return;
  }
  recipeFormDialog.showModal();
});

recipeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(recipeForm);
  const splitLines = (value) => String(value).split("\n").map((line) => line.trim()).filter(Boolean);
  const customRecipes = storage.get("taste-custom-recipes", []);
  const recipe = {
    id: Date.now(),
    title: String(formData.get("title")).trim(),
    category: String(formData.get("category")),
    time: String(formData.get("time")).trim(),
    nutrition: {
      calories: Number(formData.get("calories")),
      protein: Number(formData.get("protein")),
      carbs: Number(formData.get("carbs")),
      fat: Number(formData.get("fat"))
    },
    difficulty: String(formData.get("difficulty")),
    image: String(formData.get("image")).trim() || "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=700&q=85",
    description: String(formData.get("description")).trim(),
    ingredients: splitLines(formData.get("ingredients")),
    steps: splitLines(formData.get("steps")),
    author: currentUser.name
  };
  customRecipes.unshift(recipe);
  storage.set("taste-custom-recipes", customRecipes);
  recipes.unshift(recipe);
  recipeFormDialog.close();
  recipeForm.reset();
  activeCategory = "All";
  activeDifficulty = "All";
  showSavedOnly = false;
  query = "";
  searchInput.value = "";
  filters.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item.dataset.category === "All"));
  document.querySelectorAll("#difficultyFilters button").forEach((item) => item.classList.toggle("active", item.dataset.difficulty === "All"));
  renderRecipes();
  document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.closeDialog).close();
  });
});

[authDialog, recipeFormDialog].forEach((dialogElement) => {
  dialogElement.addEventListener("click", (event) => {
    if (event.target === dialogElement) dialogElement.close();
  });
});

updateAccountButton();
renderRecipes();
