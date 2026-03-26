/**
 * ========================================
 *  運勢占卜網站 — 主邏輯
 * ========================================
 *
 *  【資料結構說明】
 *  所有占卜結果集中在 FORTUNE_DATA 陣列中，
 *  方便日後自行修改成其他主題。
 *  每筆資料包含：
 *    - name:    運勢類型名稱
 *    - emoji:   代表 emoji
 *    - summary: 簡短結果說明
 *    - aspects: 各面向分析 (工作、學業、愛情、金錢)
 *      - label: 面向名稱
 *      - icon:  面向 emoji
 *      - stars: 星等 (1~5)
 *      - text:  簡短文字分析
 *    - quote:   結語（有趣或鼓勵性的一句話）
 */

// =============================================
//  占卜結果資料（至少 10 種，方便修改）
// =============================================
const FORTUNE_DATA = [
  {
    name: "超級大吉",
    emoji: "🌟",
    summary: "萬事如意，今天你就是天選之人！",
    aspects: [
      { label: "工作", icon: "💼", stars: 5, text: "貴人出現，升職加薪不是夢" },
      { label: "學業", icon: "📚", stars: 5, text: "過目不忘，考試穩穩拿高分" },
      { label: "愛情", icon: "💕", stars: 5, text: "桃花朵朵開，魅力無法擋" },
      { label: "金錢", icon: "💰", stars: 5, text: "財運爆棚，記得買彩券" },
    ],
    quote: "宇宙都在為你開綠燈，出門記得帶墨鏡擋住你的光芒 ✨",
  },
  {
    name: "大吉",
    emoji: "🎊",
    summary: "好運連連，做什麼都順利！",
    aspects: [
      { label: "工作", icon: "💼", stars: 5, text: "效率超高，同事都來取經" },
      { label: "學業", icon: "📚", stars: 4, text: "靈感不斷，做報告超有效率" },
      { label: "愛情", icon: "💕", stars: 5, text: "浪漫指數爆錶，甜蜜滿分" },
      { label: "金錢", icon: "💰", stars: 4, text: "進帳穩定，可以犒賞自己" },
    ],
    quote: "今天的你自帶主角光環，大膽往前走就對了 💪",
  },
  {
    name: "中吉",
    emoji: "🌈",
    summary: "運勢不錯，有些小驚喜！",
    aspects: [
      { label: "工作", icon: "💼", stars: 4, text: "穩步前進，小有成績" },
      { label: "學業", icon: "📚", stars: 4, text: "用心就有收穫，繼續加油" },
      { label: "愛情", icon: "💕", stars: 4, text: "感情升溫中，好好珍惜" },
      { label: "金錢", icon: "💰", stars: 3, text: "收支平衡，偶有小確幸" },
    ],
    quote: "好事正在路上，耐心等一下它就到了 🌻",
  },
  {
    name: "小吉",
    emoji: "🍀",
    summary: "平穩中帶點好運，享受當下吧。",
    aspects: [
      { label: "工作", icon: "💼", stars: 3, text: "按部就班，穩定發展" },
      { label: "學業", icon: "📚", stars: 4, text: "認真複習，一定有回報" },
      { label: "愛情", icon: "💕", stars: 3, text: "細水長流，平淡也是幸福" },
      { label: "金錢", icon: "💰", stars: 3, text: "省著花，年底有驚喜" },
    ],
    quote: "平凡的日子也能過出不平凡的味道 🍵",
  },
  {
    name: "吉",
    emoji: "☀️",
    summary: "今天陽光明媚，心情不錯就是好運。",
    aspects: [
      { label: "工作", icon: "💼", stars: 3, text: "完成份內工作，問心無愧" },
      { label: "學業", icon: "📚", stars: 3, text: "基礎打穩，後面會更順" },
      { label: "愛情", icon: "💕", stars: 4, text: "主動出擊會有好結果" },
      { label: "金錢", icon: "💰", stars: 3, text: "不大花也不大賺，很平穩" },
    ],
    quote: "保持微笑，好運會被你吸引過來的 😊",
  },
  {
    name: "末吉",
    emoji: "🌤️",
    summary: "運勢普通，但有逆轉的機會！",
    aspects: [
      { label: "工作", icon: "💼", stars: 3, text: "多留心細節，能避免失誤" },
      { label: "學業", icon: "📚", stars: 3, text: "有些吃力，但堅持就會開竅" },
      { label: "愛情", icon: "💕", stars: 2, text: "別太急，順其自然最好" },
      { label: "金錢", icon: "💰", stars: 3, text: "量入為出，別衝動消費" },
    ],
    quote: "越努力，越幸運——這句話今天特別適合你 🔥",
  },
  {
    name: "半吉半凶",
    emoji: "🎭",
    summary: "好壞參半的一天，挑戰與機會並存。",
    aspects: [
      { label: "工作", icon: "💼", stars: 3, text: "有挑戰但也有表現機會" },
      { label: "學業", icon: "📚", stars: 2, text: "容易分心，建議找安靜環境" },
      { label: "愛情", icon: "💕", stars: 3, text: "溝通是關鍵，多聽少說" },
      { label: "金錢", icon: "💰", stars: 2, text: "小心不必要的開支" },
    ],
    quote: "每一次跌倒，都是學會飛翔前的熱身運動 🦋",
  },
  {
    name: "小凶",
    emoji: "🌧️",
    summary: "有些小波折，但別擔心，都是暫時的。",
    aspects: [
      { label: "工作", icon: "💼", stars: 2, text: "可能遇到小阻礙，深呼吸" },
      { label: "學業", icon: "📚", stars: 2, text: "讀不進去就休息一下再來" },
      { label: "愛情", icon: "💕", stars: 3, text: "有點小摩擦，但不嚴重" },
      { label: "金錢", icon: "💰", stars: 2, text: "今天不適合大額消費" },
    ],
    quote: "雨後一定有彩虹，而且彩虹超大那種 🌈",
  },
  {
    name: "凶",
    emoji: "🌊",
    summary: "今天有些考驗，但你比想像中堅強。",
    aspects: [
      { label: "工作", icon: "💼", stars: 2, text: "保持低調，少說多做" },
      { label: "學業", icon: "📚", stars: 2, text: "學習效率低，換個方式試試" },
      { label: "愛情", icon: "💕", stars: 2, text: "給彼此一點空間" },
      { label: "金錢", icon: "💰", stars: 1, text: "看緊荷包，別被推銷" },
    ],
    quote: "逆風的方向，更適合飛翔——你就是那隻最帥的鷹 🦅",
  },
  {
    name: "大凶（反轉型）",
    emoji: "🔮",
    summary: "看似最壞的運勢，其實暗藏轉機！",
    aspects: [
      { label: "工作", icon: "💼", stars: 1, text: "越是低谷越接近突破" },
      { label: "學業", icon: "📚", stars: 1, text: "不懂的反而記得最深" },
      { label: "愛情", icon: "💕", stars: 2, text: "真心的人會在風雨中出現" },
      { label: "金錢", icon: "💰", stars: 1, text: "破財消災，好事就在後面" },
    ],
    quote: "恭喜，你已觸底反彈——接下來全是向上的路！ 🚀",
  },
  {
    name: "隱藏大獎",
    emoji: "🎰",
    summary: "你抽到了隱藏籤！今天運氣神秘又強大。",
    aspects: [
      { label: "工作", icon: "💼", stars: 4, text: "意外的好機會悄悄降臨" },
      { label: "學業", icon: "📚", stars: 5, text: "靈光一閃，直接開竅" },
      { label: "愛情", icon: "💕", stars: 4, text: "命中注定的相遇就在今天" },
      { label: "金錢", icon: "💰", stars: 5, text: "偏財運大爆發" },
    ],
    quote: "你是被幸運之神偷偷加了好友的人 🤫",
  },
  {
    name: "佛系吉",
    emoji: "🧘",
    summary: "一切隨緣，心平氣和就是最好的運勢。",
    aspects: [
      { label: "工作", icon: "💼", stars: 3, text: "不爭不搶，反而輪到你" },
      { label: "學業", icon: "📚", stars: 3, text: "躺平學習法，意外有效" },
      { label: "愛情", icon: "💕", stars: 3, text: "不刻意，反而更有吸引力" },
      { label: "金錢", icon: "💰", stars: 3, text: "夠用就好，少即是多" },
    ],
    quote: "今天的功課就是——什麼都不用擔心 🍃",
  },
];

// =============================================
//  星空背景繪製（Canvas）
// =============================================
function initStarfield() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const STAR_COUNT = 120;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createStars();
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.005 + 0.002,
        direction: Math.random() > 0.5 ? 1 : -1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.speed * s.direction;
      if (s.alpha >= 1) { s.alpha = 1; s.direction = -1; }
      if (s.alpha <= 0.1) { s.alpha = 0.1; s.direction = 1; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 190, 255, ${s.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

// =============================================
//  星等字串產生
// =============================================
function renderStars(count) {
  return "★".repeat(count) + "☆".repeat(5 - count);
}

// =============================================
//  顯示占卜結果
// =============================================
function showResult(fortune) {
  const resultSection = document.getElementById("resultSection");
  const resultCard = document.getElementById("resultCard");

  // 組合 HTML
  let aspectsHTML = fortune.aspects
    .map(
      (a) => `
    <div class="aspect">
      <span class="aspect__icon">${a.icon}</span>
      <div class="aspect__label">${a.label}</div>
      <div class="aspect__stars">${renderStars(a.stars)}</div>
      <div class="aspect__text">${a.text}</div>
    </div>`
    )
    .join("");

  resultCard.innerHTML = `
    <div class="result__type">
      <span class="result__type-emoji">${fortune.emoji}</span>
      ${fortune.name}
    </div>
    <div class="result__summary">${fortune.summary}</div>
    <div class="result__aspects">${aspectsHTML}</div>
    <div class="result__quote">
      <span class="result__quote-icon">💬</span>
      <p class="result__quote-text">「${fortune.quote}」</p>
    </div>
  `;

  resultSection.classList.add("active");

  // 滾動到結果
  setTimeout(() => {
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

// =============================================
//  隨機選取（避免連續重複）
// =============================================
let lastIndex = -1;

function getRandomFortune() {
  let idx;
  do {
    idx = Math.floor(Math.random() * FORTUNE_DATA.length);
  } while (idx === lastIndex && FORTUNE_DATA.length > 1);
  lastIndex = idx;
  return FORTUNE_DATA[idx];
}

// =============================================
//  占卜流程
// =============================================
function startDivination() {
  const btnDivine = document.getElementById("btnDivine");
  const oracleAnim = document.getElementById("oracleAnimation");
  const resultSection = document.getElementById("resultSection");

  // 隱藏按鈕 & 結果，顯示動畫
  btnDivine.style.display = "none";
  resultSection.classList.remove("active");
  oracleAnim.classList.add("active");

  // 模擬占卜時間（1.5 秒）
  setTimeout(() => {
    oracleAnim.classList.remove("active");
    const fortune = getRandomFortune();
    showResult(fortune);
    btnDivine.style.display = "none"; // 占卜完先不顯示
  }, 1500);
}

// =============================================
//  再占一次
// =============================================
function retryDivination() {
  const resultSection = document.getElementById("resultSection");
  const btnDivine = document.getElementById("btnDivine");

  resultSection.classList.remove("active");
  btnDivine.style.display = "inline-flex";

  // 回到頂部
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =============================================
//  初始化
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  initStarfield();

  document.getElementById("btnDivine").addEventListener("click", startDivination);
  document.getElementById("btnRetry").addEventListener("click", retryDivination);
});
