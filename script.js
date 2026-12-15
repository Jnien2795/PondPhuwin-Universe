
/* =====================================
   PONDPHUWIN UNIVERSE
   Main JavaScript
===================================== */

/* LANGUAGE */

let currentLanguage = "en";

const languageToggle = document.getElementById("languageToggle");

function updateLanguage() {
  document.documentElement.lang =
    currentLanguage === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-en][data-zh]").forEach(element => {
    element.textContent =
      currentLanguage === "zh"
        ? element.dataset.zh
        : element.dataset.en;
  });

  languageToggle.textContent =
    currentLanguage === "zh" ? "English" : "中文";
}

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "zh" : "en";
  updateLanguage();
});


/* =====================================
   PROFILE DATA
===================================== */

const profiles = [
  {
    id: "pond",
    name: "Pond Naravit Lertratkosum",
    image: "images/pond.jpg",

    introduction: {
      zh: `
        <p>Pond Naravit Lertratkosum 是一位泰国男演员及歌手，出生于2001年2月1日，目前隶属于 GMMTV。他以高挑的身材、帅气的外貌、阳光的笑容和独特的个人魅力受到粉丝喜爱。他出演过《Fish Upon the Sky》《Never Let Me Go》《We Are》和《Me and Thee》等作品。他与 Phuwin Tangsakyuen 组成的 PondPhuwin 是深受粉丝喜爱的 BL 荧幕搭档。</p>

        <h3>个人资料</h3>
        <ul>
          <li>全名：Naravit Lertratkosum</li>
          <li>泰文名：ณราวิชญ์ เลิศรัตน์โกสุมภ์</li>
          <li>艺名：Pond（ปอนด์）</li>
          <li>中文昵称：小面包</li>
          <li>出生日期：2001年2月1日</li>
          <li>年龄：25岁（2026年）</li>
          <li>出生地：泰国曼谷</li>
          <li>国籍：泰国</li>
          <li>身高：185 cm</li>
          <li>体重：75 kg</li>
          <li>职业：演员、歌手</li>
          <li>经纪公司：GMMTV</li>
          <li>音乐厂牌：RISER MUSIC</li>
          <li>团体：JASP.ER</li>
          <li>Instagram：<a href="https://www.instagram.com/ppnaravit/" target="_blank" rel="noopener">@ppnaravit</a></li>
          <li>X：<a href="https://x.com/ppnaravit" target="_blank" rel="noopener">@ppnaravit</a></li>
          <li>TikTok：@ppnaravitt</li>
        </ul>
      `,

      en: `
        <p>Pond Naravit Lertratkosum is a Thai actor and singer born on February 1, 2001. He is currently under GMMTV. Known for his tall stature, handsome appearance, bright smile, and charming personality, he has appeared in popular series such as <i>Fish Upon the Sky</i>, <i>Never Let Me Go</i>, <i>We Are</i>, and <i>Me and Thee</i>. His on-screen partnership with Phuwin Tangsakyuen, known as PondPhuwin, has become a fan favorite.</p>

        <h3>Profile</h3>
        <ul>
          <li>Full Name: Naravit Lertratkosum</li>
          <li>Thai Name: ณราวิชญ์ เลิศรัตน์โกสุมภ์</li>
          <li>Nickname: Pond (ปอนด์)</li>
          <li>Date of Birth: February 1, 2001</li>
          <li>Age: 25 (as of 2026)</li>
          <li>Nationality: Thai</li>
          <li>Place of Birth: Bangkok, Thailand</li>
          <li>Height: 185 cm</li>
          <li>Weight: 75 kg</li>
          <li>Occupation: Actor and Singer</li>
          <li>Agency: GMMTV</li>
          <li>Music Label: RISER MUSIC</li>
          <li>Group: JASP.ER</li>
          <li>Instagram: <a href="https://www.instagram.com/ppnaravit/" target="_blank" rel="noopener">@ppnaravit</a></li>
          <li>X: <a href="https://x.com/ppnaravit" target="_blank" rel="noopener">@ppnaravit</a></li>
          <li>TikTok: @ppnaravitt</li>
        </ul>
      `
    }
  },

  {
    id: "phuwin",
    name: "Phuwin Tangsakyuen",
    image: "images/phuwin.jpg",

    introduction: {
      zh: `
        <p>Phuwin Tangsakyuen 是一位泰国男演员及歌手，出生于2003年7月5日，目前隶属于 GMMTV。他以精致的五官、清秀的外貌、温柔的气质和出色的演技受到粉丝喜爱。他出演过《Fish Upon the Sky》《Never Let Me Go》《We Are》和《Me and Thee》等作品。他与 Pond Naravit Lertratkosum 组成的 PondPhuwin 是深受粉丝喜爱的 BL 荧幕搭档。</p>

        <h3>个人资料</h3>
        <ul>
          <li>全名：Phuwin Tangsakyuen</li>
          <li>泰文名：ภูวินทร์ ตั้งศักดิ์ยืน</li>
          <li>艺名：Phuwin（ภูวิน）</li>
          <li>中文昵称：陈普明，普普</li>
          <li>出生日期：2003年7月5日</li>
          <li>年龄：23岁（2026年）</li>
          <li>出生地：泰国曼谷</li>
          <li>国籍：泰国</li>
          <li>身高：180 cm</li>
          <li>体重：67 kg</li>
          <li>血型：AB型</li>
          <li>星座：巨蟹座</li>
          <li>职业：演员、歌手、配音演员</li>
          <li>经纪公司：GMMTV</li>
          <li>音乐厂牌：RISER MUSIC</li>
          <li>Instagram：<a href="https://www.instagram.com/phuwintang/" target="_blank" rel="noopener">@phuwintang</a></li>
          <li>X：<a href="https://x.com/phuwintang" target="_blank" rel="noopener">@phuwintang</a></li>
          <li>TikTok：@phuwintang03</li>
        </ul>
      `,

      en: `
        <p>Phuwin Tangsakyuen is a Thai actor and singer born on July 5, 2003. He is currently under GMMTV. Known for his delicate features, charming appearance, gentle personality, and excellent acting skills, he has appeared in popular series such as <i>Fish Upon the Sky</i>, <i>Never Let Me Go</i>, <i>We Are</i>, and <i>Me and Thee</i>. His on-screen partnership with Pond Naravit Lertratkosum, known as PondPhuwin, has become a fan favorite.</p>

        <h3>Profile</h3>
        <ul>
          <li>Full Name: Phuwin Tangsakyuen</li>
          <li>Thai Name: ภูวินทร์ ตั้งศักดิ์ยืน</li>
          <li>Nickname: Phuwin (ภูวิน)</li>
          <li>Date of Birth: July 5, 2003</li>
          <li>Age: 23 (as of 2026)</li>
          <li>Nationality: Thai</li>
          <li>Place of Birth: Bangkok, Thailand</li>
          <li>Height: 180 cm</li>
          <li>Weight: 67 kg</li>
          <li>Blood Type: AB</li>
          <li>Zodiac Sign: Cancer</li>
          <li>Occupation: Actor, Singer and Voice Actor</li>
          <li>Agency: GMMTV</li>
          <li>Music Label: RISER MUSIC</li>
          <li>Instagram: <a href="https://www.instagram.com/phuwintang/" target="_blank" rel="noopener">@phuwintang</a></li>
          <li>X: <a href="https://x.com/phuwintang" target="_blank" rel="noopener">@phuwintang</a></li>
          <li>TikTok: @phuwintang03</li>
        </ul>
      `
    }
  },

  {
    id: "permpoon",
    name: "PERMPOON (เพิ่มพูน)",
    image: "images/permpoon.jpg",

    introduction: {
      zh: `
        <p>PERMPOON（เพิ่มพูน）是泰国 GMMTV 为 Pond Naravit 和 Phuwin Tangsakyuen 打造的官方粉丝代表吉祥物，于2023年8月15日正式公开。它是一只可爱的熊，结合了 Pond 和 Phuwin 的个人特色与音乐元素，拥有薄荷蓝与橙色的配色，并戴着耳机，象征着两人对音乐的热爱与独特魅力。PERMPOON 的名字在泰语中有增加、增长和丰富的意思，寓意着为大家带来更多快乐与幸福，也象征着 PondPhuwin 与粉丝之间不断增长的爱与陪伴。它是 PondPhuwin 家庭中深受喜爱的小宝贝。</p>
      `,

      en: `
        <p>PERMPOON (เพิ่มพูน) is the official mascot representing the fans of Thai actors Pond Naravit and Phuwin Tangsakyuen, created by GMMTV and officially introduced on August 15, 2023. PERMPOON is an adorable bear character featuring mint blue and orange colors, along with headphones, symbolizing Pond and Phuwin's love for music and their unique personalities. Its name, "เพิ่มพูน", is a Thai word meaning "to increase" or "to grow", representing the wish to bring more happiness and joy to everyone, as well as the growing love and connection between PondPhuwin and their fans. PERMPOON is the beloved little mascot of the PondPhuwin family.</p>
      `
    }
  }
];


/* RENDER PROFILE CARDS */

const profileContainer = document.getElementById("profileContainer");

function renderProfiles() {
  profileContainer.innerHTML = profiles.map(profile => `
    <div class="profile-card" data-profile="${profile.id}" tabindex="0" role="button">
      <img src="${profile.image}" alt="${profile.name}">
      <h3>${profile.name}</h3>
    </div>
  `).join("");

  profileContainer.querySelectorAll(".profile-card").forEach(card => {
    card.addEventListener("click", () => {
      showProfile(card.dataset.profile);
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showProfile(card.dataset.profile);
      }
    });
  });
}


/* SHOW PROFILE DETAILS */

function showProfile(profileId) {
  const profile = profiles.find(item => item.id === profileId);

  if (!profile) return;

  let detail = document.getElementById("profileDetail");

  if (!detail) {
    detail = document.createElement("div");
    detail.id = "profileDetail";
    detail.className = "detail-card";
    profileContainer.after(detail);
  }

  detail.innerHTML = `
    <h3>${profile.name}</h3>
    ${profile.introduction[currentLanguage]}
  `;

  detail.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


/* =====================================
   SERIES DATA
===================================== */

const series = [
  {
    title: "Fish Upon the Sky",
    year: "2021",
    image: "images/fish upon the sky.jpg",
    pond: "Mork",
    phuwin: "Pi",
    video: "nwtaq56pgIo"
  },

  {
    title: "Never Let Me Go",
    year: "2022",
    image: "images/never let me go.jpg",
    pond: "Plum",
    phuwin: "Nuengdiao",
    video: "p8AwJVKAJAM"
  },

  {
    title: "Our Skyy 2",
    year: "2023",
    image: "images/our skyy 2.jpg",
    pond: "Plum",
    phuwin: "Nuengdiao",
    video: "a1U6i6sh5rw"
  },

  {
    title: "We Are",
    year: "2024",
    image: "images/we are.jpg",
    pond: "Phum",
    phuwin: "Peem",
    video: "LHiFM1mfahk"
  },

  {
    title: "Me and Thee",
    year: "2025",
    image: "images/me and thee.jpg",
    pond: "Thee",
    phuwin: "Peach",
    video: "PXqpISTPse8"
  },

  {
    title: "Peach and Me",
    year: "2026",
    image: "images/peach and me.jpg",
    pond: "Thee",
    phuwin: "Peach",
    video: "YbFd6ZTFQ9g"
  },

  {
    title: "The Missing Sunshine",
    year: "",
    image: "images/the missing sunshine.jpg",
    pond: "Noom",
    phuwin: "New",
    video: "BmNBZWjJW6I"
  },

  {
    title: "The Halo",
    year: "",
    image: "images/the halo.jpg",
    pond: "Jaran",
    phuwin: "Pran",
    video: "BxoDDMjgyE0"
  }
];


/* RENDER SERIES CARDS */

const seriesContainer = document.getElementById("seriesContainer");

function renderSeries() {
  seriesContainer.innerHTML = series.map((item, index) => `
    <div class="series-card" data-series="${index}" tabindex="0" role="button">
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.year}</p>
    </div>
  `).join("");

  seriesContainer.querySelectorAll(".series-card").forEach(card => {
    card.addEventListener("click", () => {
      showSeries(Number(card.dataset.series));
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showSeries(Number(card.dataset.series));
      }
    });
  });
}


/* SHOW SERIES DETAILS */

function showSeries(index) {
  const item = series[index];

  if (!item) return;

  let detail = document.getElementById("seriesDetail");

  if (!detail) {
    detail = document.createElement("div");
    detail.id = "seriesDetail";
    detail.className = "detail-card";
    seriesContainer.after(detail);
  }

  const pondText = currentLanguage === "zh"
    ? `Pond 饰演 ${item.pond}`
    : `Pond as ${item.pond}`;

  const phuwinText = currentLanguage === "zh"
    ? `Phuwin 饰演 ${item.phuwin}`
    : `Phuwin as ${item.phuwin}`;

  const trailerText = currentLanguage === "zh"
    ? "官方预告片"
    : "Official Trailer / Pilot";

  detail.innerHTML = `
    <h3>${item.title} ${item.year ? `(${item.year})` : ""}</h3>

    <p>${pondText}</p>
    <p>${phuwinText}</p>

    <h3>${trailerText}</h3>

    <div class="video-card">
      <iframe
        src="https://www.youtube.com/embed/${item.video}"
        title="${item.title} Official Trailer"
        allowfullscreen
        loading="lazy">
      </iframe>
    </div>
  `;

  detail.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


/* =====================================
   INITIALIZE WEBSITE
===================================== */

renderProfiles();
renderSeries();
updateLanguage();
