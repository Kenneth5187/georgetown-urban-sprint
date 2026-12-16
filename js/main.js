
/* =====================================
   TRAVELOOP
   PART 1: NAVIGATION + BILINGUAL
===================================== */

// 1. PAGE NAVIGATION
const pages = document.querySelectorAll(".page");

function showPage(pageId) {
  pages.forEach(function(page) {
    page.style.display = "none";
  });

  const target = document.getElementById(pageId);

  if (target) {
    target.style.display = "block";
  }
}


// 2. LANGUAGE TRANSLATIONS
const translations = {
  en: {
    welcome: "WELCOME PARTICIPANTS",
    event: "GEORGETOWN URBAN SPRINT",
    welcomeDesc: "Discover the heritage. Take on the challenges. Experience George Town differently.",
    landmarks: "LANDMARKS",
    challenges: "CHALLENGES",
    landmarkDesc: "Explore the heritage landmarks of George Town.",
    challengeDesc: "Choose your challenge and complete your mission.",
    landmarkInfo: "LANDMARK INFORMATION",
    landmarkWelcome: "Welcome to this landmark station.",
    rules: "GAME RULES & REGULATIONS",
    howToPlay: "HOW TO PLAY",
    backHome: "BACK TO MAIN PAGE",
    backLandmarks: "BACK TO LANDMARKS",
    backChallenges: "BACK TO CHALLENGES",
    back: "BACK",
    challengeTitle: "CHALLENGE",
    landmarkNames: [
      "Acheen Street Mosque",
      "Fort Cornwallis",
      "Penang Town Hall",
      "St. George's Church",
      "Sri Mahamariamman Temple",
      "Clan Jetties",
      "Masjid Kapitan Keling"
    ],
  },

  zh: {
    welcome: "欢迎参加",
    event: "乔治市城市冲刺",
    welcomeDesc: "探索文化遗产，迎接挑战，以不同方式体验乔治市。",
    landmarks: "文化地标",
    challenges: "挑战任务",
    landmarkDesc: "探索乔治市的历史文化地标。",
    challengeDesc: "选择挑战项目，完成你的任务。",
    landmarkInfo: "地标介绍",
    landmarkWelcome: "欢迎来到这个地标挑战站。",
    rules: "游戏规则与条例",
    howToPlay: "游戏玩法",
    backHome: "返回主页",
    backLandmarks: "返回文化地标",
    backChallenges: "返回挑战任务",
    back: "返回",
    challengeTitle: "挑战任务",
    landmarkNames: [
      "亚齐街清真寺",
      "康华丽斯堡",
      "槟城市政厅",
      "圣乔治教堂",
      "马里安曼印度庙",
      "姓氏桥",
      "甲必丹吉宁清真寺"
    ],
  }
};


// 3. CHANGE WEBSITE LANGUAGE
function setLanguage(lang) {
  document.body.dataset.language = lang;
  const t = translations[lang];
  console.log("LANGUAGE CHECK:", lang, t, t.landmarkNames);

  if (!t) return;

  document.documentElement.lang = lang;

  document.querySelector(".welcome-label").textContent = t.welcome;
  document.querySelector(".event-name").textContent = t.event;
  document.querySelector(".welcome-description").textContent = t.welcomeDesc;

  document.querySelector("#btn-landmarks .menu-title").textContent = t.landmarks;
  document.querySelector("#btn-challenges .menu-title").textContent = t.challenges;

  document.querySelector("#btn-landmarks .menu-description").textContent =
    lang === "en" ? "Discover heritage locations and missions" : "探索文化地标与任务";

  document.querySelector("#btn-challenges .menu-description").textContent =
    lang === "en" ? "Explore games and complete challenges" : "体验游戏并完成挑战";

  document.querySelector("#landmarks-page .page-heading h2").textContent = t.landmarks;
  document.querySelector("#landmarks-page .page-heading p").textContent = t.landmarkDesc;

  document.querySelector("#challenges-page .page-heading h2").textContent = t.challenges;
  document.querySelector("#challenges-page .page-heading p").textContent = t.challengeDesc;

  document.querySelector("#landmark-detail-title").textContent = t.landmarkInfo;
  document.querySelector("#landmark-detail-description").textContent = t.landmarkWelcome;

  document.querySelector("#btn-game-rules").textContent = t.rules;
  document.querySelector("#btn-how-to-play").textContent = t.howToPlay;

  document.querySelector("#game-rules-page h2").textContent = t.rules;
  document.querySelector("#how-to-play-page h2").textContent = t.howToPlay;
  document.querySelector("#challenge-detail-title").textContent = t.challengeTitle;

  document.querySelectorAll(".landmark-name").forEach(function(item, index) {
    item.textContent = t.landmarkNames[index];
  });

  document.querySelectorAll(".back-button").forEach(function(button) {
    const page = button.getAttribute("data-page");

    if (page === "home-page") {
      button.textContent = t.backHome;
    } else if (page === "landmarks-page") {
      button.textContent = t.backLandmarks;
    } else if (page === "challenges-page") {
      button.textContent = t.backChallenges;
    } else {
      button.textContent = t.back;
    }
  });
   
  // REFRESH CHALLENGE CARDS AFTER LANGUAGE CHANGE
  renderChallenges();

}

// 4. LANGUAGE BUTTONS
document.getElementById("lang-en").addEventListener("click", function() {
  setLanguage("en");

  if (
    document.getElementById("challenge-detail-page").style.display !== "none" &&
    currentChallengeId !== ""
  ) {
    openChallenge(currentChallengeId);
  }
});

document.getElementById("lang-zh").addEventListener("click", function() {
  setLanguage("zh");

  if (
    document.getElementById("challenge-detail-page").style.display !== "none" &&
    currentChallengeId !== ""
  ) {
    openChallenge(currentChallengeId);
  }
});

// 5. NAVIGATION BUTTONS
document.querySelectorAll("[data-page]").forEach(function(button) {
  button.addEventListener("click", function() {
    showPage(button.getAttribute("data-page"));
  });
});

/* =====================================
   TRAVELOOP
   PART 2: LANDMARK DETAIL
===================================== */

let currentLandmarkId = "";
let clanJettiesUnlocked = false;

// 1. LANDMARK INFORMATION
const landmarkInfo = {

  "acheen-street-mosque": {
    en: "Acheen Street Mosque",
    zh: "亚齐街清真寺"
  },

  "fort-cornwallis": {
    en: "Fort Cornwallis",
    zh: "康华丽斯堡"
  },

  "penang-town-hall": {
    en: "Penang Town Hall",
    zh: "槟城市政厅"
  },

  "st-georges-church": {
    en: "St. George's Church",
    zh: "圣乔治教堂"
  },

  "sri-mahamariamman-temple": {
    en: "Sri Mahamariamman Temple",
    zh: "马里安曼印度庙"
  },

  "clan-jetties": {
    en: "Clan Jetties",
    zh: "姓氏桥"
  },

  "masjid-kapitan-keling": {
    en: "Masjid Kapitan Keling",
    zh: "甲必丹吉宁清真寺"
  }

};


// 2. CURRENT LANDMARK LANGUAGE
let landmarkLanguage = "en";
// REFRESH HOW TO PLAY WHEN LANGUAGE CHANGES
document.getElementById("lang-en").addEventListener("click", function() {
  if (
    document.getElementById("how-to-play-page").style.display !== "none" &&
    currentLandmarkId !== ""
  ) {
    showHowToPlay();
  }
});

document.getElementById("lang-zh").addEventListener("click", function() {
  if (
    document.getElementById("how-to-play-page").style.display !== "none" &&
    currentLandmarkId !== ""
  ) {
    showHowToPlay();
  }
});


// 3. UPDATE LANDMARK DETAILS
function updateLandmarkDetail(id) {

  const info = landmarkInfo[id];

  if (!info) return;

  document.getElementById("landmark-name").textContent =
    info[landmarkLanguage];

  document.getElementById("landmark-detail-description").textContent =
    landmarkLanguage === "en"
      ? "Welcome to this landmark station. Please select below to understand the requirements before completing your mission."
      : "欢迎来到这个地标挑战站。请先选择以下选项，了解相关要求，然后完成你的任务。";

}


// 4. CLICK LANDMARK
document.querySelectorAll(".landmark-card").forEach(function(button) {

  button.addEventListener("click", function() {

    const landmarkId = button.getAttribute("data-landmark");

    currentLandmarkId = landmarkId;

    updateLandmarkDetail(landmarkId);

    showPage("landmark-detail-page");

    // VST SPONSOR INTRO - ST. GEORGE'S CHURCH ONLY
    if (landmarkId === "st-georges-church") {
      playVSTSponsorIntro();
    }

  });

});


// 5. SYNC ENGLISH / CHINESE LANGUAGE
document.getElementById("lang-en").addEventListener("click", function() {

  landmarkLanguage = "en";

  const currentName = document.getElementById("landmark-name").textContent;

  const currentId = Object.keys(landmarkInfo).find(function(id) {
    return landmarkInfo[id].zh === currentName ||
           landmarkInfo[id].en === currentName;
  });

  if (currentId) updateLandmarkDetail(currentId);

});


document.getElementById("lang-zh").addEventListener("click", function() {

  landmarkLanguage = "zh";

  const currentName = document.getElementById("landmark-name").textContent;

  const currentId = Object.keys(landmarkInfo).find(function(id) {
    return landmarkInfo[id].zh === currentName ||
           landmarkInfo[id].en === currentName;
  });

  if (currentId) updateLandmarkDetail(currentId);

});

// BACK TO PREVIOUS PAGE

let previousPage = "landmark-detail-page";

function goBackToPreviousPage() {
  showPage(previousPage);
}

document.getElementById("btn-back-previous")
  .addEventListener("click", goBackToPreviousPage);

// OPEN GAME RULES PAGE

document.getElementById("btn-game-rules")
  .addEventListener("click", function () {
    showStationRules(currentLandmarkId);
    showPage("game-rules-page");
  });

// OPEN HOW TO PLAY PAGE

document.getElementById("btn-how-to-play")
  .addEventListener("click", function () {
    showHowToPlay();
    showPage("how-to-play-page");
  });

  // LANDMARK DETAIL - BACK TO PREVIOUS PAGE

document.getElementById("btn-back-landmark-detail")
  .addEventListener("click", function () {
    showPage("landmarks-page");
  });

function showStationRules(landmarkId) {
  // Hide all station rules first
  document.querySelectorAll(".station-rules").forEach(function (rule) {
    rule.hidden = true;
  });

  // Show the selected station's rules
  const selectedRule = document.getElementById("rules-" + landmarkId);

  if (selectedRule) {
    selectedRule.hidden = false;
  }
}

/* =====================================
   VST SPONSOR INTRO
===================================== */

function playVSTSponsorIntro() {

  const oldIntro = document.querySelector(".vst-sponsor-intro");

  if (oldIntro) {
    oldIntro.remove();
  }

  const intro = document.createElement("div");

  intro.className = "vst-sponsor-intro";

  intro.innerHTML = `
    <p>PROUDLY SPONSORED BY</p>
    <img
      src="https://drive.google.com/thumbnail?id=1zNbyq4iV4JBBlmYmKrLtN3iZI__HPzV-&sz=w1000"
      alt="VST Group Logo"
    >
  `;

  document.body.appendChild(intro);

  setTimeout(function() {
    intro.remove();
  }, 3300);
}

/* =====================================
   HOW TO PLAY FUNCTION
===================================== */

function showHowToPlay() {
  const page = document.getElementById("how-to-play-page");
  if (!page) return;

  let content = document.getElementById("how-to-play-content");

  if (!content) {
    content = document.createElement("div");
    content.id = "how-to-play-content";
    page.appendChild(content);
  }

  const isZH = document.body.getAttribute("data-language") === "zh";

  let instructions = "";

  // VST - STATION 04
  if (currentLandmarkId === "st-georges-church") {
    instructions = isZH ? `
      <p>寻找隐藏的 QR Code，阅读趣味知识，并完成挑战，前往下一个站点。</p>

      <h2>第一阶段 – 挑战者轮盘</h2>
      <p>指定一位队员操作挑战者轮盘。</p>
      <p>选择 1 至 6 的数字，以决定参与挑战的队员人数。</p>

      <h2>第二阶段 – 神秘挑战</h2>
      <p>被选中的队员从 10 个神秘任务箱中选择。</p>
      <p>每个任务箱都会揭晓不同的体力挑战。</p>
      <p>选择的任务数量取决于抽出的数字。</p>

      <h2>第三阶段 – 任务解锁</h2>
      <p>系统将揭晓所选的挑战任务。</p>
      <p>团队必须完成所有指定任务，才能完成游戏。</p>
    ` : `
      <p>Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station.</p>

      <h2>STAGE 1 – CHALLENGER ROULETTE</h2>
      <p>Assign 1 person to operate the Challenger Roulette.</p>
      <p>Select a number from 1 to 6 to determine how many team members will participate.</p>

      <h2>STAGE 2 – MYSTERY CHALLENGE</h2>
      <p>The selected challengers will choose from 10 mystery challenge boxes.</p>
      <p>Each box reveals a different physical challenge.</p>
      <p>The number of challenges to select depends on the number rolled.</p>

      <h2>STAGE 3 – MISSION UNLOCKED</h2>
      <p>Your selected challenges will be revealed.</p>
      <p>Your team must complete all assigned challenges to finish the game!</p>
    `;

// ACHEEN STREET MOSQUE
} else if (currentLandmarkId === "acheen-street-mosque") {
  instructions = `
    <p>${isZH
      ? "寻找隐藏的 QR Code，阅读趣味知识，并完成挑战，前往下一个站点。"
      : "Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station."}
    </p>

    <p><strong>${isZH ? "示范视频" : "Sample Video"}</strong></p>

    <div class="video-container">
      <video controls playsinline preload="metadata" style="width:100%;">
        <source src="https://www.dropbox.com/scl/fi/upibxl3yofzmrrl51f946/copy_AB2C7DE9-9218-4FCB-97ED-69DB49CAE523.mp4?rlkey=nv62q53lxltt0uqizrxsrn502&st=45ufqajs&raw=1" type="video/mp4">
        Your browser does not support video playback.
      </video>
    </div>
  `;

// FORT CORNWALLIS
} else if (currentLandmarkId === "fort-cornwallis") {
  instructions = `
    <p>${isZH
      ? "寻找隐藏的 QR Code，阅读趣味知识，并完成挑战，前往下一个站点。"
      : "Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station."}
    </p>

    <h2>MISSION: AIRBORNE</h2>

    <p><strong>${isZH ? "示范照片" : "Sample Photo"}</strong></p>

    <div style="width:100%; margin:16px 0; text-align:center;">
      <img
        src="https://drive.google.com/thumbnail?id=19rxoRQT4x-imXqcyCDJ0DTSin8TIaUcn&sz=w1000"
        alt="Fort Cornwallis Mission Airborne Sample Photo"
        style="width:100%; height:auto; display:block; border-radius:12px;">
    </div>
  `;

// PENANG TOWN HALL
} else if (currentLandmarkId === "penang-town-hall") {
  instructions = `
    <p>${isZH
      ? "寻找隐藏的 QR Code，阅读趣味知识，并完成挑战，前往下一个站点。"
      : "Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station."}
    </p>

    <h2>${isZH ? "示范视频" : "Sample Video"}</h2>

   <div class="video-container" style="width:100%; height:300px; background:#000;">
     <video
       controls
       playsinline
       preload="metadata"
       style="width:100%; height:100%; object-fit:contain;"
     >
       <source
         src="https://www.dropbox.com/scl/fi/ikw29x5xo7nei9r5d32az/DUCK-WALK.mp4?rlkey=7lryeqa5fxixbrrdj15pml41f&raw=1"
         type="video/mp4"
       >
       Your browser does not support HTML5 video.
     </video>
   </div>
  `;

  // MASJID KAPITAN KELING
  } else if (currentLandmarkId === "masjid-kapitan-keling") {
    instructions = `
      <p>${isZH
        ? "寻找隐藏的 QR Code，阅读趣味知识，并完成挑战，前往下一个站点。"
        : "Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station."}
      </p>

      <p><strong>${isZH ? "示范照片" : "Sample Photos"}</strong></p>

      <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:15px; margin:20px 0;">

        <img
          src="https://drive.google.com/thumbnail?id=1q3wStPQR9odmDN8Roc8E4xWWhzsbbDyE&sz=w1000"
          alt="Masjid Kapitan Keling Sample Photo 2"
          style="width:100%; height:auto; display:block; border-radius:12px;">

        <img
          src="https://drive.google.com/thumbnail?id=1o-n68XnV35Qa6qytbCFP3sUTBiwqwPPu&sz=w1000"
          alt="Masjid Kapitan Keling Sample Photo 3"
          style="width:100%; height:auto; display:block; border-radius:12px;">

        <img
          src="https://drive.google.com/thumbnail?id=1DIqjfJxjYJpcv2wQm7MjuR3nNiRXrwhG&sz=w1000"
          alt="Masjid Kapitan Keling Sample Photo 1"
          style="width:100%; height:auto; display:block; border-radius:12px;grid-column:1 / -1; justify-self:center; width:50%;">

      </div>
    `;

// SRI MAHAMARIAMMAN TEMPLE
} else if (currentLandmarkId === "sri-mahamariamman-temple") {
  const isZH = document.body.dataset.language === "zh";

  instructions = `
    <p>
      ${isZH
        ? "寻找隐藏的二维码，阅读趣味知识，并完成挑战，才能前往下一站。"
        : "Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station."}
    </p>

    <div id="sri-tg-game-container"></div>
  `;
     
// CLAN JETTIES
} else if (currentLandmarkId === "clan-jetties") {
  instructions = `
    <p>${isZH
      ? "寻找隐藏的 QR Code，阅读趣味知识，并完成挑战，前往下一个站点。"
      : "Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station."}
    </p>

    <p><strong>${isZH ? "示范照片" : "Sample Photo"}</strong></p>

    <div style="width:100%; margin:16px 0; text-align:center;">
      <img
        src="https://drive.google.com/thumbnail?id=1q6nnQEHE1ELvfN4gFu9ObdWC8juAoyhO&sz=w1000"
        alt="Clan Jetties Sample Photo"
        style="width:100%; height:auto; display:block; border-radius:12px;">
    </div>

    <hr style="border:0; border-top:1px solid #d4af37; margin:25px 0;">

    <div style="text-align:center;">

      <h3 id="clan-lock-icon" style="font-size:42px; margin-bottom:8px;">
        🔒
      </h3>

      <h3>
        ${isZH ? "解锁姓氏桥挑战" : "UNLOCK CLAN JETTIES CHALLENGE"}
      </h3>

      <p>
        ${isZH
          ? "破解密码，解锁最终挑战！"
          : "Crack the code to unlock the final challenge!"}
      </p>

      <!-- SECRET CODE -->
      <div style="
        margin:20px auto;
        padding:22px 15px;
        max-width:400px;
        border:2px solid #d4af37;
        border-radius:12px;
        background:#101827;
      ">
      
        <p style="
          color:#d4af37;
          font-size:13px;
          font-weight:bold;
          letter-spacing:2px;
          margin-bottom:12px;
        ">
          ${isZH ? "破解密码" : "CRACK THE CODE"}
        </p>
      
        <h2 style="
          color:#ffffff;
          font-size:30px;
          letter-spacing:4px;
          margin:10px 0;
        ">
          ZLCLU JSHU QLAAF
        </h2>
      
        <p style="color:#d4af37; font-size:13px; margin-top:15px;">
          ${isZH ? "提示一：字母顺序" : "HINT 1: ALPHABETICAL ORDER"}
        </p>
      
        <p style="color:#ffffff;">
          ${isZH
            ? "字母按照英文字母顺序向后移动。"
            : "The letters have been shifted in alphabetical order."}
        </p>
      
        <p style="color:#d4af37; font-size:13px; margin-top:15px;">
          ${isZH ? "提示二：寻找数字" : "HINT 2: FIND THE KEY"}
        </p>
      
        <p style="color:#ffffff;">
          ${isZH
            ? "需要移动多少个位置？答案藏在 Fun Fact 里面。"
            : "How many places were the letters shifted? Find the number hidden in the Fun Fact."}
        </p>
      
      </div>

      <input
        type="text"
        id="clan-password-input"
        placeholder="${isZH ? "输入解密后的密码" : "Enter the decoded password"}"
        autocomplete="off"
        style="width:100%; max-width:400px; box-sizing:border-box; padding:14px; margin:12px 0; border:1px solid #d4af37; border-radius:8px; background:#101d35; color:#ffffff; text-align:center; font-size:16px;">

      <button
        type="button"
        id="clan-check-password"
        style="display:block; margin:10px auto; background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37; padding:13px 25px; border-radius:8px; cursor:pointer; font-weight:bold;">
        ${isZH ? "确认密码" : "UNLOCK"}
      </button>

      <div id="clan-password-feedback" aria-live="polite"></div>

      <div id="clan-start-challenge-area"></div>

    </div>
  `;

 // Restore previously unlocked state
  if (clanJettiesUnlocked) {
    // The unlock state will be restored after the page is rendered.
  }
  // Password lock interaction
  setTimeout(function() {

    const input = document.getElementById("clan-password-input");
    const checkButton = document.getElementById("clan-check-password");
    const feedback = document.getElementById("clan-password-feedback");
    const lockIcon = document.getElementById("clan-lock-icon");
    const startArea = document.getElementById("clan-start-challenge-area");

    if (!input || !checkButton || !feedback || !lockIcon || !startArea) return;

    function checkClanPassword() {

      const answer = input.value.trim().toUpperCase().replace(/\s+/g, " ");

      if (answer === "SEVEN CLAN JETTY") {
        clanJettiesUnlocked = true;

        lockIcon.textContent = "🔓";

        feedback.innerHTML = `
          <p style="color:#2ecc71; font-weight:bold;">
            ${isZH ? "密码正确！挑战已解锁！" : "CORRECT! CHALLENGE UNLOCKED!"}
          </p>
        `;

        input.disabled = true;
        checkButton.disabled = true;
        checkButton.style.display = "none";

        const existingButton = document.getElementById("btn-start-challenge");

        if (existingButton) {
          existingButton.textContent = isZH ? "开始挑战" : "START CHALLENGE";
          existingButton.style.display = "inline-block";
          existingButton.style.color = "#d4af37";
          existingButton.style.fontSize = "16px";
          existingButton.style.fontWeight = "bold";
        }

      } else {

        feedback.innerHTML = `
          <p style="color:#e74c3c; font-weight:bold;">
            ${isZH ? "密码错误，请再试一次！" : "INCORRECT PASSWORD. PLEASE TRY AGAIN!"}
          </p>
        `;

        input.value = "";
        input.focus();
      }
    }

    checkButton.addEventListener("click", checkClanPassword);

    input.addEventListener("keydown", function(event) {
      if (event.key === "Enter") {
        checkClanPassword();
      }
    });

  }, 0);

  } else {
    instructions = isZH
      ? `<p>寻找隐藏的 QR Code，阅读趣味知识，并完成挑战，前往下一个站点。</p>`
      : `<p>Find the hidden QR code, read the fun facts, and complete the challenge to proceed to the next station.</p>`;
  }

content.innerHTML = `
  <div class="content-card">
    ${instructions}

    <div class="how-to-play-buttons">
      
      <button
        type="button"
        id="btn-start-challenge"
        style="${["clan-jetties", "sri-mahamariamman-temple"].includes(currentLandmarkId) ? "display:none;" : ""}"
      >
        ${isZH ? "开始挑战" : "START CHALLENGE"}
      </button>
      <button type="button" id="btn-how-to-play-back">
        ${isZH ? "返回" : "BACK"}
      </button>

    </div>
  </div>
`;

  // RESTORE CLAN JETTIES UNLOCK STATE
  if (currentLandmarkId === "clan-jetties" && clanJettiesUnlocked) {

    const lockIcon = document.getElementById("clan-lock-icon");
    const input = document.getElementById("clan-password-input");
    const checkButton = document.getElementById("clan-check-password");
    const feedback = document.getElementById("clan-password-feedback");
    const startButton = document.getElementById("btn-start-challenge");

    if (lockIcon) lockIcon.textContent = "🔓";
    if (input) input.disabled = true;
    if (checkButton) checkButton.style.display = "none";

    if (feedback) {
      feedback.innerHTML = `
        <p style="color:#2ecc71; font-weight:bold;">
          ${isZH ? "密码正确！挑战已解锁！" : "CORRECT! CHALLENGE UNLOCKED!"}
        </p>
      `;
    }

    if (startButton) {
      startButton.style.display = "inline-block";
      startButton.textContent = isZH ? "开始挑战" : "START CHALLENGE";
    }
  }

    // RENDER SRI MAHAMARIAMMAN TIGER & GOAT GAME
  if (currentLandmarkId === "sri-mahamariamman-temple") {
    renderSriTigerGoatGame();
  }

  document.getElementById("btn-start-challenge")
    .addEventListener("click", function () {

      if (currentLandmarkId === "st-georges-church") {
        startVSTMissionGame();

      } else if (currentLandmarkId === "acheen-street-mosque") {
        startAcheenQuiz();

      } else if (currentLandmarkId === "penang-town-hall") {
        startPenangTownHallQuiz();

      } else if (currentLandmarkId === "clan-jetties") {
        showClanJettiesQuiz();

      } else if (currentLandmarkId === "fort-cornwallis") {
        startFortCornwallisQuiz();

      } else if (currentLandmarkId === "masjid-kapitan-keling") {
        startMasjidKapitanKelingQuiz();

      } else {
        console.log("Challenge not yet configured:", currentLandmarkId);
      }

    });

  document.getElementById("btn-how-to-play-back")
    .addEventListener("click", function () {
      showPage("landmark-detail-page");
    });
}

/* =====================================
   SRI MAHAMARIAMMAN TEMPLE - TIGER & GOAT GAME
===================================== */

/* =========================================
   SRI MAHAMARIAMMAN TEMPLE
   NEW TIGER & GOAT SURVIVAL CHALLENGE
   Independent version - 2 minutes
========================================= */

window.sriTgState = null;

function sriTgIsMainDiagonal(index) {
  const r = Math.floor(index / 5);
  const c = index % 5;
  return r === c || r + c === 4;
}

function sriTgAdjacent(a, b) {
  const ar = Math.floor(a / 5);
  const ac = a % 5;
  const br = Math.floor(b / 5);
  const bc = b % 5;

  const dr = Math.abs(ar - br);
  const dc = Math.abs(ac - bc);

  if (dr > 1 || dc > 1 || (dr === 0 && dc === 0)) {
    return false;
  }

  // Diagonal connections are allowed only
  // when either point is on a main diagonal.
  if (dr === 1 && dc === 1) {
    return sriTgIsMainDiagonal(a) || sriTgIsMainDiagonal(b);
  }

  return true;
}

function sriTgOccupied(index) {
  const s = window.sriTgState;

  return s.tiger === index || s.goats.includes(index);
}

function sriTgNeighbours(index) {
  const result = [];

  for (let i = 0; i < 25; i++) {
    if (sriTgAdjacent(index, i)) {
      result.push(i);
    }
  }

  return result;
}

function renderSriTigerGoatGame() {
  const container = document.getElementById("sri-tg-game-container");
  if (!container) return;

  if (window.sriTgState) {
    clearInterval(window.sriTgState.timer);
    clearTimeout(window.sriTgState.aiTimer);
  }

  const isZH = document.body.getAttribute("data-language") === "zh";

  container.innerHTML = `
    <div style="
      margin-top:20px;
      padding:16px;
      background:#101c2b;
      border:1px solid #c6a45c;
      border-radius:12px;
      color:#fff;
      text-align:center;
    ">
      <h3 style="color:#e4c477;margin:0 0 8px;">
        ${isZH ? "老虎与山羊：生存挑战" : "TIGER & GOAT: SURVIVAL CHALLENGE"}
      </h3>

      <div style="font-size:15px;margin-bottom:8px;">
        ${isZH
          ? "撑过2分钟，不让老虎吃掉任何一只山羊！"
          : "Survive for 2 minutes without losing a single goat!"}
      </div>

      <div id="sriTgTimer" style="
        font-size:32px;
        font-weight:bold;
        color:#e4c477;
        margin:12px 0;
      ">02:00</div>

      <div id="sriTgStatus" style="
        min-height:42px;
        line-height:1.5;
        margin-bottom:10px;
        font-size:14px;
      ">
        ${isZH
          ? "点击棋盘上的空位，放置5只山羊。"
          : "Click empty points on the board to place all 5 goats."}
      </div>

      <svg id="sriTgBoard"
        viewBox="0 0 400 400"
        style="
          width:100%;
          max-width:420px;
          display:block;
          margin:0 auto;
          background:#f4ead5;
          border-radius:10px;
          touch-action:manipulation;
        ">
      </svg>

      <div style="
        margin-top:12px;
        font-size:13px;
        color:#d8d8d8;
      ">
        ${isZH
          ? "🐐 山羊：玩家控制　🐅 老虎：电脑控制"
          : "🐐 Goats: Player controlled　🐅 Tiger: Computer controlled"}
      </div>

      <button type="button" id="sriTgRestart"
        style="
          display:none;
          margin:16px auto 0;
          padding:11px 24px;
          border:0;
          border-radius:6px;
          background:#c6a45c;
          color:#101c2b;
          font-weight:bold;
          cursor:pointer;
        ">
        ${isZH ? "重新开始" : "RESTART"}
      </button>
    </div>
  `;

  document.getElementById("sriTgRestart").addEventListener("click", function() {
    sriTgReset();
  });

  sriTgReset();
}

function sriTgReset() {
  const s = window.sriTgState;

  if (s) {
    clearInterval(s.timer);
    clearTimeout(s.aiTimer);
  }

  const isZH = document.body.getAttribute("data-language") === "zh";

  window.sriTgState = {
    tiger: 12,
    goats: [],
    selectedGoat: null,
    phase: "placing",
    timeLeft: 120,
    timer: null,
    aiTimer: null,
    over: false
  };

  document.getElementById("sriTgRestart").style.display = "none";

  document.getElementById("sriTgStatus").textContent =
    isZH
      ? "点击棋盘上的空位，放置5只山羊。"
      : "Click empty points on the board to place all 5 goats.";

  sriTgDrawBoard();
}

function sriTgDrawBoard() {
  const svg = document.getElementById("sriTgBoard");
  if (!svg) return;

  const s = window.sriTgState;
  const isZH = document.body.getAttribute("data-language") === "zh";

  let html = "";

  // Draw connections
  for (let a = 0; a < 25; a++) {
    for (let b of sriTgNeighbours(a)) {
      if (b <= a) continue;

      const x1 = 40 + (a % 5) * 80;
      const y1 = 40 + Math.floor(a / 5) * 80;
      const x2 = 40 + (b % 5) * 80;
      const y2 = 40 + Math.floor(b / 5) * 80;

      html += `
        <line x1="${x1}" y1="${y1}"
          x2="${x2}" y2="${y2}"
          stroke="#776b58" stroke-width="3"/>
      `;
    }
  }

  // Draw points
  for (let i = 0; i < 25; i++) {
    const x = 40 + (i % 5) * 80;
    const y = 40 + Math.floor(i / 5) * 80;

    let fill = "#fffaf0";
    let stroke = "#776b58";
    let radius = 9;

    if (s.tiger === i) {
      fill = "#d69a35";
      stroke = "#8a5314";
      radius = 20;
    } else if (s.goats.includes(i)) {
      fill = "#ffffff";
      stroke = "#345c80";
      radius = 17;
    } else if (s.selectedGoat === i) {
      fill = "#f5d66e";
      stroke = "#a46b00";
      radius = 14;
    }

    html += `
      <circle cx="${x}" cy="${y}" r="${radius}"
        fill="${fill}" stroke="${stroke}" stroke-width="3"
        style="cursor:pointer"
        onclick="sriTgClickPoint(${i})"/>
    `;

    if (s.tiger === i) {
      html += `
        <text x="${x}" y="${y + 8}"
          text-anchor="middle" font-size="25"
          style="pointer-events:none">🐅</text>
      `;
    } else if (s.goats.includes(i)) {
      html += `
        <text x="${x}" y="${y + 7}"
          text-anchor="middle" font-size="23"
          style="pointer-events:none">🐐</text>
      `;
    }
  }

  svg.innerHTML = html;
}

function sriTgClickPoint(index) {
  const s = window.sriTgState;
  if (!s || s.over || s.phase === "computer") return;

  const isZH = document.body.getAttribute("data-language") === "zh";

  // Goat placement phase
  if (s.phase === "placing") {
    if (sriTgOccupied(index)) return;

    s.goats.push(index);

    // Start the 2-minute countdown only when the first goat is placed.
    if (s.goats.length === 1) {
      sriTgStartTimer();
    }

    if (s.goats.length >= 5) {
      s.phase = "moving";
    }

    sriTgDrawBoard();
    sriTgTigerTurn();
    return;
  }

  // Goat movement phase
  if (s.phase === "moving") {
    if (s.selectedGoat === null) {
      if (s.goats.includes(index)) {
        s.selectedGoat = index;
        sriTgDrawBoard();

        document.getElementById("sriTgStatus").textContent =
          isZH
            ? "现在点击相邻的空位移动山羊。"
            : "Now click an adjacent empty point to move the goat.";

      }
      return;
    }

    if (s.goats.includes(index)) {
      s.selectedGoat = index;
      sriTgDrawBoard();
      return;
    }

    if (
      sriTgAdjacent(s.selectedGoat, index) &&
      !sriTgOccupied(index)
    ) {
      const goatIndex = s.goats.indexOf(s.selectedGoat);
      s.goats[goatIndex] = index;
      s.selectedGoat = null;

      sriTgDrawBoard();
      sriTgTigerTurn();
    } else {
      s.selectedGoat = null;
      sriTgDrawBoard();

      document.getElementById("sriTgStatus").textContent =
        isZH
          ? "只能移动到相邻的空位，请再试一次。"
          : "Move to an adjacent empty point. Try again.";
    }
  }
}

function sriTgGetTigerCaptures() {
  const s = window.sriTgState;
  const captures = [];

  for (const goat of s.goats) {
    const dr = Math.sign(Math.floor(goat / 5) - Math.floor(s.tiger / 5));
    const dc = Math.sign((goat % 5) - (s.tiger % 5));

    if (dr === 0 && dc === 0) continue;

    const tigerR = Math.floor(s.tiger / 5);
    const tigerC = s.tiger % 5;
    const goatR = Math.floor(goat / 5);
    const goatC = goat % 5;

    if (
      Math.abs(goatR - tigerR) > 1 ||
      Math.abs(goatC - tigerC) > 1 ||
      !sriTgAdjacent(s.tiger, goat)
    ) {
      continue;
    }

    const landingR = goatR + dr;
    const landingC = goatC + dc;

    if (
      landingR < 0 || landingR > 4 ||
      landingC < 0 || landingC > 4
    ) {
      continue;
    }

    const landing = landingR * 5 + landingC;

    if (
      !sriTgOccupied(landing) &&
      sriTgAdjacent(goat, landing)
    ) {
      captures.push({
        goat: goat,
        landing: landing
      });
    }
  }

  return captures;
}

function sriTgGetTigerMoves() {
  const s = window.sriTgState;

  return sriTgNeighbours(s.tiger).filter(function(index) {
    return !sriTgOccupied(index);
  });
}

function sriTgTigerTurn() {
  const s = window.sriTgState;
  if (!s || s.over) return;

  s.phase = "computer";

  const isZH = document.body.getAttribute("data-language") === "zh";

  document.getElementById("sriTgStatus").textContent =
    isZH ? "老虎正在行动……" : "The tiger is moving...";

  s.aiTimer = setTimeout(function() {
    if (s.over) return;

    const captures = sriTgGetTigerCaptures();

    // Any goat captured means immediate failure
    if (captures.length > 0) {
      const capture = captures[Math.floor(Math.random() * captures.length)];

      s.tiger = capture.landing;

      sriTgDrawBoard();
      sriTgFinish(false);
      return;
    }

    // Otherwise, tiger makes a normal move
    const moves = sriTgGetTigerMoves();

    if (moves.length > 0) {
      s.tiger = moves[Math.floor(Math.random() * moves.length)];
    }

    s.phase = s.goats.length < 5 ? "placing" : "moving";

    sriTgDrawBoard();

    document.getElementById("sriTgStatus").textContent =
      s.phase === "placing"
        ? (isZH
            ? "继续放置剩余的山羊。"
            : "Continue placing the remaining goats.")
        : (isZH
            ? "移动山羊，继续躲避老虎！"
            : "Move your goats and keep avoiding the tiger!");

  }, 450);
}

function sriTgStartTimer() {
  const s = window.sriTgState;

  s.timer = setInterval(function() {
    if (s.over) return;

    s.timeLeft--;

    const minutes = Math.floor(s.timeLeft / 60);
    const seconds = s.timeLeft % 60;

    const timer = document.getElementById("sriTgTimer");

    if (timer) {
      timer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
    }

    if (s.timeLeft <= 0) {
      s.timeLeft = 0;
      sriTgFinish(true);
    }
  }, 1000);
}

window.showSriMariammanFunFactQuiz = function() {
  const container = document.getElementById("sri-tg-game-container");
  if (!container) return;

  const isZH = document.body.getAttribute("data-language") === "zh";

  const questions = [
    {
      en: "In which year was a small shrine dedicated to Mariamman first established?",
      zh: "供奉 Mariamman 女神的小神龛最早于哪一年建立？",
      options: ["1801", "1833", "1980", "1901"],
      optionsZH: ["1801", "1833", "1980", "1901"],
      answer: 0,
      explanation: "A small shrine dedicated to Mariamman was first established in 1801.",
      explanationZH: "供奉 Mariamman 女神的小神龛最早于 1801 年建立。"
    },
    {
      en: "In which year was the shrine enlarged into a proper temple?",
      zh: "这座神龛于哪一年扩建成为正式的寺庙？",
      options: ["1801", "1833", "1883", "1980"],
      optionsZH: ["1801", "1833", "1883", "1980"],
      answer: 1,
      explanation: "The original shrine was enlarged into a proper temple in 1833.",
      explanationZH: "原有的神龛于 1833 年扩建成为正式的寺庙。"
    },
    {
      en: "What was the temple's present name adopted in 1980?",
      zh: "寺庙于 1980 年正式采用什么名称？",
      options: [
        "Sri Muthu Mariamman Temple",
        "Sri Mahamariamman Shrine",
        "Sri Arulmigu Mahamariamman Temple",
        "Sri Mariamman Heritage Temple"
      ],
      optionsZH: [
        "Sri Muthu Mariamman Temple",
        "Sri Mahamariamman Shrine",
        "Sri Arulmigu Mahamariamman Temple",
        "Sri Mariamman Heritage Temple"
      ],
      answer: 2,
      explanation: "In 1980, the temple adopted the name Sri Arulmigu Mahamariamman Temple.",
      explanationZH: "寺庙于 1980 年正式采用 Sri Arulmigu Mahamariamman Temple 这个名称。"
    },
    {
      en: "How many hand-sculpted Hindu deities are featured on the Gopuram?",
      zh: "寺庙的 Gopuram 入口塔楼上，雕刻了多少尊印度教神祇像？",
      options: ["28", "38", "48", "58"],
      optionsZH: ["28", "38", "48", "58"],
      answer: 1,
      explanation: "The Gopuram features 38 hand-sculpted Hindu deities.",
      explanationZH: "Gopuram 入口塔楼上共有 38 尊手工雕塑的印度教神祇像。"
    },
    {
     en: "During the Navarathri festival, how is the goddess's statue taken on its night procession?",
     zh: "在 Navarathri 节庆期间，女神神像乘坐什么进行夜间巡游？",
   
     options: [
       "A golden palanquin",
       "A decorated elephant",
       "A silver chariot",
       "A flower boat"
     ],
     optionsZH: [
       "金色轿子",
       "装饰华丽的大象",
       "银色花车",
       "鲜花船"
     ],
   
     answer: 2,
   
     explanation: "During the Navarathri festival, the goddess's statue is taken on a silver chariot during the night procession.",
     explanationZH: "在 Navarathri 节庆期间，女神神像会乘坐银色花车进行夜间巡游。"
   }
  ];

  const question = questions[
    Math.floor(Math.random() * questions.length)
  ];

  container.innerHTML = `
    <style>
      #sri-tg-game-container #sri-tg-quiz-card {
        background: #101d35 !important;
        color: #ffffff !important;
        border: 1px solid #d4af37 !important;
        border-radius: 12px !important;
        padding: 20px !important;
      }

      #sri-tg-game-container #sri-tg-quiz-card h2,
      #sri-tg-game-container #sri-tg-quiz-card h3 {
        color: #d4af37 !important;
        text-align: center !important;
      }

      #sri-tg-game-container #sri-tg-quiz-card p,
      #sri-tg-game-container #sri-tg-quiz-card strong {
        color: #ffffff !important;
      }

      #sri-tg-game-container #sri-tg-quiz-card button {
        background: #101d35 !important;
        color: #d4af37 !important;
        border: 1px solid #d4af37 !important;
        border-radius: 8px !important;
        padding: 14px !important;
        cursor: pointer !important;
        font-size: 16px !important;
        font-weight: bold !important;
      }
    </style>

    <div id="sri-tg-quiz-card" class="content-card">
      <h2>${isZH ? "历史挑战" : "HISTORY CHALLENGE"}</h2>

      <p>${isZH ? question.zh : question.en}</p>

      <div id="sri-tg-quiz-options"
        style="display:flex; flex-direction:column; gap:10px; margin-top:20px;">
        ${(isZH && question.optionsZH ? question.optionsZH : question.options).map((option, index) => `
          <button type="button"
            class="sri-tg-quiz-option"
            data-answer="${index}"
            style="width:100%; text-align:left;">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>
    </div>
  `;

  const card = document.getElementById("sri-tg-quiz-card");

  const optionButtons = card.querySelectorAll(".sri-tg-quiz-option");

  optionButtons.forEach(button => {
    button.addEventListener("click", function() {

      const selectedAnswer = Number(this.dataset.answer);
      const isCorrect = selectedAnswer === question.answer;

      const currentOptions = isZH && question.optionsZH
        ? question.optionsZH
        : question.options;
      
      const correctOption = currentOptions[question.answer];
      const explanation = isZH
        ? question.explanationZH
        : question.explanation;

      card.innerHTML = `
        <h2>${isCorrect
          ? (isZH ? "回答正确！" : "CORRECT!")
          : (isZH ? "答得不对！" : "NOT QUITE!")}</h2>

        ${isCorrect
          ? `<p>${isZH
              ? "恭喜团队！你们成功回答了问题！"
              : "Congratulations! Your team got the answer right!"}</p>`
          : `<p>${isZH ? "正确答案是：" : "The correct answer is:"}
              <strong>${correctOption}</strong>
            </p>`}

        <p>${explanation}</p>

        <div style="width:100%; text-align:center; margin-top:25px;">
          <button type="button"
            id="sri-tg-quiz-home"
            style="padding:14px 28px;">
            ${isZH ? "返回主页面" : "RETURN TO MAIN PAGE"}
          </button>
        </div>
      `;

      document.getElementById("sri-tg-quiz-home")
        .addEventListener("click", function() {
          showPage("home-page");
        });

    });
  });
};

/* =====================================
   ACHEEN STREET MOSQUE - HISTORY QUIZ
===================================== */

function startAcheenQuiz() {

  const content = document.getElementById("how-to-play-content");
  if (!content) return;

  const isZH = document.body.getAttribute("data-language") === "zh";


const questions = [
  {
    question: "In which year did Francis Light establish George Town?",
    questionZH: "Francis Light 是在哪一年建立乔治市的？",
    options: ["1786", "1791", "1808", "1810"],
    optionsZH: ["1786年", "1791年", "1808年", "1810年"],
    answer: 0,
    explanation: "Francis Light established George Town in 1786.",
    explanationZH: "Francis Light 于 1786 年建立乔治市。"
  },
  {
    question: "Who was the wealthy merchant prince from Aceh associated with the early Malay Muslim settlement in George Town?",
    questionZH: "哪位来自亚齐的富商王子与乔治市早期马来穆斯林聚落的发展有关？",
    options: ["Francis Light", "Tunku Syed Hussain", "Captain Francis", "James Scott"],
    optionsZH: ["Francis Light", "Tunku Syed Hussain", "Captain Francis", "James Scott"],
    answer: 1,
    explanation: "Tunku Syed Hussain was a wealthy merchant prince from Aceh who arrived in Penang in 1791.",
    explanationZH: "Tunku Syed Hussain 是来自亚齐的富商王子，于 1791 年抵达槟城。"
  },
  {
    question: "In which year was Acheen Street Mosque built?",
    questionZH: "亚齐街清真寺建于哪一年？",
    options: ["1786", "1792", "1808", "1820"],
    optionsZH: ["1786年", "1792年", "1808年", "1820年"],
    answer: 2,
    explanation: "Acheen Street Mosque was built in 1808.",
    explanationZH: "亚齐街清真寺建于 1808 年。"
  },
  {
    question: "What is the distinctive architectural style of the mosque's minaret?",
    questionZH: "这座清真寺的宣礼塔有什么独特的建筑风格？",
    options: ["Chinese-style", "Egyptian-style", "Japanese-style", "European-style"],
    optionsZH: ["中国风格", "埃及风格", "日本风格", "欧洲风格"],
    answer: 1,
    explanation: "The mosque is known for its distinctive Egyptian-style minaret.",
    explanationZH: "这座清真寺以其独特的埃及式宣礼塔而闻名。"
  },
  {
    question: "Why was the area around Acheen Street famously known as 'Second Jeddah'?",
    questionZH: "为什么亚齐街一带曾被称为「第二吉达」？",
    options: [
      "It was a famous trading port.",
      "It had the largest market in Penang.",
      "Muslim pilgrims gathered there before travelling by sea to Jeddah.",
      "It was the capital of Penang."
    ],
    optionsZH: [
      "因为这里是著名的贸易港口。",
      "因为这里拥有槟城最大的市场。",
      "穆斯林朝圣者会在这里集合，然后乘船前往吉达。",
      "因为这里曾是槟城的首都。"
    ],
    answer: 2,
    explanation: "Muslim pilgrims gathered in this area before travelling by sea to Jeddah and continuing their journey to Mecca for Hajj.",
    explanationZH: "过去，穆斯林朝圣者会在这里集合，乘船前往吉达，再继续前往麦加履行朝觐。"
  }
];


  // Randomly select one question
  const selected = questions[
    Math.floor(Math.random() * questions.length)
  ];

  const questionText = isZH ? selected.questionZH : selected.question;
  const options = isZH ? selected.optionsZH : selected.options;

  content.innerHTML = `
    <div class="content-card">

      <h2>${isZH ? "历史知识挑战" : "HISTORY CHALLENGE"}</h2>

      <p>${questionText}</p>

      <div id="acheen-answer-options">
        ${options.map((option, index) => `
          <button
            type="button"
            class="answer-option"
            style="background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37; padding:14px; width:100%; border-radius:10px; text-align:left;"
            data-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>

      <div id="acheen-quiz-result"></div>

    </div>
  `;

  document.querySelectorAll("#acheen-answer-options button")
    .forEach(function(button) {

      button.addEventListener("click", function() {

        const chosenAnswer = Number(button.getAttribute("data-answer"));
        const isCorrect = chosenAnswer === selected.answer;

        const correctOption = isZH
          ? selected.optionsZH[selected.answer]
          : selected.options[selected.answer];

        const explanation = isZH
          ? selected.explanationZH
          : selected.explanation;

        const result = document.getElementById("acheen-quiz-result");

        document.getElementById("acheen-answer-options").innerHTML = "";

        result.innerHTML = `
          <h2>${isCorrect
            ? (isZH ? "答对了！" : "CORRECT!")
            : (isZH ? "答案错误" : "NOT QUITE!")}</h2>

          ${isCorrect
            ? `<p>${isZH
                ? "恭喜团队！你们成功回答了历史问题。"
                : "Congratulations! Your team got the answer right!"}</p>`
            : `<p>${isZH ? "正确答案是：" : "The correct answer is:"}
                <strong>${correctOption}</strong>
              </p>`}

          <p>${explanation}</p>

          <div style="width:100%; text-align:center; margin-top:25px;">
            <button
              type="button"
              id="btn-acheen-home"
              style="display:inline-block; background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37 !important; padding:14px 28px; border-radius:10px; cursor:pointer; font-weight:bold; text-align:center;">
              ${isZH ? "返回主页面" : "RETURN TO MAIN PAGE"}
            </button>
          </div>
        `;

        document.getElementById("btn-acheen-home")
          .addEventListener("click", function() {
            showPage("home-page");
          });

      });

    });

}

/* =====================================
   PART 3 - VST GAME FUNCTIONS
   STATION 04 - VST PLATINUM SPONSOR CHALLENGE
===================================== */

function startVSTMissionGame() {

  const container = document.getElementById("challenge-game-container");

  if (!container) {
    console.error("VST Game: challenge-game-container not found.");
    return;
  }

  const lang = (
    typeof landmarkLanguage !== "undefined"
      ? landmarkLanguage
      : document.body.getAttribute("data-language")
  ) || "en";

  const isZH = lang === "zh";

  const missions = [
    { en: "5 Pumping", zh: "5 次俯卧撑" },
    { en: "6 Squats", zh: "6 次深蹲" },
    { en: "3 Squats", zh: "3 次深蹲" },
    { en: "10 Pumping", zh: "10 次俯卧撑" },
    { en: "10 Jumping Jack Attack", zh: "10 次开合跳" },
    { en: "20 Jumping Jack Attack", zh: "20 次开合跳" },
    { en: "10 High Knees Hustle", zh: "10 次高抬腿" },
    { en: "20 High Knees Hustle", zh: "20 次高抬腿" },
    { en: "15 Pumping", zh: "15 次俯卧撑" },
    { en: "30 Jumping Jack Attack", zh: "30 次开合跳" }
  ];

  // ST. GEORGE'S CHURCH FUN FACT QUESTION BANK

  const quizQuestions = [
    {
      question: {
        en: "In which year was St. George's Church completed?",
        zh: "St. George's Church 于哪一年建成？"
      },
      options: [
        { en: "1816", zh: "1816 年" },
        { en: "1817", zh: "1817 年" },
        { en: "1818", zh: "1818 年" },
        { en: "1820", zh: "1820 年" }
      ],
      answer: 2,
      explanation: {
        en: "St. George's Church was completed in 1818, after construction began in 1817.",
        zh: "St. George's Church 于 1817 年开始建造，并在 1818 年竣工。"
      }
    },
    {
      question: {
        en: "What memorial was erected in the church grounds in 1886?",
        zh: "1886 年，教堂范围内建造了什么纪念物？"
      },
      options: [
        { en: "A memorial to Captain Francis Light", zh: "Captain Francis Light 纪念碑" },
        { en: "A memorial to Queen Victoria", zh: "维多利亚女王纪念碑" },
        { en: "A memorial to British soldiers", zh: "英国士兵纪念碑" },
        { en: "A memorial to the church founders", zh: "教堂创办者纪念碑" }
      ],
      answer: 0,
      explanation: {
        en: "A memorial to Captain Francis Light was erected in 1886 to mark the centenary of Penang's founding.",
        zh: "1886 年，为纪念槟城开埠一百周年，教堂范围内竖立了 Captain Francis Light 纪念碑。"
      }
    },
    {
      question: {
        en: "During World War II, what was St. George's Church used for by the Japanese forces?",
        zh: "第二次世界大战期间，日军曾将 St. George's Church 用作什么？"
      },
      options: [
        { en: "A military hospital", zh: "军事医院" },
        { en: "A temporary storehouse", zh: "临时仓库" },
        { en: "A military headquarters", zh: "军事总部" },
        { en: "A training centre", zh: "训练中心" }
      ],
      answer: 1,
      explanation: {
        en: "During World War II, the Japanese forces used the church building as a temporary storehouse.",
        zh: "第二次世界大战期间，日军曾将教堂建筑用作临时仓库。"
      }
    },
    {
      question: {
        en: "Who helped build St. George's Church?",
        zh: "当初是谁参与建造 St. George's Church？"
      },
      options: [
        { en: "Chinese craftsmen", zh: "华人工匠" },
        { en: "British soldiers", zh: "英国士兵" },
        { en: "Indian convict labourers", zh: "印度囚犯劳工" },
        { en: "Local fishermen", zh: "当地渔民" }
      ],
      answer: 2,
      explanation: {
        en: "The church was built using Indian convict labour.",
        zh: "这座教堂当初是由印度囚犯劳工参与建造的。"
      }
    },
    {
      question: {
        en: "What is the historical significance of St. George's Church?",
        zh: "St. George's Church 最重要的历史地位是什么？"
      },
      options: [
        { en: "The oldest Catholic church in Malaysia", zh: "马来西亚最古老的天主教堂" },
        { en: "The oldest purpose-built Anglican church in Southeast Asia", zh: "东南亚最古老的专门建造的圣公会教堂" },
        { en: "The first church built in Penang", zh: "槟城第一座教堂" },
        { en: "The oldest church in Malaysia", zh: "马来西亚最古老的教堂" }
      ],
      answer: 1,
      explanation: {
        en: "Completed in 1818, St. George's is the oldest purpose-built Anglican church in Southeast Asia.",
        zh: "St. George's Church 于 1818 年竣工，是东南亚最古老的专门建造的圣公会教堂。"
      }
    }
  ];

  let selectedNumber = 0;
  let selectedBoxes = [];
  let rolling = false;
  let rollInterval = null;

  // DISPLAY GAME PAGE

  showPage("challenge-detail-page");

  // HIDE OLD BACK TO CHALLENGE BUTTON
const detailPage = document.getElementById("challenge-detail-page");

if (detailPage) {
  detailPage.querySelectorAll("button, a, [role='button']").forEach(function (btn) {
    const label = btn.textContent.trim().toUpperCase();

    if (
      label.includes("BACK TO CHALLENGE") ||
      label.includes("返回挑战")
    ) {
      btn.style.setProperty("display", "none", "important");
    }
  });
}

  container.innerHTML = `
    <div class="vst-game">

      <div class="vst-game-header">
        <p class="vst-game-eyebrow">VST PLATINUM SPONSOR CHALLENGE</p>
        <h2>${isZH ? "VST 神秘任务挑战" : "VST MYSTERY MISSION"}</h2>
        <p>
          ${isZH
            ? "团队合作，抽取数字，开启神秘任务！"
            : "Work together, roll the number and reveal your mystery missions!"}
        </p>
      </div>

      <div class="vst-game-step" id="vst-step-one">
        <h3>${isZH ? "第一步：抽取数字" : "STEP 1: ROLL THE NUMBER"}</h3>
        <p>
          ${isZH
            ? "由一位队员点击按钮，抽出 1 至 6 的数字。"
            : "One team member clicks the button to roll a number from 1 to 6."}
        </p>
        <div class="vst-number-display" id="vst-number-display">?</div>
        <button type="button" class="vst-game-button" id="vst-roll-button">
          ${isZH ? "开始抽数字" : "ROLL NOW"}
        </button>
      </div>

      <div class="vst-game-step" id="vst-step-two" hidden>
        <h3>${isZH ? "第二步：选择神秘任务箱" : "STEP 2: PICK YOUR MYSTERY BOXES"}</h3>
        <p id="vst-box-instruction"></p>
        <div class="vst-box-grid" id="vst-box-grid"></div>
        <p class="vst-selection-count" id="vst-selection-count"></p>
        <button type="button" class="vst-game-button" id="vst-confirm-button" disabled>
          ${isZH ? "确认选择" : "CONFIRM SELECTION"}
        </button>
      </div>

      <div class="vst-game-step" id="vst-step-three" hidden>
        <h3>${isZH ? "第三步：揭晓任务！" : "STEP 3: REVEAL YOUR MISSIONS!"}</h3>
        <p>
          ${isZH
            ? "以下就是你们团队抽中的挑战任务。"
            : "These are the missions your team has drawn."}
        </p>
        <div id="vst-mission-results"></div>
        <p class="vst-game-final-note">
          ${isZH
            ? "团队成员一起完成所有任务！祝你们好运！"
            : "Work together and complete all your missions. Good luck!"}
        </p>

        <button type="button" class="vst-game-button" id="vst-final-challenge-button">
          ${isZH ? "最终挑战" : "FINAL CHALLENGE"}
        </button>
      </div>

      <div class="vst-game-step" id="vst-final-challenge" hidden>
        <h3>${isZH ? "最终挑战：历史知识问答" : "FINAL CHALLENGE: HERITAGE QUIZ"}</h3>
        <p id="vst-quiz-instruction">
          ${isZH
            ? "回答以下问题，测试你对 St. George's Church 历史的了解！"
            : "Test your knowledge of St. George's Church!"}
        </p>
        <div id="vst-quiz-question-area"></div>
        <div id="vst-quiz-feedback" aria-live="polite"></div>
        <button type="button" class="vst-game-button" id="vst-return-main-button" hidden>
          ${isZH ? "返回主页" : "RETURN TO MAIN PAGE"}
        </button>
      </div>

    </div>
  `;


  // STEP 1 - ROLL NUMBER

  const rollButton = document.getElementById("vst-roll-button");
  const numberDisplay = document.getElementById("vst-number-display");

  rollButton.addEventListener("click", function () {

    if (rolling) return;

    rolling = true;
    rollButton.disabled = true;

    let count = 0;

    rollInterval = setInterval(function () {
      numberDisplay.textContent = Math.floor(Math.random() * 6) + 1;
      count++;

      if (count >= 18) {
        clearInterval(rollInterval);

        selectedNumber = Math.floor(Math.random() * 6) + 1;
        numberDisplay.textContent = selectedNumber;

        rolling = false;

        setTimeout(function () {
          document.getElementById("vst-step-one").hidden = true;
          document.getElementById("vst-step-two").hidden = false;

          document.getElementById("vst-box-instruction").textContent =
            isZH
              ? "你们抽到了 " + selectedNumber + "。请选择 " + selectedNumber + " 个神秘任务箱。"
              : "You rolled " + selectedNumber + ". Select exactly " + selectedNumber + " mystery boxes.";

          renderMysteryBoxes();
        }, 800);
      }
    }, 100);
  });


  // STEP 2 - MYSTERY BOXES

  function renderMysteryBoxes() {

    const grid = document.getElementById("vst-box-grid");
    grid.innerHTML = "";

    for (let i = 0; i < 10; i++) {

      const box = document.createElement("button");
      box.type = "button";
      box.className = "vst-mystery-box";
      box.textContent = "?";
      box.setAttribute("aria-label", "Mystery Box " + (i + 1));

      box.addEventListener("click", function () {

        const existingIndex = selectedBoxes.indexOf(i);

        if (existingIndex !== -1) {
          selectedBoxes.splice(existingIndex, 1);
          box.classList.remove("selected");
          box.textContent = "?";
        } else {

          if (selectedBoxes.length >= selectedNumber) return;

          selectedBoxes.push(i);
          box.classList.add("selected");
          box.textContent = "✓";
        }

        updateSelectionStatus();
      });

      grid.appendChild(box);
    }

    updateSelectionStatus();
  }


  function updateSelectionStatus() {

    const countDisplay = document.getElementById("vst-selection-count");
    const confirmButton = document.getElementById("vst-confirm-button");

    countDisplay.textContent = isZH
      ? "已选择：" + selectedBoxes.length + " / " + selectedNumber
      : "Selected: " + selectedBoxes.length + " / " + selectedNumber;

    confirmButton.disabled = selectedBoxes.length !== selectedNumber;
  }


  // STEP 3 - REVEAL MISSIONS

  document.getElementById("vst-confirm-button").addEventListener("click", function () {

    if (selectedBoxes.length !== selectedNumber) return;

    document.getElementById("vst-step-two").hidden = true;
    document.getElementById("vst-step-three").hidden = false;

    const results = document.getElementById("vst-mission-results");
    results.innerHTML = "";

    selectedBoxes.forEach(function (boxIndex, index) {

      const mission = missions[boxIndex];

      const card = document.createElement("div");
      card.className = "vst-mission-card";

      const title = document.createElement("strong");
      title.textContent = (isZH ? "任务 " : "MISSION ") + (index + 1);

      const description = document.createElement("p");
      description.textContent = isZH ? mission.zh : mission.en;

      card.appendChild(title);
      card.appendChild(description);
      results.appendChild(card);
    });
  });


  // FINAL CHALLENGE - RANDOM FUN FACT QUESTION

  document.getElementById("vst-final-challenge-button").addEventListener("click", function () {

    document.getElementById("vst-step-three").hidden = true;
    document.getElementById("vst-final-challenge").hidden = false;

    const randomIndex = Math.floor(Math.random() * quizQuestions.length);
    const question = quizQuestions[randomIndex];

    const questionArea = document.getElementById("vst-quiz-question-area");
    const feedback = document.getElementById("vst-quiz-feedback");
    const returnButton = document.getElementById("vst-return-main-button");

    feedback.innerHTML = "";
    returnButton.hidden = true;

    let optionsHTML = "";

    question.options.forEach(function (option, index) {
      const letter = ["A", "B", "C", "D"][index];

      optionsHTML += `
        <button
          type="button"
          class="vst-quiz-option"
          data-answer="${index}"
        >
          <strong>${letter}.</strong> ${isZH ? option.zh : option.en}
        </button>
      `;
    });

    questionArea.innerHTML = `
      <div class="vst-quiz-card">
        <p class="vst-quiz-progress">
        </p>
        <h3>${isZH ? question.question.zh : question.question.en}</h3>
        <div class="vst-quiz-options">
          ${optionsHTML}
        </div>
      </div>
    `;

    const optionButtons = questionArea.querySelectorAll(".vst-quiz-option");

    optionButtons.forEach(function (button) {

      button.addEventListener("click", function () {

        optionButtons.forEach(function (item) {
          item.disabled = true;
        });

        const chosenAnswer = Number(button.dataset.answer);

        if (chosenAnswer === question.answer) {

          button.classList.add("correct");

          feedback.innerHTML = `
            <div class="vst-quiz-correct">
              <h3>${isZH ? "回答正确！" : "CORRECT!"}</h3>
              <p>${isZH ? "你们成功完成最终挑战！" : "You have successfully completed the Final Challenge!"}</p>
            </div>
          `;

        } else {

          button.classList.add("incorrect");
          optionButtons[question.answer].classList.add("correct");

          feedback.innerHTML = `
            <div class="vst-quiz-incorrect">
              <h3>${isZH ? "答案不正确" : "NOT QUITE!"}</h3>
              <p>
                <strong>${isZH ? "正确答案：" : "Correct Answer: "}</strong>
                ${isZH
                  ? question.options[question.answer].zh
                  : question.options[question.answer].en}
              </p>
              <p>${isZH ? question.explanation.zh : question.explanation.en}</p>
            </div>
          `;
        }

        returnButton.hidden = false;
      });
    });
  });

  // RETURN TO MAIN PAGE

  document.getElementById("vst-return-main-button").addEventListener("click", function () {
    showPage("home-page");
  });

}

/* =====================================
   STARTING POINT - SHARED GAME FUNCTION
   THREE STARTING POINTS
===================================== */

function startStartingPointGame() {

  const container = document.getElementById("challenge-game-container");

  if (!container) {
    console.error("Starting Point: Game container not found.");
    return;
  }

  const lang = (
    typeof landmarkLanguage !== "undefined"
      ? landmarkLanguage
      : document.body.getAttribute("data-language")
  ) || "en";

  const isZH = lang === "zh";

  // 10 RANDOM PHYSICAL MISSIONS
  const missions = [
    { en: "5 Push-ups", zh: "5 次俯卧撑" },
    { en: "6 Squats", zh: "6 次深蹲" },
    { en: "3 Squats", zh: "3 次深蹲" },
    { en: "10 Push-ups", zh: "10 次俯卧撑" },
    { en: "10 Jumping Jacks", zh: "10 次开合跳" },
    { en: "20 Jumping Jacks", zh: "20 次开合跳" },
    { en: "10 High Knees", zh: "10 次高抬腿" },
    { en: "20 High Knees", zh: "20 次高抬腿" },
    { en: "15 Push-ups", zh: "15 次俯卧撑" },
    { en: "30 Jumping Jacks", zh: "30 次开合跳" }
  ];

  let selectedNumber = 0;
  let selectedBoxes = [];
  let rolling = false;

  showPage("challenge-detail-page");

   if (!document.getElementById("starting-point-step-one-style")) {
     const style = document.createElement("style");
   
     style.id = "starting-point-step-one-style";
   
     style.textContent = `
       #sp-step-one {
         text-align: center;
       }
   
       #sp-number-display {
         width: 110px;
         height: 110px;
         margin: 25px auto;
         display: flex;
         align-items: center;
         justify-content: center;
         border: 3px solid #D4AF37;
         border-radius: 14px;
         background: #101827;
         color: #D4AF37;
         font-size: 48px;
         font-weight: bold;
         box-sizing: border-box;
       }
   
       .sp-roll-button-container {
         display: flex;
         justify-content: center;
         width: 100%;
         margin: 20px auto;
       }
     `;
   
     document.head.appendChild(style);
   }
      
  container.innerHTML = `
    <div class="vst-game">

      <div class="vst-game-header">
        <p class="vst-game-eyebrow">TRAVELOOP URBAN SPRINT</p>

        <h2>
          ${isZH ? "起点挑战" : "STARTING POINT CHALLENGE"}
        </h2>

        <p>
          ${isZH
            ? "团队合作，抽取数字，开启神秘任务！"
            : "Work together, roll the number and reveal your mystery missions!"}
        </p>
      </div>

      <!-- STEP 1 -->
      <div class="vst-game-step" id="sp-step-one">

        <h3>${isZH ? "第一步：抽取数字" : "STEP 1: ROLL THE NUMBER"}</h3>

        <p>
          ${isZH
            ? "点击按钮，随机抽出 1 至 6 的数字。"
            : "Click the button to roll a number from 1 to 6."}
        </p>

        <div class="vst-number-display" id="sp-number-display">
          ?
        </div>

        <div class="sp-roll-button-container">
          <button type="button" class="vst-game-button" id="sp-roll-button">
            ${isZH ? "开始抽数字" : "ROLL NOW"}
          </button>
        </div>

      </div>

      <!-- STEP 2 -->
      <div class="vst-game-step" id="sp-step-two" hidden>

        <h3>${isZH ? "第二步：选择神秘任务箱" : "STEP 2: PICK YOUR MYSTERY BOXES"}</h3>

        <p id="sp-box-instruction"></p>

        <div class="vst-box-grid" id="sp-box-grid"></div>

        <p class="vst-selection-count" id="sp-selection-count"></p>

        <button type="button" class="vst-game-button" id="sp-confirm-button" disabled>
          ${isZH ? "确认选择" : "CONFIRM SELECTION"}
        </button>

      </div>

      <!-- STEP 3 -->
      <div class="vst-game-step" id="sp-step-three" hidden>

        <h3>${isZH ? "第三步：揭晓任务！" : "STEP 3: MISSION UNLOCKED"}</h3>

        <p>
          ${isZH
            ? "以下就是你们团队抽中的挑战任务。"
            : "These are the missions your team has drawn."}
        </p>

        <div id="sp-mission-results"></div>

        <p class="vst-game-final-note">
          ${isZH
            ? "团队成员一起完成所有任务！"
            : "Work together and complete all your missions!"}
        </p>

        <button type="button" class="vst-game-button" id="sp-complete-button">
          ${isZH ? "完成挑战" : "CHALLENGE COMPLETED"}
        </button>

      </div>

      <!-- COMPLETED -->
      <div class="vst-game-step" id="sp-completed" hidden>

        <h2 style="color:#D4AF37;">
          ${isZH ? "挑战完成！" : "CHALLENGE COMPLETED!"}
        </h2>

        <p>
          ${isZH
            ? "恭喜你们完成起点挑战！继续前往下一个站点。"
            : "Congratulations! Your team has completed the Starting Point Challenge. Proceed to your next station!"}
        </p>

        <button type="button" class="vst-game-button" id="sp-return-button">
          ${isZH ? "返回主页" : "RETURN TO MAIN PAGE"}
        </button>

      </div>

    </div>
  `;


  // STEP 1 - RANDOM NUMBER

  const rollButton = document.getElementById("sp-roll-button");
  const numberDisplay = document.getElementById("sp-number-display");

  rollButton.addEventListener("click", function() {

    if (rolling) return;

    rolling = true;
    rollButton.disabled = true;

    let count = 0;

    const rollInterval = setInterval(function() {

      numberDisplay.textContent = Math.floor(Math.random() * 6) + 1;

      count++;

      if (count >= 18) {

        clearInterval(rollInterval);

        selectedNumber = Math.floor(Math.random() * 6) + 1;

        numberDisplay.textContent = selectedNumber;

        rolling = false;

        setTimeout(function() {

          document.getElementById("sp-step-one").hidden = true;
          document.getElementById("sp-step-two").hidden = false;

          document.getElementById("sp-box-instruction").textContent =
            isZH
              ? "你们抽到了 " + selectedNumber + "。请选择 " + selectedNumber + " 个神秘任务箱。"
              : "You rolled " + selectedNumber + ". Select exactly " + selectedNumber + " mystery boxes.";

          renderMysteryBoxes();

        }, 800);

      }

    }, 100);

  });


  // STEP 2 - MYSTERY BOXES

  function renderMysteryBoxes() {

    const grid = document.getElementById("sp-box-grid");

    grid.innerHTML = "";

    selectedBoxes = [];

    for (let i = 0; i < 10; i++) {

      const box = document.createElement("button");

      box.type = "button";
      box.className = "vst-mystery-box";
      box.textContent = "?";

      box.addEventListener("click", function() {

        const existingIndex = selectedBoxes.indexOf(i);

        if (existingIndex !== -1) {

          selectedBoxes.splice(existingIndex, 1);

          box.classList.remove("selected");
          box.textContent = "?";

        } else {

          if (selectedBoxes.length >= selectedNumber) return;

          selectedBoxes.push(i);

          box.classList.add("selected");
          box.textContent = "✓";

        }

        updateSelectionStatus();

      });

      grid.appendChild(box);

    }

    updateSelectionStatus();

  }


  function updateSelectionStatus() {

    const countDisplay = document.getElementById("sp-selection-count");
    const confirmButton = document.getElementById("sp-confirm-button");

    countDisplay.textContent = isZH
      ? "已选择：" + selectedBoxes.length + " / " + selectedNumber
      : "Selected: " + selectedBoxes.length + " / " + selectedNumber;

    confirmButton.disabled = selectedBoxes.length !== selectedNumber;

  }


  // STEP 3 - REVEAL MISSIONS

  document.getElementById("sp-confirm-button").addEventListener("click", function() {

    if (selectedBoxes.length !== selectedNumber) return;

    document.getElementById("sp-step-two").hidden = true;
    document.getElementById("sp-step-three").hidden = false;

    const results = document.getElementById("sp-mission-results");

    results.innerHTML = "";

    selectedBoxes.forEach(function(boxIndex, index) {

      const mission = missions[boxIndex];

      const card = document.createElement("div");
      card.className = "vst-mission-card";

      const title = document.createElement("strong");
      title.textContent = (isZH ? "任务 " : "MISSION ") + (index + 1);

      const description = document.createElement("p");
      description.textContent = isZH ? mission.zh : mission.en;

      card.appendChild(title);
      card.appendChild(description);

      results.appendChild(card);

    });

  });


  // COMPLETE CHALLENGE

  document.getElementById("sp-complete-button").addEventListener("click", function() {

    document.getElementById("sp-step-three").hidden = true;
    document.getElementById("sp-completed").hidden = false;

  });


  // RETURN TO MAIN PAGE

  document.getElementById("sp-return-button").addEventListener("click", function() {

    showPage("home-page");

  });

}

/* =====================================
   PENANG TOWN HALL - HISTORY QUIZ
===================================== */

function startPenangTownHallQuiz() {

  const content = document.getElementById("how-to-play-content");
  if (!content) return;

  const isZH = document.body.getAttribute("data-language") === "zh";

  const questions = [
    {
      question: "In which year was the original Town Hall completed?",
      questionZH: "原有的 Town Hall 是在哪一年建成的？",
      options: ["1880", "1903", "1904", "1957"],
      optionsZH: ["1880年", "1903年", "1904年", "1957年"],
      answer: 0,
      explanation: "The original Town Hall was completed in 1880.",
      explanationZH: "原有的 Town Hall 于 1880 年建成。"
    },
    {
      question: "In which year were the new Municipal Offices completed?",
      questionZH: "新的 Municipal Offices 是在哪一年建成的？",
      options: ["1880", "1903", "1904", "1957"],
      optionsZH: ["1880年", "1903年", "1904年", "1957年"],
      answer: 1,
      explanation: "The new Municipal Offices were completed next to the Town Hall in 1903.",
      explanationZH: "新的 Municipal Offices 于 1903 年在 Town Hall 旁边建成。"
    },
    {
      question: "When did the Municipal Council move into the new building?",
      questionZH: "市政委员会是在什么时候迁入新建筑的？",
      options: ["1880", "1903", "1904", "1957"],
      optionsZH: ["1880年", "1903年", "1904年", "1957年"],
      answer: 2,
      explanation: "The Municipal Council moved into the new Municipal Offices in 1904.",
      explanationZH: "市政委员会于 1904 年迁入新的 Municipal Offices。"
    },
    {
      question: "What made the Municipal Offices special in Penang in 1903?",
      questionZH: "1903 年的 Municipal Offices 有什么特别之处？",
      options: [
        "It was the tallest building in Penang.",
        "It was the first building in Penang fully fitted with electric lights and fans.",
        "It was the first hotel in George Town.",
        "It was the first railway station in Penang."
      ],
      optionsZH: [
        "它是槟城最高的建筑。",
        "它是槟城第一座全面安装电灯和风扇的建筑。",
        "它是乔治市第一家酒店。",
        "它是槟城第一座火车站。"
      ],
      answer: 1,
      explanation: "It was the first building in Penang to be fully fitted with electric lights and fans in 1903.",
      explanationZH: "它是槟城第一座全面安装电灯和风扇的建筑，早在 1903 年便已具备这些设施。"
    },
    {
      question: "In which year was George Town granted city status?",
      questionZH: "乔治市是在什么时候正式获得城市地位的？",
      options: ["1880", "1903", "1948", "1957"],
      optionsZH: ["1880年", "1903年", "1948年", "1957年"],
      answer: 3,
      explanation: "George Town was granted city status in 1957 following Malaya's independence. The Municipal Offices became known as City Hall.",
      explanationZH: "马来亚独立后，乔治市于 1957 年正式获得城市地位，Municipal Offices 也因此成为 City Hall。"
    }
  ];

  const selected = questions[
    Math.floor(Math.random() * questions.length)
  ];

  const questionText = isZH ? selected.questionZH : selected.question;
  const options = isZH ? selected.optionsZH : selected.options;

  content.innerHTML = `
    <div class="content-card">

      <h2>${isZH ? "历史知识挑战" : "HISTORY CHALLENGE"}</h2>

      <p>${questionText}</p>

      <div id="penang-townhall-answer-options">
        ${options.map((option, index) => `
          <button
            type="button"
            class="answer-option"
            style="background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37; padding:14px; width:100%; border-radius:10px; text-align:left;"
            data-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>

      <div id="penang-townhall-quiz-result"></div>

    </div>
  `;

  document.querySelectorAll("#penang-townhall-answer-options button")
    .forEach(function(button) {

      button.addEventListener("click", function() {

        const chosenAnswer = Number(button.getAttribute("data-answer"));
        const isCorrect = chosenAnswer === selected.answer;

        const correctOption = isZH
          ? selected.optionsZH[selected.answer]
          : selected.options[selected.answer];

        const explanation = isZH
          ? selected.explanationZH
          : selected.explanation;

        const result = document.getElementById("penang-townhall-quiz-result");

        document.getElementById("penang-townhall-answer-options").innerHTML = "";

        result.innerHTML = `
          <h2>${isCorrect
            ? (isZH ? "答对了！" : "CORRECT!")
            : (isZH ? "答案错误" : "NOT QUITE!")}</h2>

          ${isCorrect
            ? `<p>${isZH
                ? "恭喜团队！你们成功回答了历史问题。"
                : "Congratulations! Your team got the answer right!"}</p>`
            : `<p>${isZH ? "正确答案是：" : "The correct answer is:"}
                <strong>${correctOption}</strong>
              </p>`}

          <p>${explanation}</p>

          <div style="width:100%; text-align:center; margin-top:25px;">
            <button
              type="button"
              id="btn-penang-townhall-home"
              style="display:inline-block; background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37 !important; padding:14px 28px; border-radius:10px; cursor:pointer; font-weight:bold; text-align:center;">
              ${isZH ? "返回主页面" : "RETURN TO MAIN PAGE"}
            </button>
          </div>
        `;

        document.getElementById("btn-penang-townhall-home")
          .addEventListener("click", function() {
            showPage("home-page");
          });

      });

    });

};

/* =====================================
   CLAN JETTIES - FUN FACT QUIZ
   START CHALLENGE FUNCTION
===================================== */

function showClanJettiesQuiz() {

  const content = document.getElementById("how-to-play-content");
  if (!content) return;

  const isZH = document.body.getAttribute("data-language") === "zh";

  const questions = [
    {
      question: "In which year was the land around Clan Jetties reclaimed?",
      questionZH: "姓氏桥一带的土地是在哪一年填海的？",
      options: ["1880", "1882", "1903", "1906"],
      optionsZH: ["1880年", "1882年", "1903年", "1906年"],
      answer: 1,
      explanation: "The land around Clan Jetties was reclaimed in 1882.",
      explanationZH: "姓氏桥一带的土地于 1882 年填海。"
    },
    {
      question: "What kind of work did many early Chinese immigrants living at the jetties do?",
      questionZH: "早期居住在姓氏桥的许多华人移民主要从事什么工作？",
      options: [
        "Fishermen, traders and boatmen",
        "Doctors and teachers",
        "Soldiers and police officers",
        "Farmers and miners"
      ],
      optionsZH: [
        "渔民、商人和船夫",
        "医生和教师",
        "士兵和警察",
        "农民和矿工"
      ],
      answer: 0,
      explanation: "Many early residents worked as fishermen, traders and boatmen, relying on the sea for their livelihoods.",
      explanationZH: "早期许多居民从事渔业、贸易和船运工作，依靠海洋维持生计。"
    },
    {
      question: "What did people from the same clan traditionally share?",
      questionZH: "传统上，同一个姓氏宗族的人有什么共同点？",
      options: [
        "The same occupation and age",
        "The same surname and hometown",
        "The same house design",
        "The same family income"
      ],
      optionsZH: [
        "相同的职业和年龄",
        "相同的姓氏和家乡",
        "相同的房屋设计",
        "相同的家庭收入"
      ],
      answer: 1,
      explanation: "People from the same clan traditionally shared the same surname and often came from the same hometown or region in China.",
      explanationZH: "同一个宗族的人通常拥有相同的姓氏，许多人也来自中国相同的家乡或地区。"
    },
    {
      question: "How many jetties were originally established?",
      questionZH: "姓氏桥最初一共有多少座？",
      options: ["Five", "Seven", "Nine", "Eleven"],
      optionsZH: ["五座", "七座", "九座", "十一座"],
      answer: 2,
      explanation: "There were originally nine jetties.",
      explanationZH: "姓氏桥最初共有九座。"
    },
    {
      question: "Which two jetties were demolished in 2006?",
      questionZH: "哪两座姓氏桥在 2006 年被拆除？",
      options: [
        "Chew Jetty and Lim Jetty",
        "Koay Jetty and Peng Aun Jetty",
        "Lee Jetty and Tan Jetty",
        "New Jetty and Old Jetty"
      ],
      optionsZH: [
        "姓周桥和姓林桥",
        "姓郭桥和姓王桥",
        "姓李桥和姓陈桥",
        "新桥和旧桥"
      ],
      answer: 1,
      explanation: "Koay Jetty and Peng Aun Jetty were demolished in 2006.",
      explanationZH: "姓郭桥和姓王桥于 2006 年被拆除。"
    }
  ];

  // Randomly select ONE question from the five
  const selected = questions[
    Math.floor(Math.random() * questions.length)
  ];

  const questionText = isZH
    ? selected.questionZH
    : selected.question;

  const options = isZH
    ? selected.optionsZH
    : selected.options;

  content.innerHTML = `
    <div class="content-card">

      <h2>${isZH ? "姓氏桥历史知识挑战" : "CLAN JETTIES HISTORY CHALLENGE"}</h2>

      <p>${questionText}</p>

      <div id="clan-jetties-answer-options">
        ${options.map((option, index) => `
          <button
            type="button"
            class="answer-option"
            style="background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37; padding:14px; width:100%; border-radius:10px; text-align:left; margin-bottom:10px;"
            data-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>

      <div id="clan-jetties-quiz-result"></div>

    </div>
  `;

  document.querySelectorAll("#clan-jetties-answer-options button")
    .forEach(function(button) {

      button.addEventListener("click", function() {

        const chosenAnswer = Number(button.getAttribute("data-answer"));
        const isCorrect = chosenAnswer === selected.answer;

        const correctOption = isZH
          ? selected.optionsZH[selected.answer]
          : selected.options[selected.answer];

        const explanation = isZH
          ? selected.explanationZH
          : selected.explanation;

        const result = document.getElementById("clan-jetties-quiz-result");

        // Prevent answering again
        document.getElementById("clan-jetties-answer-options").innerHTML = "";

        result.innerHTML = `
          <h2>${isCorrect
            ? (isZH ? "回答正确！" : "CORRECT!")
            : (isZH ? "答案不正确" : "NOT QUITE!")}</h2>

          ${isCorrect
            ? `<p>${isZH
                ? "恭喜团队！你们成功完成了姓氏桥历史挑战！"
                : "Congratulations! Your team has completed the Clan Jetties History Challenge!"}</p>`
            : `<p>
                ${isZH ? "正确答案是：" : "The correct answer is:"}
                <strong>${correctOption}</strong>
              </p>`}

          <p>${explanation}</p>

          <h3 style="text-align:center; margin-top:20px;">
            ${isZH ? "挑战完成！" : "MISSION COMPLETED!"}
          </h3>

          <div style="width:100%; text-align:center; margin-top:25px;">
            <button
              type="button"
              id="clan-jetties-return-home"
              style="display:inline-block; background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37 !important; padding:14px 28px; border-radius:10px; cursor:pointer; font-weight:bold; text-align:center;">
              ${isZH ? "返回主页面" : "BACK TO MAIN PAGE"}
            </button>
          </div>
        `;

        document.getElementById("clan-jetties-return-home")
          .addEventListener("click", function() {
            showPage("home-page");
          });

      });

    });

}

function startFortCornwallisQuiz() {
  const content = document.getElementById("how-to-play-content");
  if (!content) return;

  const isZH = document.body.getAttribute("data-language") === "zh";

  const questions = [
    {
      question: "In which year did Captain Francis Light land here?",
      questionZH: "Captain Francis Light 是在哪一年登陆这里的？",
      options: ["1776", "1786", "1793", "1810"],
      optionsZH: ["1776年", "1786年", "1793年", "1810年"],
      answer: 1,
      explanation: "Captain Francis Light landed here in 1786, marking the beginning of the British settlement that grew into George Town.",
      explanationZH: "Captain Francis Light 于 1786 年在此登陆，标志着后来发展成为乔治市的英国殖民定居点的开始。"
    },
    {
      question: "What distinctive shape did Fort Cornwallis take after it was rebuilt?",
      questionZH: "Fort Cornwallis 重建后呈现什么独特形状？",
      options: [
        "Circular shape",
        "Square shape",
        "Star-shaped design",
        "Triangular shape"
      ],
      optionsZH: [
        "圆形",
        "正方形",
        "星形设计",
        "三角形"
      ],
      answer: 2,
      explanation: "Between 1793 and 1810, the original timber fort was rebuilt in brick and stone, taking on its distinctive star-shaped design.",
      explanationZH: "1793 至 1810 年间，原本的木制堡垒改建为砖石结构，并形成独特的星形设计。"
    },
    {
      question: "Who provided much of the labour for rebuilding the fort?",
      questionZH: "当时重建 Fort Cornwallis 时，主要使用了什么劳动力？",
      options: [
        "Local fishermen",
        "Indian convict labour",
        "British soldiers",
        "Chinese merchants"
      ],
      optionsZH: [
        "当地渔民",
        "印度囚犯劳工",
        "英国士兵",
        "华人商人"
      ],
      answer: 1,
      explanation: "Indian convict labour was used during the rebuilding of the fort between 1793 and 1810.",
      explanationZH: "1793 至 1810 年间，重建堡垒时使用了印度囚犯劳工。"
    },
    {
      question: "How many battles did Fort Cornwallis actually take part in during its entire military history?",
      questionZH: "在整个军事历史中，Fort Cornwallis 实际上经历过多少场战役？",
      options: ["One", "Three", "Five", "None"],
      optionsZH: ["一场", "三场", "五场", "零场"],
      answer: 3,
      explanation: "Despite being built for defence, the fort never actually saw a battle or fired a shot in anger during its entire military history.",
      explanationZH: "虽然这座堡垒是为了防御而建，但在整个军事历史中，它实际上从未经历过任何战役，也从未在战斗中开过一炮。"
    },
    {
      question: "According to local belief, what magical power does the famous cannon Seri Rambai possess?",
      questionZH: "根据当地传说，著名大炮 Seri Rambai 拥有什么神奇力量？",
      options: [
        "Bringing good luck",
        "Protecting sailors",
        "Fertility powers",
        "Bringing wealth"
      ],
      optionsZH: [
        "带来好运",
        "保护水手",
        "助孕的力量",
        "带来财富"
      ],
      answer: 2,
      explanation: "Local folklore says Seri Rambai possesses magical fertility powers. Women used to place flowers on the cannon hoping to conceive.",
      explanationZH: "当地传说 Seri Rambai 拥有神奇的助孕力量。过去有女性会在大炮上放置鲜花，希望能够怀孕。"
    }
  ];

  const selected = questions[Math.floor(Math.random() * questions.length)];
  const questionText = isZH ? selected.questionZH : selected.question;
  const options = isZH ? selected.optionsZH : selected.options;

  content.innerHTML = `
    <div class="content-card">
      <h2>${isZH ? "康华利斯堡历史知识挑战" : "FORT CORNWALLIS HISTORY CHALLENGE"}</h2>

      <p>${questionText}</p>

      <div id="fort-cornwallis-answer-options">
        ${options.map((option, index) => `
          <button
            type="button"
            class="answer-option"
            style="background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37; padding:14px; width:100%; border-radius:10px; text-align:left; margin-bottom:10px;"
            data-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>

      <div id="fort-cornwallis-quiz-result"></div>
    </div>
  `;

  document.querySelectorAll("#fort-cornwallis-answer-options button")
    .forEach(function(button) {
      button.addEventListener("click", function() {

        const chosenAnswer = Number(button.getAttribute("data-answer"));
        const isCorrect = chosenAnswer === selected.answer;

        const correctOption = isZH
          ? selected.optionsZH[selected.answer]
          : selected.options[selected.answer];

        const explanation = isZH
          ? selected.explanationZH
          : selected.explanation;

        const result = document.getElementById("fort-cornwallis-quiz-result");

        document.getElementById("fort-cornwallis-answer-options").innerHTML = "";

        result.innerHTML = `
          <h2>${isCorrect
            ? (isZH ? "回答正确！" : "CORRECT!")
            : (isZH ? "答案不正确" : "NOT QUITE!")}</h2>

          ${isCorrect
            ? `<p>${isZH
                ? "恭喜团队！你们成功完成了康华利斯堡历史挑战！"
                : "Congratulations! Your team has completed the Fort Cornwallis History Challenge!"}</p>`
            : `<p>${isZH ? "正确答案是：" : "The correct answer is:"}
                <strong>${correctOption}</strong>
              </p>`}

          <p>${explanation}</p>

          <h3 style="text-align:center; margin-top:20px;">
            ${isZH ? "挑战完成！" : "MISSION COMPLETED!"}
          </h3>

          <div style="width:100%; text-align:center; margin-top:25px;">
            <button
              type="button"
              id="fort-cornwallis-return-home"
              style="display:inline-block; background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37 !important; padding:14px 28px; border-radius:10px; cursor:pointer; font-weight:bold; text-align:center;">
              ${isZH ? "返回主页面" : "BACK TO MAIN PAGE"}
            </button>
          </div>
        `;

        document.getElementById("fort-cornwallis-return-home")
          .addEventListener("click", function() {
            showPage("home-page");
          });

      });
    });
}

function startMasjidKapitanKelingQuiz() {

  const content = document.getElementById("how-to-play-content");
  if (!content) return;

  const isZH = document.body.getAttribute("data-language") === "zh";

  const questions = [
    {
      question: "In which year did Kapitan Keling appeal to the British administration for land to build a mosque?",
      questionZH: "Kapitan Keling 是在哪一年向英国政府申请土地兴建清真寺？",
      options: ["1786", "1801", "1850", "1916"],
      optionsZH: ["1786年", "1801年", "1850年", "1916年"],
      answer: 1,
      explanation: "In 1801, community leader Cauder Mohudeen appealed for land to build a mosque and Muslim cemetery.",
      explanationZH: "1801年，社区领袖 Cauder Mohudeen 向英国政府申请土地，用于兴建清真寺及穆斯林墓地。"
    },
    {
      question: "How much land was granted for the mosque and Muslim cemetery?",
      questionZH: "当时政府批准了多少英亩土地，用于清真寺及穆斯林墓地？",
      options: ["8 acres", "12 acres", "18 acres", "28 acres"],
      optionsZH: ["8英亩", "12英亩", "18英亩", "28英亩"],
      answer: 2,
      explanation: "A total of 18 acres was granted, with part managed as a waqaf (religious endowment).",
      explanationZH: "当时获批的土地共有18英亩，其中部分土地作为宗教基金（Waqaf）管理。"
    },
    {
      question: "Which architectural style was introduced during the major renovation in 1916?",
      questionZH: "1916年的重大翻修，为清真寺引入了什么建筑风格？",
      options: ["Gothic", "Chinese", "Mughal-Moorish", "Victorian"],
      optionsZH: ["哥特式", "中华式", "莫卧儿－摩尔式", "维多利亚式"],
      answer: 2,
      explanation: "The 1916 renovation introduced the distinctive Mughal-Moorish architectural style seen today.",
      explanationZH: "1916年的翻修引入了独特的莫卧儿－摩尔式建筑风格，也就是今天所看到的建筑特色。"
    },
    {
      question: "Before the construction of the Penang State Mosque, what role did Masjid Kapitan Keling serve?",
      questionZH: "在槟城州立清真寺建成之前，甲必丹吉宁清真寺曾经担任什么角色？",
      options: [
        "Penang's State Mosque",
        "A government office",
        "A maritime trading centre",
        "A religious school"
      ],
      optionsZH: [
        "槟城的州立清真寺",
        "政府办公场所",
        "海上贸易中心",
        "宗教学校"
      ],
      answer: 0,
      explanation: "It served as Penang's state mosque, reflecting its importance to the Muslim community.",
      explanationZH: "它曾是槟城的州立清真寺，体现了其在当地穆斯林社区中的重要地位。"
    },
    {
      question: "According to the fun facts, what unusual ingredients were mixed with lime to make the original mosque structure sturdy?",
      questionZH: "根据趣味知识，当年建造清真寺时，除了石灰，还加入了哪些特别的材料来增强建筑的稳固性？",
      options: [
        "Milk, butter and flour",
        "Egg whites, honey and brown sugar",
        "Coconut milk, salt and rice",
        "Oil, vinegar and sand"
      ],
      optionsZH: [
        "牛奶、牛油和面粉",
        "蛋白、蜂蜜和红糖",
        "椰浆、盐和米",
        "食用油、醋和沙",
      ],
      answer: 1,
      explanation: "The original mortar reportedly included egg whites, honey, brown sugar and lime.",
      explanationZH: "据趣味知识介绍，当年的灰浆据称混合了蛋白、蜂蜜、红糖和石灰。"
    }
  ];

  // Randomly select ONE question from the five
  const selected = questions[
    Math.floor(Math.random() * questions.length)
  ];

  const questionText = isZH
    ? selected.questionZH
    : selected.question;

  const options = isZH
    ? selected.optionsZH
    : selected.options;

  content.innerHTML = `
    <div class="content-card">

      <h2>${isZH ? "甲必丹吉宁清真寺历史知识挑战" : "MASJID KAPITAN KELING HISTORY CHALLENGE"}</h2>

      <p>${questionText}</p>

      <div id="masjid-kapitan-answer-options">
        ${options.map((option, index) => `
          <button
            type="button"
            class="answer-option"
            style="background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37; padding:14px; width:100%; border-radius:10px; text-align:left; margin-bottom:10px;"
            data-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>

      <div id="masjid-kapitan-quiz-result"></div>

    </div>
  `;

  document.querySelectorAll("#masjid-kapitan-answer-options button")
    .forEach(function(button) {

      button.addEventListener("click", function() {

        const chosenAnswer = Number(button.getAttribute("data-answer"));
        const isCorrect = chosenAnswer === selected.answer;

        const correctOption = isZH
          ? selected.optionsZH[selected.answer]
          : selected.options[selected.answer];

        const explanation = isZH
          ? selected.explanationZH
          : selected.explanation;

        const result = document.getElementById("masjid-kapitan-quiz-result");

        // Prevent answering again
        document.getElementById("masjid-kapitan-answer-options").innerHTML = "";

        result.innerHTML = `
          <h2>${isCorrect
            ? (isZH ? "回答正确！" : "CORRECT!")
            : (isZH ? "答案不正确" : "NOT QUITE!")}</h2>

          ${isCorrect
            ? `<p>${isZH
                ? "恭喜团队！你们成功完成了甲必丹吉宁清真寺历史挑战！"
                : "Congratulations! Your team has completed the Masjid Kapitan Keling History Challenge!"}</p>`
            : `<p>
                ${isZH ? "正确答案是：" : "The correct answer is:"}
                <strong>${correctOption}</strong>
              </p>`}

          <p>${explanation}</p>

          <h3 style="text-align:center; margin-top:20px;">
            ${isZH ? "挑战完成！" : "MISSION COMPLETED!"}
          </h3>

          <div style="width:100%; text-align:center; margin-top:25px;">
            <button
              type="button"
              id="masjid-kapitan-return-home"
              style="display:inline-block; background:#101d35 !important; color:#d4af37 !important; border:1px solid #d4af37 !important; padding:14px 28px; border-radius:10px; cursor:pointer; font-weight:bold; text-align:center;">
              ${isZH ? "返回主页面" : "BACK TO MAIN PAGE"}
            </button>
          </div>
        `;

        document.getElementById("masjid-kapitan-return-home")
          .addEventListener("click", function() {
            showPage("home-page");
          });

      });

    });

}

/* =========================================
   SRI MAHAMARIAMMAN TEMPLE
   TIGER & GOAT SURVIVAL CHALLENGE
   2 Minutes
========================================= */

window.sriTgState = null;

function sriTgIsMainDiagonal(index) {
  const r = Math.floor(index / 5);
  const c = index % 5;
  return r === c || r + c === 4;
}

function sriTgAdjacent(a, b) {
  const ar = Math.floor(a / 5);
  const ac = a % 5;
  const br = Math.floor(b / 5);
  const bc = b % 5;

  const dr = Math.abs(ar - br);
  const dc = Math.abs(ac - bc);

  if (dr > 1 || dc > 1 || (dr === 0 && dc === 0)) {
    return false;
  }

  if (dr === 1 && dc === 1) {
    return sriTgIsMainDiagonal(a) || sriTgIsMainDiagonal(b);
  }

  return true;
}

function sriTgOccupied(index) {
  const s = window.sriTgState;
  return s.tiger === index || s.goats.includes(index);
}

function sriTgNeighbours(index) {
  const result = [];

  for (let i = 0; i < 25; i++) {
    if (sriTgAdjacent(index, i)) {
      result.push(i);
    }
  }

  return result;
}

function renderSriTigerGoatGame() {
  const container = document.getElementById("sri-tg-game-container");
  if (!container) return;

  if (window.sriTgState) {
    clearInterval(window.sriTgState.timer);
    clearTimeout(window.sriTgState.aiTimer);
  }

  const isZH = document.body.getAttribute("data-language") === "zh";

  container.innerHTML = `
    <div style="
      margin-top:20px;
      padding:16px;
      background:#101c2b;
      border:1px solid #c6a45c;
      border-radius:12px;
      color:#fff;
      text-align:center;
    ">
      <h3 style="color:#e4c477;margin:0 0 8px;">
        ${isZH ? "老虎与山羊：生存挑战" : "TIGER & GOAT: SURVIVAL CHALLENGE"}
      </h3>

      <div style="font-size:15px;margin-bottom:8px;">
        ${isZH
          ? "撑过2分钟，不让老虎吃掉任何一只山羊！"
          : "Survive for 2 minutes without losing a single goat!"}
      </div>

      <div id="sriTgTimer" style="
        font-size:32px;
        font-weight:bold;
        color:#e4c477;
        margin:12px 0;
      ">02:00</div>

      <div id="sriTgStatus" style="
        min-height:42px;
        line-height:1.5;
        margin-bottom:10px;
        font-size:14px;
      ">
        ${isZH
          ? "5只山羊已经就位！请选择山羊移动。"
          : "All 5 goats are in position! Select a goat to move."}
      </div>

      <svg id="sriTgBoard"
        viewBox="0 0 400 400"
        style="
          width:100%;
          max-width:420px;
          display:block;
          margin:0 auto;
          background:#f4ead5;
          border-radius:10px;
          touch-action:manipulation;
        ">
      </svg>

      <div style="
        margin-top:12px;
        font-size:13px;
        color:#d8d8d8;
      ">
        ${isZH
          ? "🐐 山羊：玩家控制　🐅 老虎：电脑控制"
          : "🐐 Goats: Player controlled　🐅 Tiger: Computer controlled"}
      </div>

      <button type="button" id="sriTgRestart"
        style="
          display:none;
          margin:16px auto 0;
          padding:11px 24px;
          border:0;
          border-radius:6px;
          background:#c6a45c;
          color:#101c2b;
          font-weight:bold;
          cursor:pointer;
        ">
        ${isZH ? "重新开始" : "RESTART"}
      </button>

      <button type="button" id="sriTgStartChallenge"
        style="
          display:none;
          margin:16px auto 0;
          padding:11px 24px;
          border:2px solid #c6a45c;
          border-radius:6px;
          background:#101c2b;
          color:#e4c477;
          font-weight:bold;
          cursor:pointer;
        ">
        ${isZH ? "开始挑战" : "START CHALLENGE"}
      </button>
    </div>
  `;

  document.getElementById("sriTgRestart").addEventListener("click", function() {
    sriTgReset();
  });

document.getElementById("sriTgStartChallenge").addEventListener("click", function() {
  window.showSriMariammanFunFactQuiz();
});
   
  sriTgReset();
}

function sriTgReset() {
  const s = window.sriTgState;

  if (s) {
    clearInterval(s.timer);
    clearTimeout(s.aiTimer);
  }

  const isZH = document.body.getAttribute("data-language") === "zh";

  window.sriTgState = {
    tiger: 12,
    goats: [0, 4, 11, 20, 24],
    selectedGoat: null,
    phase: "moving",
    timeLeft: 120,
    timer: null,
    aiTimer: null,
    over: false
  };

  document.getElementById("sriTgRestart").style.display = "none";
  document.getElementById("sriTgStartChallenge").style.display = "none";

  document.getElementById("sriTgStatus").textContent =
    isZH
      ? "5只山羊已经就位！先救出危险中的山羊，再躲避老虎！"
      : "All 5 goats are in position! Rescue the endangered goat and survive the tiger!";

  const timer = document.getElementById("sriTgTimer");
  if (timer) timer.textContent = "02:00";

  sriTgDrawBoard();
  sriTgStartTimer();
}

function sriTgDrawBoard() {
  const svg = document.getElementById("sriTgBoard");
  if (!svg) return;

  const s = window.sriTgState;
  let html = "";

  for (let a = 0; a < 25; a++) {
    for (let b of sriTgNeighbours(a)) {
      if (b <= a) continue;

      const x1 = 40 + (a % 5) * 80;
      const y1 = 40 + Math.floor(a / 5) * 80;
      const x2 = 40 + (b % 5) * 80;
      const y2 = 40 + Math.floor(b / 5) * 80;

      html += `
        <line x1="${x1}" y1="${y1}"
          x2="${x2}" y2="${y2}"
          stroke="#776b58" stroke-width="3"/>
      `;
    }
  }

  for (let i = 0; i < 25; i++) {
    const x = 40 + (i % 5) * 80;
    const y = 40 + Math.floor(i / 5) * 80;

    let fill = "#fffaf0";
    let stroke = "#776b58";
    let radius = 9;

    if (s.tiger === i) {
      fill = "#d69a35";
      stroke = "#8a5314";
      radius = 20;
    } else if (s.goats.includes(i)) {
      fill = "#ffffff";
      stroke = "#345c80";
      radius = 17;
    } else if (s.selectedGoat === i) {
      fill = "#f5d66e";
      stroke = "#a46b00";
      radius = 14;
    }

    html += `
      <circle cx="${x}" cy="${y}" r="${radius}"
        fill="${fill}" stroke="${stroke}" stroke-width="3"
        style="cursor:pointer"
        onclick="sriTgClickPoint(${i})"/>
    `;

    if (s.tiger === i) {
      html += `
        <text x="${x}" y="${y + 8}"
          text-anchor="middle" font-size="25"
          style="pointer-events:none">🐅</text>
      `;
    } else if (s.goats.includes(i)) {
      html += `
        <text x="${x}" y="${y + 7}"
          text-anchor="middle" font-size="23"
          style="pointer-events:none">🐐</text>
      `;
    }
  }

  svg.innerHTML = html;
}

function sriTgClickPoint(index) {
  const s = window.sriTgState;
  if (!s || s.over || s.phase === "computer") return;

  const isZH = document.body.getAttribute("data-language") === "zh";

  if (s.phase === "placing") {
    if (sriTgOccupied(index)) return;

    s.goats.push(index);

    if (s.goats.length >= 5) {
      s.phase = "moving";
    }

    sriTgDrawBoard();
    sriTgTigerTurn();
    return;
  }

  if (s.phase === "moving") {
    if (s.selectedGoat === null) {
      if (s.goats.includes(index)) {
        s.selectedGoat = index;
        sriTgDrawBoard();

        document.getElementById("sriTgStatus").textContent =
          isZH
            ? "现在点击相邻的空位移动山羊。"
            : "Now click an adjacent empty point to move the goat.";
      }
      return;
    }

    if (s.goats.includes(index)) {
      s.selectedGoat = index;
      sriTgDrawBoard();
      return;
    }

    if (
      sriTgAdjacent(s.selectedGoat, index) &&
      !sriTgOccupied(index)
    ) {
      const goatIndex = s.goats.indexOf(s.selectedGoat);
      s.goats[goatIndex] = index;
      s.selectedGoat = null;

      sriTgDrawBoard();
      sriTgTigerTurn();
    } else {
      s.selectedGoat = null;
      sriTgDrawBoard();

      document.getElementById("sriTgStatus").textContent =
        isZH
          ? "只能移动到相邻的空位，请再试一次。"
          : "Move to an adjacent empty point. Try again.";
    }
  }
}

function sriTgGetTigerCaptures() {
  const s = window.sriTgState;
  const captures = [];

  for (const goat of s.goats) {
    const dr = Math.sign(Math.floor(goat / 5) - Math.floor(s.tiger / 5));
    const dc = Math.sign((goat % 5) - (s.tiger % 5));

    if (dr === 0 && dc === 0) continue;

    const tigerR = Math.floor(s.tiger / 5);
    const tigerC = s.tiger % 5;
    const goatR = Math.floor(goat / 5);
    const goatC = goat % 5;

    if (
      Math.abs(goatR - tigerR) > 1 ||
      Math.abs(goatC - tigerC) > 1 ||
      !sriTgAdjacent(s.tiger, goat)
    ) {
      continue;
    }

    const landingR = goatR + dr;
    const landingC = goatC + dc;

    if (
      landingR < 0 || landingR > 4 ||
      landingC < 0 || landingC > 4
    ) {
      continue;
    }

    const landing = landingR * 5 + landingC;

    if (
      !sriTgOccupied(landing) &&
      sriTgAdjacent(goat, landing)
    ) {
      captures.push({
        goat: goat,
        landing: landing
      });
    }
  }

  return captures;
}

function sriTgGetTigerMoves() {
  const s = window.sriTgState;

  return sriTgNeighbours(s.tiger).filter(function(index) {
    return !sriTgOccupied(index);
  });
}

function sriTgTigerTurn() {
  const s = window.sriTgState;
  if (!s || s.over) return;

  s.phase = "computer";

  const isZH = document.body.getAttribute("data-language") === "zh";

  document.getElementById("sriTgStatus").textContent =
    isZH ? "老虎正在行动……" : "The tiger is moving...";

  s.aiTimer = setTimeout(function() {
    if (s.over) return;

    const captures = sriTgGetTigerCaptures();

    if (captures.length > 0) {
      const capture = captures[Math.floor(Math.random() * captures.length)];

      s.tiger = capture.landing;

      sriTgDrawBoard();
      sriTgFinish(false);
      return;
    }

    const moves = sriTgGetTigerMoves();

    if (moves.length > 0) {
      s.tiger = moves[Math.floor(Math.random() * moves.length)];
    }

    s.phase = "moving";

    sriTgDrawBoard();

    document.getElementById("sriTgStatus").textContent =
      s.phase === "placing"
        ? (isZH
            ? "继续放置剩余的山羊。"
            : "Continue placing the remaining goats.")
        : (isZH
            ? "移动山羊，继续躲避老虎！"
            : "Move your goats and keep avoiding the tiger!");

  }, 450);
}

function sriTgStartTimer() {
  const s = window.sriTgState;

  s.timer = setInterval(function() {
    if (s.over) return;

    s.timeLeft--;

    const minutes = Math.floor(s.timeLeft / 60);
    const seconds = s.timeLeft % 60;

    const timer = document.getElementById("sriTgTimer");

    if (timer) {
      timer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
    }

    if (s.timeLeft <= 0) {
      s.timeLeft = 0;
      sriTgFinish(true);
    }
  }, 1000);
}

function sriTgFinish(success) {
  const s = window.sriTgState;
  if (!s || s.over) return;

  s.over = true;

  clearInterval(s.timer);
  clearTimeout(s.aiTimer);

  const isZH = document.body.getAttribute("data-language") === "zh";
  const status = document.getElementById("sriTgStatus");

  if (success) {
    status.innerHTML = `
      <div style="color:#8fe0a0;font-size:20px;font-weight:bold;">
        ${isZH ? "挑战成功！" : "CHALLENGE COMPLETED!"}
      </div>
      <div>
        ${isZH
          ? "恭喜！你成功撑过了2分钟，没有让老虎吃掉任何山羊。"
          : "Congratulations! You survived the full 2 minutes without losing a goat."}
      </div>
    `;

    document.getElementById("sriTgRestart").style.display = "none";
    document.getElementById("sriTgStartChallenge").style.display = "block";

  } else {
    status.innerHTML = `
      <div style="color:#ff8585;font-size:20px;font-weight:bold;">
        ${isZH ? "挑战失败！" : "CHALLENGE FAILED!"}
      </div>
      <div>
        ${isZH
          ? "老虎吃掉了一只山羊。请重新开始，挑战完整的2分钟。"
          : "The tiger captured a goat. Restart and survive the full 2 minutes."}
      </div>
    `;

    document.getElementById("sriTgRestart").style.display = "block";
    document.getElementById("sriTgStartChallenge").style.display = "none";
  }
}

let currentChallengeId = "";


// NORMAL CHALLENGES
const normalChallenges = [
  {
    id: "trishaw-rope",
    en: "Trishaw & Rope",
    zh: "三轮车与跳绳",
    instructions: {
      en: [
        "Take a team photo with the trishaw mural.",
        "Move to the designated area and complete a combined total of 300 skipping rope jumps."
      ],
      zh: [
        "以三轮车壁画为背景，拍摄一张团队照片。",
        "前往指定区域，全队共同完成总计300次跳绳。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will take the required team photo and record the skipping challenge for verification. This challenge involves physical activity. Please participate within your comfort level and stop if you feel unwell.",
      zh: "重要提醒：游戏管理员（GM）将负责拍摄指定团队照片，并录制跳绳挑战过程，以确认队伍完成任务。本挑战涉及体力活动，请量力而为，如感到不适，请停止挑战。"
    }
  },
  {
    id: "growing-up-together",
    en: "Growing Up Together",
    zh: "一起成长",
    instructions: {
      en: [
        "Take one creative team photo with the Brother & Sister on Swing mural."
      ],
      zh: [
        "以 Brother & Sister on Swing 壁画为背景，拍摄一张创意团队照片。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will take the required team photo to verify your team's completion.",
      zh: "重要提醒：游戏管理员（GM）将负责拍摄指定团队照片，以确认队伍完成任务。"
    }
  },
   {
     id: "starting-point-4",
     en: "Fate Unlock (Tan Jetty Starting Point)",
     zh: "命运的开启(姓氏桥起始点)",
     instructions: {
       en: ["Unlock your fate and complete the mystery missions."],
       zh: ["开启你的命运，完成神秘任务。"]
     },
     important: {
       en: "IMPORTANT: All team members must work together to complete the mystery missions.",
       zh: "重要提醒：所有队员必须齐心协力，完成神秘任务。"
     }
   },
  {
    id: "never-ending-ride",
    en: "The Never-Ending Ride",
    zh: "永不结束的骑行",
    instructions: {
      en: [
        "Form a human train with your team.",
        "Take a creative photo that makes your team look like an extension of the Children on a Bicycle mural."
      ],
      zh: [
        "全队排成一列，组成一条人体火车。",
        "拍摄一张创意照片，让队伍看起来像是 Children on a Bicycle 壁画的延伸。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will take the required team photo to verify your team's completion.",
      zh: "重要提醒：游戏管理员（GM）将负责拍摄指定团队照片，以确认队伍完成任务。"
    }
  },

  {
    id: "wheely-funny",
    en: "Wheely Funny!",
    zh: "骑趣十足！",
    instructions: {
      en: [
        "Interact with the Boy on Motorbike mural through a fun and creative team pose."
      ],
      zh: [
        "通过有趣又有创意的团队姿势，与 Boy on Motorbike 壁画进行互动拍照。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will take the required team photo to verify your team's completion.",
      zh: "重要提醒：游戏管理员（GM）将负责拍摄指定团队照片，以确认队伍完成任务。"
    }
  },
  {
    id: "sole-mates",
    en: "Sole Mates",
    zh: "鞋友集合",
    instructions: {
      en: [
        "Take a creative team photo showcasing everyone's shoes."
      ],
      zh: [
        "拍摄一张创意团队照片，展示所有队员的鞋子。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will take the required team photo to verify your team's completion.",
      zh: "重要提醒：游戏管理员（GM）将负责拍摄指定团队照片，以确认队伍完成任务。"
    },
    image: "https://drive.google.com/thumbnail?id=1Y38syR9HryEBGqj_Qnh_Pse4TxtUvvTb&sz=w1000"
  },
  {
    id: "reel-to-real",
    en: "Reel to Real",
    zh: "舞动真实",
    instructions: {
      en: [
        "Find a viral dance video online.",
        "Discuss and choose a dance together with your team.",
        "Work together to recreate the dance movements.",
        "Perform the dance as a team."
      ],
      zh: [
        "在网上寻找一段热门舞蹈视频。",
        "与队友一起讨论并选定一段舞蹈。",
        "全队合作，模仿并练习舞蹈动作。",
        "以团队形式完成舞蹈表演。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will record your team's performance for verification. Your team may choose any viral dance. Be creative and have fun! Please perform within your comfort level and stop if you feel unwell.",
      zh: "重要提醒：游戏管理员（GM）将录制团队表演，以确认任务完成。队伍可以自由选择任何热门舞蹈，发挥创意，尽情享受表演的乐趣！请根据自身身体状况参与，如感到不适，请停止挑战。"
    }
  },
  {
    id: "mingle-around",
    en: "Mingle Around",
    zh: "轮流接龙",
    instructions: {
      en: [
        "Each team member takes turns reading one word from the sculpture.",
        "No discussion is allowed during the challenge.",
        "If anyone makes a mistake, the entire team must start again."
      ],
      zh: [
        "每位队员轮流读出雕塑上的一个单词。",
        "挑战过程中不允许讨论。",
        "如果任何一位队员出错，整队必须重新开始。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will record a video of your team's performance for verification purposes. This recording is part of the official challenge procedure.",
      zh: "重要提醒：游戏管理员（GM）将录制团队挑战过程，作为完成任务的确认依据。此录像属于活动的正式流程。"
    }
  },
  {
    id: "five-foot-way-shuffle",
    en: "The Five-Foot Way Shuffle",
    zh: "五脚基曳步舞挑战",
    instructions: {
      en: [
        "Choose a Shuffle Dance style or routine, such as Melbourne Shuffle or Running Man.",
        "Get your whole team together and perform a synchronized Shuffle Dance routine along the historical five-foot way.",
        "Make sure everyone participates and keeps up with the rhythm!"
      ],
      zh: [
        "选择一种曳步舞风格或舞步，例如 Melbourne Shuffle（墨尔本曳步舞）或 Running Man（原地跑步步法）。",
        "全队一起在历史悠久的五脚基上，完成一段整齐同步的曳步舞表演。",
        "确保每位队员都参与，并跟上音乐节奏！"
      ]
    },
    important: {
      en: "IMPORTANT: Your team may choose its own Shuffle Dance routine. Beginners may perform simplified footwork. The Game Master will record a video of your performance for verification. Please perform within your comfort level and stop if you feel unwell.",
      zh: "重要提醒：队伍可以自由选择曳步舞动作组合。初学者可以使用简化版步法。游戏管理员（GM）将录制表演视频，以确认任务完成。请根据自身身体状况参与，如感到不适，请停止挑战。"
    }
  },
  {
    id: "resting-tiger",
    en: "Tiger's Pounce",
    zh: "猛虎扑跃",
    instructions: {
      en: [
        "All team members must perform 5 synchronized squat jumps, inspired by a tiger's powerful pounce.",
        "Everyone must jump and land together."
      ],
      zh: [
        "全队成员必须模仿老虎强而有力的扑跃动作，同时完成 5 次深蹲跳。",
        "所有队员必须同时起跳、同时落地。"
      ]
    },
    important: {
      en: "IMPORTANT: The Game Master will record a video of your team's 5 synchronized squat jumps for verification purposes. This challenge involves physical activity. Please perform within your comfort level and stop immediately if you feel unwell.",
      zh: "重要提醒：游戏管理员（GM）将录制团队完成5次同步深蹲跳的过程，以确认任务完成。本挑战涉及体力活动，请量力而为，如感到不适，请立即停止。"
    }
  },
  {
    id: "penang-history-gallery",
    en: "Penang History Gallery",
    zh: "槟城历史体验馆",
    type: "interactive-gallery",

    subtitle: {
      en: "DISCOVER THE GALLERY",
      zh: "探索历史体验馆"
    },

    instructions: {
      en: [
        "Complete the Interactive Gallery challenge by dragging the three correct keywords into their matching blanks.",
        "Unlock the museum introduction and read it together as a team at the designated location."
      ],
      zh: [
        "通过拖放游戏，将三个正确的关键词放入对应的空格。",
        "成功解锁博物馆介绍后，与队友在指定地点一起阅读内容。"
      ]
    },

    keywords: [
      { en: "INTERACTIVE GALLERY", zh: "互动式博物馆" },
      { en: "CULTURAL HERITAGE", zh: "文化遗产" },
      { en: "INTANGIBLE", zh: "非物质" }
    ],

    important: {
      en: "IMPORTANT: All three keywords must be placed correctly to unlock the museum introduction. The Game Master will record a video as proof that the team has successfully completed the challenge.",
      zh: "重要提醒：三个关键词必须全部放置正确，才能解锁博物馆介绍。游戏管理员（GM）将录制视频，作为队伍成功完成挑战的证明。"
    }
  },
  {
    id: "memory-relay",
    en: "The Memory Relay",
    zh: "记忆接力挑战",
    type: "memory-relay",

    instructions: {
      en: [
        "The first player must read the secret message displayed on the Traveloop App within the given time.",
        "After reading, the first player must verbally pass the message to the second player. The message must then be passed down the line until it reaches the sixth player.",
        "The sixth player must recall and retell as much of the original message as possible to the Game Master."
      ],
      zh: [
        "第一位队员必须在指定时间内，阅读 Traveloop App 上显示的秘密讯息。",
        "阅读结束后，第一位队员必须将讯息口头传达给第二位队员，再依序传递，直到第六位队员。",
        "最后一位队员必须尽可能完整地向游戏管理员（GM）复述所记得的内容。"
      ]
    },

    memoryRelay: {
      readingTime: 90,
      scrollDirection: "up",

      passage: {
        en: `Ahmad, Selva and Ah Chong went to Kopitiam to celebrate Selva's birthday.

They ordered 1 Kopi Ice with less ice, 2 Teh Tarik Hot and 5 cups of Air Bandung.

Because Ah Chong was very hungry, they also ordered 1 Pasembur without cucumber, 3 Roti Telur with Fish Curry and 2 bowls of Assam Laksa, less spicy.

While eating, they discussed taking the Tram to Penang Hill or visiting Komtar.

Ahmad suggested going to Batu Ferringhi for the Fire Show at night.

Finally, they decided to visit Spice Garden.`,

        zh: `Ahmad、Selva 和 Ah Chong 一起去 Kopitiam 庆祝 Selva 的生日。

他们点了 1 杯少冰的咖啡冰、2 杯茶热，以及 5 杯红糖水。

因为 Ah Chong 很饿，他们还点了 1 份不要黄瓜的 Pasembur、3 份 Roti Telur 配咖喱鱼，以及 2 碗少辣的叻沙。

吃东西的时候，他们讨论了搭缆车上升旗山，还是去光大。

Ahmad 提议晚上去峇都丁宜看火焰表演。

最后，他们决定去香料园。`
      }
    },

    important: {
      en: "IMPORTANT: Only the first player is allowed to view the original message. The Game Master will compare the sixth player's retelling with the original message to determine the team's score.",
      zh: "重要提醒：只有第一位队员可以查看原始讯息。游戏管理员（GM）将根据第六位队员的复述内容与原始讯息进行核对，并评定队伍成绩。"
    }
  },
  {
     id: "right-place-right-time",
     en: "Right Place, Right Time",
     zh: "天时地利",
     instructions: {
       en: [
         "Capture three different types of transport in one single photo at the same time."
       ],
       zh: [
         "在同一时间、同一张照片中捕捉三种不同类型的交通工具。"
       ]
     },
     important: {
       en: "IMPORTANT: All three types of transport must appear in the same photo. Always be aware of your surroundings and put safety first.",
       zh: "重要提醒：三种不同类型的交通工具必须同时出现在同一张照片中。请时刻留意周围环境，并以人身安全为先。"
     }
   },
   {
     id: "trick-the-eye",
     en: "Trick the Eye!",
     zh: "视觉错觉",
     instructions: {
       en: [
         "Use creative perspectives and camera angles to create an amusing optical illusion with the sculpture."
       ],
       zh: [
         "利用创意视角与拍摄角度，与雕塑创造有趣的视觉错觉照片。"
       ]
     },
     important: {
       en: "IMPORTANT: The Game Master's (GM) decision is final. Always be aware of your surroundings and put safety first when taking photos.",
       zh: "重要提醒：最终评判结果以游戏管理员（GM）的决定为准。拍摄时请时刻留意周围环境，并以人身安全为先。"
     },
     image: "https://drive.google.com/thumbnail?id=1w0PW9ORuHkM95jTCAUXJwWrdh00UoL21&sz=w1000"
   },
   {
     id: "mystery-describer",
     en: "Mystery Describer",
     zh: "神秘物品猜猜看",
     instructions: {
       en: [
         "Choose ONE team member with strong communication skills to be the Describer.",
         "The Describer clicks the button to reveal a mystery item. Only the Describer is allowed to see the item.",
         "The Describer must describe the item using words only. Do NOT reveal or mention its actual name.",
         "The other team members must work together to guess the correct answer.",
         "If the team cannot guess the answer, the Describer may click SKIP to reveal another mystery item.",
         "Continue until the team correctly guesses 6 mystery items to complete the challenge.",
         "Previously revealed or correctly guessed items cannot be repeated."
       ],
       zh: [
         "团队选出一位表达能力较强的队员担任描述者。",
         "描述者点击按钮显示神秘物品，只有描述者可以看到题目。",
         "描述者只能通过语言描述物品，不得透露或说出物品的真实名称。",
         "其余队员必须互相合作，猜出正确答案。",
         "如果团队无法猜出答案，描述者可以点击 SKIP，显示另一道神秘题目。",
         "继续挑战，直到团队成功猜对 6 个神秘物品，即可通关。",
         "已经显示过或成功猜出的物品不得重复出现。"
       ]
     },
     important: {
       en: "IMPORTANT: Only the Describer may view the mystery item. The Describer must not say, spell out, or directly reveal its actual name. The team must correctly guess 6 different items to complete the challenge.",
       zh: "重要提醒：只有描述者可以查看神秘物品。描述者不得说出、拼读或直接透露物品的真实名称。团队必须成功猜出 6 个不同的物品才能通关。"
     }
   },
   {
     id: "chicken-showdown",
     en: "The Chicken Showdown",
     zh: "小鸡大对决",
     instructions: {
       en: [
         "All team members must participate in this challenge.",
         "Choose ONE of the two dance videos.",
         "Watch the selected video and get ready to perform.",
         "All team members must perform the selected dance together while the GM records the performance."
       ],
       zh: [
         "全体队员必须参与这项挑战。",
         "从两支舞蹈视频中选择其中一支。",
         "观看所选视频，并准备开始表演。",
         "全体队员必须一起完成所选舞蹈，GM 将负责录制过程。"
       ]
     },
     videos: {
       1: "https://www.dropbox.com/scl/fi/k1by0nrhvi4ib3xnq52x2/copy_B82D0B4D-C19E-4020-A60F-89ECC6AD7A83.mov?rlkey=j3a7hx0zpgakeveb8vprkmtf3&st=sau5vr5f&raw=1",
       2: "https://www.dropbox.com/scl/fi/qa7a533gt7pzbhoq6cpl7/WhatsApp-Video-2026-11-03-at-11.41.00-AM-1.mp4?rlkey=cmbjzl05v8ee1xdgbcf5yea44&st=wqt45cte&raw=1"
     },
     important: {
       en: "IMPORTANT: All team members must participate. The GM will record your performance as proof of completion.",
       zh: "重要提醒：全体队员必须参与。GM 将录制你们的表演，作为完成挑战的记录。"
     }
   },
   {
     id: "human-pyramid",
     en: "Human Pyramid",
     zh: "人体金字塔",
     instructions: {
       en: [
         "Gather beside the \"I Love Penang\" logo.",
         "Work together to create a human pyramid.",
         "Make sure everyone is safely positioned before taking the team photo."
       ],
       zh: [
         "全体队员集合在 \"I Love Penang\" 标志旁。",
         "互相配合，摆出人体金字塔造型。",
         "拍摄团队照片前，确保每个人都处于安全的位置。"
       ]
     },
     important: {
       en: "IMPORTANT: Only attempt positions that can be performed safely. Follow the GM's instructions. The GM will take a team photo as proof of completion.",
       zh: "重要提醒：只尝试安全可行的姿势，并遵从 GM 的指示。GM 将拍摄团队照片，作为完成挑战的记录。"
     },
     image: "https://drive.google.com/thumbnail?id=1UlVh0_Ti5vCKqcSgvKsLNSXIzHrfYhI3&sz=w1000"
   },
   {
     id: "living-statue",
     en: "Living Statue",
     zh: "活雕像",
     instructions: {
       en: [
         "Choose ONE post or pose that your team wants to recreate.",
         "Work together to imitate the selected pose as closely as possible.",
         "Once everyone is ready, hold the pose completely still for 10 seconds.",
         "The GM will record your performance. If everyone stays still for the full 10 seconds, the challenge is complete!"
       ],
       zh: [
         "全队自行选择一个想要模仿的 Post 或姿势。",
         "全体队员一起模仿所选姿势，尽可能还原造型。",
         "准备就绪后，全体队员必须保持姿势，完全静止 10 秒。",
         "GM 将负责录像。只要全体队员成功保持静止 10 秒，即挑战成功！"
       ]
     },
     important: {
       en: "IMPORTANT: The GM will record your performance as proof of completion.",
       zh: "重要提醒：GM 将录制你们的表现，作为完成挑战的记录。"
     },
     image: "https://drive.google.com/thumbnail?id=1g3H_7uPdpWXCLNiWayfV2AfHEmuo1HAG&sz=w1000"
   },
   {
     id: "tiptoe-terror",
     en: "Tiptoe Terror: Balance Battle!",
     zh: "踮脚恐惧：平衡大作战！",
     instructions: {
       en: [
         "Each team member must stand on the acupressure mat on one leg.",
         "Pass the ring to the next team member without stepping off the mat.",
         "You may hold hands with each other to help maintain balance.",
         "Once the next person receives the ring, the previous person may step off and help the next player.",
         "If the ring drops, the person passing it must repeat the handover. Continue until the ring reaches the last team member."
       ],
       zh: [
         "每位队员必须单脚站在足底按摩垫上。",
         "保持单脚站立，将圆环传递给下一位队员。",
         "你们可以互相牵手，以帮助彼此保持平衡。",
         "当下一位队员成功接到圆环后，上一位队员便可以离开垫子，并协助下一位队员。",
         "如果圆环掉落，传递者必须重新完成交接。继续进行，直到圆环传到最后一位队员。"
       ]
     },
     important: {
       en: "IMPORTANT: Maintain your balance and only attempt what feels safe and comfortable. Stop immediately if you feel unwell.",
       zh: "重要提醒：请保持平衡，只进行安全且自己能够承受的动作。如感到不适，请立即停止。"
     }
   },
   {
     id: "dizzy-and-dazzle",
     en: "Dizzy & Dazzle!",
     zh: "晕头转向走秀！",
     instructions: {
       en: [
         "Divide all team members into 2 groups.",
         "Each group takes turns spinning 10 times at the Turning Wheel.",
         "After spinning, regain your balance and get ready for the catwalk.",
         "Each group must perform a model-style catwalk while the GM records the performance.",
         "Once both groups have completed the catwalk, all team members must strike a final model pose together."
       ],
       zh: [
         "将全体队员分成两组。",
         "每组轮流在 Turning Wheel 旋转 10 圈。",
         "旋转结束后，努力恢复平衡，准备开始走台步。",
         "每组都必须进行模特走秀，由 GM 负责录制。",
         "两组都完成走台步后，全体队员必须一起摆出最后的合体姿势。"
       ]
     },
     important: {
       en: "IMPORTANT: If you feel dizzy or uncomfortable, stop immediately and inform the GM. The GM will record both groups and the final team pose.",
       zh: "重要提醒：如果感到头晕或不适，请立即停止并通知 GM。GM 将录制两组的走秀过程及最后的团队合照。"
     }
     },
     {
       id: "ghost-museum-funny-pose",
       en: "Ghost Museum Funny Action Pose",
       zh: "鬼屋搞笑动作合照",
   
       adVideo: "https://www.dropbox.com/scl/fi/lc6vrahdju3s4wc48ds10/f7e7f967-711d-4914-88e2-f17b0acb9acf.mov?rlkey=w4lkk4dzu4437flcfq5r47wvy&st=97g66tsh&raw=1",
         
       // PHOTO FRAMES
       landscapeFrame: "./images/ghost-landscape.png",
       portraitFrame: "./images/ghost-portrait.png",
   
       instructions: {
         en: [
           "All team members must gather at the designated location and prepare to strike their most dramatic and over-the-top pose.",
           "Everyone must appear in the photo.",
           "The more creative and ridiculous your pose, the better!",
           "Post your photo on social media with #GeorgetownUrbanSprint #GhostMuseum and tag @traveloopmy and @ghostmuseumpenang."
         ],
         zh: [
           "全体队员在指定地点一起集合，准备摆出最夸张、最戏剧化的姿势。",
           "所有队员都必须出现在照片中。",
           "姿势越有创意、越搞笑、越夸张越好！",
           "将照片发布到社交媒体，并加入指定 #GeorgetownUrbanSprint #GhostMuseum and tag @traveloopmy and @ghostmuseumpenang。"
          ]
        },
   
        important: {
          en: "IMPORTANT: The GM will take a team photo as proof of completion. Everyone must appear in the photo.",
          zh: "重要提醒：GM 将拍摄团队合照，作为完成任务的证明。"
        }
      },
      {
        id: "starting-point-1",
        en: "Fate Unlock (Lyf Hotel Starting Point)",
        zh: "命运的开启(Lyf酒店起始点)",
        instructions: {
          en: ["Unlock your fate and complete the mystery missions."],
          zh: ["开启你的命运，完成神秘任务。"]
        },
        important: {
          en: "IMPORTANT: All team members must work together to complete the mystery missions.",
          zh: "重要提醒：所有队员必须齐心协力，完成神秘任务。"
        }
      },
      {
        id: "painful-balance",
        en: "Painful Balance",
        zh: "痛苦平衡",
      
        instructions: {
          en: [
            "The whole team participates and is divided into two groups. Each group is positioned at either the start or the end of a path made of acupressure mats.",
            "Players must stand on the acupressure mats while balancing a ping-pong ball on a spoon held in their hand.",
            "They must advance along the line of acupressure mats without committing any fouls, such as dropping the ball.",
            "The remaining team members are responsible for moving and adjusting the acupressure mats to extend the path for the player in motion.",
            "The final player must successfully maneuver the ping-pong ball into a paper cup."
          ],
      
          zh: [
            "全队参与并分为两组。两组分别位于指压垫路径的起点和末端。",
            "参与者需站在指压垫上，手持汤匙，并保持乒乓球在汤匙上不掉落。",
            "参与者必须沿着指压垫铺成的路径向前移动，过程中不得犯规，例如让乒乓球掉落。",
            "其余队员负责移动和调整指压垫，为正在挑战的队员延伸前进路线。",
            "最后一位参与者必须成功将乒乓球送入指定的纸杯中。"
          ]
     },
   
     important: {
       en: "IMPORTANT: If you feel uncomfortable or experience any discomfort, please discuss with your teammates whether you wish to withdraw from the challenge. Our Game Master (GM) will record the entire activity, including both groups' performances and the final group pose, as proof of completion.",
   
       zh: "重要提醒：如果您在挑战过程中感到不适，请与队友商量是否退出挑战。游戏工作人员（GM）将全程录像，记录两组的挑战过程及最终团队合照，作为完成挑战的证明。"
     }
   },
   {
     id: "burpee-blitz",
     en: "Burpee Blitz",
     zh: "波比跳闪电战",
   
     instructions: {
       en: [
         "The whole team must complete a total of 120 burpees. Stronger players can perform extra burpees to help cover for their teammates."
       ],
   
       zh: [
         "全队必须共同完成120次波比跳（Burpees）。体力较好的队员可以多做一些，帮助队友补足次数。"
       ]
     },
   
     important: {
       en: "IMPORTANT: The Game Master's decision is final.",
       zh: "重要提醒：游戏管理员（Game Master）的决定为最终决定。"
     }
   },
   {
     id: "goal",
     en: "GOAL!",
     zh: "一球入篮",
   
     instructions: {
       en: [
         "All team members must take turns kicking the ball.",
         "Work together to score 6 successful goals within 5 minutes.",
         "The challenge is completed once the team scores 6 goals OR when the 5-minute countdown ends, whichever comes first."
       ],
   
       zh: [
         "全队队员必须轮流踢球。",
         "全队齐心协力，在5分钟内累计成功将球踢进指定的篮子6次。",
         "只要累计成功进球6次，或5分钟倒计时结束，即视为挑战通关，以先达到的条件为准。"
       ]
     },
   
     important: {
       en: "Every team member must participate. Players may retry as many times as needed. There is no penalty if the team fails to score 6 goals before time runs out.",
       zh: "每位队员都必须参与，可以不限次数重复尝试。如果5分钟内无法累计进球6次，也不会受到处罚，倒计时结束后自动通关。"
     }
   },
   {
     id: "bear-spider",
     en: "Bear & Spider",
     zh: "熊蛛挑战",
   
     instructions: {
       en: [
         "The agility ladder is suspended horizontally between two supports, creating a series of open squares.",
         "All team members start on the left side of the ladder.",
         "Each player must pass both hands and feet through the ladder squares to reach the opposite side, while keeping their body on the starting side of the ladder.",
         "Players must not touch any part of the ladder, including the ropes, sides or horizontal rungs.",
         "The challenge is completed when all team members successfully reach the right side."
       ],
   
       zh: [
         "敏捷梯水平悬挂在两个支撑物之间，形成一排空格。",
         "全队队员从梯子的左侧出发。",
         "每位队员必须将双手和双脚穿过梯子的空格，伸到另一侧，身体则保持在梯子原本的一侧。",
         "过程中不得触碰梯子的任何部分，包括绳子、边框及横向梯杆。",
         "当全队队员全部成功抵达右侧，即完成挑战。"
       ]
     },
   
     important: {
       en: "IMPORTANT: Any contact with the agility ladder counts as a fault. The Game Master's decision is final.",
       zh: "重要提醒：任何身体部位触碰敏捷梯均算违规。游戏管理员（Game Master）的决定为最终决定。"
     },
      image: "https://drive.google.com/thumbnail?id=13REpopzkN1CHGj4fy1Irfb7w_osMQnZj&sz=w1000"
   },
   {
     id: "many-people-fewer-legs",
     en: "Many People, Fewer Legs",
     zh: "多人少足",
   
     instructions: {
       en: [
         "The whole team must stand in a line. Use cloth strips to tie adjacent players' legs together.",
         "Work together to walk along the designated route and reach the finish line."
       ],
   
       zh: [
         "全队排成一列，使用布条将相邻队员的脚绑在一起。",
         "全队必须互相配合，沿着指定路线走到终点。"
       ]
     },
   
     important: {
       en: "IMPORTANT: The Game Master's decision is final.",
       zh: "重要提醒：游戏管理员（Game Master）的决定为最终决定。"
     }
   },
      {
        id: "starting-point-2",
        en: "Fate Unlock (Fort Cornwallis Starting Point)",
        zh: "命运的开启(康华利斯堡起始点)",
        instructions: {
          en: ["Unlock your fate and complete the mystery missions."],
          zh: ["开启你的命运，完成神秘任务。"]
        },
        important: {
          en: "IMPORTANT: All team members must work together to complete the mystery missions.",
          zh: "重要提醒：所有队员必须齐心协力，完成神秘任务。"
        }        
      },
      {
        id: "where-did-the-fish-go",
        en: "Where Did the Fish Go?",
        zh: "鱼儿去哪儿了？",
      
        instructions: {
          en: [
            "Study the Cow & Fish sculpture and observe your surroundings.",
            "Decode the hidden numerical message using the clue provided.",
            "Enter the complete decoded sentence to unlock the historical secret behind this location."
          ],
          zh: [
            "仔细观察 Cow & Fish 雕塑及周围环境。",
            "根据提示破解数字密码。",
            "输入完整的解密句子，揭开这个地点背后的历史秘密。"
          ]
        },
      
         important: {
           en: "IMPORTANT: You must enter the correct decoded sentence to unlock the historical secret and complete the challenge.",
           zh: "重要提醒：必须输入正确的解密句子，才能揭开这里的历史秘密并完成挑战。"
         },
         image: "https://drive.google.com/thumbnail?id=16PLMEhLHmC_0ILslBb85FI-nuXM4LrO0&sz=w1000"
      },
      {
        id: "nyonya-refreshment",
        en: "Nyonya Refreshment",
        zh: "娘惹清凉饮品",
        instructions: {
          en: [
            "Purchase at least 1 Lemon Grass Drink from Sifu Nyonya Cuisine.",
            "Every team member must taste the drink.",
            "Take a group photo with all team members together in front of the Sifu Nyonya Cuisine signboard as proof of completion.",
            "After completing the refreshment task, proceed to the jigsaw puzzle challenge.",
            "All team members must work together to complete the 60-piece puzzle using one mobile phone."
          ],
          zh: [
            "至少向惜福娘惹私房菜购买一杯柠檬草饮料。",
            "每位队员都必须品尝饮料。",
            "全体队员必须在惜福娘惹私房菜招牌前合照，作为任务完成证明。",
            "完成饮品任务后，进入拼图挑战。",
            "全队队员必须围绕同一部手机，共同完成 60 片拼图。"
          ]
        },
        important: {
          en: "IMPORTANT: Please assess the crowd and waiting time before proceeding. If the venue is too crowded or the waiting time is too long, your team may skip this station and continue with other challenges.",
          zh: "重要提醒：请先评估店铺人潮及等待时间。如果店铺过于拥挤或等待时间过长，队伍可以跳过此站，继续其他挑战。"
        },
        image: "https://drive.google.com/thumbnail?id=1SBxIn1W8pBkJtp03YMceOv5Z-HU9S0Ln&sz=w1000"
      },
      {
        id: "amah-spot-the-odd-ones",
        en: "Spot the Odd Ones!",
        zh: "找出格格不入的物品！",
        instructions: {
          en: [
            "Look carefully at the kitchen scene.",
            "Work together with your team to find all 6 objects that look out of place.",
            "You have 60 seconds to complete the challenge.",
            "Be careful! Every incorrect tap will deduct 5 seconds from your remaining time."
          ],
          zh: [
            "仔细观察厨房场景。",
            "与全队队员一起找出画面中6件格格不入的物品。",
            "你们有60秒完成挑战。",
            "小心！每点错一件物品，剩余时间将扣除5秒。"
          ]
        },
        important: {
          en: "IMPORTANT: All team members may discuss and work together. The challenge is completed only when all 6 objects are correctly identified.",
          zh: "重要提醒：所有队员都可以讨论并共同寻找答案。必须正确找出全部6件物品，才算完成挑战。"
        }
      },
      {
         id: "the-halab-mystery",
         en: "The Halab Mystery",
         zh: "Halab之谜",
      
         instructions: {
           en: [
             "Take a group picture with the Halab logo outside.",
             "Study the Bonus Clue and decipher the coded message in Question 1."
           ],
           zh: [
             "在店外与 Halab Logo 拍摄团队合照。",
             "仔细观察额外线索（Bonus Clue），破解第1题的隐藏密码。"
           ]
         },
   
         important: {
           en: "IMPORTANT: Enter the correct answer to complete this challenge. You may return to the Challenge List at any time.",
           zh: "重要提醒：输入正确答案即可完成挑战。你可以随时返回挑战列表。"
         }
      },
      {
     id: "dont-blink",
     en: "Don't Blink!",
     zh: "别眨眼！",
     instructions: {
       en: [
         "Watch the green ball carefully. You have only 3 seconds to memorize its position.",
         "The green ball will turn red, and all 10 balls will move and bounce around for 10 seconds.",
         "When they stop, select the ball that was originally green."
       ],
       zh: [
         "仔细观察绿色圆球，你只有3秒钟记住它的位置。",
         "绿色圆球将变成红色，全部10个圆球会移动并互相碰撞，持续10秒。",
         "当所有圆球停止后，选出原本的绿色圆球。"
       ]
     },
     important: {
       en: "IMPORTANT: Watch carefully! Once the game starts, all balls will look exactly the same.",
       zh: "重要提醒：请仔细观察！游戏开始后，所有圆球都会变成相同的颜色。"
     }
   },
   {
     id: "color-panic",
     en: "Color Panic!",
     zh: "颜色危机！",
     instructions: {
       en: [
         "Look at the color shown in the box.",
         "Choose the option that contains the matching COLOR WORD.",
         "Ignore the background and the font color. They are distractions!"
       ],
       zh: [
         "仔细观察题目显示的颜色方块。",
         "选择写着正确颜色名称的选项。",
         "不要被背景颜色和字体颜色误导！"
       ]
     },
     important: {
       en: "IMPORTANT: Choose the correct color word, NOT the background or font color!",
       zh: "重要提醒：根据文字所代表的颜色作答，不要被背景颜色或字体颜色误导！"
     }
   },
   {
     id: "operation-disarm",
     en: "OPERATION: Disarm",
     zh: "拆弹行动",
     instructions: {
       en: [
         "Work together as a team to solve the six-colour logic puzzle.",
         "Study all the clues and arrange the six colours in the correct sequence.",
         "You have 120 seconds to disarm the bomb."
       ],
       zh: [
         "全队合作，破解六种颜色的逻辑谜题。",
         "仔细阅读所有线索，并将六种颜色排列成正确顺序。",
         "你们有120秒的时间完成拆弹任务。"
       ]
     },
     important: {
       en: "IMPORTANT: All team members may discuss the clues together. Only one team member needs to submit the final colour sequence. Incorrect answers can be retried, but the logic puzzle will remain the same until the timer runs out.",
       zh: "重要提醒：所有队员可以一起讨论线索，只需一名队员提交最终颜色顺序。答错后可以重新尝试，但在倒数结束前，逻辑谜题不会改变。"
     }
   },
   {
     id: "starting-point-3",
     en: "Fate Unlock (MOTAC Starting Point)",
     zh: "命运的开启(马来西亚旅游、艺术及文化部起始点)",
     instructions: {
       en: ["Unlock your fate and complete the mystery missions."],
       zh: ["开启你的命运，完成神秘任务。"]
     },
     important: {
       en: "IMPORTANT: All team members must work together to complete the mystery missions.",
       zh: "重要提醒：所有队员必须齐心协力，完成神秘任务。"
     }
  },
  {
    id: "animal-sound-challenge",
    en: "Animal Sound Challenge",
    zh: "动物声音大挑战",
    instructions: {
      en: [
        "Select one team member to be the Sound Performer.",
        "The Sound Performer will randomly draw an animal and imitate its sound.",
        "The rest of the team must work together to guess the animal.",
        "Only animal sounds are allowed. Gestures, body movements, speaking and verbal hints are strictly prohibited.",
        "Your team may skip an animal and draw the next one. Skipped animals will not appear again.",
        "Each correct answer earns 1 point.",
        "Correctly identify 8 animals to complete the challenge."
      ],
      zh: [
        "选出一名队员担任声音模仿者。",
        "声音模仿者将随机抽取一种动物，并模仿该动物的声音。",
        "其他队员必须一起合作，猜出正确的动物。",
        "只能模仿动物声音，严禁使用手势、身体动作、说话或口头提示。",
        "队伍可以选择跳过当前动物，继续抽取下一种。跳过的动物不会再次出现。",
        "每答对一种动物，即可获得 1 分。",
        "成功答对 8 种动物即可完成挑战。"
      ]
    },
    important: {
      en: "IMPORTANT: Only the Sound Performer may view the animal name. Keep the answer hidden from the rest of the team.",
      zh: "重要提醒：只有声音模仿者可以查看动物名称，必须确保其他队员看不到答案。"
    }
   },
   {
       id: "improv-theatre",
       en: "Improv Theatre",
       zh: "即兴话剧",
   
       instructions: {
           en: [
               "Choose your team size to receive your assigned theatre script.",
               "Each player will receive a character, dialogue and a randomly assigned expression method.",
               "You must follow your assigned expression method throughout the ENTIRE performance:",
               "HAPPY MODE: You must keep smiling and act happily throughout the entire performance.",
               "COLD MODE: You must maintain a cool, cold and emotionless attitude throughout the entire performance.",
               "BODY MODE: No speaking allowed! You must communicate entirely through body language, gestures and physical movements.",
               "CRYING MODE: You must act as if you are crying throughout the entire performance, including speaking with a crying voice.",
               "MOUTH ONLY: Keep your entire body completely still. You may only move your mouth to deliver your dialogue. No gestures, head movements or other body movements.",
               "Players may exchange their assigned expression methods with another player only if both players agree.",
               "Perform your dialogue one player at a time and follow the on-screen turn order.",
               "Inform the Game Master (GM) before starting. The GM will record your performance."
           ],
   
           zh: [
               "选择参与人数，系统将自动分配对应的话剧剧本。",
               "每位玩家将获得一个角色、对应对白，以及随机分配的表达方式。",
               "每位玩家必须在整场表演过程中，始终遵守自己抽到的表达方式：",
               "HAPPY MODE（开心模式）：全程必须保持笑容，并以开心、兴奋的方式演绎。",
               "COLD MODE（高冷模式）：全程必须保持高冷、冷漠、面无表情的状态演绎。",
               "BODY MODE（肢体模式）：全程禁止说话，只能通过肢体语言、手势和身体动作表达。",
               "CRYING MODE（哭泣模式）：全程必须保持哭泣状态，并以哭腔演绎所有对白。",
               "MOUTH ONLY（嘴巴模式）：全身必须保持完全静止，只能通过嘴巴说话。禁止手势、头部动作及任何其他身体动作。",
               "玩家可以与其他玩家协商交换表达方式，但双方必须同意。",
               "按照屏幕显示的顺序，逐位玩家轮流演绎自己的对白。",
               "开始前必须通知 GM，由 GM 负责录制整个表演过程。"
           ]
       },
   
       important: {
           en: "IMPORTANT: Your assigned expression method must be maintained throughout the ENTIRE performance, not just when delivering your dialogue. No exceptions! Inform the GM before starting the recording.",
           zh: "重要提醒：抽到的表达方式必须贯穿整场表演，而不只是说对白时才执行。整场演出都必须遵守，不得中途违反！开始前必须先通知 GM 确认录影安排。"
       }
   },
];

// INITIAL SETTINGS
setLanguage("en");
showPage("home-page");

// RENDER NORMAL CHALLENGES
function renderChallenges() {
  const list = document.getElementById("challenge-list");
  const lang = document.body.dataset.language || "en";

  if (!list) return;

  list.innerHTML = normalChallenges.map(function(challenge, index) {
    return `
      <button type="button" class="challenge-card"
        data-challenge="${challenge.id}">
        <span class="challenge-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="challenge-name">${challenge[lang]}</span>
      </button>
    `;
  }).join("");

  list.querySelectorAll(".challenge-card").forEach(function(button) {
    button.addEventListener("click", function() {
      const challengeId = button.getAttribute("data-challenge");
      openChallenge(challengeId);
    });
  });
}


// INITIAL RENDER


// OPEN CHALLENGE
function openChallenge(id) {
  const challenge = normalChallenges.find(function(item) {
    return item.id === id;
  });

  if (!challenge) return;

  currentChallengeId = id;
   
   // THE HALAB MYSTERY: START GAME
   if (id === "the-halab-mystery") {
     const gameContainer = document.getElementById("challenge-game-container");
   
     if (!gameContainer) return;
   
     pages.forEach(function(page) {
       page.style.display = "none";
     });
   
     const detailPage = document.getElementById("challenge-detail-page");
   
     if (detailPage) {
       detailPage.style.display = "block";
     }
   
     gameContainer.innerHTML = "";
   
     startHalabMystery();
     return;
   }
   
  // CHECK WHETHER THIS IS A STARTING POINT
   const isStartingPoint =
     id === "starting-point-1" ||
     id === "starting-point-2" ||
     id === "starting-point-3" ||
     id === "starting-point-4";

  // GALLERY: START OPENING FIRST
  if (id === "penang-history-gallery") {
    const gameContainer = document.getElementById("challenge-game-container");

    if (!gameContainer) return;

    pages.forEach(function(page) {
      page.style.display = "none";
    });

    const detailPage = document.getElementById("challenge-detail-page");

    if (detailPage) {
      detailPage.style.display = "block";
    }

    document.getElementById("challenge-detail-title").textContent = "";
    document.getElementById("challenge-detail-content").innerHTML = "";

    document.querySelector("#challenge-detail-page .page-heading").style.display = "none";
    document.getElementById("challenge-detail-content").style.display = "none";

    gameContainer.innerHTML = "";

    startGalleryOpening();
    return;
  }

  // NYONYA REFRESHMENT: SHOW INSTRUCTIONS FIRST
  if (id === "nyonya-refreshment") {
    const gameContainer = document.getElementById("challenge-game-container");
    if (!gameContainer) return;

    pages.forEach(function(page) {
      page.style.display = "none";
    });

    const detailPage = document.getElementById("challenge-detail-page");
    if (detailPage) detailPage.style.display = "block";

    gameContainer.innerHTML = "";
    showNyonyaRefreshmentInstructions();
    return;
  }
   
   // MEMORY RELAY: SHOW INSTRUCTIONS FIRST
   if (id === "memory-relay") {
     const gameContainer = document.getElementById("challenge-game-container");
   
     if (!gameContainer) return;
   
     pages.forEach(function(page) {
       page.style.display = "none";
     });
   
     const detailPage = document.getElementById("challenge-detail-page");
   
     if (detailPage) {
       detailPage.style.display = "block";
     }
   
     gameContainer.innerHTML = "";
   
     showMemoryRelayInstructions();
     return;
   }

  // MYSTERY DESCRIBER: SHOW INSTRUCTIONS FIRST
  if (id === "mystery-describer") {
    const gameContainer = document.getElementById("challenge-game-container");

    if (!gameContainer) return;
   
    gameContainer.innerHTML = "";

    pages.forEach(function(page) {
      page.style.display = "none";
    });

    const detailPage = document.getElementById("challenge-detail-page");

    if (detailPage) {
      detailPage.style.display = "block";
    }

    gameContainer.innerHTML = "";

    showMysteryDescriberInstructions();
    return;
  }


  // ANIMAL SOUND CHALLENGE: SHOW INSTRUCTIONS FIRST
  if (id === "animal-sound-challenge") {
    const gameContainer = document.getElementById("challenge-game-container");
    if (!gameContainer) return;

    pages.forEach(function(page) {
      page.style.display = "none";
    });

    const detailPage = document.getElementById("challenge-detail-page");
    if (detailPage) detailPage.style.display = "block";

    gameContainer.innerHTML = "";
    showAnimalSoundInstructions();
    return;
  }
   
  // NORMAL CHALLENGES
  document.querySelector("#challenge-detail-page .page-heading").style.display = "";
  document.getElementById("challenge-detail-title").style.display = "";
  document.getElementById("challenge-detail-content").style.display = "";

  const lang = document.body.dataset.language || "en";

  document.getElementById("challenge-detail-title").textContent = challenge[lang];

  const content = document.getElementById("challenge-detail-content");

  content.innerHTML = `
    <h3>${lang === "en" ? "INSTRUCTIONS" : "游戏说明"}</h3>
      <ol style="list-style:none; padding-left:0;">
        ${challenge.instructions[lang].map(function(item, index) {
          return `<li style="margin-bottom:18px;">${index + 1}. ${item}</li>`;
        }).join("")}
      </ol>

   ${challenge.image && challenge.id !== "where-did-the-fish-go" ? `
     <img
       src="${challenge.image}"
       alt="${challenge.en}"
       style="width:100%; max-width:600px; border-radius:12px; margin:15px auto; display:block;"
     >
   ` : ""}


    ${challenge.videos ? `
      <h3>${lang === "en" ? "CHOOSE YOUR DANCE" : "选择你的舞蹈"}</h3>
   
      <div style="margin:20px auto; max-width:600px;">
        <h4>${lang === "en" ? "DANCE 1" : "舞蹈一"}</h4>
        <video
          controls
          playsinline
          preload="metadata"
          style="width:100%; border-radius:12px; display:block;"
        >
          <source src="${challenge.videos[1]}" type="video/quicktime">
          Your browser does not support video playback.
        </video>
      </div>
   
      <div style="margin:20px auto; max-width:600px;">
        <h4>${lang === "en" ? "DANCE 2" : "舞蹈二"}</h4>
        <video
          controls
          playsinline
          preload="metadata"
          style="width:100%; border-radius:12px; display:block;"
        >
          <source src="${challenge.videos[2]}" type="video/mp4">
          Your browser does not support video playback.
        </video>
      </div>
    ` : ""}

    <p>${challenge.important[lang]}</p>
  `;

  showPage("challenge-detail-page");

  const gameContainer = document.getElementById("challenge-game-container");

if (gameContainer) {
    gameContainer.innerHTML = "";
}

// COW & FISH: START MYSTERY GAME
if (id === "where-did-the-fish-go") {
    startCowFishMystery();
}

// GHOST MUSEUM
if (id === "ghost-museum-funny-pose") {
    startGhostMuseumAd();
}

// FATE UNLOCKED
if (isStartingPoint) {
    startStartingPointGame();
}

// AMAH
if (id === "amah-spot-the-odd-ones") {
    startAmahSpotTheOddOnes();
}

// DON'T BLINK
if (id === "dont-blink") {
    startDontBlinkGame();
}

// COLOR PANIC
if (id === "color-panic") {
    startColorPanicGame();
}

// OPERATION: DISARM
if (id === "operation-disarm") {
    startOperationDisarmGame();
}

// IMPROV THEATRE
if (id === "improv-theatre") {
    startImprovTheatre();
}
   
// GOAL
if (id === "goal") {
    startGoalCountdown();
}
}

// NYONYA REFRESHMENT INSTRUCTIONS
function showNyonyaRefreshmentInstructions() {
  const lang = document.body.dataset.language || "en";

  const challenge = normalChallenges.find(
    item => item.id === "nyonya-refreshment"
  );

  if (!challenge) return;

  const heading = document.querySelector(
    "#challenge-detail-page .page-heading"
  );

  const title = document.getElementById("challenge-detail-title");
  const content = document.getElementById("challenge-detail-content");

  heading.style.display = "";
  title.style.display = "";
  content.style.display = "";

  title.textContent = challenge[lang];

  content.innerHTML = `
    <h3>${lang === "en" ? "REFRESHMENT CHALLENGE" : "饮品挑战"}</h3>

    <ol>
      ${challenge.instructions[lang].map(function(item) {
        return `<li>${item}</li>`;
      }).join("")}
    </ol>

    <p style="margin-top:20px;">
      <strong>${challenge.important[lang]}</strong>
    </p>

    <div style="
      margin:25px auto;
      max-width:400px;
      padding:20px;
      background:#101827;
      border:1px solid #d4af37;
      border-radius:12px;
      color:white;
    ">
      <h3 style="color:#d4af37;">
        ${lang === "en" ? "GAME MASTER UNLOCK" : "游戏管理员解锁"}
      </h3>

      <p>
        ${lang === "en"
          ? "After confirming that your team has completed the refreshment task, ask the Game Master to enter the unlock code."
          : "游戏管理员确认队伍已完成饮品任务后，请由游戏管理员输入解锁密码。"}
      </p>

      <input
        type="password"
        id="nyonya-unlock-code"
        placeholder="${lang === "en" ? "Enter unlock code" : "输入解锁密码"}"
        inputmode="numeric"
        style="
          width:100%;
          padding:12px;
          margin:10px 0;
          box-sizing:border-box;
          border-radius:8px;
          border:1px solid #d4af37;
          background:#17243a;
          color:white;
          caret-color:#d4af37;
          font-size:18px;
          text-align:center;
        "
      >

      <button
        type="button"
        id="nyonya-unlock-button"
        class="primary-btn"
        style="
          width:100%;
          background:#d4af37 !important;
          color:#101827 !important;
          border:2px solid #d4af37 !important;
          font-weight:bold;
          cursor:pointer;
        "
      >
        ${lang === "en" ? "UNLOCK PUZZLE" : "解锁拼图"}
      </button>

      <p
        id="nyonya-unlock-message"
        style="margin-top:10px;color:#ff7777;"
      ></p>
    </div>
  `;

  document.getElementById("nyonya-unlock-button")
    .addEventListener("click", function() {

      const code = document.getElementById("nyonya-unlock-code").value;
      const message = document.getElementById("nyonya-unlock-message");

      if (code !== "1234") {
        message.textContent = lang === "en"
          ? "Incorrect code. Please ask the Game Master to try again."
          : "密码错误，请游戏管理员重新输入。";
        return;
      }

      startNyonyaJigsaw();
    });
}

// MEMORY RELAY INSTRUCTIONS
function showMemoryRelayInstructions() {
  const lang = document.body.dataset.language || "en";

  const challenge = normalChallenges.find(
    item => item.id === "memory-relay"
  );

  if (!challenge) return;

  const heading = document.querySelector(
    "#challenge-detail-page .page-heading"
  );

  const title = document.getElementById("challenge-detail-title");
  const content = document.getElementById("challenge-detail-content");

  heading.style.display = "";
  title.style.display = "";
  content.style.display = "";

  title.textContent = challenge[lang];

  // MEMORY RELAY START BUTTON STYLE
   if (!document.getElementById("memory-relay-button-style")) {
     const style = document.createElement("style");
     style.id = "memory-relay-button-style";
   
     style.textContent = `
       #start-memory-relay-button {
         background: #d4af37 !important;
         color: #101827 !important;
         border: 2px solid #d4af37 !important;
         font-weight: bold !important;
       }
   
       #start-memory-relay-button:hover {
         background: #f0cf62 !important;
         color: #101827 !important;
       }
     `;
   
     document.head.appendChild(style);
   }
   
  content.innerHTML = `
    <h3>${lang === "en" ? "INSTRUCTIONS" : "游戏说明"}</h3>

    <ol>
      ${challenge.instructions[lang].map(function(item) {
        return `<li>${item}</li>`;
      }).join("")}
    </ol>

    <button
      type="button"
      id="start-memory-relay-button"
      class="primary-btn"
    >
      ${lang === "en" ? "START CHALLENGE" : "开始挑战"}
    </button>
  `;

  document.getElementById("start-memory-relay-button")
    .addEventListener("click", function() {

      heading.style.display = "none";
      title.style.display = "none";
      content.style.display = "none";

      startMemoryRelay();
    });
}


// MYSTERY DESCRIBER INSTRUCTIONS
function showMysteryDescriberInstructions() {
  const lang = document.body.dataset.language || "en";

  const challenge = normalChallenges.find(
    item => item.id === "mystery-describer"
  );

  if (!challenge) return;

  const heading = document.querySelector(
    "#challenge-detail-page .page-heading"
  );

  const title = document.getElementById("challenge-detail-title");
  const content = document.getElementById("challenge-detail-content");

  heading.style.display = "";
  title.style.display = "";
  content.style.display = "";

  title.textContent = challenge[lang];

  // MYSTERY DESCRIBER START BUTTON STYLE
  if (!document.getElementById("mystery-describer-button-style")) {
    const style = document.createElement("style");
    style.id = "mystery-describer-button-style";

    style.textContent = `
      #start-mystery-describer-button {
        display: block !important;
        margin: 20px auto !important;
        background: #d4af37 !important;
        color: #101827 !important;
        border: 2px solid #d4af37 !important;
        font-weight: bold !important;
      }

      #start-mystery-describer-button:hover {
        background: #f0cf62 !important;
        color: #101827 !important;
      }
    `;

    document.head.appendChild(style);
  }

  content.innerHTML = `
    <h3>${lang === "en" ? "INSTRUCTIONS" : "游戏说明"}</h3>

    <ol>
      ${challenge.instructions[lang].map(function(item) {
        return `<li>${item}</li>`;
      }).join("")}
    </ol>

    <p>${challenge.important[lang]}</p>

    <button
      type="button"
      id="start-mystery-describer-button"
      class="primary-btn"
    >
      ${lang === "en" ? "START CHALLENGE" : "开始挑战"}
    </button>
  `;

  document.getElementById("start-mystery-describer-button")
    .addEventListener("click", function() {

      heading.style.display = "none";
      title.style.display = "none";
      content.style.display = "none";

      startMysteryDescriber();
    });
}

// GOOGLE DRIVE IMAGE URL
function getDriveImageUrl(fileId) {
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

const landscapeFrame = getDriveImageUrl(
  "1yuQMB8UqymRp4oxW33_DcRfb5E5sDvOS"
);

const portraitFrame = getDriveImageUrl(
  "12M4opZbnQdT5-7n0LJg8IjfIvgTu0mF9"
);

// GALLERY OPENING ASSETS
const galleryAssets = {
  door: "https://drive.google.com/thumbnail?id=1h0V0jU-JqF9VfaHfhrOwcPestaIX0M7w&sz=w1000",

  logo: "https://drive.google.com/thumbnail?id=1ySrbbtRh7ZjKQ-UtL6YGw-VrYdKT3qQ0&sz=w1000",

  history: [
    "1NW4ul9z282HqLrbYOT93X3Lyt2wxNF6f",
    "1pw4wIAr72J0s95hAQwCorXUspvNEBldf",
    "1AyKoKR7qhSGqWMzSxow62Cc0AnQb44g-",
    "1mRXtAgOeslSbWwKM9Jd5xRCOw3wauEcO",
    "1Z5uFmijSaFuINgDzHP5l93ic74ZXQA-x",
    "1y2Ug55rV8SLO38TPDJ9JpOuRJfiwetYR",
    "1M3puf56o9ROBpXycHYL1Xpc8Iu8z2wwd",
    "10WtpKbWN1vDmgi5YczR2oZ3iZb_cph_D",
    "1ESQtbD8ClnmjcMWcfknOFhBuqRnwDuTG",
    "1rdslaMtcPzlLwQUbNqqE89W34HJf96iJ"
  ].map(id => `https://drive.google.com/thumbnail?id=${id}&sz=w1000`)
};


// GALLERY OPENING
function startGalleryOpening() {
  const oldOpening = document.getElementById("gallery-opening");

  if (oldOpening) {
    oldOpening.remove();
  }

  const backgroundImages = [
    galleryAssets.logo,
    ...galleryAssets.history
  ];

  backgroundImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  const historyCards = galleryAssets.history.map((src, index) => {
    const isLeft = index % 2 === 0;
    const side = isLeft ? "-430px" : "430px";
    const angle = isLeft ? "32deg" : "-32deg";
    const vertical = (index % 3 - 1) * 70;

    return `
      <img
        src="${src}"
        alt="Penang Historical Photo ${index + 1}"
        class="gallery-history-card"
        style="
          --card-x: ${side};
          --card-y: ${vertical}px;
          --card-angle: ${angle};
          --card-delay: -${index * 0.8}s;
        "
      />
    `;
  }).join("");

  const intro = document.createElement("div");
  intro.id = "gallery-opening";

  intro.innerHTML = `
    <div class="gallery-door-scene">
      <video
        class="gallery-door-image"
        autoplay
        muted
        playsinline
        preload="auto"
        poster="${galleryAssets.door}"
      >
        <source
          src="https://www.dropbox.com/scl/fi/44xih2nzjrmiu3mh3je0t/eeae5c03-a8ea-4ea3-aeaa-d7ab050868a1.mp4?rlkey=n9d42pwngcgb84c5l1nv573m3&st=6wxmx389&raw=1"
          type="video/mp4"
        >
      </video>
    </div>

    <div class="gallery-tunnel-scene">
      <div class="gallery-tunnel-light"></div>
      <div class="gallery-tunnel-track">
        ${historyCards}
      </div>
      <div class="gallery-tunnel-vignette"></div>
    </div>

    <div class="gallery-logo-scene">
      <img
        src="${galleryAssets.logo}"
        alt="Penang History Gallery"
        class="gallery-logo-image"
      />
    </div>
  `;

  function beginGallerySequence() {
    document.body.appendChild(intro);

    const door = intro.querySelector(".gallery-door-scene");
    const video = intro.querySelector(".gallery-door-image");
    const tunnel = intro.querySelector(".gallery-tunnel-scene");
    const logo = intro.querySelector(".gallery-logo-scene");

    function enterTunnel() {
      door.classList.add("fade-out");
      tunnel.classList.add("show");

      setTimeout(() => {
        tunnel.classList.add("fade-out");
        logo.classList.add("show");
      }, 3000);

      setTimeout(() => {
        intro.remove();
        showGalleryInstructions();
      }, 5000);
    }

    video.addEventListener("ended", enterTunnel, { once: true });

    video.play().catch(() => {
      video.addEventListener("canplay", () => {
        video.play();
      }, { once: true });
    });
  }

  beginGallerySequence();
}


// GALLERY INSTRUCTIONS
function showGalleryInstructions() {
  const lang = document.body.dataset.language || "en";

  const challenge = normalChallenges.find(
    item => item.id === "penang-history-gallery"
  );

  const title = document.getElementById("challenge-detail-title");
  const content = document.getElementById("challenge-detail-content");
  const gameContainer = document.getElementById("challenge-game-container");

  document.querySelector("#challenge-detail-page .page-heading").style.display = "";

  title.style.display = "";
  title.textContent = challenge[lang];

  content.style.display = "";
  gameContainer.innerHTML = "";

  content.innerHTML = `
    <h3>${lang === "en" ? "INSTRUCTIONS" : "游戏说明"}</h3>

    <ol>
      ${challenge.instructions[lang].map(function(item) {
        return `<li>${item}</li>`;
      }).join("")}
    </ol>

    <p class="gallery-gm-reminder">
      ${challenge.important[lang]}
    </p>

    <button type="button" id="start-gallery-keyword-button" class="primary-btn">
      ${lang === "en" ? "START CHALLENGE" : "开始挑战"}
    </button>
  `;

  document.getElementById("start-gallery-keyword-button").addEventListener("click", function() {
    document.querySelector("#challenge-detail-page .page-heading").style.display = "none";
    title.style.display = "none";
    content.style.display = "none";

    startGalleryKeywordGame();
  });
}

// GALLERY KEYWORD GAME
function startGalleryKeywordGame() {
  const container = document.getElementById("challenge-game-container");

  if (!container) return;

  const lang = document.body.dataset.language || "en";

  const challenge = normalChallenges.find(
    item => item.id === "penang-history-gallery"
  );

  const keywords = challenge.keywords.map(item => item[lang]);

  const article = lang === "en"
    ? `
      <p>
        Penang History Gallery is an
        <span class="gallery-dropzone" data-answer="${keywords[0]}">DROP HERE</span>
        that takes visitors on a journey through 171 years of Penang's rich history and
        <span class="gallery-dropzone" data-answer="${keywords[1]}">DROP HERE</span>.
      </p>

      <p>
        Visitors can explore historical scenes, discover wartime stories, play traditional games and experience workshops that preserve
        <span class="gallery-dropzone" data-answer="${keywords[2]}">DROP HERE</span>
        cultural heritage.
      </p>
    `
    : `
      <p>
        槟城历史体验馆是一座
        <span class="gallery-dropzone" data-answer="${keywords[0]}">拖放至此</span>，
        带领访客展开一段穿越时光的旅程，探索槟城171年的悠久历史与
        <span class="gallery-dropzone" data-answer="${keywords[1]}">拖放至此</span>。
      </p>

      <p>
        访客可以探索历史故事、了解战时场景、体验传统游戏，以及参与保存
        <span class="gallery-dropzone" data-answer="${keywords[2]}">拖放至此</span>
        文化遗产的工作坊。
      </p>
    `;

  const shuffled = [...keywords].sort(() => Math.random() - 0.5);

  const heading = lang === "en"
    ? "UNLOCK THE GALLERY"
    : "解锁历史体验馆";

  const instruction = lang === "en"
    ? "Drag the correct keywords into the matching blanks."
    : "将正确的关键词拖放到对应的空格中。";

  container.innerHTML = `
    <div id="gallery-keyword-game">
      <h2>${heading}</h2>
      <p>${instruction}</p>

      <div class="gallery-question">
        ${article}
      </div>

      <div class="gallery-keyword-bank">
        ${shuffled.map(word => `
          <div class="gallery-keyword"
            draggable="true"
            data-word="${word}">
            ${word}
          </div>
        `).join("")}
      </div>

      <p id="gallery-game-message"></p>
    </div>
  `;

  const dropzones = container.querySelectorAll(".gallery-dropzone");
  const message = document.getElementById("gallery-game-message");

  container.querySelectorAll(".gallery-keyword").forEach(keyword => {
    keyword.addEventListener("dragstart", function(event) {
      event.dataTransfer.setData("text/plain", keyword.dataset.word);
    });
  });

  dropzones.forEach(zone => {
    zone.addEventListener("dragover", function(event) {
      event.preventDefault();
    });

    zone.addEventListener("drop", function(event) {
      event.preventDefault();

      const word = event.dataTransfer.getData("text/plain");

      const keyword = [...container.querySelectorAll(".gallery-keyword")]
        .find(item => item.dataset.word === word);

      if (!keyword || zone.dataset.completed === "true") return;

      if (word === zone.dataset.answer) {
        zone.textContent = word;
        zone.dataset.completed = "true";
        zone.classList.add("correct");

        keyword.remove();

        const allCorrect = [...dropzones].every(
          item => item.dataset.completed === "true"
        );

        if (allCorrect) {
          container.innerHTML = `
            <div id="gallery-museum-intro" class="gallery-scroll">
              <div class="gallery-scroll-content">
            
                <h2>${lang === "en" ? "WHAT IS THIS PLACE?" : "这里是什么地方？"}</h2>
            
                <p>
                  ${lang === "en"
                    ? "Penang History Gallery is an interactive gallery that takes you on a journey through 171 years of Penang’s rich history and cultural heritage."
                    : "槟城历史体验馆是一座互动式历史文化展馆，带领访客穿越时光的旅程，探索槟城长达171年的丰富历史与文化遗产。"}
                </p>
            
                <p>
                  ${lang === "en"
                    ? "Step back in time as you explore life-sized historical scenes, discover wartime stories, play traditional games, experience intangible cultural heritage workshops, and even step inside an old tram."
                    : "走进时光长廊，探索栩栩如生的历史故事，了解战乱时期的场景，体验传统游戏与非物质文化遗产工作坊，甚至亲自走进一辆旧式电车。"}
                </p>
            
                <p>
                  ${lang === "en"
                    ? "Relive the past and rediscover the stories that shaped Penang."
                    : "重温昔日岁月，重新发现那些塑造今日槟城的历史故事。"}
                </p>
            
                <p class="gallery-highlight">
                  ${lang === "en"
                    ? "You don’t just learn about Penang. You walk into its story."
                    : "你不只是认识槟城，而是亲身走进槟城的故事。"}
                </p>
            
              </div>
            </div>

            <div class="gallery-social-instructions">
              <p>
                ${lang === "en"
                  ? "After reading the museum introduction, your team must publish a social media post using the following hashtags:"
                  : "阅读完博物馆介绍后，队伍必须发布社交媒体贴文，并使用以下指定标签："}
              </p>

              <p><strong>#PenangHistoryGallery</strong></p>
              <p><strong>#GeorgetownUrbanSprint</strong></p>
              <p><strong>@traveloopmy</strong></p>
              <p><strong>@penang_history_gallery</strong></p>

              <p>
                ${lang === "en"
                  ? "The Game Master will verify that your team has published the post."
                  : "游戏管理员（GM）将确认队伍是否已经发布贴文。"}
              </p>
            </div>
          `;
        }

      } else {
        message.textContent = lang === "en"
          ? "Not quite! Try another keyword."
          : "不正确哦！请再试一次。";
      }
    });
  });
}


// MEMORY RELAY GAME
function startMemoryRelay() {
  const container = document.getElementById("challenge-game-container");

  if (!container) return;

  const lang = document.body.dataset.language || "en";

  const challenge = normalChallenges.find(
    item => item.id === "memory-relay"
  );

  if (!challenge || !challenge.memoryRelay) return;

  const readingTime = challenge.memoryRelay.readingTime || 90;
  const passage = challenge.memoryRelay.passage[lang];

  let remaining = readingTime;
  let timer = null;

  container.innerHTML = `
    <div id="memory-relay-game">

      <h2>
        ${lang === "en" ? "THE MEMORY RELAY" : "记忆接力挑战"}
      </h2>

      <p>
        ${lang === "en"
          ? "MEMORISE THE MESSAGE BEFORE TIME RUNS OUT!"
          : "在时间结束前，尽可能记住这段讯息！"}
      </p>

      <div class="memory-relay-timer">
        <span id="memory-relay-countdown">01:30</span>
      </div>

      <div class="memory-relay-viewport">
        <div id="memory-relay-passage">
          ${passage
            .split("\n\n")
            .map(paragraph => `<p>${paragraph}</p>`)
            .join("")}
        </div>
      </div>

      <div id="memory-relay-finished" style="display:none;">
        <h2>
          ${lang === "en" ? "TIME'S UP!" : "时间到！"}
        </h2>
        <p>
          ${lang === "en"
            ? "The original message is now locked. Pass the message verbally to your teammates."
            : "原始讯息已隐藏。现在开始将讯息口头传递给队友。"}
        </p>
      </div>

    </div>
  `;

  // MEMORY RELAY STYLE
  if (!document.getElementById("memory-relay-style")) {
    const style = document.createElement("style");
    style.id = "memory-relay-style";

    style.textContent = `
      #memory-relay-game {
        width: 100%;
        max-width: 750px;
        margin: 0 auto;
        text-align: center;
        padding: 20px;
      }

      #memory-relay-game h2 {
        font-size: 26px;
        letter-spacing: 2px;
        margin-bottom: 12px;
      }

      #memory-relay-game > p {
        font-size: 15px;
        margin-bottom: 20px;
      }

      .memory-relay-timer {
        font-size: 36px;
        font-weight: bold;
        letter-spacing: 3px;
        margin: 15px auto;
        color: #d4af37;
      }

      .memory-relay-viewport {
        position: relative;
        height: 340px;
        overflow: hidden;
        border: 2px solid #d4af37;
        border-radius: 12px;
        background: #101827;
        padding: 20px;
        text-align: left;
      }

      #memory-relay-passage {
        position: absolute;
        left: 20px;
        right: 20px;
        top: 0;
        white-space: pre-line;
        font-size: 19px;
        line-height: 1.8;
        color: #ffffff;
        transform: translateY(170px);
      }

      #memory-relay-passage p {
        margin: 0 0 22px;
      }

      #memory-relay-finished {
        padding: 30px 15px;
        border: 2px solid #d4af37;
        border-radius: 12px;
        margin-top: 20px;
      }

      #memory-relay-finished h2 {
        color: #d4af37;
      }
    `;

    document.head.appendChild(style);
  }

  const countdown = document.getElementById("memory-relay-countdown");
  const passageElement = document.getElementById("memory-relay-passage");
  const finished = document.getElementById("memory-relay-finished");

  // START UPWARD SCROLL
  requestAnimationFrame(() => {
    const viewport = container.querySelector(".memory-relay-viewport");

    if (!viewport || !passageElement) return;

    const startPosition = viewport.clientHeight / 2;
    const endPosition = -passageElement.scrollHeight;

    passageElement.style.transition =
      `transform ${readingTime}s linear`;

    passageElement.style.transform =
      `translateY(${startPosition}px)`;

    requestAnimationFrame(() => {
      passageElement.style.transform =
        `translateY(${endPosition}px)`;
    });
  });

  // COUNTDOWN
  function updateCountdown() {
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    countdown.textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  updateCountdown();

  timer = setInterval(() => {
    remaining--;

    updateCountdown();

    if (remaining <= 0) {
      clearInterval(timer);

      // HIDE ORIGINAL MESSAGE
      passageElement.style.display = "none";

      // SHOW TIME'S UP
      finished.style.display = "block";
    }
  }, 1000);
}

// MYSTERY DESCRIBER
function startMysteryDescriber() {
  const gameContainer = document.getElementById("challenge-game-container");

  if (!gameContainer) return;

  const lang = document.body.dataset.language || "en";



  // 15 MYSTERY ITEMS
  const mysteryItems = [
    {
      en: "Dragon Fruit",
      zh: "火龙果",
      image: "https://drive.google.com/thumbnail?id=1YalIcTJgiKbHEFrF-tZfxf7D62MLMVrq&sz=w1000"
    },
    {
      en: "Durian",
      zh: "榴莲",
      image: "https://drive.google.com/thumbnail?id=1h-uHaVwfoTbR2Nha7-jkxliMzXQbpY3w&sz=w1000"
    },
    {
      en: "Penang Bridge",
      zh: "槟威大桥",
      image: "https://drive.google.com/thumbnail?id=1BmnLg3EvkjREu7l3MLeukauonrMt8wBs&sz=w1000"
    },
    {
      en: "KOMTAR",
      zh: "光大",
      image: "https://drive.google.com/thumbnail?id=1vJ5lETQCFwvPvPq_XkbWWN0bdRsYZOiS&sz=w1000"
    },
    {
      en: "Cat",
      zh: "猫",
      image: "https://drive.google.com/thumbnail?id=16dLF5blZqmzY2LcIeeYInB-xcO30iLNq&sz=w1000"
    },
    {
      en: "Zebra",
      zh: "斑马",
      image: "https://drive.google.com/thumbnail?id=1pSKxV0mOTleLBYaAdRPkhlND8WlryDsR&sz=w1000"
    },
    {
      en: "Char Koey Teow",
      zh: "炒粿条",
      image: "https://drive.google.com/thumbnail?id=1jxNPdDKfjADygA8baNnf1ka3MTZQ86VX&sz=w1000"
    },
    {
      en: "Cendol",
      zh: "煎蕊",
      image: "https://drive.google.com/thumbnail?id=1SphUXsaaSu8OFMncWcRfZWcGfVTcLBIU&sz=w1000"
    },
    {
      en: "Laksa",
      zh: "叻沙",
      image: "https://drive.google.com/thumbnail?id=1K2g5I-ROkFb3Pa3XurDN-wBf_Z7im50F&sz=w1000"
    },
    {
      en: "Nasi Lemak",
      zh: "椰浆饭",
      image: "https://drive.google.com/thumbnail?id=1141bdfM0bxHFajzS39MVZ2Uqxkm_n7En&sz=w1000"
    },
    {
      en: "Fort Cornwallis",
      zh: "康华利堡",
      image: "https://drive.google.com/thumbnail?id=1X7_lumXLzYzd8sxG5n2yrU6D-w1wJPzD&sz=w1000"
    },
    {
      en: "Hibiscus",
      zh: "大红花",
      image: "https://drive.google.com/thumbnail?id=1JDxgWYQuYrzKkGskGZMUozJHU2BD5mE0&sz=w1000"
    },
    {
      en: "Chow Kwang Yau",
      zh: "Chow Kwang Yau",
      image: "https://drive.google.com/thumbnail?id=1VrJJHBUR0FAV1sWOj_dvrlcSBHawjCix&sz=w1000"
    },
    {
      en: "Francis Light",
      zh: "法兰西斯·莱特",
      image: "https://drive.google.com/thumbnail?id=1dG0218hFzBViFjFb5tK3QrXpLc3FF9SR&sz=w1000"
    },
    {
      en: "Tunku Abdul Rahman",
      zh: "东姑阿都拉曼",
      image: "https://drive.google.com/thumbnail?id=1ZUrvQCwxdUhjmhZe0y15YPzpsoa3H6gS&sz=w1000"
    }
  ];

  // SHUFFLE ITEMS
  const remainingItems = [...mysteryItems];

  for (let i = remainingItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [remainingItems[i], remainingItems[j]] =
      [remainingItems[j], remainingItems[i]];
  }

  let correctCount = 0;
  let currentItem = null;

  gameContainer.innerHTML = `
    <div class="mystery-describer-game">

      <h2 style="color:#d4af37;">
        ${lang === "en" ? "MYSTERY DESCRIBER" : "神秘物品猜猜看"}
      </h2>

      <p style="color:#fff;">
        ${lang === "en"
          ? "Correctly guess 6 mystery items to complete the challenge!"
          : "成功猜对 6 个神秘物品，即可完成挑战！"}
      </p>

      <div style="
        margin:20px auto;
        padding:15px;
        max-width:320px;
        border:2px solid #d4af37;
        border-radius:12px;
        background:#101827;
      ">
        <div style="color:#d4af37;font-size:14px;">
          ${lang === "en" ? "CORRECT ANSWERS" : "成功猜对"}
        </div>

        <div id="mystery-score" style="
          font-size:38px;
          font-weight:bold;
          color:#fff;
          margin-top:5px;
        ">0 / 6</div>
      </div>

      <div id="mystery-item-display" style="
        min-height:130px;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        margin:20px 0;
        padding:20px;
        border:2px dashed #d4af37;
        border-radius:12px;
        background:#182438;
        color:#fff;
      ">
        <div style="font-size:16px;color:#d4af37;">
          ${lang === "en" ? "READY?" : "准备好了吗？"}
        </div>

        <div style="font-size:14px;margin-top:10px;">
          ${lang === "en"
            ? "Only the Describer should look at the screen."
            : "只有描述者可以查看屏幕。"}
        </div>
      </div>

      <div id="mystery-action-buttons">

        <button id="mystery-reveal-btn" class="primary-btn">
          ${lang === "en" ? "REVEAL" : "显示题目"}
        </button>

        <button id="mystery-correct-btn" class="primary-btn"
          style="display:none;">
          ${lang === "en" ? "CORRECT" : "答对了"}
        </button>

        <button id="mystery-skip-btn" class="primary-btn"
          style="display:none;">
          SKIP
        </button>

      </div>

    </div>
  `;

  const itemDisplay = document.getElementById("mystery-item-display");
  const scoreDisplay = document.getElementById("mystery-score");

  const revealBtn = document.getElementById("mystery-reveal-btn");
  const correctBtn = document.getElementById("mystery-correct-btn");
  const skipBtn = document.getElementById("mystery-skip-btn");

  // BUTTON STYLES
  if (!document.getElementById("mystery-describer-style")) {
    const style = document.createElement("style");

    style.id = "mystery-describer-style";

   style.textContent = `
     .mystery-describer-game #mystery-action-buttons {
       display:flex !important;
       justify-content:center !important;
       align-items:center !important;
       flex-wrap:wrap !important;
       gap:12px !important;
       width:100% !important;
       margin:20px auto !important;
     }
   
     .mystery-describer-game button {
       background:#d4af37 !important;
       color:#101827 !important;
       border:2px solid #d4af37 !important;
       padding:12px 22px !important;
       margin:0 !important;
       border-radius:8px !important;
       font-weight:bold !important;
       cursor:pointer !important;
     }
   
     .mystery-describer-game button:hover {
       background:#f0cf62 !important;
     }
   `;

    document.head.appendChild(style);
  }

  // UPDATE SCORE
  function updateScore() {
    scoreDisplay.textContent = correctCount + " / 6";
  }

  // PREPARE NEXT ITEM
  function prepareNextItem() {
    currentItem = null;

    itemDisplay.innerHTML = `
      <div style="font-size:16px;color:#d4af37;">
        ${lang === "en" ? "NEXT MYSTERY ITEM" : "下一道神秘题目"}
      </div>

      <div style="font-size:14px;margin-top:10px;">
        ${lang === "en"
          ? "Describer, get ready!"
          : "描述者，准备好了吗？"}
      </div>
    `;

    revealBtn.style.display = "inline-block";
    correctBtn.style.display = "none";
    skipBtn.style.display = "none";
  }

  // REVEAL MYSTERY ITEM
  revealBtn.addEventListener("click", function() {

    let newRoundStarted = false;

    if (remainingItems.length === 0) {
      // SHUFFLE ALL 15 ITEMS AGAIN
      remainingItems.push(...mysteryItems);

      for (let i = remainingItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remainingItems[i], remainingItems[j]] =
          [remainingItems[j], remainingItems[i]];
      }

      newRoundStarted = true;
    }

    currentItem = remainingItems.pop();

    itemDisplay.innerHTML = `
      ${newRoundStarted ? `
        <div style="
          font-size:14px;
          color:#d4af37;
          margin-bottom:15px;
        ">
          ${lang === "en"
            ? "NEW ROUND! ALL 15 ITEMS SHUFFLED!"
            : "新一轮开始！15 道题目已重新洗牌！"}
        </div>
      ` : ""}

      <div style="
        font-size:14px;
        color:#d4af37;
      ">
        ${lang === "en" ? "DESCRIBE THIS ITEM!" : "请描述这个物品！"}
      </div>

      <div style="
        font-size:30px;
        font-weight:bold;
        margin-top:15px;
        text-align:center;
      ">
        ${currentItem[lang]}
      </div>

      <img
        src="${currentItem.image}"
        alt="${currentItem.en}"
        style="
          display:block;
          width:100%;
          max-width:380px;
          max-height:300px;
          object-fit:contain;
          margin:20px auto;
          border-radius:12px;
        "
      >
    `;

    revealBtn.style.display = "none";
    correctBtn.style.display = "inline-block";
    skipBtn.style.display = "inline-block";
  });

  // CORRECT ANSWER
  correctBtn.addEventListener("click", function() {

    if (!currentItem) return;

    correctCount++;
    updateScore();

    if (correctCount >= 6) {

      itemDisplay.innerHTML = `
        <div style="font-size:28px;color:#d4af37;font-weight:bold;">
          ${lang === "en" ? "CHALLENGE COMPLETED!" : "挑战成功！"}
        </div>

        <div style="font-size:18px;color:#fff;margin-top:15px;">
          ${lang === "en"
            ? "You correctly guessed 6 mystery items!"
            : "你们成功猜对了 6 个神秘物品！"}
        </div>
      `;

      document.getElementById("mystery-action-buttons").innerHTML = "";

      return;
    }

    prepareNextItem();
  });

  // SKIP ITEM
  skipBtn.addEventListener("click", function() {

    if (!currentItem) return;

    prepareNextItem();
  });

  updateScore();
}

// =====================================
// GHOST MUSEUM - FULLSCREEN AD
// =====================================
function startGhostMuseumAd() {
  const gameContainer = document.getElementById("challenge-game-container");

  if (!gameContainer) return;

  const challenge = normalChallenges.find(
    item => item.id === "ghost-museum-funny-pose"
  );

  if (!challenge || !challenge.adVideo) {
    console.error("Ghost Museum challenge or video URL not found.");
    return;
  }

  const landscapeFrame = challenge.landscapeFrame;
  const portraitFrame = challenge.portraitFrame;

  document.getElementById("ghost-museum-ad")?.remove();

  const overlay = document.createElement("div");
  overlay.id = "ghost-museum-ad";

  const video = document.createElement("video");
  video.src = challenge.adVideo;
  video.autoplay = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";

  overlay.appendChild(video);
  document.body.appendChild(overlay);

  setTimeout(() => {
    video.pause();
    video.removeAttribute("src");
    video.load();
    overlay.remove();

    showGhostMuseumInstructions();
  }, 12000);

  video.play().catch(error => {
    console.error("Ghost Museum video playback failed:", error);
  });
}


// =====================================
// GHOST MUSEUM - PHOTO UPLOAD + FRAME + FULLSCREEN
// =====================================
function showGhostMuseumInstructions() {
  const gameContainer = document.getElementById("challenge-game-container");
  if (!gameContainer) return;

  if (document.getElementById("ghost-photo-section")) return;

  const challenge = normalChallenges.find(
    item => item.id === "ghost-museum-funny-pose"
  );

  if (!challenge) {
    console.error("Ghost Museum challenge not found.");
    return;
  }

  const photoSection = document.createElement("div");
  photoSection.id = "ghost-photo-section";

  photoSection.style.cssText = `
    width:100%;
    max-width:800px;
    margin:30px auto;
    padding:20px;
    box-sizing:border-box;
    text-align:center;
  `;

  photoSection.innerHTML = `
    <hr style="border:0;border-top:1px solid #80652d;margin:20px 0;">
    <h3>CREATE YOUR TEAM PHOTO</h3>

    <div style="
      display:flex;
      gap:12px;
      flex-wrap:wrap;
      justify-content:center;
      margin:20px 0;
    ">
      <button id="ghost-take-photo" class="primary-btn">
        📷 TAKE PHOTO
      </button>

      <button id="ghost-upload-photo" class="primary-btn">
        🖼️ UPLOAD PHOTO
      </button>
    </div>

    <input type="file" id="ghost-camera-input"
      accept="image/*" capture="environment" style="display:none;">

    <input type="file" id="ghost-gallery-input"
      accept="image/*" style="display:none;">

    <div id="ghost-photo-preview" style="margin-top:25px;"></div>
  `;

  gameContainer.appendChild(photoSection);

  const cameraInput = document.getElementById("ghost-camera-input");
  const galleryInput = document.getElementById("ghost-gallery-input");
  const preview = document.getElementById("ghost-photo-preview");

  document.getElementById("ghost-take-photo").onclick = () => {
    cameraInput.click();
  };

  document.getElementById("ghost-upload-photo").onclick = () => {
    galleryInput.click();
  };

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = () => resolve(img);
      img.onerror = () => reject(
        new Error("Unable to load image: " + src)
      );

      img.src = src;
    });
  }

  async function previewPhoto(file) {
    if (!file || !file.type.startsWith("image/")) return;

    preview.innerHTML = "<p>Creating your Ghost Museum photo...</p>";

    try {
      // Detect photo orientation
      const photo = await loadImage(URL.createObjectURL(file));

      const isLandscape = photo.naturalWidth >= photo.naturalHeight;

      // Select matching frame
      const framePath = isLandscape
        ? challenge.landscapeFrame
        : challenge.portraitFrame;

      const frame = await loadImage(framePath);

      // Create composite image
      const canvas = document.createElement("canvas");
      canvas.width = frame.naturalWidth;
      canvas.height = frame.naturalHeight;

      const ctx = canvas.getContext("2d");

      // Fit photo to frame canvas (cover)
      const scale = Math.max(
        canvas.width / photo.naturalWidth,
        canvas.height / photo.naturalHeight
      );

      // Reduce photo size slightly to reveal more frame
      const photoScale = scale * 0.85;
      
      const drawWidth = photo.naturalWidth * photoScale;
      const drawHeight = photo.naturalHeight * photoScale;
      
      // Keep photo perfectly centered
      const offsetX = (canvas.width - drawWidth) / 2;
      const offsetY = (canvas.height - drawHeight) / 2;
       
      ctx.drawImage(
        photo,
        offsetX,
        offsetY,
        drawWidth,
        drawHeight
      );

      // Place transparent frame over photo
      ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);

      URL.revokeObjectURL(photo.src);

      // Show preview
      preview.innerHTML = `
        <p style="color:#d4af37;font-weight:bold;">
          YOUR GHOST MUSEUM PHOTO IS READY!
        </p>
        <img
          src="${canvas.toDataURL('image/png')}"
          style="
            width:100%;
            max-width:500px;
            max-height:500px;
            object-fit:contain;
            border:2px solid #d4af37;
            border-radius:8px;
          "
        >
        <br><br>
        <button id="ghost-view-fullscreen" class="primary-btn">
          VIEW FULL SCREEN
        </button>
      `;

      document.getElementById("ghost-view-fullscreen").onclick = () => {
        showGhostMuseumFullscreen(canvas);
      };

    } catch (error) {
      console.error("Ghost Museum photo composition failed:", error);
      preview.innerHTML = `
        <p>Sorry, photo creation failed. Please try again.</p>
      `;
    }
  }

  cameraInput.addEventListener("change", function() {
    previewPhoto(this.files[0]);
    this.value = "";
  });

  galleryInput.addEventListener("change", function() {
    previewPhoto(this.files[0]);
    this.value = "";
  });
}



// =====================================
// GHOST MUSEUM - FULLSCREEN PHOTO
// =====================================
function showGhostMuseumFullscreen(canvas) {
  document.getElementById("ghost-museum-fullscreen")?.remove();

  const overlay = document.createElement("div");
  overlay.id = "ghost-museum-fullscreen";

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    width:100%;
    height:100%;
    background:#080808;
    z-index:999999;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    padding:15px;
    padding-bottom:120px;
    box-sizing:border-box;
  `;

  const image = document.createElement("img");
  image.src = canvas.toDataURL("image/png");

  image.style.cssText = `
    max-width:100%;
    max-height:75%;
    object-fit:contain;
  `;

  const instructions = document.createElement("div");
  instructions.style.cssText = `
    color:#d4af37;
    text-align:center;
    font-size:13px;
    line-height:1.7;
    margin-top:15px;
    padding:0 10px;
  `;

  instructions.innerHTML = `
    <strong>YOUR TEAM PHOTO IS READY!</strong>
    <br>
    Press and hold the photo to save it to your device.
    <br>
    Share your moment and tag:
    <br>
    @traveloopmy &nbsp; @ghostmuseumpenang
    <br>
    #GeorgetownUrbanSprint #GhostMuseum
  `;

  const controls = document.createElement("div");
  controls.style.cssText = `
    position:absolute;
    bottom:20px;
    left:0;
    right:0;
    display:flex;
    justify-content:center;
    padding:10px;
  `;

  controls.innerHTML = `
    <button id="ghost-return-home" class="primary-btn">
      RETURN TO MAIN PAGE
    </button>
  `;

  overlay.appendChild(image);
  overlay.appendChild(instructions);
  overlay.appendChild(controls);
  document.body.appendChild(overlay);

  document.getElementById("ghost-return-home").onclick = () => {
    overlay.remove();
    showPage("challenges-page");
  };
}


// ==========================================
// NYONYA REFRESHMENT: FULLSCREEN JIGSAW GAME
// ==========================================
function startNyonyaJigsaw() {

  const imageUrl =
    "https://lh3.googleusercontent.com/d/1faSl39T5eiJNLdt57yguaPrmWaHzagY2";

  const lang = document.body.dataset.language || "en";
  const isEN = lang === "en";

  const COLS = 6;
  const ROWS = 5;
  const PIECE_COUNT = 30;

  let completed = 0;
  let dragging = null;
  let offsetX = 0;
  let offsetY = 0;
  let quizShown = false;

  let W = 0;
  let H = 0;
  let pieceW = 0;
  let pieceH = 0;
  let boardX = 0;
  let boardY = 0;
  let boardW = 0;
  let boardH = 0;
  let trayX = 0;
  let trayY = 0;

  let pieces = [];

  const horizontalEdges = [];
  const verticalEdges = [];

  // FULLSCREEN OVERLAY
  const overlay = document.createElement("div");
  overlay.id = "nyonya-jigsaw-overlay";

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    width:100vw;
    height:100vh;
    height:100dvh;
    z-index:999999;
    background:#101827;
    display:flex;
    flex-direction:column;
    overflow:hidden;
    color:white;
    font-family:Arial,sans-serif;
  `;

  // HEADER
  const header = document.createElement("div");

  header.style.cssText = `
    min-height:55px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:8px 16px;
    box-sizing:border-box;
    background:#101827;
    border-bottom:1px solid #d4af37;
    gap:10px;
  `;

  const heading = document.createElement("div");

  heading.textContent = isEN
    ? "NYONYA REFRESHMENT | JIGSAW CHALLENGE"
    : "娘惹清凉饮品 | 拼图挑战";

  heading.style.cssText = `
    font-size:clamp(12px,2vw,18px);
    font-weight:bold;
    color:#f2d58a;
  `;

  const closeButton = document.createElement("button");

  closeButton.textContent = "✕";

  closeButton.style.cssText = `
    background:#29364a;
    color:white;
    border:1px solid #d4af37;
    border-radius:8px;
    padding:8px 13px;
    font-size:18px;
    cursor:pointer;
  `;

  function closePuzzle() {
    document.removeEventListener("keydown", handleEscape);
    overlay.remove();
  }

  function handleEscape(event) {
    if (event.key === "Escape") {
      closePuzzle();
    }
  }

  closeButton.addEventListener("click", closePuzzle);
  document.addEventListener("keydown", handleEscape);

  header.appendChild(heading);
  header.appendChild(closeButton);

  // STATUS
  const status = document.createElement("div");

  status.style.cssText = `
    text-align:center;
    padding:9px;
    font-size:13px;
    font-weight:bold;
    color:#f2d58a;
    background:#17243a;
  `;

  status.textContent = isEN
    ? "Loading puzzle..."
    : "正在载入拼图...";

  // CANVAS AREA
  const canvasArea = document.createElement("div");

  canvasArea.style.cssText = `
    flex:1;
    min-height:0;
    display:flex;
    justify-content:center;
    align-items:center;
    padding:8px;
    box-sizing:border-box;
    overflow:hidden;
  `;

  const canvas = document.createElement("canvas");

  canvas.style.cssText = `
    display:block;
    width:100%;
    height:100%;
    touch-action:none;
    user-select:none;
  `;

  canvasArea.appendChild(canvas);

  // QUIZ AREA
  const quizArea = document.createElement("div");

  quizArea.style.cssText = `
    display:none;
    flex:1;
    overflow-y:auto;
    padding:20px;
    box-sizing:border-box;
    justify-content:center;
    align-items:center;
  `;

  overlay.appendChild(header);
  overlay.appendChild(status);
  overlay.appendChild(canvasArea);
  overlay.appendChild(quizArea);

  document.body.appendChild(overlay);

  const ctx = canvas.getContext("2d");
  const img = new Image();

  // RANDOM PUZZLE LAYOUT
  function setupCanvas() {

    const rect = canvas.getBoundingClientRect();

    W = rect.width;
    H = rect.height;

    if (!W || !H) return false;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (W >= H) {

      // LANDSCAPE
      pieceW = Math.floor(Math.min(W / 22, H / 8));

      boardX = 20;
      boardY = (H - ROWS * pieceW) / 2;

      trayX = boardX + COLS * pieceW + 20;
      trayY = (H - ROWS * pieceW) / 2;

    } else {

      // PORTRAIT
      pieceW = Math.floor(Math.min(W / 7.2, H / 13.5));

      boardX = (W - COLS * pieceW) / 2;
      boardY = 20;

      trayX = boardX;
      trayY = boardY + ROWS * pieceW + Math.max(28, H * 0.035);
    }

    pieceH = pieceW;

    boardW = COLS * pieceW;
    boardH = ROWS * pieceH;

    return true;
  }

  // RANDOM JIGSAW EDGES
  function randomEdge() {
    return Math.random() < 0.5 ? -1 : 1;
  }

  for (let r = 0; r < ROWS - 1; r++) {

    horizontalEdges[r] = [];

    for (let c = 0; c < COLS; c++) {
      horizontalEdges[r][c] = randomEdge();
    }
  }

  for (let r = 0; r < ROWS; r++) {

    verticalEdges[r] = [];

    for (let c = 0; c < COLS - 1; c++) {
      verticalEdges[r][c] = randomEdge();
    }
  }

  function addEdge(path, x1, y1, x2, y2, nx, ny, polarity) {

    if (polarity === 0) {
      path.lineTo(x2, y2);
      return;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    const amp = pieceW * 0.18 * polarity;

    function point(t, offset) {
      return [
        x1 + dx * t + nx * offset,
        y1 + dy * t + ny * offset
      ];
    }

    const p1 = point(0.32, 0);
    const p2 = point(0.38, 0);
    const p3 = point(0.40, amp * 0.75);
    const p4 = point(0.46, amp);
    const p5 = point(0.54, amp);
    const p6 = point(0.60, amp * 0.75);
    const p7 = point(0.62, 0);
    const p8 = point(0.68, 0);

    path.lineTo(p1[0], p1[1]);

    path.bezierCurveTo(
      p2[0], p2[1],
      p3[0], p3[1],
      p4[0], p4[1]
    );

    path.bezierCurveTo(
      p5[0], p5[1],
      p6[0], p6[1],
      p7[0], p7[1]
    );

    path.lineTo(p8[0], p8[1]);
    path.lineTo(x2, y2);
  }

  function createPiecePath(row, col) {

    const path = new Path2D();

    const top = row === 0
      ? 0
      : -horizontalEdges[row - 1][col];

    const right = col === COLS - 1
      ? 0
      : verticalEdges[row][col];

    const bottom = row === ROWS - 1
      ? 0
      : horizontalEdges[row][col];

    const left = col === 0
      ? 0
      : -verticalEdges[row][col - 1];

    path.moveTo(0, 0);

    addEdge(path, 0, 0, pieceW, 0, 0, -1, top);
    addEdge(path, pieceW, 0, pieceW, pieceH, 1, 0, right);
    addEdge(path, pieceW, pieceH, 0, pieceH, 0, 1, bottom);
    addEdge(path, 0, pieceH, 0, 0, -1, 0, left);

    path.closePath();

    return path;
  }

  // DRAW EACH PIECE
  function drawPiece(piece) {

    ctx.save();

    ctx.translate(piece.x, piece.y);

    ctx.save();
    ctx.clip(piece.path);

    ctx.drawImage(
      img,
      -piece.col * pieceW,
      -piece.row * pieceH,
      boardW,
      boardH
    );

    ctx.restore();

    ctx.lineWidth = Math.max(1, pieceW * 0.025);
    ctx.strokeStyle = "#ffffff";
    ctx.stroke(piece.path);

    ctx.restore();
  }

  // DRAW PUZZLE BOARD
  function drawBoard() {

    ctx.save();

    ctx.fillStyle = "#26364d";
    ctx.fillRect(boardX, boardY, boardW, boardH);

    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);

    ctx.strokeRect(boardX, boardY, boardW, boardH);

    ctx.setLineDash([]);

    ctx.fillStyle = "#f2d58a";
    ctx.font = `bold ${Math.max(10, pieceW * 0.3)}px Arial`;
    ctx.textAlign = "center";

    ctx.fillText(
      isEN ? "ASSEMBLE HERE" : "在这里完成拼图",
      boardX + boardW / 2,
      boardY + boardH / 2
    );

    ctx.restore();
  }

  // DRAW EVERYTHING
  function draw() {

    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#101827";
    ctx.fillRect(0, 0, W, H);

    drawBoard();

    pieces.filter(p => p.solved).forEach(drawPiece);

    pieces.filter(p => !p.solved && p !== dragging)
      .forEach(drawPiece);

    if (dragging) {
      drawPiece(dragging);
    }
  }

  // GET TOUCH / MOUSE POSITION
  function getPointerPosition(event) {

    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) * (W / rect.width),
      y: (event.clientY - rect.top) * (H / rect.height)
    };
  }

  // FIND PIECE
  function getPieceAt(x, y) {

    for (let i = pieces.length - 1; i >= 0; i--) {

      const p = pieces[i];

      if (p.solved) continue;

      const margin = pieceW * 0.2;

      if (
        x >= p.x - margin &&
        x <= p.x + pieceW + margin &&
        y >= p.y - margin &&
        y <= p.y + pieceH + margin
      ) {
        return p;
      }
    }

    return null;
  }

  // DRAG PIECES
  canvas.addEventListener("pointerdown", function(event) {

    event.preventDefault();

    const pos = getPointerPosition(event);
    const piece = getPieceAt(pos.x, pos.y);

    if (!piece) return;

    dragging = piece;

    offsetX = pos.x - piece.x;
    offsetY = pos.y - piece.y;

    canvas.setPointerCapture(event.pointerId);

    draw();
  });

  canvas.addEventListener("pointermove", function(event) {

    if (!dragging) return;

    event.preventDefault();

    const pos = getPointerPosition(event);

    dragging.x = pos.x - offsetX;
    dragging.y = pos.y - offsetY;

    draw();
  });

  function finishDragging() {

    if (!dragging) return;

    const targetX = boardX + dragging.col * pieceW;
    const targetY = boardY + dragging.row * pieceH;

    const distance = Math.hypot(
      dragging.x - targetX,
      dragging.y - targetY
    );

    if (distance < pieceW * 0.4) {

      dragging.x = targetX;
      dragging.y = targetY;
      dragging.solved = true;

      completed++;

      status.textContent = isEN
        ? `${completed} / ${PIECE_COUNT} PIECES COMPLETED`
        : `已完成 ${completed} / ${PIECE_COUNT} 片`;

      if (completed === PIECE_COUNT && !quizShown) {

        quizShown = true;

        status.textContent = isEN
          ? "🎉 PUZZLE COMPLETED!"
          : "🎉 拼图完成！";

        showFoodQuiz();
      }
    }

    dragging = null;

    draw();
  }

  canvas.addEventListener("pointerup", finishDragging);
  canvas.addEventListener("pointercancel", finishDragging);

  // RANDOM FOOD HERITAGE QUESTION BANK
  const questionBank = [

    {
      en: "Nyonya cuisine is best known for combining which two culinary traditions?",
      zh: "娘惹饮食文化最主要融合了哪两种烹饪传统？",
      options: [
        ["Chinese and Malay", "华人与马来"],
        ["Indian and Japanese", "印度与日本"],
        ["Thai and Korean", "泰国与韩国"],
        ["Western and Chinese", "西方与华人"]
      ],
      correct: 0,
      factEN: "Nyonya cuisine developed through the blending of Chinese culinary traditions with local Malay ingredients, spices and cooking influences.",
      factZH: "娘惹饮食文化融合了华人烹饪传统与马来本地食材、香料及烹调方式，形成独特的风味。"
    },

    {
      en: "What is a common characteristic of Nyonya cooking?",
      zh: "娘惹料理常见的特色是什么？",
      options: [
        ["Using only raw ingredients", "只使用生食食材"],
        ["A rich blend of spices and herbs", "丰富的香料与香草搭配"],
        ["Avoiding all spices", "完全不使用香料"],
        ["Using only dairy products", "只使用乳制品"]
      ],
      correct: 1,
      factEN: "Nyonya cooking is known for its complex spice pastes, herbs and layers of flavour.",
      factZH: "娘惹料理以复杂的香料酱、香草及层次丰富的风味闻名。"
    },

    {
      en: "Which of these dishes is commonly associated with Nyonya food heritage?",
      zh: "以下哪一道料理常与娘惹饮食文化联系在一起？",
      options: [
        ["Sushi", "寿司"],
        ["Ayam Kapitan", "甲必丹鸡"],
        ["Kimchi", "泡菜"],
        ["Fish and Chips", "炸鱼薯条"]
      ],
      correct: 1,
      factEN: "Ayam Kapitan is a well-known Nyonya-style chicken dish prepared with aromatic spices.",
      factZH: "甲必丹鸡是一道著名的娘惹风味鸡肉料理，以香料烹调出浓郁风味。"
    },

    {
      en: "What is Kuih Pie Tee commonly known for?",
      zh: "小金杯（Kuih Pie Tee）最广为人知的特色是什么？",
      options: [
        ["A crispy pastry cup with filling", "装有馅料的酥脆小杯"],
        ["A steamed rice cake", "蒸制米糕"],
        ["A spicy noodle soup", "辛辣面汤"],
        ["A grilled fish dish", "烤鱼料理"]
      ],
      correct: 0,
      factEN: "Kuih Pie Tee features delicate crispy pastry cups filled with a savoury mixture, commonly including vegetables.",
      factZH: "小金杯以轻薄酥脆的外壳盛装咸香馅料，常见馅料包括蔬菜。"
    },

    {
      en: "Nyonya cuisine is also closely associated with which cultural identity?",
      zh: "娘惹饮食文化也与哪一种文化身份密切相关？",
      options: [
        ["Peranakan", "峇峇娘惹（Peranakan）"],
        ["Viking", "维京"],
        ["Mongolian", "蒙古"],
        ["Polynesian", "波利尼西亚"]
      ],
      correct: 0,
      factEN: "Peranakan heritage reflects a rich cultural blending, with food being one of its most recognisable expressions.",
      factZH: "峇峇娘惹文化体现了丰富的文化融合，而饮食正是其中最具代表性的文化表现之一。"
    }

  ];

  // SHOW RANDOM QUIZ
  function showFoodQuiz() {

    canvasArea.style.display = "none";
    quizArea.style.display = "flex";

    const question = questionBank[
      Math.floor(Math.random() * questionBank.length)
    ];

    const questionText = isEN ? question.en : question.zh;

    quizArea.innerHTML = `
      <div style="
        width:100%;
        max-width:650px;
        padding:24px;
        box-sizing:border-box;
        background:#17365D;
        border:1px solid #d4af37;
        border-radius:14px;
        text-align:center;
      ">

        <div style="font-size:35px;">🧩</div>

        <h2 style="color:#f2d58a;">
          ${isEN ? "FOOD HERITAGE QUIZ" : "饮食文化问答"}
        </h2>

        <p style="font-size:17px;line-height:1.6;">
          ${questionText}
        </p>

        <div id="nyonya-quiz-options"
          style="
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:12px;
            margin-top:22px;
          ">
        </div>

        <p id="nyonya-quiz-feedback"
          style="margin-top:18px;font-weight:bold;">
        </p>

      </div>
    `;

    const optionsContainer = document.getElementById(
      "nyonya-quiz-options"
    );

    const feedback = document.getElementById(
      "nyonya-quiz-feedback"
    );

    question.options.forEach(function(option, index) {

      const button = document.createElement("button");

      button.type = "button";
      button.textContent =
        String.fromCharCode(65 + index) + ". " +
        (isEN ? option[0] : option[1]);

      button.style.cssText = `
        padding:14px 8px;
        border:1px solid #d4af37;
        border-radius:9px;
        background:#f5f5f5;
        color:#17243a;
        font-size:14px;
        font-weight:bold;
        cursor:pointer;
      `;

      button.addEventListener("click", function() {

        if (index !== question.correct) {

          feedback.style.color = "#ff8b8b";

          feedback.textContent = isEN
            ? "Not quite! Please try again."
            : "不太正确，请再试一次。";

          return;
        }

        optionsContainer.querySelectorAll("button")
          .forEach(function(item) {
            item.disabled = true;
            item.style.cursor = "default";
          });

        button.style.background = "#dcfce7";
        button.style.borderColor = "#16a34a";

        showFoodHeritage(question);
      });

      optionsContainer.appendChild(button);
    });
  }

  // SHOW FUN FACT AND COMPLETION
  function showFoodHeritage(question) {

    quizArea.innerHTML = `
      <div style="
        width:100%;
        max-width:650px;
        padding:26px;
        box-sizing:border-box;
        background:#17365D;
        border:1px solid #d4af37;
        border-radius:14px;
        text-align:center;
      ">

        <div style="font-size:48px;">🎉</div>

        <h2 style="color:#f2d58a;">
          ${isEN ? "CORRECT!" : "答对了！"}
        </h2>

        <h3 style="color:#f2d58a;">
          ${isEN ? "DID YOU KNOW?" : "你知道吗？"}
        </h3>

        <p style="line-height:1.8;text-align:left;">
          ${isEN ? question.factEN : question.factZH}
        </p>

        <p style="line-height:1.8;text-align:left;">
          ${isEN
            ? "Dishes such as Ayam Kapitan, Asam Prawns and Kuih Pie Tee are commonly associated with Nyonya food heritage."
            : "甲必丹鸡、Asam 虾和小金杯等，都是具有代表性的娘惹饮食文化美食。"}
        </p>

        <div style="
          margin-top:24px;
          padding:18px;
          background:#dcfce7;
          color:#166534;
          border-radius:10px;
          font-size:20px;
          font-weight:bold;
        ">
          🏆 ${isEN
            ? "CHALLENGE COMPLETED!"
            : "挑战完成！"}
        </div>

      </div>
    `;
  }

  // LOAD IMAGE AND START GAME
  status.textContent = isEN
    ? "Loading puzzle..."
    : "正在载入拼图...";

  requestAnimationFrame(function() {

    if (!setupCanvas()) {
      status.textContent = isEN
        ? "Unable to initialise puzzle."
        : "无法初始化拼图。";
      return;
    }

    img.onload = function() {

      pieces = [];

      for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

          const piece = {
            row: row,
            col: col,
            x: trayX + col * (pieceW + 2),
            y: trayY + row * (pieceH + 2),
            solved: false,
            path: createPiecePath(row, col)
          };

          pieces.push(piece);
        }
      }

      // SHUFFLE PIECES
      for (let i = pieces.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        const tempX = pieces[i].x;
        const tempY = pieces[i].y;

        pieces[i].x = pieces[j].x;
        pieces[i].y = pieces[j].y;

        pieces[j].x = tempX;
        pieces[j].y = tempY;
      }

      status.textContent = isEN
        ? `0 / ${PIECE_COUNT} PIECES COMPLETED`
        : `已完成 0 / ${PIECE_COUNT} 片`;

      draw();
    };

    img.onerror = function() {

      status.textContent = isEN
        ? "Unable to load puzzle image. Please check the image link."
        : "无法载入拼图图片，请检查图片链接。";
    };

    img.src = imageUrl;
  });

}


// ANIMAL SOUND CHALLENGE INSTRUCTIONS
function showAnimalSoundInstructions() {
  const lang = localStorage.getItem("language") || "en";

  const challenge = normalChallenges.find(function(item) {
    return item.id === "animal-sound-challenge";
  });

  if (!challenge) return;

  const title = lang === "zh"
    ? challenge.zh
    : challenge.en;

  const instructions = challenge.instructions[lang] || challenge.instructions.en;
  const important = challenge.important[lang] || challenge.important.en;

  document.getElementById("challenge-detail-title").textContent = title;

  document.getElementById("challenge-detail-content").innerHTML = `
    <div class="challenge-instructions">
      <h3>${lang === "zh" ? "游戏说明" : "HOW TO PLAY"}</h3>
      <ol>
        ${instructions.map(function(item) {
          return `<li>${item}</li>`;
        }).join("")}
      </ol>

      <div class="challenge-important">
        <p>${important}</p>
      </div>

      <button onclick="startAnimalSoundGame()" style="
        background:#d7b46a;
        color:#071426;
        border:0;
        border-radius:8px;
        padding:15px 25px;
        font-weight:bold;
        width:100%;
        font-size:16px;
        cursor:pointer;
      ">
        ${lang === "zh" ? "开始游戏" : "START GAME"}
      </button>
    </div>
  `;

  document.getElementById("challenge-detail-content").style.display = "block";
}


// ANIMAL SOUND CHALLENGE - MAIN GAME
function startAnimalSoundGame() {
  const lang = localStorage.getItem("language") || "en";
  const isChinese = lang === "zh";

  const container = document.getElementById("challenge-game-container");
  if (!container) return;

  const animals = [
    { en: "Elephant", zh: "大象" },
    { en: "Whale", zh: "鲸鱼" },
    { en: "Owl", zh: "猫头鹰" },
    { en: "Koala", zh: "无尾熊" },
    { en: "Panda", zh: "熊猫" },
    { en: "Cricket", zh: "蟋蟀" },
    { en: "Horse", zh: "马" },
    { en: "Bat", zh: "蝙蝠" },
    { en: "Cockroach", zh: "蟑螂" },
    { en: "Gecko", zh: "壁虎" },
    { en: "Ant", zh: "蚂蚁" },
    { en: "Moth", zh: "飞蛾" },
    { en: "Squid", zh: "鱿鱼" },
    { en: "Cow", zh: "牛" },
    { en: "Turtle", zh: "乌龟" },
    { en: "Mouse", zh: "老鼠" },
    { en: "Frog", zh: "青蛙" },
    { en: "Sheep", zh: "绵羊" },
    { en: "Rabbit", zh: "兔子" },
    { en: "Snake", zh: "蛇" },
    { en: "Monkey", zh: "猴子" },
    { en: "Goldfish", zh: "金鱼" },
    { en: "Crab", zh: "螃蟹" },
    { en: "Crocodile", zh: "鳄鱼" },
    { en: "Butterfly", zh: "蝴蝶" },
    { en: "Kangaroo", zh: "袋鼠" }
  ];

  let score = 0;
  let remaining = animals.slice();
  let currentAnimal = null;

  function renderGame() {
    container.innerHTML = `
      <div style="
        background:linear-gradient(145deg,#10233c,#071426);
        color:#f7f5ef;
        border:1px solid rgba(215,180,106,.55);
        border-radius:14px;
        padding:22px;
        text-align:center;
      ">

        <h2 style="color:#f1d99e;">
          ${isChinese ? "动物声音大挑战" : "ANIMAL SOUND CHALLENGE"}
        </h2>

        <div style="
          font-size:28px;
          font-weight:bold;
          color:#d7b46a;
          margin:20px 0 5px;
        ">
          ${score} / 8
        </div>

        <p style="color:#aab4c2;">
          ${isChinese ? "答对题数" : "CORRECT ANSWERS"}
        </p>

        <div style="
          background:#263a50;
          border-radius:20px;
          height:10px;
          overflow:hidden;
          margin:15px 0 25px;
        ">
          <div style="
            background:#d7b46a;
            height:100%;
            width:${score / 8 * 100}%;
            transition:width .3s;
          "></div>
        </div>

        ${
          currentAnimal
          ? `
            <div style="
              background:#152d48;
              border:1px solid rgba(215,180,106,.35);
              border-radius:12px;
              padding:30px 15px;
              margin-bottom:20px;
            ">
              <p style="color:#d7b46a;font-size:14px;">
                ${isChinese ? "你的动物题目" : "YOUR ANIMAL"}
              </p>

              <h2 style="
                font-size:30px;
                color:white;
                margin:20px 0;
              ">
                ${isChinese ? currentAnimal.zh : currentAnimal.en}
                </h2>

              <p style="color:#aab4c2;">
                ${isChinese
                  ? "请模仿这个动物的声音！"
                  : "IMITATE THIS ANIMAL'S SOUND!"}
              </p>
            </div>

            <div style="display:flex;gap:10px;">
              <button id="animal-correct-btn" style="
                flex:1;
                background:#d7b46a;
                color:#071426;
                border:0;
                border-radius:8px;
                padding:14px 8px;
                font-weight:bold;
              ">
                ${isChinese ? "答对 ✓" : "CORRECT ✓"}
              </button>
            
              <button id="animal-skip-btn" style="
                flex:1;
                background:#29435c;
                color:white;
                border:1px solid #d7b46a;
                border-radius:8px;
                padding:14px 8px;
                font-weight:bold;
              ">
                ${isChinese ? "跳过 →" : "SKIP →"}
              </button>
            </div>
          `
          : `
            <div style="
              background:#152d48;
              border-radius:12px;
              padding:25px 15px;
            ">
              <h3 style="color:#f1d99e;">
                ${isChinese ? "准备开始挑战？" : "READY FOR THE CHALLENGE?"}
              </h3>

              <p style="color:#aab4c2;">
                ${isChinese
                  ? "抽取动物，开始你的声音挑战！"
                  : "Draw an animal and start making some noise!"}
              </p>

              <button id="animal-draw-btn" style="
                background:#d7b46a;
                color:#071426;
                border:0;
                border-radius:8px;
                padding:15px 25px;
                font-weight:bold;
                width:100%;
                font-size:16px;
              ">
                ${isChinese ? "抽取动物" : "DRAW ANIMAL"}
              </button>
            </div>
          `
        }

        <p style="
          color:#aab4c2;
          font-size:12px;
          margin-top:22px;
        ">
          ${isChinese
            ? "只能模仿声音，不允许使用动作。"
            : "SOUNDS ONLY. NO GESTURES OR BODY MOVEMENTS."}
        </p>

      </div>
    `;

    const drawBtn = document.getElementById("animal-draw-btn");
    if (drawBtn) {
      drawBtn.addEventListener("click", drawAnimal);
    }

    const correctBtn = document.getElementById("animal-correct-btn");
    if (correctBtn) {
      correctBtn.addEventListener("click", function() {
        score++;
    
        if (score >= 8) {
          showCompleted();
          return;
        }
    
        drawAnimal();
      });
    }

    const skipBtn = document.getElementById("animal-skip-btn");
    if (skipBtn) {
      skipBtn.addEventListener("click", function() {
        drawAnimal();
      });
    }
  } // CLOSE renderGame()


  function drawAnimal() {
    if (remaining.length === 0) {
      showCompleted();
      return;
    }

    const randomIndex = Math.floor(Math.random() * remaining.length);
    currentAnimal = remaining.splice(randomIndex, 1)[0];

    renderGame();
  }


  function showCompleted() {
    container.innerHTML = `
      <div style="
        background:linear-gradient(145deg,#10233c,#071426);
        color:white;
        border:1px solid #d7b46a;
        border-radius:14px;
        padding:35px 20px;
        text-align:center;
      ">
        <div style="font-size:55px;">🏆</div>

        <h2 style="color:#f1d99e;">
          ${isChinese ? "挑战成功！" : "CHALLENGE COMPLETED!"}
        </h2>

        <h1 style="color:#d7b46a;font-size:38px;">
          ${score} / 8
        </h1>

        <p>
          ${isChinese
            ? "恭喜全队成功完成动物声音挑战！"
            : "Congratulations! Your team has completed the challenge!"}
        </p>
      </div>
    `;
  }

  renderGame();
}

// ==========================================
// THE HALAB MYSTERY - GAME DATA
// ==========================================

function getHalabAnswer() {
  return "A DIFFERENT POINT OF VIEW";
}

// ==========================================
// THE HALAB MYSTERY - RENDER GAME
// ==========================================

function startHalabMystery() {
  const gameContainer = document.getElementById("challenge-game-container");
  if (!gameContainer) return;

  const isEN = document.body.dataset.language !== "zh";
   
  const questionImage = "https://drive.google.com/thumbnail?id=1R5Qqcse0ptj_A7aqeAyP6Z_zw1uqt52D&sz=w1600";
  const bonusImage = "https://drive.google.com/thumbnail?id=1i2lUZyGGowuOEntXsnWAHVZKHzTIYTov&sz=w1600";

  
gameContainer.innerHTML = `
  <section class="halab-mystery-page">
    <div class="halab-mystery-content">

      <h1 class="halab-title">The Halab Mystery</h1>

      <div class="halab-instruction-card">
        <h3>${isEN ? "INSTRUCTION" : "游戏说明"}</h3>
        <p>
          ${isEN
            ? "Take a group picture with the Halab logo outside. Then solve the coded message."
            : "在店外与 Halab Logo 拍摄团队照，然后破解隐藏密码。"}
        </p>
      </div>

      <h2 class="halab-subtitle">
        ${isEN ? "DECIPHER THE CODED MESSAGE" : "破解隐藏密码"}
      </h2>

      <div class="halab-question-card">
        <h3>${isEN ? "BONUS CLUE" : "额外线索"}</h3>
        <p>
          ${isEN
            ? "Study this image carefully. Can you discover the hidden decoding method?"
            : "仔细观察这张图片，你能找出隐藏的解密方式吗？"}
        </p>
        <div class="halab-question-image">
          <img src="${bonusImage}" alt="Halab Bonus Clue" loading="lazy">
        </div>
      </div>

      <div class="halab-question-card">
        <h3>${isEN ? "QUESTION" : "问题"}</h3>

        <div class="halab-question-image">
          <img src="${questionImage}" alt="Halab Question" loading="lazy">
        </div>

        <input
          type="text"
          id="halab-answer"
          class="halab-answer-input"
          placeholder="${isEN ? "Enter your answer..." : "输入答案..."}"
          autocomplete="off"
          onkeydown="if(event.key === 'Enter') checkHalabAnswer()"
        >

        <button
          class="action-button halab-submit-button"
          type="button"
          onclick="checkHalabAnswer()"
        >
          ${isEN ? "SUBMIT" : "提交答案"}
        </button>

        <div class="halab-answer-status" id="halab-status">
          ${isEN ? "NOT SOLVED" : "尚未解开"}
        </div>
      </div>

      <div class="halab-completion-message" id="halab-completion-message" style="display:none;">
        ${isEN ? "SUCCESS! MYSTERY SOLVED!" : "成功！谜题破解！"}
      </div>

    </div>
  </section>

  <style>
    .halab-mystery-page {
      padding: 25px 16px 50px;
    }

    .halab-mystery-content {
      width: 100%;
      max-width: 950px;
      margin: 0 auto;
      text-align: center;
    }

    .halab-title {
      font-size: clamp(26px, 5vw, 42px);
      font-weight: 800;
      letter-spacing: 2px;
      margin: 15px 0 25px;
    }

    .halab-instruction-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(212,175,55,0.35);
      border-radius: 14px;
      padding: 18px 15px;
      margin: 20px auto 30px;
      max-width: 700px;
    }

    .halab-instruction-card h3 {
      font-size: 16px;
      margin: 5px 0 12px;
      letter-spacing: 1px;
    }

    .halab-instruction-card p {
      line-height: 1.7;
      margin: 0;
    }

    .halab-subtitle {
      font-size: 17px;
      letter-spacing: 2px;
      margin: 20px 0;
    }

    .halab-question-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(212,175,55,0.35);
      border-radius: 14px;
      padding: 18px 12px;
      margin: 20px auto;
      max-width: 700px;
    }

    .halab-question-card h3 {
      font-size: 16px;
      margin: 5px 0 18px;
      letter-spacing: 1px;
    }

    .halab-question-image img {
      width: 100%;
      max-width: 550px;
      height: auto;
      border-radius: 10px;
      margin-bottom: 15px;
    }

    .halab-answer-input {
      width: 100%;
      max-width: 500px;
      box-sizing: border-box;
      padding: 12px 10px;
      border-radius: 8px;
      border: 1px solid rgba(212,175,55,0.5);
      background: rgba(0,0,0,0.25);
      color: inherit;
      font-size: 15px;
      text-align: center;
      margin-bottom: 12px;
    }

    .halab-submit-button {
      display: block !important;
      width: 100%;
      max-width: 500px;
      margin-left: auto !important;
      margin-right: auto !important;
      text-align: center;
    }

    .halab-answer-status {
      margin-top: 13px;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 1px;
      color: #999;
    }

    .halab-answer-status.correct {
      color: #22c55e;
    }

    .halab-answer-status.incorrect {
      color: #ef4444;
    }

    .halab-completion-message {
      color: #22c55e;
      font-size: 19px;
      font-weight: 800;
      margin: 25px 0;
    }

    @media(max-width:650px) {
      .halab-question-card,
      .halab-instruction-card {
        padding: 18px;
      }
    }
  </style>
`;
}

// ==========================================
// THE HALAB MYSTERY - CHECK ANSWER
// ==========================================

function checkHalabAnswer() {
  const input = document.getElementById("halab-answer");
  const status = document.getElementById("halab-status");
  const completionMessage = document.getElementById("halab-completion-message");

  if (!input || !status || !completionMessage) return;

  const userAnswer = input.value
    .trim()
    .replace(/\s+/g, " ")
    .toUpperCase();

  const correctAnswer = getHalabAnswer()
    .trim()
    .replace(/\s+/g, " ")
    .toUpperCase();

  const isEN = document.body.dataset.language !== "zh";

  if (userAnswer === correctAnswer) {
    status.className = "halab-answer-status correct";
    status.textContent = "✓ CORRECT";

    completionMessage.style.display = "block";

    input.disabled = true;

  } else {
    status.className = "halab-answer-status incorrect";
    status.textContent = isEN
      ? "✕ INCORRECT - TRY AGAIN"
      : "✕ 答案错误，请再试一次";
  }
}

// COW & FISH: WHERE DID THE FISH GO?
function startCowFishMystery() {
  console.log("Cow & Fish function started!");

  const challenge = normalChallenges.find(
    item => item.id === "where-did-the-fish-go"
  );

  if (!challenge) {
    console.error("Cow & Fish challenge not found!");
    return;
  }

  console.log("Cow & Fish image:", challenge.image);

  const isEN = document.body.dataset.language !== "zh";
  const gameContainer = document.getElementById("challenge-game-container");

  if (!gameContainer) return;

  gameContainer.insertAdjacentHTML("beforeend", `
    <div id="cow-fish-game" style="
      margin-top:25px;
      padding:22px;
      background:#101b2d;
      border:1px solid #c6a45c;
      border-radius:14px;
      color:#fff;
    ">
      
      <h2 style="color:#d8b76a;text-align:center;">
        ${isEN ? "WHERE DID THE FISH GO?" : "鱼儿去哪儿了？"}
      </h2>
   
      <div style="width:100%; margin:16px 0; text-align:center;">
        <img
          src="${challenge.image}"
          alt="Cow and Fish Sculpture"
          style="width:100%; height:auto; display:block; border-radius:12px;">
      </div>
       
      <div style="background:#1b2a40;padding:14px;border-radius:8px;margin:18px 0;">
        <strong style="color:#d8b76a;">
          ${isEN ? "CLUE" : "提示"}
        </strong>
        <p style="margin:8px 0 0;">
          ${isEN
            ? "A = 1, B = 2, C = 3 ... Z = 26. Decode the numbers to reveal the hidden sentence."
            : "A = 1，B = 2，C = 3……Z = 26。解开数字密码，找出隐藏的句子。"}
        </p>
      </div>

      <input id="cow-fish-answer"
        type="text"
        placeholder="${isEN ? "Enter the hidden sentence..." : "输入你解出的句子……"}"
        style="
          width:100%;
          box-sizing:border-box;
          padding:14px;
          border-radius:8px;
          border:1px solid #c6a45c;
          background:#fff;
          color:#111;
          font-size:16px;
          margin-bottom:12px;
        "
      >

      <button onclick="checkCowFishAnswer()"
        style="
          width:100%;
          padding:14px;
          border:0;
          border-radius:8px;
          background:#c6a45c;
          color:#101b2d;
          font-weight:bold;
          font-size:16px;
          cursor:pointer;
        ">
        ${isEN ? "SUBMIT ANSWER" : "提交答案"}
      </button>

      <div id="cow-fish-result" style="margin-top:18px;"></div>
    </div>
  `);
}


// CHECK COW & FISH ANSWER
function checkCowFishAnswer() {
  const isEN = document.body.dataset.language !== "zh";
  const input = document.getElementById("cow-fish-answer");
  const result = document.getElementById("cow-fish-result");

  if (!input || !result) return;

  const answer = input.value
    .toUpperCase()
    .replace(/[^A-Z]/g, "");

  const correctAnswer = "THECITYCHANGEDTHEHISTORYSTAYED";

  if (answer !== correctAnswer) {
    result.innerHTML = `
      <p style="color:#ff7777;text-align:center;font-weight:bold;">
        ${isEN ? "INCORRECT. TRY AGAIN!" : "答案不正确，请再试一次！"}
      </p>
    `;
    return;
  }

  input.disabled = true;

  result.innerHTML = `
    <div style="
      padding:18px;
      border:1px solid #c6a45c;
      border-radius:10px;
      background:#172b29;
    ">
      <h2 style="color:#7ee0a0;text-align:center;">
        ✓ ${isEN ? "CORRECT!" : "回答正确！"}
      </h2>

      <h3 style="color:#d8b76a;text-align:center;">
        ${isEN ? "THE SECRET OF COW & FISH" : "牛与鱼背后的秘密"}
      </h3>

      <p style="line-height:1.8;">
        ${isEN
          ? "The fish never disappeared. Land reclamation changed the coastline, pushing the sea further away from this neighbourhood. What was once a fishing and trading area gradually became part of the inland city. Yet, its past remains in the name Lorong Ikan and the traditional dried seafood trade."
          : "鱼从来没有消失。填海工程改变了这里的海岸线，让原本靠近海边的地区逐渐变成内陆。但这里的历史并没有消失，它依然保留在 Lorong Ikan 的名字，以及传统的鱼干和海产贸易之中。"}
      </p>
    </div>
  `;
}

// ==========================================
// AMAH SPOT THE ODD
// ==========================================
function startAmahSpotTheOddOnes() {
  const gameContainer = document.getElementById("challenge-game-container");
  if (!gameContainer) return;

  const lang = document.body.dataset.language || "en";
  const zh = lang === "zh";

  let timeLeft = 60;
  let foundCount = 0;
  let timerInterval = null;
  let feedbackTimeout = null;
  let countdownInterval = null;
  let gameStarted = false;
  let gameEnded = false;

  const kitchenImage =
    "https://raw.githubusercontent.com/Kenneth5187/georgetown-urban-sprint/main/images/amah-kitchen.png";

  const objects = [
    { id: "tablet", name: zh ? "平板电脑" : "Tablet", x: 18.5, y: 39.5, w: 9, h: 11 },
    { id: "pressure-cooker", name: zh ? "电压力锅" : "Electric Pressure Cooker", x: 51.5, y: 29.5, w: 9, h: 17 },
    { id: "microwave", name: zh ? "微波炉" : "Microwave", x: 65.5, y: 34, w: 14, h: 16 },
    { id: "electric-toothbrush", name: zh ? "电动牙刷" : "Electric Toothbrush", x: 81.5, y: 34, w: 3.5, h: 18 },
    { id: "wireless-earbuds", name: zh ? "无线耳机" : "Wireless Earbuds", x: 20, y: 59, w: 5, h: 9 },
    { id: "water-bottle", name: zh ? "塑料水瓶" : "Plastic Water Bottle", x: 93.5, y: 33, w: 5, h: 19 }
  ];

  gameContainer.innerHTML = `
    <div id="amah-game"
      style="width:100%;max-width:900px;margin:0 auto;color:#fff;text-align:center;">

      <h2 style="font-size:28px;margin:0 0 8px;">
        ${zh ? "找出不寻常的物品！" : "SPOT THE ODD ONES!"}
      </h2>

      <p style="margin-bottom:18px;">
        ${zh
          ? "找出所有6件摆放不合理的物品！"
          : "Find all 6 objects that look out of place!"}
      </p>

      <div style="display:flex;justify-content:space-between;
        align-items:center;margin-bottom:12px;gap:10px;">

        <div style="font-size:18px;">
          ${zh ? "已找到：" : "FOUND:"}
          <span id="amah-found">0</span>/6
        </div>

        <div style="font-size:22px;font-weight:bold;">
          ${zh ? "时间：" : "TIME:"}
          <span id="amah-time">60</span>s
        </div>
      </div>

      <div id="amah-scene"
        style="position:relative;width:100%;overflow:hidden;
        border-radius:12px;line-height:0;">

        <img src="${kitchenImage}"
          alt="${zh ? "传统厨房场景" : "A traditional kitchen scene"}"
          draggable="false"
          style="display:block;width:100%;height:auto;
          user-select:none;-webkit-user-drag:none;">

        <div id="amah-feedback"
          style="position:absolute;inset:0;display:flex;
          align-items:center;justify-content:center;
          pointer-events:none;font-size:clamp(20px,4vw,34px);
          font-weight:900;text-shadow:0 2px 8px #000;
          line-height:1.2;">
        </div>
      </div>

      <div id="amah-ready"
        style="margin-top:18px;padding:22px 14px;
        background:#222;border-radius:12px;">

        <h2 style="font-size:28px;margin:0 0 10px;">
          ${zh ? "准备好了吗？" : "GET READY?"}
        </h2>

        <p style="margin:0 0 18px;line-height:1.5;">
          ${zh
            ? "集合你的队伍，仔细观察厨房。在时间结束前找出全部6件不寻常的物品！"
            : "Gather your team and observe the kitchen carefully. Find all 6 odd objects before time runs out!"}
        </p>

        <button id="amah-start-button"
          style="padding:14px 30px;border:0;border-radius:8px;
          background:#d4af37;color:#171717;font-size:18px;
          font-weight:900;cursor:pointer;">
          ${zh ? "开始挑战" : "START CHALLENGE"}
        </button>
      </div>

      <div id="amah-result"
        style="display:none;padding:24px 12px;margin-top:16px;
        border-radius:12px;background:#222;line-height:1.5;">

        <h2 id="amah-result-title"></h2>
        <p id="amah-result-message"></p>
      </div>
    </div>
  `;

  const scene = document.getElementById("amah-scene");
  const timeDisplay = document.getElementById("amah-time");
  const foundDisplay = document.getElementById("amah-found");
  const feedback = document.getElementById("amah-feedback");
  const readyPanel = document.getElementById("amah-ready");
  const startButton = document.getElementById("amah-start-button");
  const result = document.getElementById("amah-result");
  const resultTitle = document.getElementById("amah-result-title");
  const resultMessage = document.getElementById("amah-result-message");

  // Game cannot be clicked before starting.
  scene.style.pointerEvents = "none";

  function showFeedback(message, color) {
    clearTimeout(feedbackTimeout);

    feedback.textContent = message;
    feedback.style.color = color;

    feedbackTimeout = setTimeout(() => {
      feedback.textContent = "";
    }, 900);
  }

  function endGame(won) {
    if (gameEnded) return;

    gameEnded = true;
    gameStarted = false;

    clearInterval(timerInterval);
    clearInterval(countdownInterval);
    clearTimeout(feedbackTimeout);

    scene.style.pointerEvents = "none";
    result.style.display = "block";

    resultTitle.textContent = won
      ? (zh ? "挑战成功！" : "CHALLENGE COMPLETED!")
      : (zh ? "时间到！" : "TIME'S UP!");

    resultMessage.textContent = won
      ? (zh
          ? "团队合作得非常好！你们成功找出了全部6件物品。"
          : "Excellent teamwork! You found all 6 objects.")
      : (zh
          ? `你们找出了6件物品中的${foundCount}件。下次再接再厉！`
          : `You found ${foundCount} out of 6 objects. Better luck next time!`);
  }

  function wrongAnswer() {
    if (!gameStarted || gameEnded) return;

    timeLeft = Math.max(0, timeLeft - 5);
    timeDisplay.textContent = timeLeft;

    showFeedback(
      zh ? "答错了！扣除5秒！" : "WRONG! -5 SECONDS",
      "#ff4444"
    );

    if (timeLeft <= 0) {
      endGame(false);
    }
  }

  // Create the six clickable object zones.
  objects.forEach(object => {
    const target = document.createElement("button");

    target.type = "button";
    target.setAttribute("aria-label", object.name);

    target.style.cssText = `
      position:absolute;
      left:${object.x}%;
      top:${object.y}%;
      width:${object.w}%;
      height:${object.h}%;
      padding:0;
      margin:0;
      border:2px solid transparent;
      border-radius:8px;
      background:transparent;
      cursor:pointer;
      z-index:2;
      -webkit-tap-highlight-color:transparent;
    `;

    let found = false;

    target.addEventListener("click", event => {
      event.stopPropagation();

      if (!gameStarted || gameEnded || found) return;

      found = true;
      foundCount++;

      target.style.background = "rgba(46,204,113,0.35)";
      target.style.border = "3px solid #2ecc71";
      target.style.cursor = "default";

      target.innerHTML = `
        <span style="display:flex;width:100%;height:100%;
          align-items:center;justify-content:center;
          color:#fff;font-size:clamp(16px,3vw,28px);
          font-weight:900;text-shadow:0 2px 5px #000;">
          ✓
        </span>
      `;

      foundDisplay.textContent = foundCount;

      showFeedback(
        zh ? "答对了！✓" : "CORRECT! ✓",
        "#2ecc71"
      );

      if (foundCount === 6) {
        endGame(true);
      }
    });

    scene.appendChild(target);
  });

  // Clicking outside the objects is incorrect.
  scene.addEventListener("click", () => {
    wrongAnswer();
  });

  // Start only when the player presses the button.
  startButton.addEventListener("click", () => {
    if (gameStarted || gameEnded) return;

    startButton.disabled = true;
    readyPanel.style.display = "none";

    let count = 3;

    feedback.textContent = count;
    feedback.style.color = "#d4af37";
    feedback.style.fontSize = "clamp(50px,12vw,90px)";

    countdownInterval = setInterval(() => {
      count--;

      if (count > 0) {
        feedback.textContent = count;
      } else {
        clearInterval(countdownInterval);

        feedback.textContent = zh ? "开始！" : "GO!";
        scene.style.pointerEvents = "auto";
        gameStarted = true;

        feedbackTimeout = setTimeout(() => {
          feedback.textContent = "";
          feedback.style.fontSize = "clamp(20px,4vw,34px)";
        }, 700);

        // The 60-second timer starts only after GO!
        timerInterval = setInterval(() => {
          if (gameEnded) return;

          timeLeft = Math.max(0, timeLeft - 1);
          timeDisplay.textContent = timeLeft;

          if (timeLeft <= 0) {
            endGame(false);
          }
        }, 1000);
      }
    }, 1000);
  });
}


// ========================================
// DON'T BLINK! GAME
// ========================================
function startDontBlinkGame() {
  const gameContainer = document.getElementById("challenge-game-container");
  if (!gameContainer) return;

  // Clear previous game
  gameContainer.innerHTML = "";

  const lang = document.body.dataset.language || "en";
  const t = (en, zh) => lang === "en" ? en : zh;

  const BALL_COUNT = 12;
  const TARGET_COUNT = 1;
  const MEMORY_TIME = 3000;
  const SHUFFLE_TIME = 20000;
  const BALL_RADIUS = 22;

  const WIDTH = 440;
  const HEIGHT = 440;
  const CENTER_X = WIDTH / 2;
  const CENTER_Y = HEIGHT / 2;
  const ARENA_RADIUS = WIDTH / 2 - BALL_RADIUS - 5;

  let balls = [];
  let animationFrame = null;
  let gameTimer = null;
  let gamePhase = "ready";
  let startTime = 0;
  let correctSelections = 0;

  gameContainer.innerHTML = `
    <div id="dont-blink-game" style="
      width:100%;
      max-width:460px;
      margin:auto;
      text-align:center;
      color:white;
      font-family:Montserrat,sans-serif;
    ">

      <div id="dont-blink-status" style="
        font-size:20px;
        font-weight:bold;
        margin-bottom:12px;
      ">${t("MEMORIZE THE GREEN BALLS!", "记住绿色的球！")}</div>

      <div id="dont-blink-timer" style="
        font-size:16px;
        margin-bottom:15px;
      ">3</div>

      <canvas id="dont-blink-canvas" style="
        width:100%;
        max-width:440px;
        aspect-ratio:1/1;
        display:block;
        margin:auto;
        background:#101827;
        border:3px solid #d4af37;
        border-radius:50%;
        touch-action:manipulation;
      "></canvas>

      <div id="dont-blink-message" style="
        min-height:45px;
        margin-top:15px;
        font-size:16px;
      ">${t("Watch carefully!", "仔细观察！")}</div>

      <button id="dont-blink-restart" style="
        display:block;
        margin:15px auto;
        padding:12px 28px;
        border:0;
        border-radius:8px;
        background:#d4af37;
        color:#111;
        font-weight:bold;
        cursor:pointer;
      ">${t("START GAME", "开始游戏")}</button>

    </div>
  `;

  const canvas = document.getElementById("dont-blink-canvas");
  const ctx = canvas.getContext("2d");
  const status = document.getElementById("dont-blink-status");
  const timerDisplay = document.getElementById("dont-blink-timer");
  const message = document.getElementById("dont-blink-message");
  const restartButton = document.getElementById("dont-blink-restart");

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createBalls() {
    balls = [];

    const positions = [];

    for (let i = 0; i < BALL_COUNT; i++) {
      let x, y;
      let attempts = 0;

      do {
        const angle = random(0, Math.PI * 2);
        const distance = Math.sqrt(Math.random()) * ARENA_RADIUS;

        x = CENTER_X + Math.cos(angle) * distance;
        y = CENTER_Y + Math.sin(angle) * distance;

        attempts++;
      } while (
        positions.some(p =>
          Math.hypot(p.x - x, p.y - y) < BALL_RADIUS * 2.5
        ) && attempts < 5000
      );

      positions.push({ x, y });
    }

    // Choose two different target balls
    const targetIndexes = [];

    while (targetIndexes.length < TARGET_COUNT) {
      const index = Math.floor(Math.random() * BALL_COUNT);

      if (!targetIndexes.includes(index)) {
        targetIndexes.push(index);
      }
    }

    balls = positions.map((position, index) => ({
      x: position.x,
      y: position.y,
      vx: random(-7, 7),
      vy: random(-7, 7),
      isTarget: targetIndexes.includes(index),
      isRevealed: false,
      isSelectedCorrect: false
    }));

    // Prevent balls from starting almost stationary
    balls.forEach(ball => {
      if (Math.hypot(ball.vx, ball.vy) < 3) {
        ball.vx = random(-7, 7);
        ball.vy = random(-7, 7);
      }
    });
  }

  function drawBalls() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    balls.forEach(ball => {
      const showGreen =
        (gamePhase === "memorize" && ball.isTarget) ||
        (gamePhase === "finished" && ball.isTarget);

      // Draw ball
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, BALL_RADIUS, 0, Math.PI * 2);

      ctx.fillStyle = showGreen ? "#20d66b" : "#e53935";
      ctx.fill();

      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,255,255,0.8)";
      ctx.stroke();

      // Gold ring for correctly selected balls
      if (ball.isSelectedCorrect && gamePhase !== "memorize") {
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, BALL_RADIUS + 5, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#d4af37";
        ctx.stroke();
      }
    });
  }

  function keepBallInsideCircle(ball) {
    const dx = ball.x - CENTER_X;
    const dy = ball.y - CENTER_Y;
    const distance = Math.hypot(dx, dy);

    if (distance >= ARENA_RADIUS && distance > 0) {
      const nx = dx / distance;
      const ny = dy / distance;

      // Reflect only if the ball is moving outwards
      const outwardVelocity = ball.vx * nx + ball.vy * ny;

      if (outwardVelocity > 0) {
        ball.vx -= 2 * outwardVelocity * nx;
        ball.vy -= 2 * outwardVelocity * ny;
      }

      // Keep the ball within the circular boundary
      ball.x = CENTER_X + nx * ARENA_RADIUS;
      ball.y = CENTER_Y + ny * ARENA_RADIUS;
    }
  }

  function moveBalls() {
    // Move all balls
    balls.forEach(ball => {
      ball.x += ball.vx;
      ball.y += ball.vy;

      keepBallInsideCircle(ball);
    });

    // Ball-to-ball collision detection
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i];
        const b = balls[j];

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy);
        const minDistance = BALL_RADIUS * 2;

        if (distance < minDistance && distance > 0) {
          const nx = dx / distance;
          const ny = dy / distance;

          const relativeVelocity =
            (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;

          if (relativeVelocity < 0) {
            const impulse = relativeVelocity;

            a.vx += impulse * nx;
            a.vy += impulse * ny;

            b.vx -= impulse * nx;
            b.vy -= impulse * ny;
          }

          // Separate overlapping balls
          const overlap = minDistance - distance;

          a.x -= nx * overlap / 2;
          a.y -= ny * overlap / 2;

          b.x += nx * overlap / 2;
          b.y += ny * overlap / 2;

          keepBallInsideCircle(a);
          keepBallInsideCircle(b);
        }
      }
    }
  }

  function animate() {
    if (gamePhase !== "moving") return;

    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, SHUFFLE_TIME - elapsed);

    timerDisplay.textContent =
      `${t("MOVING", "移动中")}: ${(remaining / 1000).toFixed(1)}s`;

    moveBalls();
    drawBalls();

    if (elapsed >= SHUFFLE_TIME) {
      stopGame();
      return;
    }

    animationFrame = requestAnimationFrame(animate);
  }

  function stopGame() {
    gamePhase = "select";

    cancelAnimationFrame(animationFrame);

    status.textContent = t(
      "FIND THE TWO ORIGINAL GREEN BALLS!",
      "找出原本的两个绿色球！"
    );

    timerDisplay.textContent = t("SELECT NOW", "现在选择");

    message.textContent = t(
      "Choose both balls that were originally green!",
      "选出原本的两个绿色球！"
    );

    drawBalls();
  }

  function handleSelection(event) {
    if (gamePhase !== "select") return;

    const rect = canvas.getBoundingClientRect();

    const scaleX = WIDTH / rect.width;
    const scaleY = HEIGHT / rect.height;

    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    const selectedBall = balls.find(ball =>
      Math.hypot(ball.x - x, ball.y - y) <= BALL_RADIUS + 8
    );

    if (!selectedBall || selectedBall.isSelectedCorrect) return;

    // Wrong selection ends the game
    if (!selectedBall.isTarget) {
      gamePhase = "finished";

      status.textContent = t("WRONG!", "答错了！");

      message.textContent = t(
        "The two original green balls are highlighted.",
        "原本的两个绿色球已经为你标示出来了。"
      );

      drawBalls();

      restartButton.textContent = t("PLAY AGAIN", "再玩一次");
      restartButton.style.display = "block";

      return;
    }

    // Correct selection
    selectedBall.isSelectedCorrect = true;
    correctSelections++;

    if (correctSelections === TARGET_COUNT) {
      gamePhase = "finished";

      status.textContent = t("PERFECT! YOU FOUND BOTH!", "完美！两个都找到了！");

      message.textContent = t(
        "Excellent memory and concentration!",
        "记忆力和专注力都非常出色！"
      );

      drawBalls();

      restartButton.textContent = t("PLAY AGAIN", "再玩一次");
      restartButton.style.display = "block";

      return;
    }

    // First correct selection: continue searching
    status.textContent = t("ONE FOUND! FIND THE SECOND!", "找到一个了！继续找第二个！");

    message.textContent = t(
      "1 of 2 found. Keep going!",
      "已经找到 1 个，还剩 1 个！"
    );

    drawBalls();
  }

  function beginGame() {
    cancelAnimationFrame(animationFrame);
    clearInterval(gameTimer);

    gamePhase = "memorize";
    correctSelections = 0;

    createBalls();
    drawBalls();

    status.textContent = t(
      "MEMORIZE THE TWO GREEN BALLS!",
      "记住两个绿色的球！"
    );

    message.textContent = t(
      "Watch carefully!",
      "仔细观察！"
    );

    restartButton.style.display = "none";

    let remaining = Math.ceil(MEMORY_TIME / 1000);
    timerDisplay.textContent = remaining;

    gameTimer = setInterval(() => {
      remaining--;

      if (remaining > 0) {
        timerDisplay.textContent = remaining;
      } else {
        clearInterval(gameTimer);

        gamePhase = "moving";

        status.textContent = t(
          "DON'T BLINK!",
          "别眨眼！"
        );

        message.textContent = t(
          "Track both original green balls!",
          "追踪原本的两个绿色球！"
        );

        // All balls now appear red
        drawBalls();

        startTime = Date.now();
        animate();
      }
    }, 1000);
  }

  canvas.addEventListener("pointerdown", handleSelection);
  restartButton.addEventListener("click", beginGame);

  status.textContent = t("READY?", "准备好了吗？");
  timerDisplay.textContent = "3";

  message.textContent = t(
    "Remember the two green balls. Press START GAME when ready.",
    "记住两个绿色的球。准备好后，按下开始游戏。"
  );

  restartButton.textContent = t("START GAME", "开始游戏");
  restartButton.style.display = "block";
}

// ========================================
// COLOR PANIC! GAME
// ========================================
function startColorPanicGame() {
  const gameContainer = document.getElementById("challenge-game-container");
  if (!gameContainer) return;

  const lang = document.body.dataset.language || "en";
  const t = (en, zh) => lang === "en" ? en : zh;

  const COLORS = [
    { name: "RED", zh: "红色", hex: "#EF4444" },
    { name: "BLUE", zh: "蓝色", hex: "#3B82F6" },
    { name: "GREEN", zh: "绿色", hex: "#22C55E" },
    { name: "YELLOW", zh: "黄色", hex: "#FACC15" },
    { name: "PURPLE", zh: "紫色", hex: "#9333EA" },
    { name: "ORANGE", zh: "橙色", hex: "#F97316" }
  ];

  const TOTAL_ROUNDS = 20;

  let currentRound = 0;
  let correctAnswers = 0;
  let answered = false;
  let currentTarget = null;
  let currentOptions = [];
  let timeLeft = 60;
  let countdownInterval = null;
  let gameEnded = false;

  function colorName(name) {
    const color = COLORS.find(c => c.name === name);
    return color ? t(color.name, color.zh) : name;
  }

  gameContainer.innerHTML = `
    <div id="color-panic-game" style="
      width:100%;
      max-width:600px;
      margin:auto;
      padding:20px;
      box-sizing:border-box;
      background:#171923;
      border-radius:16px;
      color:white;
      text-align:center;
      font-family:Montserrat,sans-serif;
    ">

      <div style="
        font-size:22px;
        font-weight:800;
        margin-bottom:24px;
      ">COLOR PANIC!</div>

      <div id="color-panic-content"></div>

    </div>
  `;

  const content = document.getElementById("color-panic-content");

  function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function renderStartScreen() {
    content.innerHTML = `
      <div style="
        font-size:24px;
        font-weight:800;
        color:#FACC15;
        margin-bottom:18px;
      ">${t("HOW TO PLAY", "游戏说明")}</div>

      <div style="
        font-size:16px;
        line-height:1.8;
        margin-bottom:25px;
        color:#E5E7EB;
      ">
        ${t(
          "Look at the color shown in the box.<br>Choose the option with the matching color word.",
          "观察方块显示的颜色。<br>选择与方块颜色相符的正确选项。"
        )}
        <br><br>
        <strong style="color:#FACC15;">
          ${t(
            "IGNORE THE BACKGROUND AND FONT COLORS!",
            "不要被背景颜色和字体颜色误导！"
          )}
        </strong>
      </div>

      <button id="color-panic-start" style="
        padding:14px 35px;
        border:0;
        border-radius:8px;
        background:#D4AF37;
        color:#111;
        font-size:16px;
        font-weight:800;
        cursor:pointer;
      ">${t("START GAME", "开始游戏")}</button>
    `;

    document.getElementById("color-panic-start")
      .addEventListener("click", startRounds);
  }


   function createQuestion() {
     currentTarget = randomItem(COLORS);
   
     const wrongWords = COLORS.filter(
       color => color.name !== currentTarget.name
     );
   
     const wrongWord = randomItem(wrongWords);
   
     const wrongOption = {
       word: wrongWord.name,
       isCorrect: false,
       background: currentTarget.hex,
       fontColor: "#000000"
     };
   
     const correctOption = {
       word: currentTarget.name,
       isCorrect: true,
       background: wrongWord.hex,
       fontColor: "#000000"
     };
   
     currentOptions = shuffle([
       wrongOption,
       correctOption
     ]);
   
     answered = false;
   }


  function renderQuestion() {
    createQuestion();

    const optionHTML = currentOptions.map((option, index) => `
      <div style="min-width:0;">
        <button
          class="color-panic-option"
          data-index="${index}"
          style="
            width:100%;
            min-height:125px;
            padding:15px 8px;
            border:3px solid transparent;
            border-radius:14px;
            background:${option.background};
            color:${option.fontColor};
            font-size:clamp(18px,4vw,24px);
            font-weight:800;
            cursor:pointer;
            overflow-wrap:anywhere;
          "
        >${colorName(option.word)}</button>

        <div style="
          margin-top:7px;
          font-size:16px;
          color:white;
        ">${index === 0 ? "A" : "B"}</div>
      </div>
    `).join("");

    content.innerHTML = `
      <div style="
        display:flex;
        justify-content:space-between;
        align-items:center;
        color:#D1D5DB;
        font-size:15px;
        font-weight:700;
        margin-bottom:18px;
        gap:8px;
      ">
        <span>
          ${t("CORRECT ANSWERS", "答对题数")}:
          ${correctAnswers} / ${TOTAL_ROUNDS}
        </span>

        <span id="color-panic-timer" style="color:#FACC15;">
          ${t("TIME LEFT", "剩余时间")}: ${timeLeft}s
        </span>
      </div>

      <div style="
        color:#FACC15;
        font-size:clamp(22px,5vw,30px);
        font-weight:800;
        margin-bottom:22px;
      ">${t("WHAT COLOR IS THIS?", "这是什么颜色？")}</div>

      <div style="
        display:flex;
        justify-content:center;
        margin-bottom:22px;
      ">
        <div style="
          width:75px;
          height:75px;
          border-radius:10px;
          background:${currentTarget.hex};
          border:2px solid rgba(255,255,255,0.35);
        "></div>
      </div>

      <div style="
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:14px;
      ">
        ${optionHTML}
      </div>

      <div id="color-panic-feedback" style="
        min-height:35px;
        margin-top:20px;
        font-size:17px;
        font-weight:800;
      "></div>

      <button id="color-panic-next" style="
        display:none;
        margin:12px auto 0;
        padding:12px 28px;
        border:0;
        border-radius:8px;
        background:#D4AF37;
        color:#111;
        font-weight:800;
        cursor:pointer;
      ">${t("NEXT QUESTION", "下一题")}</button>
    `;

    content.querySelectorAll(".color-panic-option").forEach(button => {
      button.addEventListener("click", () => {
        handleAnswer(Number(button.dataset.index));
      });
    });

    document.getElementById("color-panic-next")
      .addEventListener("click", nextQuestion);
  }

  function handleAnswer(index) {
    if (answered || gameEnded) return;

    answered = true;

    const selected = currentOptions[index];

    const correctIndex = currentOptions.findIndex(
      option => option.isCorrect
    );

    const buttons = content.querySelectorAll(".color-panic-option");

    buttons.forEach((button, i) => {
      button.disabled = true;
      button.style.cursor = "default";

      if (i === correctIndex) {
        button.style.border = "3px solid #22C55E";
      }

      if (i === index && !selected.isCorrect) {
        button.style.border = "3px solid #EF4444";
      }
    });

    const feedback = document.getElementById("color-panic-feedback");

    if (selected.isCorrect) {
      correctAnswers++;

      feedback.textContent = t("CORRECT!", "答对了！");
      feedback.style.color = "#22C55E";

      setTimeout(() => {
        nextQuestion();
      }, 500);

    } else {
      feedback.textContent =
        t("WRONG! ANSWER: ", "答错了！正确答案：") +
        colorName(currentTarget.name);

      feedback.style.color = "#EF4444";

      setTimeout(() => {
        nextQuestion();
      }, 2000);
    }
  }

  function startCountdown() {
    clearInterval(countdownInterval);

    countdownInterval = setInterval(() => {
      timeLeft--;

      const timer = document.getElementById("color-panic-timer");

      if (timer) {
        timer.textContent =
          `${t("TIME LEFT", "剩余时间")}: ${timeLeft}s`;

        if (timeLeft <= 10) {
          timer.style.color = "#EF4444";
        }
      }

      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  }

  function endGame() {
    if (gameEnded) return;

    gameEnded = true;
    answered = true;

    clearInterval(countdownInterval);

    renderResults();
  }

  function nextQuestion() {
    if (gameEnded) return;

    currentRound++;

    if (correctAnswers >= TOTAL_ROUNDS) {
      gameEnded = true;
      clearInterval(countdownInterval);
      renderResults();
    } else {
      answered = false;
      renderQuestion();
    }
  }

  function renderResults() {
    content.innerHTML = `
      <div style="
        font-size:28px;
        font-weight:800;
        color:#FACC15;
        margin-bottom:20px;
      ">${t("GAME COMPLETED!", "挑战结束！")}</div>

      <div style="
        font-size:18px;
        margin-bottom:12px;
      ">${t(
        `You completed all ${TOTAL_ROUNDS} questions.`,
        `你完成了全部${TOTAL_ROUNDS}道题目。`
      )}</div>

      <div style="
        font-size:30px;
        font-weight:800;
        color:#22C55E;
        margin-bottom:25px;
      ">
        ${correctAnswers} / ${TOTAL_ROUNDS}
        ${t("CORRECT", "题答对")}
      </div>

      <button id="color-panic-restart" style="
        padding:14px 30px;
        border:0;
        border-radius:8px;
        background:#D4AF37;
        color:#111;
        font-weight:800;
        cursor:pointer;
      ">${t("PLAY AGAIN", "再玩一次")}</button>
    `;

    document.getElementById("color-panic-restart")
      .addEventListener("click", () => {
        currentRound = 0;
        correctAnswers = 0;
        startRounds();
      });
  }

  function startRounds() {
    clearInterval(countdownInterval);

    currentRound = 0;
    correctAnswers = 0;
    answered = false;
    timeLeft = 60;
    gameEnded = false;

    renderQuestion();
    startCountdown();
  }

  renderStartScreen();
}

// ========================================
// OPERATION DISARM
// ========================================
function startOperationDisarmGame() {

  const gameContainer = document.getElementById("challenge-game-container");
  if (!gameContainer) return;

  const lang = document.body.dataset.language || "en";
  const t = (en, zh) => lang === "en" ? en : zh;

  const puzzles = [
    {
      clues: [
        ["RED must appear before GREEN.", "红色必须排在绿色之前。"],
        ["YELLOW must appear immediately after RED.", "黄色必须紧接在红色之后。"],
        ["GREEN must appear immediately before PURPLE.", "绿色必须紧接在紫色之前。"],
        ["ORANGE must appear immediately after PURPLE.", "橙色必须紧接在紫色之后。"],
        ["BLUE must be in the last position.", "蓝色必须排在最后一个位置。"],
        ["ORANGE must appear before BLUE.", "橙色必须排在蓝色之前。"]
      ],
      answer: ["RED", "YELLOW", "GREEN", "PURPLE", "ORANGE", "BLUE"]
    },
    {
      clues: [
        ["ORANGE must appear immediately after BLUE.", "橙色必须紧接在蓝色之后。"],
        ["PURPLE must appear immediately after RED.", "紫色必须紧接在红色之后。"],
        ["GREEN must appear immediately after YELLOW.", "绿色必须紧接在黄色之后。"],
        ["ORANGE must appear before RED.", "橙色必须排在红色之前。"],
        ["PURPLE must appear before YELLOW.", "紫色必须排在黄色之前。"],
        ["BLUE must be in the first position.", "蓝色必须排在第一个位置。"]
      ],
      answer: ["BLUE", "ORANGE", "RED", "PURPLE", "YELLOW", "GREEN"]
    },
    {
      clues: [
        ["PURPLE must appear immediately after GREEN.", "紫色必须紧接在绿色之后。"],
        ["YELLOW must appear immediately after BLUE.", "黄色必须紧接在蓝色之后。"],
        ["RED must appear immediately after ORANGE.", "红色必须紧接在橙色之后。"],
        ["PURPLE must appear before BLUE.", "紫色必须排在蓝色之前。"],
        ["YELLOW must appear before ORANGE.", "黄色必须排在橙色之前。"],
        ["GREEN must be in the first position.", "绿色必须排在第一个位置。"]
      ],
      answer: ["GREEN", "PURPLE", "BLUE", "YELLOW", "ORANGE", "RED"]
    },
    {
      clues: [
        ["ORANGE must appear immediately after YELLOW.", "橙色必须紧接在黄色之后。"],
        ["RED must appear immediately after GREEN.", "红色必须紧接在绿色之后。"],
        ["PURPLE must appear immediately after BLUE.", "紫色必须紧接在蓝色之后。"],
        ["ORANGE must appear before GREEN.", "橙色必须排在绿色之前。"],
        ["RED must appear before BLUE.", "红色必须排在蓝色之前。"],
        ["YELLOW must be in the first position.", "黄色必须排在第一个位置。"]
      ],
      answer: ["YELLOW", "ORANGE", "GREEN", "RED", "BLUE", "PURPLE"]
    },
    {
      clues: [
        ["BLUE must appear immediately after PURPLE.", "蓝色必须紧接在紫色之后。"],
        ["ORANGE must appear immediately after YELLOW.", "橙色必须紧接在黄色之后。"],
        ["GREEN must appear immediately after RED.", "绿色必须紧接在红色之后。"],
        ["BLUE must appear before YELLOW.", "蓝色必须排在黄色之前。"],
        ["ORANGE must appear before RED.", "橙色必须排在红色之前。"],
        ["PURPLE must be in the first position.", "紫色必须排在第一个位置。"]
      ],
      answer: ["PURPLE", "BLUE", "YELLOW", "ORANGE", "RED", "GREEN"]
    }
  ];

  const colors = ["RED", "BLUE", "GREEN", "YELLOW", "PURPLE", "ORANGE"];

  const colorNames = {
    RED: ["RED", "红色"],
    BLUE: ["BLUE", "蓝色"],
    GREEN: ["GREEN", "绿色"],
    YELLOW: ["YELLOW", "黄色"],
    PURPLE: ["PURPLE", "紫色"],
    ORANGE: ["ORANGE", "橙色"]
  };

  const colorHex = {
    RED: "#a92732",
    BLUE: "#245a9c",
    GREEN: "#267449",
    YELLOW: "#b68a1e",
    PURPLE: "#70449f",
    ORANGE: "#c96525"
  };

  const colorName = color => colorNames[color][lang === "en" ? 0 : 1];

  let selected = [];
  let currentPuzzle = null;
  let previousPuzzleIndex = -1;
  let timeLeft = 120;
  let timerInterval = null;
  let finished = false;
  let attempts = 0;

  gameContainer.innerHTML = `
    <style>
      .disarm-app {
        max-width:800px;
        margin:20px auto;
        padding:24px;
        color:#f5f0e4;
        background:linear-gradient(145deg,#112135,#050e1a);
        border:1px solid #d6b15e77;
        border-radius:16px;
        font-family:Arial,sans-serif;
      }
      .disarm-app * { box-sizing:border-box; }
      .disarm-title {
        text-align:center;
        font-size:clamp(28px,6vw,42px);
        font-weight:900;
        letter-spacing:2px;
        color:#f4d98b;
      }
      .disarm-sub {
        text-align:center;
        color:#aab6c6;
        font-size:12px;
        letter-spacing:2px;
        margin:10px 0 24px;
      }
      .disarm-rule {
        height:1px;
        background:#d6b15e;
        margin:20px 0;
      }
      .disarm-intro {
        text-align:center;
        line-height:1.7;
        color:#d5deea;
      }
      .disarm-stats {
        display:flex;
        justify-content:center;
        flex-wrap:wrap;
        gap:8px;
        margin:20px 0;
      }
      .disarm-pill {
        border:1px solid #536276;
        border-radius:30px;
        padding:8px 12px;
        font-size:12px;
      }
      .disarm-gold { color:#f4d98b; }
      .disarm-primary {
        display:block;
        margin:22px auto;
        padding:14px 26px;
        border:0;
        border-radius:8px;
        background:linear-gradient(135deg,#f0d58c,#b88a36);
        color:#111827;
        font-weight:900;
        letter-spacing:1px;
        cursor:pointer;
      }
      .disarm-topbar {
        display:flex;
        justify-content:space-between;
        align-items:center;
        gap:10px;
        margin-bottom:18px;
        font-weight:800;
      }
      .disarm-timer {
        font-size:25px;
        color:#f4d98b;
        font-variant-numeric:tabular-nums;
      }
      .disarm-danger { color:#ff6666; }
      .disarm-meta {
        text-align:center;
        color:#aab6c6;
        font-size:11px;
        letter-spacing:1.5px;
        margin-bottom:14px;
      }
      .disarm-section-title {
        color:#d6b15e;
        font-size:12px;
        font-weight:800;
        letter-spacing:1.5px;
        margin:18px 0 10px;
      }
      .disarm-clues {
        display:grid;
        gap:8px;
      }
      .disarm-clue {
        background:#0a1728;
        border:1px solid #293b51;
        border-left:3px solid #d6b15e;
        padding:10px 13px;
        border-radius:6px;
        font-size:13px;
        line-height:1.5;
      }
      .disarm-sequence {
        display:grid;
        grid-template-columns:repeat(6,minmax(0,1fr));
        gap:7px;
        margin:15px 0;
      }
      .disarm-slot {
        height:52px;
        min-width:0;
        border:1px dashed #64748b;
        border-radius:8px;
        display:flex;
        align-items:center;
        justify-content:center;
        font-size:11px;
        font-weight:900;
        overflow:hidden;
      }
      .disarm-colors {
        display:grid;
        grid-template-columns:repeat(3,1fr);
        gap:9px;
      }
      .disarm-color {
        min-height:55px;
        border:2px solid #ffffff22;
        border-radius:8px;
        color:white;
        font-weight:900;
        letter-spacing:1px;
        cursor:pointer;
      }
      .disarm-color:disabled {
        opacity:.35;
        cursor:not-allowed;
      }
      .disarm-feedback {
        text-align:center;
        min-height:24px;
        margin-top:14px;
        font-size:13px;
        font-weight:800;
      }
      .disarm-secondary {
        display:block;
        margin:12px auto;
        padding:10px 18px;
        background:transparent;
        border:1px solid #63748a;
        color:#dbe5f1;
        border-radius:7px;
        cursor:pointer;
      }
      .disarm-note {
        text-align:center;
        color:#9baabd;
        font-size:11px;
        line-height:1.5;
        margin-top:16px;
      }
      .disarm-hidden { display:none !important; }
      .disarm-result {
        text-align:center;
        padding:20px 0;
      }
      .disarm-result h2 {
        font-size:28px;
        color:#f4d98b;
      }
      @media(max-width:430px) {
        .disarm-app { padding:16px; }
        .disarm-slot { height:45px; font-size:9px; }
        .disarm-color { font-size:12px; }
      }
    </style>

    <div class="disarm-app">
      <div class="disarm-title">OPERATION: DISARM</div>
      <div class="disarm-sub">${t("THINK TOGETHER. ACT AS ONE.", "团队思考，协力行动。")}</div>
      <div class="disarm-rule"></div>

      <div id="disarm-intro">
        <p class="disarm-intro">
          ${t(
            "Study the six clues, discuss the logic as a team, and enter the correct six-colour sequence before the countdown ends.",
            "仔细研究六条线索，与队友一起推理，并在倒计时结束前输入正确的六色顺序。"
          )}
        </p>

        <div class="disarm-stats">
          <span class="disarm-pill">${t("TEAM SIZE", "团队人数")} <b class="disarm-gold">3–6</b></span>
          <span class="disarm-pill">${t("TIME LIMIT", "限时")} <b class="disarm-gold">120 ${t("SECONDS", "秒")}</b></span>
          <span class="disarm-pill">${t("6 COLOURS", "6种颜色")}</span>
          <span class="disarm-pill">${t("5 LOGIC SETS", "5组逻辑题")}</span>
        </div>

        <button class="disarm-primary" id="disarm-start">
          ${t("START OPERATION", "开始任务")}
        </button>

        <p class="disarm-note">
          ${t(
            "All team members can discuss the clues together. Incorrect answers can be retried.",
            "所有队员都可以一起讨论线索。答错后仍可重新尝试。"
          )}
        </p>
      </div>

      <div id="disarm-game" class="disarm-hidden">
        <div class="disarm-topbar">
          <div>${t("DISARM PROTOCOL", "拆弹程序")}</div>
          <div class="disarm-timer" id="disarm-timer">02:00</div>
        </div>

        <div class="disarm-meta">
          ${t("ONE LOGIC SET • UNLIMITED RETRIES", "一组逻辑题 • 无限次尝试")}
        </div>

        <div class="disarm-section-title">
          ${t("MISSION INTEL — SIX LOGIC CLUES", "任务情报 — 六条逻辑线索")}
        </div>
        <div class="disarm-clues" id="disarm-clues"></div>

        <div class="disarm-section-title">
          ${t("ENTER THE SEQUENCE — SELECT COLOURS IN ORDER", "输入颜色顺序 — 按正确次序选择")}
        </div>
        <div class="disarm-sequence" id="disarm-sequence"></div>

        <div class="disarm-colors">
          <button class="disarm-color" data-color="RED" style="background:#a92732">RED</button>
          <button class="disarm-color" data-color="BLUE" style="background:#245a9c">BLUE</button>
          <button class="disarm-color" data-color="GREEN" style="background:#267449">GREEN</button>
          <button class="disarm-color" data-color="YELLOW" style="background:#b68a1e;color:#111">YELLOW</button>
          <button class="disarm-color" data-color="PURPLE" style="background:#70449f">PURPLE</button>
          <button class="disarm-color" data-color="ORANGE" style="background:#c96525">ORANGE</button>
        </div>

        <div class="disarm-feedback" id="disarm-feedback"></div>

        <button class="disarm-secondary" id="disarm-reset">
          ${t("CLEAR SEQUENCE", "清除顺序")}
        </button>

        <p class="disarm-note">
          ${t(
            "Incorrect answers will not change the clues. The timer continues running.",
            "答错不会更换线索，倒计时仍会继续。"
          )}
        </p>
      </div>

      <div id="disarm-result" class="disarm-hidden disarm-result">
        <h2 id="disarm-result-title"></h2>
        <p id="disarm-result-text"></p>
        <button class="disarm-primary" id="disarm-again">
          ${t("PLAY AGAIN", "再玩一次")}
        </button>
      </div>
    </div>
  `;

  const get = id => gameContainer.querySelector("#" + id);

  const intro = get("disarm-intro");
  const game = get("disarm-game");
  const result = get("disarm-result");
  const timerDisplay = get("disarm-timer");
  const cluesHost = get("disarm-clues");
  const sequenceHost = get("disarm-sequence");
  const feedback = get("disarm-feedback");
  const colorButtons = [...gameContainer.querySelectorAll(".disarm-color")];

  colorButtons.forEach(button => {
    button.textContent = colorName(button.dataset.color);
  });

  function showScreen(screen) {
    intro.classList.add("disarm-hidden");
    game.classList.add("disarm-hidden");
    result.classList.add("disarm-hidden");
    screen.classList.remove("disarm-hidden");
  }

  function formatTime() {
    const minutes = Math.floor(timeLeft / 60).toString().padStart(2, "0");
    const seconds = (timeLeft % 60).toString().padStart(2, "0");

    timerDisplay.textContent = `${minutes}:${seconds}`;
    timerDisplay.classList.toggle("disarm-danger", timeLeft <= 20);
  }

  function updateSequence() {
    const slots = [...sequenceHost.children];

    slots.forEach((slot, index) => {
      const value = selected[index];

      slot.textContent = value ? colorName(value) : String(index + 1).padStart(2, "0");
      slot.style.background = value ? colorHex[value] : "transparent";
      slot.style.borderStyle = value ? "solid" : "dashed";
      slot.style.borderColor = value ? "transparent" : "#64748b";
      slot.style.color = value === "YELLOW" ? "#111" : "#fff";
    });

    colorButtons.forEach(button => {
      button.disabled = finished || selected.includes(button.dataset.color);
    });
  }

  function loadCurrentPuzzle() {
    selected = [];

    cluesHost.innerHTML = "";

    currentPuzzle.clues.forEach((clue, index) => {
      const item = document.createElement("div");
      item.className = "disarm-clue";
      item.textContent = `${String(index + 1).padStart(2, "0")}. ${clue[lang === "en" ? 0 : 1]}`;
      cluesHost.appendChild(item);
    });

    sequenceHost.innerHTML = "";

    for (let i = 0; i < 6; i++) {
      const slot = document.createElement("div");
      slot.className = "disarm-slot";
      slot.textContent = String(i + 1).padStart(2, "0");
      sequenceHost.appendChild(slot);
    }

    feedback.textContent = "";
    updateSequence();
  }

  function endGame(success) {
    if (finished) return;

    finished = true;
    clearInterval(timerInterval);

    if (success) {
      get("disarm-result-title").textContent = t("CHALLENGE COMPLETED!", "挑战完成！");
      get("disarm-result-text").textContent = t(
        `Protocol accepted. Your team disarmed the bomb in ${attempts} attempt(s).`,
        `程序确认通过！你们的团队成功拆弹，共尝试了 ${attempts} 次。`
      );
    } else {
      get("disarm-result-title").textContent = t("TIME'S UP!", "时间到！");
      get("disarm-result-text").textContent = t(
        "Your team ran out of time. The operation was unsuccessful.",
        "你们的团队未能在时限内完成任务。行动失败。"
      );
    }

    showScreen(result);
    updateSequence();
  }

  function startNewRound() {
    clearInterval(timerInterval);

    let nextIndex;

    do {
      nextIndex = Math.floor(Math.random() * puzzles.length);
    } while (puzzles.length > 1 && nextIndex === previousPuzzleIndex);

    previousPuzzleIndex = nextIndex;
    currentPuzzle = puzzles[nextIndex];

    selected = [];
    timeLeft = 120;
    attempts = 0;
    finished = false;

    loadCurrentPuzzle();
    formatTime();
    showScreen(game);

    timerInterval = setInterval(() => {
      if (finished) return;

      timeLeft--;
      formatTime();

      if (timeLeft <= 0) {
        endGame(false);
      }
    }, 1000);
  }

  function submitAnswer() {
    if (finished || selected.length !== 6) return;

    attempts++;

    const correct = selected.every(
      (color, index) => color === currentPuzzle.answer[index]
    );

    if (correct) {
      endGame(true);
      return;
    }

    feedback.textContent = t("INCORRECT — TRY AGAIN!", "答案错误 — 请再试一次！");
    feedback.style.color = "#ff8585";

    colorButtons.forEach(button => button.disabled = true);

    setTimeout(() => {
      if (finished) return;

      selected = [];
      feedback.textContent = t(
        "THE LOGIC SET REMAINS THE SAME. TRY AGAIN!",
        "线索保持不变，请重新尝试！"
      );
      feedback.style.color = "#f4d98b";

      updateSequence();
    }, 800);
  }

  colorButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (finished) return;
      if (selected.includes(button.dataset.color)) return;
      if (selected.length >= 6) return;

      selected.push(button.dataset.color);
      updateSequence();

      if (selected.length === 6) {
        submitAnswer();
      }
    });
  });

  get("disarm-reset").addEventListener("click", () => {
    if (finished) return;

    selected = [];
    feedback.textContent = "";
    updateSequence();
  });

  get("disarm-start").addEventListener("click", startNewRound);
  get("disarm-again").addEventListener("click", startNewRound);

  showScreen(intro);
}

// ========================================
// IMPROV THEATRE - START GAME
// ========================================
function startImprovTheatre() {

    const gameContainer = document.getElementById("challenge-game-container");
    if (!gameContainer) return;

    const lang = document.body.dataset.language || "en";

    // EXPRESSION METHODS
    const methods = [
        { en: "😂 HAPPY MODE", zh: "😂 开心模式 — 笑着表达" },
        { en: "😐 COLD MODE", zh: "😐 冷漠模式 — 面无表情地表达" },
        { en: "🕺 BODY MODE", zh: "🕺 肢体模式 — 只能用肢体动作表达" },
        { en: "😭 CRYING MODE", zh: "😭 哭泣模式 — 哭着表达" },
        { en: "🤐 MOUTH ONLY", zh: "🤐 嘴巴模式 — 只能用嘴巴表达，全身不能动" }
    ];

    // FOUR FIXED SCRIPTS
    const scripts = {

        // 3 PLAYERS
        3: {
            title: "A. THE MISSING DIAMOND",
            zh: "A. 失踪的钻石",
            roles: [
                {
                    role: "Detective",
                    zhRole: "侦探",
                    dialogue: [
                        "Nobody move! A diamond has disappeared! Who was near the table just now? Don't try to lie to me!",
                        "A MONKEY?! You expect me to believe that a monkey stole a diamond?"
                    ],
                    zhDialogue: [
                        "谁都不许动！钻石不见了！刚才谁在桌子附近？别想骗我！",
                        "猴子？！你以为我会相信一只猴子偷了钻石吗？"
                    ]
                },
                {
                    role: "Diamond Owner",
                    zhRole: "钻石主人",
                    dialogue: [
                        "It was right here! I only turned around for five minutes! That diamond is worth millions!",
                        "Wait a minute... I found it! It's inside my pocket!"
                    ],
                    zhDialogue: [
                        "它明明就在这里！我只是转过身五分钟而已！那颗钻石价值数百万！",
                        "等一下……我找到了！它就在我的口袋里！"
                    ]
                },
                {
                    role: "Butler",
                    zhRole: "管家",
                    dialogue: [
                        "Sir, I saw something strange near the window. A monkey was holding something shiny!",
                        "Congratulations, sir! You've successfully stolen your own diamond!"
                    ],
                    zhDialogue: [
                        "先生，我看到窗边有奇怪的东西。一只猴子手里拿着闪闪发亮的东西！",
                        "恭喜您，先生！您成功地偷走了自己的钻石！"
                    ]
                }
            ]
        },

        // 4 PLAYERS
        4: {
            title: "B. THE RUNAWAY BRIDE",
            zh: "B. 逃跑的新娘",
            roles: [
                {
                    role: "Bride",
                    zhRole: "新娘",
                    dialogue: [
                        "I can't do this! I want to cancel the wedding!",
                        "I'm not running away because of him. I just remembered... I forgot to invite my mother!"
                    ],
                    zhDialogue: [
                        "我做不到！我要取消婚礼！",
                        "我不是因为他才逃婚的。我只是突然想起来……我忘了邀请我妈妈！"
                    ]
                },
                {
                    role: "Groom",
                    zhRole: "新郎",
                    dialogue: [
                        "What?! But I've already paid for everything! Even the wedding cake!",
                        "WHAT?! She's standing right behind you!"
                    ],
                    zhDialogue: [
                        "什么？！可是所有费用我都付了！连婚礼蛋糕的钱也付了！",
                        "什么？！她就站在你后面！"
                    ]
                },
                {
                    role: "Best Man",
                    zhRole: "伴郎",
                    dialogue: [
                        "Don't panic! Maybe she's just nervous. Should I bring her some food?"
                    ],
                    zhDialogue: [
                        "别慌！她可能只是紧张。要不要我拿点食物给她？"
                    ]
                },
                {
                    role: "Wedding Planner",
                    zhRole: "婚礼策划师",
                    dialogue: [
                        "Forget the food! The guests are waiting, and the cake is melting!"
                    ],
                    zhDialogue: [
                        "还管什么食物！宾客都在等了，而且蛋糕快融化了！"
                    ]
                }
            ]
        },

        // 5 PLAYERS
        5: {
            title: "C. THE GREAT DURIAN DISASTER",
            zh: "C. 榴莲大灾难",
            roles: [
                {
                    role: "Durian Seller",
                    zhRole: "榴莲摊主",
                    dialogue: [
                        "HELP! My biggest durian is missing! Someone must have stolen it!",
                        "FREE GIFT?! That's a RM500 durian!"
                    ],
                    zhDialogue: [
                        "救命啊！我最大颗的榴莲不见了！一定有人偷走了！",
                        "免费赠品？！那可是价值500令吉的榴莲！"
                    ]
                },
                {
                    role: "Tourist",
                    zhRole: "游客",
                    dialogue: [
                        "I didn't steal anything! I was just taking a selfie with it!"
                    ],
                    zhDialogue: [
                        "我什么都没偷！我只是在跟它自拍而已！"
                    ]
                },
                {
                    role: "Policeman",
                    zhRole: "警察",
                    dialogue: [
                        "Everybody stay calm! Nobody leaves until I find that durian!"
                    ],
                    zhDialogue: [
                        "大家冷静！找到那颗榴莲之前，谁都不准离开！"
                    ]
                },
                {
                    role: "Chef",
                    zhRole: "厨师",
                    dialogue: [
                        "Wait! I saw something rolling towards my kitchen. I thought it was a football!"
                    ],
                    zhDialogue: [
                        "等等！我看到有东西滚向我的厨房。我还以为那是足球！"
                    ]
                },
                {
                    role: "Old Lady",
                    zhRole: "老太太",
                    dialogue: [
                        "Stop shouting! I took it home because I thought it was a free gift!"
                    ],
                    zhDialogue: [
                        "别再吵了！我把它带回家，是因为我以为那是免费赠品！"
                    ]
                }
            ]
        },

        // 6 PLAYERS
        6: {
            title: "D. THE HAUNTED HOTEL",
            zh: "D. 闹鬼酒店",
            roles: [
                {
                    role: "Hotel Manager",
                    zhRole: "酒店经理",
                    dialogue: [
                        "Why is everyone screaming? This is a five-star hotel!"
                    ],
                    zhDialogue: [
                        "你们为什么都在尖叫？这里可是五星级酒店！"
                    ]
                },
                {
                    role: "Tourist",
                    zhRole: "游客",
                    dialogue: [
                        "There's a ghost in my room! It was standing beside my bed!"
                    ],
                    zhDialogue: [
                        "我的房间里有鬼！它刚才就站在我的床边！"
                    ]
                },
                {
                    role: "Receptionist",
                    zhRole: "前台接待员",
                    dialogue: [
                        "That's impossible! We don't have any ghosts. At least, not according to our records!"
                    ],
                    zhDialogue: [
                        "这不可能！我们酒店没有鬼。至少，根据我们的记录是这样！"
                    ]
                },
                {
                    role: "Housekeeper",
                    zhRole: "客房服务员",
                    dialogue: [
                        "Actually, I heard someone singing in that room last night. It was a very terrible voice!"
                    ],
                    zhDialogue: [
                        "其实，我昨晚听见那个房间有人唱歌。那歌声实在太难听了！"
                    ]
                },
                {
                    role: "Ghost",
                    zhRole: "鬼魂",
                    dialogue: [
                        "Excuse me! I'm not haunting anyone! I'm just looking for the bathroom!",
                        "Because I used to work here... 100 years ago!"
                    ],
                    zhDialogue: [
                        "不好意思！我没有在吓唬任何人！我只是在找厕所！",
                        "因为我以前在这里工作……那是100年前的事了！"
                    ]
                },
                {
                    role: "Security Guard",
                    zhRole: "保安",
                    dialogue: [
                        "Wait a minute! Why are you wearing our hotel uniform?!"
                    ],
                    zhDialogue: [
                        "等一下！你为什么穿着我们酒店的制服？！"
                    ]
                }
            ]
        }
    };

    // PLAYER SELECTION SCREEN
    gameContainer.innerHTML = `
        <div style="max-width:700px;margin:20px auto;padding:20px;text-align:center;color:white;">

            <h2 style="font-size:28px;font-weight:900;">
                ${lang === "en" ? "IMPROV THEATRE" : "即兴话剧"}
            </h2>

            <p>
                ${lang === "en"
                    ? "Choose the number of players in your team."
                    : "请选择参与游戏的人数。"}
            </p>

            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:25px 0;">

                ${[3, 4, 5, 6].map(n => `
                    <button
                        onclick="loadImprovTheatreScript(${n})"
                        style="padding:20px;border-radius:12px;border:none;background:#17243d;color:white;font-size:20px;font-weight:bold;cursor:pointer;">
                        ${n} ${lang === "en" ? "PLAYERS" : "人队伍"}
                    </button>
                `).join("")}

            </div>

            <div style="font-size:13px;opacity:.75;">
                ${lang === "en"
                    ? "Choose carefully. Your team will receive a matching script!"
                    : "系统将根据人数自动匹配对应剧本！"}
            </div>

        </div>
    `;

    // SAVE GAME DATA FOR THE NEXT FUNCTION
    window.improvTheatreData = {
        scripts: scripts,
        methods: methods,
        lang: lang
    };
}

// ========================================
// IMPROV THEATRE
// ========================================
function loadImprovTheatreScript(playerCount) {

    const data = window.improvTheatreData;
    if (!data) return;

    const script = data.scripts[playerCount];
    if (!script) return;

    const gameContainer = document.getElementById("challenge-game-container");
    if (!gameContainer) return;

    const isEN = data.lang === "en";
    const t = (en, zh) => isEN ? en : zh;


    // FIXED DIALOGUE TURN SEQUENCES
    // player: role index (starting from 0)
    // line: dialogue index (starting from 0)

    const dialogueTurns = {
        3: [
            { player: 0, line: 0 }, // Detective
            { player: 1, line: 0 }, // Diamond Owner
            { player: 2, line: 0 }, // Butler
            { player: 0, line: 1 }, // Detective
            { player: 1, line: 1 }, // Diamond Owner
            { player: 2, line: 1 }  // Butler
        ],

        4: [
            { player: 0, line: 0 }, // Bride
            { player: 1, line: 0 }, // Groom
            { player: 2, line: 0 }, // Best Man
            { player: 3, line: 0 }, // Wedding Planner
            { player: 0, line: 1 }, // Bride
            { player: 1, line: 1 }  // Groom
        ],

        5: [
            { player: 0, line: 0 }, // Durian Seller
            { player: 1, line: 0 }, // Tourist
            { player: 2, line: 0 }, // Policeman
            { player: 3, line: 0 }, // Chef
            { player: 4, line: 0 }, // Old Lady
            { player: 0, line: 1 }  // Durian Seller
        ],

        6: [
            { player: 0, line: 0 }, // Hotel Manager
            { player: 1, line: 0 }, // Tourist
            { player: 2, line: 0 }, // Receptionist
            { player: 3, line: 0 }, // Housekeeper
            { player: 4, line: 0 }, // Ghost
            { player: 5, line: 0 }, // Security Guard
            { player: 4, line: 1 }  // Ghost
        ]
    };

    const turnSequence = dialogueTurns[playerCount];
if (!turnSequence) return;

// CHECK THAT EVERY TURN HAS A VALID DIALOGUE
const invalidTurn = turnSequence.some(turn => {
    const player = script.roles[turn.player];

    return !player ||
        typeof player.dialogue[turn.line] !== "string";
});

if (invalidTurn) {
    console.error("Improv Theatre: Invalid dialogue turn sequence.");
    return;
}
   
    // Each player draws independently.
    // Duplicate expression methods are allowed.
    const players = script.roles.map(player => ({
        role: player.role,
        zhRole: player.zhRole,
        dialogue: player.dialogue,
        zhDialogue: player.zhDialogue,
        method: null
    }));

    let currentPlayerIndex = 0;

    // STEP 1: Individual draw screen
    function showDrawScreen() {
    
        if (currentPlayerIndex >= players.length) {
            showDrawResults();
            return;
        }
    
        gameContainer.innerHTML = `
            <div style="max-width:700px;margin:20px auto;padding:20px;
                text-align:center;color:white;">
    
                <h2 style="font-size:26px;">
                    ${t("DRAW YOUR EXPRESSION!", "抽出你的表达方式！")}
                </h2>
    
                <p style="opacity:.8;">
                    ${t(
                        "Each player takes a turn to draw. Your character will remain a mystery until everyone has finished!",
                        "每位玩家轮流抽签。所有人完成抽签之前，角色身份将暂时保密！"
                    )}
                </p>
    
                <div style="background:#17243d;padding:25px;
                    border-radius:14px;margin:25px 0;">
     
                    <div style="font-size:18px;color:#d4af37;font-weight:bold;">
                        ${t("PLAYER", "玩家")} ${currentPlayerIndex + 1} / ${playerCount}
                    </div>
    
                    <div id="improv-draw-result"
                        style="min-height:90px;display:flex;
                        align-items:center;justify-content:center;
                        font-size:22px;font-weight:900;
                        color:#d4af37;padding:15px;">
    
                        ${t("READY TO DRAW?", "准备好抽签了吗？")}
                    </div>
    
                    <button id="improv-draw-button"
                        style="padding:15px 35px;border:0;
                        border-radius:10px;background:#d4af37;
                        color:#111;font-size:18px;
                        font-weight:900;cursor:pointer;">
    
                        ${t("DRAW NOW!", "立即抽签！")}
                    </button>
    
                </div>
    
                <div style="opacity:.7;font-size:14px;">
                    ${t(
                        "Keep your expression secret until everyone has drawn!",
                        "在所有人完成抽签之前，请保守你的表演方式！"
                    )}
                </div>
    
            </div>
        `;
    
        document.getElementById("improv-draw-button")
            .addEventListener("click", drawMethod);
    }

    // STEP 2: Draw one expression
    function drawMethod() {

        const button = document.getElementById("improv-draw-button");
        const result = document.getElementById("improv-draw-result");

        if (!button || !result) return;

        button.disabled = true;

        const methodIndex = Math.floor(
            Math.random() * data.methods.length
        );

        players[currentPlayerIndex].method =
            data.methods[methodIndex];

        result.innerHTML = `
            <div style="font-size:26px;color:#d4af37;">
                ${players[currentPlayerIndex].method[data.lang]}
            </div>
        `;

        button.textContent = t("NEXT PLAYER", "下一位玩家");

        button.disabled = false;

        button.onclick = () => {
            currentPlayerIndex++;
            showDrawScreen();
        };
    }

    // STEP 3: Show results and allow mutual exchanges
    function showDrawResults() {

        const playerOptions = players.map((player, index) => `
            <option value="${index}">
                ${t("Player", "玩家")} ${index + 1}
                - ${isEN ? player.role : player.zhRole}
            </option>
        `).join("");

        gameContainer.innerHTML = `
            <div style="max-width:750px;margin:20px auto;
                padding:15px;color:white;">

                <h2 style="text-align:center;font-size:26px;">
                    ${t("YOUR TEAM'S EXPRESSIONS", "全队抽签结果")}
                </h2>

                <p style="text-align:center;opacity:.75;">
                    ${t(
                        "Everyone has completed their draw!",
                        "所有玩家都已经完成抽签！"
                    )}
                </p>

                <div style="background:#17243d;padding:18px;
                    border-radius:12px;margin:20px 0;">

                    <h3 style="color:#d4af37;margin-top:0;">
                        ${t("ORIGINAL DRAW RESULTS", "原始抽签结果")}
                    </h3>

                    <div id="improv-player-results">
                        ${renderPlayerResults()}
                    </div>

                </div>

                <div style="text-align:center;opacity:.8;
                    font-size:14px;line-height:1.7;margin:20px 0;">

                    ${t(
                        "Your team may discuss and exchange expressions before the performance. Each exchange must be agreed upon by both players. No redraws or choosing new expressions.",
                        "正式演出前，团队可以讨论并互换表达方式。每次交换必须获得双方同意。不可以重新抽签，也不可以自行选择新的表达方式。"
                    )}

                </div>

                <div style="text-align:center;margin-top:25px;">

                    <button id="improv-start-script"
                        style="padding:16px 40px;border:0;
                        border-radius:10px;background:#d4af37;
                        color:#111;font-size:19px;
                        font-weight:900;cursor:pointer;">

                        ${t(
                            "CONFIRM & START SCRIPT",
                            "确认并开始剧本"
                        )}
                    </button>

                </div>

            </div>
        `;

        document.getElementById("improv-start-script")
            .addEventListener("click", showScript);
    }

    // Render the current expression assignments
    function renderPlayerResults() {

        return players.map((player, index) => `
            <div style="padding:15px;margin-bottom:10px;
                background:#ffffff12;border-radius:10px;">

                <div style="font-size:16px;opacity:.8;margin-bottom:7px;">
                    ${t("PLAYER", "玩家")} ${index + 1}
                    — ${isEN ? player.role : player.zhRole}
                </div>

                <div style="font-size:22px;font-weight:900;color:#d4af37;">
                    ${player.method[data.lang]}
                </div>

            </div>
        `).join("");
    }

    // STEP 4: DISPLAY SCRIPT - TRUE TURN-BY-TURN DIALOGUE

    function showScript() {

        let currentTurnIndex = 0;

        function showCurrentDialogue() {

            // ALL DIALOGUES COMPLETED
            if (currentTurnIndex >= turnSequence.length) {

                gameContainer.innerHTML = `
                    <div style="max-width:700px;margin:40px auto;
                        padding:25px;text-align:center;color:white;">

                        <div style="font-size:65px;">🎭</div>

                        <h1 style="color:#d4af37;">
                            ${t("SCENE COMPLETED!", "演出完成！")}
                        </h1>

                        <p style="font-size:18px;line-height:1.7;">
                            ${t(
                                "Congratulations! Your team has completed the performance!",
                                "恭喜！你们已经完成这场精彩的演出！"
                            )}
                        </p>

                        <div style="background:#17243d;padding:20px;
                            border-radius:12px;margin-top:25px;">

                            <h2 style="color:#d4af37;">
                                ${t("GREAT PERFORMANCE!", "精彩演出！")}
                            </h2>

                            <p>
                                ${t(
                                    "Thank you for playing Improv Theatre.",
                                    "感谢参与即兴剧场！"
                                )}
                            </p>

                        </div>

                    </div>
                `;

                return;
            }

            // GET THE CURRENT SPEAKER AND THEIR EXACT LINE
            const currentTurn = turnSequence[currentTurnIndex];

            const player = players[currentTurn.player];

            const dialogue = isEN
                ? player.dialogue[currentTurn.line]
                : (player.zhDialogue?.[currentTurn.line] ||
                   player.dialogue[currentTurn.line]);

            const isLastTurn =
                currentTurnIndex === turnSequence.length - 1;

            const nextTurn = !isLastTurn
                ? turnSequence[currentTurnIndex + 1]
                : null;

            const isSamePlayerNext =
                nextTurn && nextTurn.player === currentTurn.player;

            // PROGRESS
            const progress =
                ((currentTurnIndex + 1) / turnSequence.length) * 100;

            gameContainer.innerHTML = `
                <div style="max-width:750px;margin:20px auto;
                    padding:20px;color:white;">

                    <div style="text-align:center;margin-bottom:25px;">

                        <div style="font-size:15px;opacity:.7;">
                            ${isEN ? script.title : script.zh}
                        </div>

                        <h2 style="font-size:26px;color:#d4af37;">
                            ${t("YOUR TURN!", "轮到你了！")}
                        </h2>

                        <div style="font-size:17px;">
                            ${t("PLAYER", "玩家")}
                            ${currentTurn.player + 1}
                            / ${playerCount}
                        </div>

                        <div style="font-size:13px;opacity:.7;margin-top:8px;">
                            ${t("DIALOGUE", "对白")}
                            ${currentTurnIndex + 1}
                            / ${turnSequence.length}
                        </div>

                        <div style="height:7px;background:#ffffff25;
                            border-radius:10px;margin-top:15px;overflow:hidden;">

                            <div style="
                                width:${progress}%;
                                height:100%;
                                background:#d4af37;">
                            </div>

                        </div>

                    </div>

                    <div style="background:#17243d;
                        padding:25px;border-radius:15px;
                        text-align:center;margin-bottom:20px;">

                        <div style="font-size:14px;color:#d4af37;
                            font-weight:bold;letter-spacing:2px;">

                            ${t("PLAYER", "玩家")}
                            ${currentTurn.player + 1}

                        </div>

                        <h1 style="font-size:28px;margin:15px 0;">
                            ${isEN ? player.role : player.zhRole}
                        </h1>

                        <div style="background:#d4af3725;
                            padding:15px;border-radius:10px;">

                            <div style="font-size:13px;opacity:.7;
                                margin-bottom:8px;">

                                ${t("YOUR EXPRESSION", "你的表演方式")}

                            </div>

                            <div style="font-size:24px;
                                font-weight:900;color:#d4af37;">

                                ${player.method[data.lang]}

                            </div>

                        </div>

                    </div>

                    <div style="background:#ffffff12;
                        padding:25px;border-radius:12px;
                        margin-bottom:25px;text-align:center;">

                        <h3 style="color:#d4af37;margin-top:0;">
                            ${t("SAY THIS LINE", "请说出这一句")}
                        </h3>

                        <div style="font-size:21px;
                            line-height:1.9;font-weight:600;">

                            "${dialogue}"

                        </div>

                    </div>

                    <div style="text-align:center;">

                        <button id="improv-next-dialogue"
                            style="width:100%;padding:17px;
                            border:0;border-radius:10px;
                            background:#d4af37;color:#111;
                            font-size:18px;font-weight:900;
                            cursor:pointer;">

                            ${isLastTurn
                                ? t("FINISH PERFORMANCE", "完成演出")
                                : isSamePlayerNext
                                    ? t("NEXT LINE →", "下一句对白 →")
                                    : t("NEXT PLAYER →", "下一位玩家 →")}

                        </button>

                        <p style="font-size:13px;opacity:.65;
                            margin-top:15px;">

                            ${t(
                                "Read ONLY the dialogue shown above. Press NEXT after finishing your line.",
                                "只需说出上面显示的这一句。完成后按 NEXT 继续。"
                            )}

                        </p>

                    </div>

                </div>
            `;

            document.getElementById("improv-next-dialogue")
                .addEventListener("click", () => {

                    currentTurnIndex++;

                    showCurrentDialogue();

                });
        }

        showCurrentDialogue();
    }

    // Start the first player's draw
    showDrawScreen();
}


// ========================================
// GOAL - COUNTDOWN CHALLENGE
// ========================================
function startGoalCountdown() {

  const gameContainer = document.getElementById("challenge-game-container");
  if (!gameContainer) return;

  const lang = document.body.dataset.language || "en";
  const t = (en, zh) => lang === "en" ? en : zh;

  let timeLeft = 300;
  let timerInterval = null;
  let finished = false;

  gameContainer.innerHTML = `
    <div style="
      max-width:700px;
      margin:20px auto;
      padding:25px;
      text-align:center;
      color:white;
      background:linear-gradient(145deg,#112135,#050e1a);
      border:1px solid #d6b15e77;
      border-radius:16px;
      font-family:Arial,sans-serif;
    ">

      <h1 style="color:#f4d98b;font-size:36px;">
        GOAL!
      </h1>

      <div style="height:1px;background:#d6b15e;margin:20px 0;"></div>

      <div id="goal-intro">

        <p style="font-size:17px;line-height:1.8;">
          ${t(
            "Work together and score as many goals as possible!",
            "全队齐心协力，尽可能成功进球！"
          )}
        </p>

        <p style="color:#f4d98b;font-weight:bold;">
          ${t("TIME LIMIT: 5 MINUTES", "挑战时间：5分钟")}
        </p>

        <button id="goal-start" style="
          margin:25px auto;
          padding:16px 45px;
          border:0;
          border-radius:9px;
          background:linear-gradient(135deg,#f0d58c,#b88a36);
          color:#111;
          font-size:19px;
          font-weight:900;
          cursor:pointer;
        ">
          ${t("START", "开始挑战")}
        </button>

      </div>

      <div id="goal-game" style="display:none;">

        <p style="font-size:13px;letter-spacing:2px;color:#aab6c6;">
          ${t("TIME REMAINING", "剩余时间")}
        </p>

        <div id="goal-timer" style="
          font-size:65px;
          font-weight:900;
          color:#f4d98b;
          font-variant-numeric:tabular-nums;
          margin:20px 0;
        ">05:00</div>

        <p style="font-size:15px;opacity:.8;">
          ${t(
            "Keep trying until the countdown ends!",
            "继续尝试，直到倒计时结束！"
          )}
        </p>

      </div>

      <div id="goal-result" style="display:none;padding:25px 0;">

        <div style="font-size:55px;">🏆</div>

        <h2 style="color:#f4d98b;font-size:28px;">
          ${t("CHALLENGE COMPLETED!", "挑战完成！")}
        </h2>

        <p style="font-size:17px;line-height:1.8;">
          ${t(
            "Well done! Your team has completed the GOAL challenge!",
            "做得好！你们已经完成 GOAL 挑战！"
          )}
        </p>

      </div>

    </div>
  `;

  const intro = gameContainer.querySelector("#goal-intro");
  const game = gameContainer.querySelector("#goal-game");
  const result = gameContainer.querySelector("#goal-result");
  const timerDisplay = gameContainer.querySelector("#goal-timer");

  function finishGoal() {
    if (finished) return;

    finished = true;
    clearInterval(timerInterval);

    game.style.display = "none";
    intro.style.display = "none";
    result.style.display = "block";

    // TODO: Connect to the existing challenge completion system.
  }

  function startTimer() {
    if (finished || timerInterval) return;

    intro.style.display = "none";
    game.style.display = "block";

    timerInterval = setInterval(() => {

      timeLeft--;

      const minutes = Math.floor(timeLeft / 60)
        .toString().padStart(2, "0");

      const seconds = (timeLeft % 60)
        .toString().padStart(2, "0");

      timerDisplay.textContent = `${minutes}:${seconds}`;

      if (timeLeft <= 0) {
        finishGoal();
      }

    }, 1000);
  }

  gameContainer.querySelector("#goal-start")
    .addEventListener("click", startTimer);
}
