/**
 * 活動共用設定（所有學校共用）
 * 修改後存檔、重新整理網頁即可看到效果。
 * 標示「待確認」的內容請在上線前替換。
 */
const CONFIG = {
  campaignName: "JoVE 挑戰 2026",            // 暫定，之後可改
  tagline: "用影片解鎖實驗室：完成任務，挑戰好禮！", // 一句話標語（暫定）

  // 活動期間：日期未定時保留 "??"，網頁會顯示「日期確認中」
  period: { start: "2026/10/28（三）", end: "2026/12/18（五）" },

  // 活動結束總開關：on: true 時，所有頁面顯示「活動已結束」，並關閉填答／申請／加碼挑戰按鈕
  //   下次活動要重新開放時改回 false
  ended: {
    on: true,
    label: "活動已結束",
    text: "感謝大家的熱情參與！"
  },

  // 得獎名單公布（名單在 data/winners.js；沒有名單的學校維持顯示「活動已結束」）
  winners: {
    label: "🎉 中獎名單出爐！",
    text: "得獎者請於 2027/1/8 前查收信箱並回信，點此看名單 ↓",
    perWinner: "每名 1 份",   // 顯示在獎品內容後面，避免誤會成一人獨得全部數量
    // 有獎項未抽滿的學校才顯示（自動比對名單人數與 gifts 名額，不含老師獎）
    unfilledNote: "本次完成挑戰的有效參加者皆已獲獎！因參加人數少於獎項名額，未抽出之名額不另行遞補。",
    homeText: "請由貴校圖書館公告的活動連結，進入學校頁面查看名單。",
    drawMethod: "已由飛資得醫學以隨機方式抽出得獎者",
    announcement: "得獎名單已公布於本頁上方，並將以信箱寄出【得獎通知】，請得獎者於 2027/1/8 前回信提供收件資訊"
  },

  // 頁首共用底圖：主頁面與所有學校頁（各校可在 schools.js 用 bannerImage 個別覆寫）
  schoolBanner: "assets/img/banner.jpg",

  // 主頁面是否列出所有學校入口按鈕（預設 false：只提示透過館方公告連結參加）
  showSchoolList: false,

  // Google 表單預填設定（取得方式見 README）
  // baseUrl 範例："https://docs.google.com/forms/d/e/XXXXXXXX/viewform"
  // schoolEntryId 範例："entry.123456789"
  // baseUrl 空白時，按鈕會顯示「表單準備中」並停用
  // schoolEntryId 空白時，按鈕可用但不會自動帶入校名
  // embed: true 會把表單直接嵌在頁面中（下方保留「開新視窗填寫」備用按鈕）
  //   ⚠️ 含「檔案上傳」題的表單必須登入 Google，嵌入時多數手機會顯示空白，建議維持 false
  studentForm: {
    baseUrl: "https://docs.google.com/forms/d/e/1FAIpQLScubWbFBk_iT981LT5hXsEdrfvA1EEPvt-QBtbyqEbO7U-pfA/viewform",
    schoolEntryId: "entry.1161382229",   // 「學校名稱」題
    embed: false
  },
  teacherForm: {
    baseUrl: "https://docs.google.com/forms/d/e/1FAIpQLSf7S05kEEa9TIjZX7aMq5J_5uCvhSJRJ-xQNd96zvibgrY15A/viewform",
    schoolEntryId: "entry.1091917578",   // 「學校名稱」題
    embed: false
  },

  // Google Analytics 4 評估 ID（空白 = 不追蹤）。本機預覽時不會送出資料，網址加上 ?ga_debug=1 才會送（並進入 DebugView）
  ga4Id: "G-726ZY28DQM",

  announcement: "活動已結束，感謝大家的參與",

  // 抽獎方式說明
  drawMethod: "由飛資得醫學以隨機方式抽出得獎者",

  // 老師挑戰說明
  // 學習資源按鈕（所有學校共用，顯示在「已訂購主題」說明下方，以及「學生挑戰」標題旁）
  //   學校可在 schools.js 用 manualUrl 換成該校專屬的使用手冊（例如國醫）
  resources: [
    { icon: "📘", label: "JoVE 使用手冊", url: "https://drive.google.com/file/d/1lh149kC2Q41iqqf5Hox8VKW-2lhes0ak/view?usp=sharing", track: "resource_manual", id: "manual" },
    { icon: "▶️", label: "建立帳號教學影片", url: "https://youtu.be/5XrQib7s_ZM?si=ZX0CX0WtGa4ZSAr-", track: "resource_signup_video", id: "signup_video" }
  ],

  // 頁首提醒（banner 按鈕下方，所有學校預設顯示；學校可在 schools.js 用 heroNote 換成自己的說明，例如陽交大）
  //   hides：使用預設提醒時，從上方 resources 隱藏重複的按鈕
  defaultHeroNote: {
    text: "參加活動請記得先申請個人帳號",
    button: "▶️ 建立帳號教學影片",
    url: "https://youtu.be/5XrQib7s_ZM?si=ZX0CX0WtGa4ZSAr-",
    track: "hero_signup_video",
    hides: "signup_video"
  },

  // 老師挑戰：申請後的服務流程（顯示為步驟卡片）
  teacherSteps: [
    { title: "填寫申請表單", text: "填寫基本資料與授課課程資訊，送出申請表單。" },
    { title: "專員與您聯繫", text: "JoVE 出版社服務專員將以 Email 或電話與您聯繫，進一步了解課程與教學需求。" },
    { title: "討論備課服務", text: "一起規劃最適合您課程的服務內容，例如整理課程主題影片清單、協助將影片嵌入教學平台等。" },
    { title: "完成服務・領取好禮", text: "確認完成教學資源服務後，即可領取老師挑戰限定好禮！" }
  ],

  // 加碼挑戰（只在 schools.js 設定 bonus: true 的學校顯示）
  //   url 空白時按鈕顯示「即將開放」並停用；學校可用 bonusUrl 個別指定連結，
  //   或用 bonusLinks（多個題目按鈕）＋ bonusGuide（作答指引按鈕）
  bonusChallenge: {
    title: "加碼挑戰",
    text: "意猶未盡嗎？完成 JoVE Quiz 加碼挑戰，抽獎機會再 +1！",
    button: "我要參加",
    url: ""
  },

  teacherService: {
    description: "由出版社提供備課協助或客製化服務，例如依課程主題整理 JoVE 影片清單、協助將影片嵌入教學平台等。",
    quota: "名額有限，額滿為止"
  },

  // 學生挑戰說明下方的提醒（bonusOnly: true 只在有加碼挑戰的學校顯示）
  studentHints: [
    { text: "填答前，請先登入JoVE帳號。" },
    { text: "挑戰前，可先參閱活動首頁的已訂閱清單，選定主題，開始挑戰。" },
    { text: "別忘了，完成三個任務後，回到活動首頁參加加碼挑戰，增加活動中獎機率🎁。", bonusOnly: true }
  ],

  // 學生任務的共同備註（顯示在每個任務的情境說明下方）
  studentTaskNote: "部分影片因未訂閱可能無法觀看，訂閱清單請見上方「已訂購主題」。",

  // 學生任務（所有學校共用）
  //   title 任務名稱｜scene 情境（讓學生想像自己在學習上怎麼用 JoVE）｜submit 要回報的內容｜feature 用到的功能
  studentTasks: [
    {
      title: "任務一：請 AI 學伴幫你備戰",
      scene: "下週就要進實驗室，或是考試快到了？打開「Ask JoVE」，用自然語言告訴它你正在準備什麼，請它推薦一支最能幫上忙的影片。",
      submit: "貼上這支影片的連結。",
      feature: "Ask JoVE"
    },
    {
      title: "任務二：順著好奇心延伸學習",
      scene: "先別急著離開！往下滑到「Browse More Videos」，挑一支吸引你的延伸影片看看，好的學習常常從下一個問題開始。",
      submit: "寫下延伸影片的 2 個關鍵字。",
      feature: "Browse More Videos"
    },
    {
      title: "任務三：打造你的專屬學習片單",
      scene: "把 3 支你喜歡的影片加入同一個播放清單，變成你考前複習、實驗前預習時隨時打開就能看的個人片單。",
      submit: "貼上你的播放清單的截圖。",
      feature: "播放清單（Playlist）"
    }
  ],

  // 常見問題（佔位文字）
  faq: [
    { q: "誰可以參加這個活動？", a: "參與學校的在學學生與教職員皆可參加，詳細資格以各校公告為準。（待確認）" },
    { q: "需要自己付費使用 JoVE 嗎？", a: "不需要。請在校園網路或透過圖書館遠端連線服務使用，即可觀看貴校訂購的內容。（待確認）" },
    { q: "可以重複填答增加中獎機會嗎？", a: "每人限填答一次，重複填答以第一次為準。（待確認）" },
    { q: "得獎名單何時公布？", a: "得獎名單已公布，請由貴校圖書館公告的活動連結，進入學校頁面查看。" },
    { q: "活動有問題要找誰？", a: "請洽貴校圖書館，或聯絡主辦單位飛資得醫學資訊。（待確認）" }
  ],

  // 主辦單位（頁首「{校名} × 主辦單位」使用；頁尾文字在 index.html）
  organizer: "飛資得醫學資訊股份有限公司",

  // 活動注意事項（所有學校共用，顯示在「活動資訊」下方）
  notices: [
    "參加本活動者必須以真實姓名與有效的電子信箱進行填寫。請完整填寫必填欄位，資料缺漏者將取消參加資格。",
    "得獎名單公佈後，將以 Email 或電話通知中獎者，得獎者須於 2027/1/8 前回覆，逾期未回覆者，視同放棄得獎資格。必要時，主辦單位得請得獎者出示所屬單位的證明（如學生證、教師證、工作證等）以確認身份。",
    "主辦單位保有本活動更改活動日期、變更獎項及中獎資格者審核之最終權利，並得以其它等值獎品替代本活動原公佈獎項品項之權利。",
    "本活動所蒐集之個人資料，將用於活動聯繫、抽獎與獎品寄送，以及主辦單位提供 JoVE 相關學習資源與活動資訊；資料將妥善保管，不會提供給活動以外之第三方。如欲停止接收資訊或刪除個人資料，請與主辦單位聯繫。",
    "參加活動者視同認可並接受本活動辦法之各項規定。"
  ],

  // 正式網址（給 tools/list-links.js 產生連結用，最後不要加斜線）
  siteUrl: "https://emilychen1212.github.io/flysheet-2026JOVE"
};
