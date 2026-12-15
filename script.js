
/* ==========================================
   PONDPHUWIN UNIVERSE
   Bilingual Website: English / Chinese
   Theme: Dark + Cyan
========================================== */

const $ = (selector) => document.querySelector(selector);

let currentLanguage = "en";
let selectedProfile = null;
let selectedSeries = null;
let shownYear = 2026;
let shownMonth = 11;
let selectedDate = null;

/* ==========================================
   1. LANGUAGE
========================================== */

const translations = {
  en: {
    profile: "Profile",
    schedule: "Schedule",
    series: "Series",
    fanmeeting: "Fan Meeting",
    fancon: "Fancon",
    concert: "Concert",
    musicvideo: "Official Music Videos",
    viewDetails: "VIEW DETAILS",
    close: "Close",
    noEvents: "No events listed for this date.",
    allEvents: "All events this month",
    selectDate: "Select a date to view its events.",
    previous: "Previous",
    next: "Next",
    eventDate: "Date",
    eventTime: "Time",
    eventPlace: "Venue",
    eventArtist: "Artist",
    officialTrailer: "Official Trailer",
    officialPilot: "Official Pilot",
    watchVideo: "WATCH VIDEO",
    fullSpot: "FULL SPOT",
    behindScenes: "BEHIND THE SCENES",
    liveHouse: "GMMTV LIVE HOUSE",
    playlist: "OPEN SPOTIFY PLAYLIST",
    pond: "Pond",
    phuwin: "Phuwin",
    duo: "PondPhuwin",
    permpoon: "Permpoon",
    jasper: "JASP.ER"
  },

  zh: {
    profile: "个人资料",
    schedule: "行程表",
    series: "剧集",
    fanmeeting: "粉丝见面会",
    fancon: "Fancon",
    concert: "演唱会",
    musicvideo: "官方歌曲 MV",
    viewDetails: "查看详情",
    close: "关闭",
    noEvents: "这一天暂时没有收录行程。",
    allEvents: "本月全部行程",
    selectDate: "选择日期查看当天行程。",
    previous: "上个月",
    next: "下个月",
    eventDate: "日期",
    eventTime: "时间",
    eventPlace: "地点",
    eventArtist: "艺人",
    officialTrailer: "官方预告片",
    officialPilot: "官方 Pilot",
    watchVideo: "观看影片",
    fullSpot: "完整宣传片",
    behindScenes: "幕后花絮",
    liveHouse: "GMMTV LIVE HOUSE",
    playlist: "打开 Spotify 歌单",
    pond: "Pond",
    phuwin: "Phuwin",
    duo: "PondPhuwin",
    permpoon: "Permpoon",
    jasper: "JASP.ER"
  }
};

function t(key) {
  return translations[currentLanguage][key] || key;
}

function applyLanguage() {
  document.documentElement.lang =
    currentLanguage === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-en][data-zh]").forEach((el) => {
    el.textContent = el.dataset[currentLanguage];
  });

  $("#languageToggle").textContent =
    currentLanguage === "en" ? "中文" : "EN";

  renderProfiles();
  renderSeries();
  renderCalendar();
  renderFanMeetings();
  renderFancon();
  renderConcert();
  renderMusicVideos();
}

$("#languageToggle").addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "zh" : "en";
  applyLanguage();
});


/* ==========================================
   2. PROFILE
========================================== */

const profiles = [
  {
    id: "pond",
    name: "Pond Naravit Lertratkosum",
    image: "images/pond.jpg",

    zh: "Pond Naravit Lertratkosum 是一位泰国男演员及歌手，出生于2001年2月1日，目前隶属于 GMMTV。他以高挑的身材、帅气的外貌、阳光的笑容和独特的个人魅力受到粉丝喜爱。他出演过《Fish Upon the Sky》《Never Let Me Go》《We Are》和《Me and Thee》等作品。他与 Phuwin Tangsakyuen 组成的 PondPhuwin 是深受粉丝喜爱的 BL 荧幕搭档。",

    en: "Pond Naravit Lertratkosum is a Thai actor and singer born on February 1, 2001. He is currently under GMMTV. Known for his tall stature, handsome appearance, bright smile, and charming personality, he has appeared in popular series such as Fish Upon the Sky, Never Let Me Go, We Are, and Me and Thee. His on-screen partnership with Phuwin Tangsakyuen, known as PondPhuwin, has become a fan favorite.",

    zhFacts: [
      "全名：Naravit Lertratkosum",
      "泰文名：ณราวิชญ์ เลิศรัตน์โกสุมภ์",
      "艺名：Pond（ปอนด์）",
      "中文昵称：小面包",
      "出生日期：2001年2月1日",
      "年龄：25岁（2026年）",
      "出生地：泰国曼谷（Bangkok）",
      "国籍：泰国",
      "身高：185 cm",
      "体重：75 kg",
      "职业：演员、歌手",
      "经纪公司：GMMTV",
      "音乐厂牌：RISER MUSIC",
      "团体：JASP.ER",
      "Instagram：@ppnaravit",
      "X：@ppnaravit",
      "TikTok：@ppnaravitt"
    ],

    enFacts: [
      "Full Name: Naravit Lertratkosum",
      "Thai Name: ณราวิชญ์ เลิศรัตน์โกสุมภ์",
      "Nickname: Pond (ปอนด์)",
      "Date of Birth: February 1, 2001",
      "Age: 25 (as of 2026)",
      "Nationality: Thai",
      "Place of Birth: Bangkok, Thailand",
      "Height: 185 cm",
      "Weight: 75 kg",
      "Occupation: Actor and Singer",
      "Agency: GMMTV",
      "Music Label: RISER MUSIC",
      "Group: JASP.ER",
      "Instagram: @ppnaravit",
      "X: @ppnaravit",
      "TikTok: @ppnaravitt"
    ]
  },

  {
    id: "phuwin",
    name: "Phuwin Tangsakyuen",
    image: "images/phuwin.jpg",

    zh: "Phuwin Tangsakyuen 是一位泰国男演员及歌手，出生于2003年7月5日，目前隶属于 GMMTV。他以精致的五官、清秀的外貌、温柔的气质和出色的演技受到粉丝喜爱。他出演过《Fish Upon the Sky》《Never Let Me Go》《We Are》和《Me and Thee》等作品。他与 Pond Naravit Lertratkosum 组成的 PondPhuwin 是深受粉丝喜爱的 BL 荧幕搭档。",

    en: "Phuwin Tangsakyuen is a Thai actor and singer born on July 5, 2003. He is currently under GMMTV. Known for his delicate features, charming appearance, gentle personality, and excellent acting skills, he has appeared in popular series such as Fish Upon the Sky, Never Let Me Go, We Are, and Me and Thee. His on-screen partnership with Pond Naravit Lertratkosum, known as PondPhuwin, has become a fan favorite.",

    zhFacts: [
      "全名：Phuwin Tangsakyuen",
      "泰文名：ภูวินทร์ ตั้งศักดิ์ยืน",
      "艺名：Phuwin（ภูวิน）",
      "中文昵称：陈普明，普普",
      "出生日期：2003年7月5日",
      "年龄：23岁（2026年）",
      "出生地：泰国曼谷（Bangkok）",
      "国籍：泰国",
      "身高：180 cm",
      "体重：67 kg",
      "血型：AB型",
      "星座：巨蟹座",
      "职业：演员、歌手、配音演员",
      "经纪公司：GMMTV",
      "音乐厂牌：RISER MUSIC",
      "Instagram：@phuwintang",
      "X：@phuwintang",
      "TikTok：@phuwintang03"
    ],

    enFacts: [
      "Full Name: Phuwin Tangsakyuen",
      "Thai Name: ภูวินทร์ ตั้งศักดิ์ยืน",
      "Nickname: Phuwin (ภูวิน)",
      "Date of Birth: July 5, 2003",
      "Age: 23 (as of 2026)",
      "Nationality: Thai",
      "Place of Birth: Bangkok, Thailand",
      "Height: 180 cm",
      "Weight: 67 kg",
      "Blood Type: AB",
      "Zodiac Sign: Cancer",
      "Occupation: Actor, Singer and Voice Actor",
      "Agency: GMMTV",
      "Music Label: RISER MUSIC",
      "Instagram: @phuwintang",
      "X: @phuwintang",
      "TikTok: @phuwintang03"
    ]
  },

  {
    id: "permpoon",
    name: "PERMPOON（เพิ่มพูน）",
    image: "images/permpoon.jpg",

    zh: "PERMPOON（เพิ่มพูน）是泰国 GMMTV 为 Pond Naravit 和 Phuwin Tangsakyuen 打造的官方粉丝代表吉祥物，于2023年8月15日正式公开。它是一只可爱的熊，结合了 Pond 和 Phuwin 的个人特色与音乐元素，拥有薄荷蓝与橙色的配色，并戴着耳机，象征着两人对音乐的热爱与独特魅力。PERMPOON 的名字在泰语中有增加、增长和丰富的意思，寓意着为大家带来更多快乐与幸福，也象征着 PondPhuwin 与粉丝之间不断增长的爱与陪伴。",

    en: "PERMPOON (เพิ่มพูน) is the official mascot representing the fans of Thai actors Pond Naravit and Phuwin Tangsakyuen, created by GMMTV and officially introduced on August 15, 2023. PERMPOON is an adorable bear character featuring mint blue and orange colors, along with headphones, symbolizing Pond and Phuwin's love for music and their unique personalities. Its name means to increase or to grow, representing the wish to bring more happiness and joy to everyone, as well as the growing love and connection between PondPhuwin and their fans.",

    zhFacts: [
      "名称：PERMPOON（เพิ่มพูน）",
      "身份：PondPhuwin 官方粉丝代表吉祥物",
      "公开日期：2023年8月15日",
      "外形：可爱的熊",
      "颜色：薄荷蓝与橙色",
      "标志：耳机",
      "名字含义：增加、增长、丰富"
    ],

    enFacts: [
      "Name: PERMPOON (เพิ่มพูน)",
      "Role: Official PondPhuwin fan mascot",
      "Officially introduced: August 15, 2023",
      "Appearance: An adorable bear",
      "Colors: Mint blue and orange",
      "Signature detail: Headphones",
      "Name meaning: To increase, grow and enrich"
    ]
  }
];

function renderProfiles() {
  const container = $("#profileContainer");

  container.innerHTML = profiles.map((p) => `
    <article class="profile-card" data-profile="${p.id}" tabindex="0">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
    </article>
  `).join("");

  container.querySelectorAll("[data-profile]").forEach((card) => {
    const open = () => {
      selectedProfile = card.dataset.profile;
      renderProfileDetail();
    };

    card.addEventListener("click", open);

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  renderProfileDetail();
}

function renderProfileDetail() {
  const container = $("#profileContainer");
  const oldDetail = $("#profileDetail");

  if (oldDetail) oldDetail.remove();
  if (!selectedProfile) return;

  const p = profiles.find((item) => item.id === selectedProfile);
  if (!p) return;

  const facts = currentLanguage === "zh" ? p.zhFacts : p.enFacts;

  const detail = document.createElement("div");
  detail.id = "profileDetail";
  detail.className = "detail-card";

  detail.innerHTML = `
    <h3>${p.name}</h3>
    <p>${p[currentLanguage]}</p>
    <ul>${facts.map((fact) => `<li>${fact}</li>`).join("")}</ul>
    <button type="button" id="closeProfile">${t("close")}</button>
  `;

  container.appendChild(detail);

  $("#closeProfile").addEventListener("click", () => {
    selectedProfile = null;
    detail.remove();
  });
}


/* ==========================================
   3. SCHEDULE
========================================== */

const scheduleEvents = [
  {
    dates: ["2026-12-18", "2026-12-19", "2026-12-20"],
    title: "JASP.ER Temptation Concert",
    time: "06.00 PM",
    place: "Impact Arena, Muang Thong Thani",
    who: ["jasper"]
  },
  {
    dates: ["2026-12-20"],
    title: "Shopee Otop City 2026",
    time: "02.00 PM (Bangkok Time)",
    place: "IMPACT Challenger Hall 1-3, IMPACT Muang Thong Thani",
    who: ["permpoon"]
  },
  {
    dates: ["2026-12-19"],
    title: "Isuzu: 2.2 โบเทอร์โบ โชว์หยุดโลก",
    time: "03.00 PM",
    place: "ลานโปรโมชั่น G Floor, Central Chiangmai Airport",
    who: ["phuwin"]
  },
  {
    dates: ["2026-12-24"],
    title: "Siam Paragon The Magical Celebration 2027",
    time: "06.00 PM",
    place: "Parc Paragon, Siam Paragon",
    who: ["duo"]
  },
  {
    dates: ["2026-12-25"],
    title: "ข่า...มหัศจรรย์ กับ Coca-Cola และ Fanta",
    time: "01.10 PM",
    place: "Venue not specified",
    who: ["pond"]
  },
  {
    dates: ["2026-12-25"],
    title: "Onerous Christmas 2026",
    time: "06.00 PM",
    place: "One Bangkok Park",
    who: ["permpoon"]
  },
  {
    dates: ["2026-12-26"],
    title: "SF Friend Screening Marvel Studio Avengers : Doomsday",
    time: "05.30 PM",
    place: "SF World Cinema, Central World",
    who: ["phuwin", "permpoon"]
  },
  {
    dates: ["2026-12-27"],
    title: "Amazing Thailand Countdown 2027",
    time: "Time not specified",
    place: "River Park, ICONSIAM",
    who: ["duo"]
  },
  {
    dates: ["2026-12-29"],
    title: "Samsung Power Mall x Phuwin",
    time: "Time not specified",
    place: "M Grand Hall, The Mall Lifestore Bangkapi",
    who: ["phuwin"]
  },
  {
    dates: ["2026-12-29"],
    title: "SF Friend Screening Marvel Studio Avengers : Doomsday",
    time: "05.30 PM",
    place: "SF World Cinema, Central World",
    who: ["jasper"]
  },
  {
    dates: ["2026-12-30"],
    title: "Scarlet Heart Ullava EP 16",
    time: "08.30 PM (On-Air : ONE 31) / 09.45 PM (App OneD)",
    place: "ONE 31 / App OneD",
    who: ["phuwin"]
  },
  {
    dates: ["2026-12-30"],
    title: "Phayao Origins The First Light of 2027",
    time: "Time not specified",
    place: "ลานพ่อขุนงำเมือง จังหวัดพะเยา",
    who: ["pond", "jasper"]
  },
  {
    dates: ["2026-12-31"],
    title: "One Bangkok Countdown Celebration 2027",
    time: "Time not specified",
    place: "One Bangkok Park",
    who: ["jasper"]
  },
  {
    dates: ["2026-12-31"],
    title: "Siam Paragon The Magical Celebration 2027",
    time: "09.00 PM",
    place: "Parc Paragon, Siam Paragon",
    who: ["permpoon"]
  },
  {
    dates: ["2026-12-31"],
    title: "Central World Bangkok Countdown 2027 : The World Unfolds",
    time: "Time not specified",
    place: "Central World",
    who: ["duo"]
  },
  {
    dates: ["2027-01-30", "2027-01-31"],
    title: "PEBACA LEGACY FAM CONCERT",
    time: "Time not specified",
    place: "BITEC LIVE, Bangkok",
    who: ["phuwin"]
  },
  {
    dates: ["2027-02-27", "2027-02-28"],
    title: "ULLAVEE LOVE BEYOND TIME CONCERT",
    time: "Time not specified",
    place: "BITEC Bangna Hall 98–99, Bangkok",
    who: ["phuwin"]
  }
];

const colorClass = {
  pond: "pond",
  phuwin: "phuwin",
  duo: "duo",
  permpoon: "permpoon",
  jasper: "jasper"
};

function dateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function renderCalendar() {
  const container = $("#calendarContainer");

  const monthDate = new Date(shownYear, shownMonth, 1);
  const daysInMonth = new Date(shownYear, shownMonth + 1, 0).getDate();
  const firstDay = monthDate.getDay();

  const monthTitle = monthDate.toLocaleDateString(
    currentLanguage === "zh" ? "zh-CN" : "en-US",
    { month: "long", year: "numeric" }
  );

  const weekdays = currentLanguage === "zh"
    ? ["日", "一", "二", "三", "四", "五", "六"]
    : ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  container.innerHTML = `
    <div class="calendar-wrapper">
      <div class="calendar-header">
        <button id="prevMonth" type="button">← ${t("previous")}</button>
        <h3>${monthTitle}</h3>
        <button id="nextMonth" type="button">${t("next")} →</button>
      </div>
      <div class="calendar-grid" id="calendarGrid">
        ${weekdays.map((day) => `<div class="calendar-weekday">${day}</div>`).join("")}
      </div>
    </div>
  `;

  const grid = $("#calendarGrid");

  for (let i = 0; i < firstDay; i++) {
    grid.insertAdjacentHTML(
      "beforeend",
      '<div class="calendar-day empty"></div>'
    );
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = dateKey(shownYear, shownMonth, day);

    const events = scheduleEvents.filter((event) =>
      event.dates.includes(key)
    );

    const bars = events.flatMap((event) =>
      event.who.map((person) =>
        `<i class="day-bar ${colorClass[person]}"></i>`
      )
    ).join("");

    grid.insertAdjacentHTML("beforeend", `
      <button
        type="button"
        class="calendar-day ${events.length ? "has-event" : ""} ${selectedDate === key ? "selected" : ""}"
        data-date="${key}">
        <span>${day}</span>
        <span class="calendar-bars">${bars}</span>
      </button>
    `);
  }

  $("#prevMonth").addEventListener("click", () => {
    shownMonth--;

    if (shownMonth < 0) {
      shownMonth = 11;
      shownYear--;
    }

    selectedDate = null;
    renderCalendar();
    renderEventList();
  });

  $("#nextMonth").addEventListener("click", () => {
    shownMonth++;

    if (shownMonth > 11) {
      shownMonth = 0;
      shownYear++;
    }

    selectedDate = null;
    renderCalendar();
    renderEventList();
  });

  grid.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedDate = button.dataset.date;
      renderCalendar();
      renderEventList();
    });
  });

  renderEventList();
}

function renderEventList() {
  const container = $("#eventList");

  const monthPrefix =
    `${shownYear}-${String(shownMonth + 1).padStart(2, "0")}`;

  let events = scheduleEvents.filter((event) =>
    event.dates.some((date) => date.startsWith(monthPrefix))
  );

  if (selectedDate) {
    events = events.filter((event) =>
      event.dates.includes(selectedDate)
    );
  }

  if (!events.length) {
    container.innerHTML = `
      <div class="event-list">
        <p>${t("noEvents")}</p>
      </div>
    `;
    return;
  }

  const listTitle = selectedDate
    ? selectedDate
    : t("allEvents");

  container.innerHTML = `
    <div class="event-list">
      <h3>${listTitle}</h3>
      ${events.map((event) => {
        const people = event.who.map((person) => t(person)).join(" + ");

        return `
          <article class="event-item">
            <h3>${event.title}</h3>
            <p>🗓️ ${event.dates.join(" / ")}</p>
            <p>🕒 ${event.time}</p>
            <p>📍 ${event.place}</p>
            <p>${t("eventArtist")}: ${people}</p>
          </article>
        `;
      }).join("")}
    </div>
  `;
}


/* ==========================================
   4. SERIES
========================================== */

const series = [
  {
    title: "Fish Upon the Sky (2021)",
    image: "images/fish upon the sky.jpg",
    pond: "Mork",
    phuwin: "Pi",
    video: "nwtaq56pgIo",
    type: "trailer"
  },
  {
    title: "Never Let Me Go (2022)",
    image: "images/never let me go.jpg",
    pond: "Plum",
    phuwin: "Nuengdiao",
    video: "p8AwJVKAJAM",
    type: "trailer"
  },
  {
    title: "Our Skyy 2 (2023)",
    image: "images/our skyy 2.jpg",
    pond: "Plum",
    phuwin: "Nuengdiao",
    video: "a1U6i6sh5rw",
    type: "trailer"
  },
  {
    title: "We Are (2024)",
    image: "images/we are.jpg",
    pond: "Phum",
    phuwin: "Peem",
    video: "LHiFM1mfahk",
    type: "trailer"
  },
  {
    title: "Me and Thee (2025)",
    image: "images/me and thee.jpg",
    pond: "Thee",
    phuwin: "Peach",
    video: "PXqpISTPse8",
    type: "trailer"
  },
  {
    title: "Peach and Me (2026)",
    image: "images/peach and me.jpg",
    pond: "Thee",
    phuwin: "Peach",
    video: "YbFd6ZTFQ9g",
    type: "trailer"
  },
  {
    title: "The Missing Sunshine",
    image: "images/the missing sunshine.jpg",
    pond: "Noom",
    phuwin: "New",
    video: "BmNBZWjJW6I",
    type: "pilot"
  },
  {
    title: "The Halo",
    image: "images/the halo.jpg",
    pond: "Jaran",
    phuwin: "Pran",
    video: "BxoDDMjgyE0",
    type: "pilot"
  }
];

function renderSeries() {
  const container = $("#seriesContainer");

  container.innerHTML = series.map((item, index) => `
    <article class="series-card">
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${currentLanguage === "zh" ? "Pond 饰演" : "Pond as"} ${item.pond}</p>
      <p>${currentLanguage === "zh" ? "Phuwin 饰演" : "Phuwin as"} ${item.phuwin}</p>
      <button type="button" data-series="${index}">
        ${t("viewDetails")}
      </button>
    </article>
  `).join("");

  container.querySelectorAll("[data-series]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedSeries = Number(button.dataset.series);
      renderSeriesDetail();
    });
  });

  renderSeriesDetail();
}

function renderSeriesDetail() {
  const old = $("#seriesDetail");
  if (old) old.remove();

  if (selectedSeries === null) return;

  const item = series[selectedSeries];
  if (!item) return;

  const detail = document.createElement("div");
  detail.id = "seriesDetail";
  detail.className = "detail-card";

  const label = item.type === "pilot"
    ? t("officialPilot")
    : t("officialTrailer");

  detail.innerHTML = `
    <h3>${item.title}</h3>
    <p>${currentLanguage === "zh" ? "Pond 饰演" : "Pond as"} ${item.pond}</p>
    <p>${currentLanguage === "zh" ? "Phuwin 饰演" : "Phuwin as"} ${item.phuwin}</p>
    <p>${label}</p>
    <div class="video-card">
      <iframe
        src="https://www.youtube-nocookie.com/embed/${item.video}"
        title="${item.title}"
        loading="lazy"
        allowfullscreen>
      </iframe>
    </div>
    <button type="button" id="closeSeries">${t("close")}</button>
  `;

  $("#seriesContainer").appendChild(detail);

  $("#closeSeries").addEventListener("click", () => {
    selectedSeries = null;
    detail.remove();
  });
}


/* ==========================================
   5. FAN MEETING
   Original list numbers: 1–66
   Display order: 66 → 1
========================================== */

const fanMeetings = [
  ["FISH UPON THE SKY Live Fan Meeting 'A Sky Full of Fish'", "2021-09-04", "https://x.com/GMMTV/status/1422531532703485961"],
  ["Feel Fan Fun Camping Concert", "2022-10-15", "https://x.com/GMMTV/status/1562425245424046084"],
  ["GMMTV FAN DAY IN TOKYO", "2023-01-29", "https://x.com/GMMTV/status/1598593666234609664"],
  ["POND PHUWIN 1st Fan Meeting in Cambodia", "2023-02-19", "https://x.com/GMMTV/status/1618104669376741388"],
  ["Never Let Me Go Final EP Fan Meeting", "2023-02-28", "https://x.com/ThaiTicketMajor/status/1624241821839953922"],
  ["Pond Phuwin: Miracle in April in Vietnam", "2023-04-08", "https://x.com/GMMTV/status/1631637487436320768"],
  ["Thai Festival Tokyo 2023", "2023-05-20 & 2023-05-21", "https://x.com/GMMTV/status/1645638795587649536"],
  ["LOVE OUT LOUD FAN FEST 2023 : LOVOLUTION", "2023-06-24 & 2023-06-25", "https://x.com/GMMTV/status/1906226271614628247"],
  ["PONDPHUWIN 1st FANMEETING IN MACAU", "2023-08-06", "https://x.com/GMMTV/status/1673662689824964611"],
  ["GMMTV FANDAY 7 IN CAMBODIA", "2023-09-09 & 2023-09-10", "https://x.com/GMMTV/status/1680185989745213440"],
  ["GMMTV FANDAY IN BANGKOK X POND PHUWIN", "2023-09-24", "https://x.com/GMMTV/status/1688531358371745793"],
  ["GMMTV Fan Fest 2023 Live in Japan", "2023-10-09", "https://x.com/GMMTV/status/1692480554636325219"],
  ["GMMTV FAN DAY 6 IN SEOUL", "2023-10-28", "https://x.com/GMMTV/status/1697897414202708012"],
  ["Pond Phuwin 1st Fan Meeting In Hong Kong", "2023-11-04", "https://x.com/GMMTV/status/1709223392493371498"],
  ["Celebrate Winter with POND-PHUWIN in OSAKA 2023", "2023-11-24", "https://x.com/GMMTV/status/1693472936181772385"],
  ["PondPhuwin 1st Fan Meeting in Taipei", "2023-12-02", "https://x.com/GMMTV/status/1702661152839455056"],
  ["2024 So Pond With U in Guiyan", "2024-05-02", "https://x.com/GMMTV/status/1778792594354647288"],
  ["LOVE OUT LOUD FAN FEST 2024 : THE LOVE PIRATES", "2024-05-18 & 2024-05-19", "https://x.com/GMMTV/status/1776502125050409046"],
  ["GMMTV FAN DAY 13 IN MANILA", "2024-07-06", "https://x.com/GMMTV/status/1786712694793634160"],
  ["GMMTV Fan Event in Tokyo", "2024-07-13", "https://x.com/GMMTV/status/1801603887537000527"],
  ["PondPhuwin 1st Fanmeet in Rome", "2024-08-03", "https://x.com/GMMTV/status/1756641776730059246"],
  ["Glad to meet U——Pond 1st solo FM in QingDao", "2024-08-10", "https://x.com/GMMTV/status/1809112946913726923"],
  ["Nice to meet U——Phuwin 1st solo FM in QingDao", "2024-08-11", "https://x.com/GMMTV/status/1809184466071687533"],
  ["WE ARE FOREVER FANCON", "2024-08-16 & 2024-08-17", "https://x.com/GMMTV/status/1809813396902322464"],
  ["We Are Forever Fancon in Vietnam", "2024-09-14", "https://x.com/GMMTV/status/1810887058401198465"],
  ["We Are Forever Fan Meeting in Japan", "2024-10-17 & 2024-10-18", "https://x.com/GMMTV/status/1819686975387193669"],
  ["WE ARE FOREVER FAN MEETING IN MACAU", "2024-10-20", "https://x.com/GMMTV/status/1831673539285672216"],
  ["We Are Forever Fan Meeting In Taipei", "2024-11-02", "https://x.com/GMMTV/status/1834569881033089479"],
  ["Stand by Pond: Pond Fan Sign in Shanghai", "2024-12-28", "https://x.com/GMMTV/status/1864557933759222244"],
  ["Stay with Phuwin: Phuwin Fan Sign in Shanghai", "2024-12-29", "https://x.com/GMMTV/status/1864558249586086080"],
  ["GMMTV Fan Fest 2025 Live in Japan", "2025-01-13", "https://x.com/GMMTV/status/1847242669967437985"],
  ["GMMTV FANDAY 17 IN JAKARTA", "2025-02-22", "https://x.com/GMMTV/status/1874672653036138799"],
  ["闪耀: Phuwin Fan Event in Suzhou", "2025-02-22", "https://x.com/GMMTV/status/1875134701922648550"],
  ["幸福面包: POND 2025 Special FAN EVENT - YIZHIYU Offline Event in Qingdao", "2025-12-03", "https://x.com/GMMTV/status/1892545509547720971"],
  ["LEAP DAY วันแก้ตาย : FIRST SCREENING", "2025-04-01", "https://x.com/GMMTV/status/1904118552061497644"],
  ["LOVE OUT LOUD FAN FEST 2025 : LOVEMOSPHERE", "2025-05-17 & 2025-05-18", "https://x.com/GMMTV/status/1891797409367523706"],
  ["LEAP DAY วันแก้ตาย : FINAL SCREENING", "2025-06-24", "https://x.com/GMMTV/status/1932451458366283798"],
  ["一岁一礼: PHUWIN FAN MEETING IN GUANGZHOU", "2025-07-12", "https://x.com/doublepjourney_/status/1943875477577314460"],
  ["一寸欢喜: POND FAN MEETING IN GUANGZHOU", "2025-07-13", "https://x.com/doublepjourney_/status/1944217493100544334"],
  ["Miracle Night in Dreamscape : PondPhuwin Fanmeeting in Hong Kong 2025", "2025-08-09", "https://x.com/GMMTV/status/1937420433843978603"],
  ["星辉闪耀Stellar Glow Phuwin Fan Event in Shanghai", "2025-10-04", "https://x.com/GMMTV/status/1960643453533966452"],
  ["秋日之花Autumn Blossom PondFan Event in Shanghai", "2025-10-05", "https://x.com/GMMTV/status/1960643907060162892"],
  ["POND PHUWIN Rendezvous FANCON", "2025-10-31 & 2025-11-01 & 2025-11-02", "https://x.com/GMMTV/status/1966713547121193273"],
  ["มีสติหน่อยคุณธีร์ Me and Thee Premiere Night", "2025-11-15", "https://x.com/GMMTV/status/1985308550382415962"],
  ["Phuwin 1st Fancon in Nanning", "2025-12-28", "https://x.com/GMMTV/status/1996112166546800772"],
  ["ME AND THEE FAN PARTY", "2026-01-17", "https://x.com/GMMTV/status/2002394481329647771"],
  ["ME AND THEE AFTER PARTY", "2026-01-18", "https://x.com/GMMTV/status/2002394481329647771"],
  ["重生之我是摄影师Reborn: I Am a Photographer — Phuwin 2026 Fansign in Hangzhou", "2026-02-07", "https://x.com/GMMTV/status/1998626229352882426"],
  ["霸道总裁爱上我The Dominant CEO Falls in Love with Me — Pond 2026 Fansign in Hangzhou", "2026-02-08", "https://x.com/GMMTV/status/1998626229809983817"],
  ["RISER CONCERT : THE FIRST RISE", "2026-02-13 & 2026-02-14 & 2026-02-15", "https://x.com/RiserMusic/status/2002601849732632625"],
  ["GMMTV FAN FEST 2026 LIVE IN JAPAN", "2026-02-21", "https://x.com/GMMTV/status/1996897459281580527"],
  ["POND PHUWIN FANCON “RENDEZVOUS” IN SINGAPORE", "2026-04-04", "https://x.com/GMMTV/status/1991725760663441859"],
  ["PONDPHUWIN RENDEZVOUS FANCON IN MACAU", "2026-04-18", "https://x.com/GMMTV/status/2024386598000087153"],
  ["Phuwin 2026 Fansign in Shanghai : Phuwin Mode On", "2026-05-02", "https://x.com/GMMTV/status/2034917870547988637"],
  ["Pond 2026 Fansign in Shanghai : Pond With You", "2026-05-03", "https://x.com/GMMTV/status/2034918115784495265"],
  ["LOVE OUT LOUD FAN FEST 2026 : HEART RACE", "2026-05-22 & 2026-05-23 & 2026-05-24", "https://x.com/GMMTV/status/2031294012565729727"],
  ["PONDPHUWIN RENDEZVOUS FANCON IN HONG KONG", "2026-06-13", "https://x.com/GMMTV/status/2044370154302156879"],
  ["มีสติแล้วลูกพีช Peach and Me Premiere Night", "2026-07-11", "https://x.com/GMMTV/status/2073240380108136667"],
  ["PONDPHUWIN RENDEZVOUS FANCON IN VIETNAM", "2026-07-18", "https://x.com/GMMTV/status/2063214375167783360"],
  ["POND PHUWIN RENDEZVOUS FANCON IN TAIPEI", "2026-07-25", "https://x.com/GMMTV/status/2057278795732951126"],
  ["PONDPHUWIN 'RENDEZVOUS' FANCON IN MANILA", "2026-08-02", "https://x.com/GMMTV/status/2053080182781886866"],
  ["GMMTV FAN FEST 2026 IN MACAU", "2026-08-08", "https://x.com/GMMTV/status/2072560399753638151"],
  ["POND PHUWIN Space Soul-dyssey CONCERT", "2026-08-08", "https://x.com/GMMTV/status/2067600918405890318"],
  ["PondPhuwin 2nd Fanmeet in Rome", "2026-08-30", "https://x.com/GMMTV/status/2009860252955767200"],
  ["Scarlet Heart Thailand The Grand Premiere", "2026-11-04", "https://x.com/GMMTV/status/2112121675546505334"],
  ["ULLAVEE LOVE BEYOND TIME CONCERT", "2026-12-15", "https://x.com/GMMTV/status/2132423225154113973"]
];

function renderFanMeetings() {
  const container = $("#fanmeetingContainer");

const reversed = fanMeetings
  .map((item, index) => ({ item, number: index + 1 }))
  .sort((a, b) => {
    const dateA = new Date(a.item[1].split(" & ")[0]);
    const dateB = new Date(b.item[1].split(" & ")[0]);
    return dateB - dateA;
  });

  container.innerHTML = reversed.map(({ item, number }) => `
    <article class="fanmeeting-item">
      <div>
        <h3>${number}. ${item[0]}</h3>
        <p>${item[1]}</p>
      </div>
      <a href="${item[2]}" target="_blank" rel="noopener noreferrer">
        ${currentLanguage === "zh" ? "查看原始公布 ↗" : "VIEW POST ↗"}
      </a>
    </article>
  `).join("");
}


/* ==========================================
   6. FANCON
========================================== */

const fanconData = {
  title: "POND PHUWIN Rendezvous FANCON",
  image: "images/ppw fancon.jpg",
  dates: "FRI, 31 OCTOBER 2025 & SAT, 1 NOVEMBER 2025 & SUN, 2 NOVEMBER 2025",
  venue: "Union Hall, Union Mall",

  videos: [
    ["FULL SPOT", "oyrp6pOz0us"],
    ["BEHIND THE SCENES", "KrTfVpMUPN0"],
    ["GMMTV LIVE HOUSE", "CQPzZLTvxII"]
  ],

  playlist: "https://open.spotify.com/playlist/5dUSGL9gxPUvDDCyWUmR1l?si=AJs3TrVPSTyiBOGatmsLRQ",
  playlistTitle: "POND PHUWIN Rendezvous FANCON FULL SETLIST"
};

function renderFeatureVideos(videos) {
  return videos.map(([title, id]) => `
    <div class="video-card">
      <h3>${title}</h3>
      <iframe
        src="https://www.youtube-nocookie.com/embed/${id}"
        title="${title}"
        loading="lazy"
        allowfullscreen>
      </iframe>
    </div>
  `).join("");
}

function renderFancon() {
  const container = $("#fanconContainer");

  container.innerHTML = `
    <article class="feature-card">
      <img src="${fanconData.image}" alt="${fanconData.title}">
      <h3>${fanconData.title}</h3>
      <p>🗓️ ${fanconData.dates}</p>
      <p>📍 ${fanconData.venue}</p>

      <div class="video-grid">
        ${renderFeatureVideos(fanconData.videos)}
      </div>

      <p>
        <a href="${fanconData.playlist}" target="_blank" rel="noopener noreferrer">
          🎵 ${fanconData.playlistTitle} ↗
        </a>
      </p>
    </article>
  `;
}


/* ==========================================
   7. CONCERT
========================================== */

const concertData = {
  title: "POND PHUWIN Space Soul-dyssey CONCERT",
  image: "images/ppw concert.jpg",

  dates: "FRI, 21 AUGUST 2026 & SAT, 22 AUGUST 2026 & SUN, 23 AUGUST 2026",

  venue: "Impact Arena, Muang Thong Thani",

  videos: [
    ["FULL SPOT", "Mwg4qLEqWtM"],
    ["BEHIND THE SCENES", "uR-7TyGExCs"],
    ["GMMTV LIVE HOUSE", "MmqHjZIQKlA"]
  ],

  playlist: "https://open.spotify.com/playlist/36l1gcVDU0KxnIk9GaHZju?si=Pv52wYu1REiQDsG7sBoL6Q",
  playlistTitle: "POND PHUWIN Space Soul-dyssey CONCERT FULL SETLIST"
};

function renderConcert() {
  const container = $("#concertContainer");

  container.innerHTML = `
    <article class="feature-card">
      <img src="${concertData.image}" alt="${concertData.title}">
      <h3>${concertData.title}</h3>
      <p>🗓️ ${concertData.dates}</p>
      <p>📍 ${concertData.venue}</p>

      <div class="video-grid">
        ${renderFeatureVideos(concertData.videos)}
      </div>

      <p>
        <a href="${concertData.playlist}" target="_blank" rel="noopener noreferrer">
          🎵 ${concertData.playlistTitle} ↗
        </a>
      </p>
    </article>
  `;
}


/* ==========================================
   8. OFFICIAL MUSIC VIDEOS
========================================== */

const musicVideos = [
  ["Only One", "E_iHxCqX_vE"],
  ["Living For You", "Bzx89phzpek"],
  ["Truth in the Eyes", "-Y9NfUPdlFg"],
  ["WE ARE", "K7u_RcLipSc"],
  ["Me And You", "RVHUtn8x9y8"],
  ["One Word", "LxHuDCUXM6s"],
  ["Everything is for you", "SeB0RsCPceI"],
  ["Love’s Eye View", "NWYYgOXbYHA"],
  ["You with Me", "KY7PUmYKr4g"],
  ["My Only Focus", "uI5NWSN0wMA"],
  ["NO DOUBT", "J0-Js0sKQvk"],
  ["SADISTIC", "YpVjU4OJ4Ms"],
  ["TAKE IT OFF", "KO78TDSp_bo"],
  ["TOUCH", "qLb9ZfWBxIw"],
  ["Love Scene", "pURfo4ey5y0"],
  ["Wish", "PWMQorLzFWc"],
  ["Please", "iakJ8ODp3a4"],
  ["Yes Sir", "Xlc4NiN3ZKk"],
  ["TO YOU", "_ROx1Bj3T0Y"],
  ["All In", "vL1xSwP48IU"],
  ["A Minute", "YhJgHZs24qQ"],
  ["Black Card", "v5sjabMMcbM"],
  ["Love Me Back", "e4y-58KJ1pg"],
  ["YOU’RE MY TREASURE", "PqxirEcuFTg"],
  ["Love Feels So Fast", "EwP8i4pfOHM"]
];

function renderMusicVideos() {
  const container = $("#musicvideoContainer");

  container.innerHTML = musicVideos.map(([title, id]) => `
    <article class="video-card">
      <h3>${title}</h3>
      <iframe
        src="https://www.youtube-nocookie.com/embed/${id}"
        title="${title}"
        loading="lazy"
        allowfullscreen>
      </iframe>
    </article>
  `).join("");
}


/* ==========================================
   9. INITIALIZE WEBSITE
========================================== */

function initializeWebsite() {
  renderProfiles();
  renderSeries();
  renderCalendar();
  renderFanMeetings();
  renderFancon();
  renderConcert();
  renderMusicVideos();
  applyLanguage();
}

initializeWebsite();

