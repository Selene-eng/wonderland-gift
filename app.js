/**
 * Wonderland Gift — Upgraded Content Presets, 3D Flip Polaroids, Voucher Stamp & Passport
 */

const STORAGE_KEY = "wonderland_gift_config_v7";

const KEEPSAKE_SVGS = {
  clover: `<svg viewBox="0 0 64 64" fill="none">
    <path d="M32 33 C22 18, 8 24, 18 35 C8 44, 22 52, 32 35 Z" fill="#6bc267" stroke="#4c9c49" stroke-width="1.5"/>
    <path d="M32 33 C20 18, 26 6, 34 16 C42 6, 48 18, 32 33 Z" fill="#7fd17b" stroke="#4c9c49" stroke-width="1.5"/>
    <path d="M32 33 C44 18, 56 26, 46 35 C56 44, 42 52, 32 35 Z" fill="#65ba61" stroke="#4c9c49" stroke-width="1.5"/>
    <path d="M32 35 C23 48, 28 56, 33 47 C39 56, 43 46, 32 35 Z" fill="#77ca73" stroke="#4c9c49" stroke-width="1.5"/>
    <path d="M32 36 Q34 49 40 57" stroke="#4c9c49" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="32" cy="34" r="2.5" fill="#d9f5c8"/>
  </svg>`,
  bear: `<svg viewBox="0 0 64 64" fill="none">
    <ellipse cx="32" cy="40" rx="18" ry="14" fill="#d9eef9" stroke="#9ec3da" stroke-width="1.6"/>
    <circle cx="21" cy="21" r="6" fill="#d4956a" stroke="#9c6844" stroke-width="1.5"/>
    <circle cx="43" cy="21" r="6" fill="#d4956a" stroke="#9c6844" stroke-width="1.5"/>
    <circle cx="32" cy="28" r="13" fill="#df9f74" stroke="#9c6844" stroke-width="1.5"/>
    <ellipse cx="32" cy="31" rx="5.5" ry="4.2" fill="#fff3e6"/>
    <circle cx="27.5" cy="26" r="1.8" fill="#4a332a"/>
    <circle cx="36.5" cy="26" r="1.8" fill="#4a332a"/>
    <circle cx="32" cy="29.5" r="2" fill="#5c3d31"/>
    <path d="M18 40 Q32 47 46 40" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="24" cy="30" r="2.3" fill="#f299a8" opacity="0.65"/>
    <circle cx="40" cy="30" r="2.3" fill="#f299a8" opacity="0.65"/>
  </svg>`,
  cupcake: `<svg viewBox="0 0 64 64" fill="none">
    <path d="M18 34 L22 53 C22.5 55, 41.5 55, 42 53 L46 34 Z" fill="#7c4728" stroke="#593018" stroke-width="1.5"/>
    <path d="M16 33 C14 25, 22 20, 32 20 C42 20, 50 25, 48 33 C45 38, 39 35, 36 39 C33 42, 29 36, 25 38 C20 40, 17 36, 16 33 Z"
          fill="#fff6df" stroke="#d9c29c" stroke-width="1.5"/>
    <path d="M33 16 C35 10, 40 8, 43 9" stroke="#6aa84f" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="32" cy="18" r="5" fill="#df4b57" stroke="#a62c37" stroke-width="1.3"/>
    <circle cx="30.5" cy="16.5" r="1.4" fill="#ffb8c0"/>
  </svg>`,
  voucher: `<svg viewBox="0 0 88 64" fill="none">
    <path d="M6 20 L10 18 L15 21 L22 18 L29 20 L37 18 L46 20 L55 18 L64 20 L73 18 L82 21 L80 43 L72 45 L63 42 L54 45 L45 43 L36 45 L26 42 L17 45 L8 42 Z"
          fill="#eef2f6" stroke="#b9c3ce" stroke-width="1.5"/>
    <line x1="16" y1="29" x2="68" y2="29" stroke="#7d8b99" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="20" y1="35" x2="56" y2="35" stroke="#9aa7b4" stroke-width="1.5"/>
    <circle cx="42" cy="39" r="5.5" fill="#ffffff" stroke="#566370" stroke-width="1.8"/>
    <line x1="46" y1="43" x2="51" y2="48" stroke="#566370" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  star: `<svg viewBox="0 0 64 64" fill="none">
    <path d="M32 9 L38.8 22.8 L54 25 L43 35.7 L45.6 50.8 L32 43.7 L18.4 50.8 L21 35.7 L10 25 L25.2 22.8 Z"
          fill="#9fe0ea" stroke="#6bbac7" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="27" cy="29" r="1.8" fill="#4f7c85"/>
    <circle cx="37" cy="29" r="1.8" fill="#4f7c85"/>
    <path d="M29.5 34 Q32 36.5 34.5 34" stroke="#4f7c85" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  cassette: `<svg viewBox="0 0 64 64" fill="none">
    <rect x="8" y="16" width="48" height="32" rx="6" fill="#f7c8d6" stroke="#c88298" stroke-width="1.6"/>
    <rect x="13" y="21" width="38" height="16" rx="3" fill="#fff9fb" stroke="#dfb2c0" stroke-width="1.2"/>
    <circle cx="23" cy="29" r="4.2" fill="#e69db2" stroke="#b56c82" stroke-width="1.2"/>
    <circle cx="41" cy="29" r="4.2" fill="#e69db2" stroke="#b56c82" stroke-width="1.2"/>
    <path d="M18 48 L22 41 H42 L46 48" stroke="#c88298" stroke-width="1.5"/>
  </svg>`,
  perfume: `<svg viewBox="0 0 64 64" fill="none">
    <rect x="27" y="11" width="10" height="7" rx="2" fill="#e8c374" stroke="#b58d3d" stroke-width="1.4"/>
    <rect x="24" y="18" width="16" height="5" rx="2" fill="#f5dfb0" stroke="#b58d3d" stroke-width="1.3"/>
    <rect x="16" y="23" width="32" height="30" rx="10" fill="#fde2ec" stroke="#d696ad" stroke-width="1.6"/>
    <rect x="23" y="32" width="18" height="12" rx="3" fill="#ffffff" stroke="#e4b4c5" stroke-width="1.2"/>
    <path d="M32 35 L33.5 38 L32 41 L30.5 38 Z" fill="#e58ca8"/>
  </svg>`,
  catpaw: `<svg viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="34" r="20" fill="#fff5ee" stroke="#dfbeab" stroke-width="1.6"/>
    <ellipse cx="32" cy="39" rx="9" ry="7" fill="#f5a9bc"/>
    <circle cx="20" cy="28" r="3.8" fill="#f5a9bc"/>
    <circle cx="27.5" cy="23" r="3.8" fill="#f5a9bc"/>
    <circle cx="36.5" cy="23" r="3.8" fill="#f5a9bc"/>
    <circle cx="44" cy="28" r="3.8" fill="#f5a9bc"/>
  </svg>`,
  ferris: `<svg viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="28" r="17" stroke="#d9a657" stroke-width="2"/>
    <line x1="32" y1="11" x2="32" y2="45" stroke="#e3be7a" stroke-width="1.3"/>
    <line x1="15" y1="28" x2="49" y2="28" stroke="#e3be7a" stroke-width="1.3"/>
    <path d="M21 53 L32 28 L43 53" stroke="#c58f42" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="32" cy="11" r="3.5" fill="#f6b8c8"/>
    <circle cx="49" cy="28" r="3.5" fill="#9fe0ea"/>
    <circle cx="15" cy="28" r="3.5" fill="#d3bdf0"/>
    <circle cx="32" cy="28" r="3" fill="#fff4d2" stroke="#c58f42" stroke-width="1.4"/>
  </svg>`,
  letter: `<svg viewBox="0 0 64 64" fill="none">
    <rect x="10" y="17" width="44" height="30" rx="5" fill="#fff8ef" stroke="#d9bc9c" stroke-width="1.6"/>
    <path d="M11 19 L32 35 L53 19" stroke="#d9bc9c" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="32" cy="34" r="6" fill="#df6d84" stroke="#b44b61" stroke-width="1.3"/>
    <text x="32" y="37" text-anchor="middle" fill="#fff" font-size="8">♥</text>
  </svg>`,
  plane: `<svg viewBox="0 0 64 64" fill="none">
    <rect x="9" y="20" width="46" height="24" rx="5" fill="#e6f4fb" stroke="#9ec6db" stroke-width="1.6"/>
    <line x1="41" y1="20" x2="41" y2="44" stroke="#9ec6db" stroke-width="1.4" stroke-dasharray="3 2"/>
    <path d="M18 34 L29 28 L26 36 L22 33 Z" fill="#63a8cc"/>
  </svg>`,
  crown: `<svg viewBox="0 0 64 64" fill="none">
    <path d="M12 45 L16 22 L26 32 L32 17 L38 32 L48 22 L52 45 Z" fill="#ffe38c" stroke="#cca947" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="32" cy="15" r="3" fill="#f39ab2"/>
    <circle cx="15" cy="20" r="2.5" fill="#9fe0ea"/>
    <circle cx="49" cy="20" r="2.5" fill="#d3bdf0"/>
    <rect x="12" y="45" width="40" height="5" rx="2" fill="#f5cc66" stroke="#cca947" stroke-width="1.4"/>
  </svg>`
};

const EXTRA_GASHAPON_ITEMS = [
  {
    key: "cassette",
    name: "复古纪念磁带",
    tag: "NO.06 · 单曲循环",
    story: "B面第一首录着我们一起听过的歌。每次耳机里响起前奏，都能瞬间回到那天吹着晚风的路口。"
  },
  {
    key: "perfume",
    name: "樱花气味小瓶",
    tag: "NO.07 · 四季收集",
    story: "把春天的阳光、刚晒好的棉被香和橘子汽水的气泡全都装进这只玻璃瓶里，不开心时就拧开闻一闻！"
  },
  {
    key: "catpaw",
    name: "猫咪肉垫护符",
    tag: "NO.08 · 治愈满分",
    story: "软乎乎的粉色小肉垫来按掉你所有的疲惫！今天辛苦啦，允许你像晒太阳的小猫一样慵懒充电。"
  },
  {
    key: "ferris",
    name: "微缩摩天轮",
    tag: "NO.09 · 幸福升空",
    story: "传说摩天轮升到最高点时许下的心愿最容易被星星听见，祝你的快乐永远停在最高处。"
  },
  {
    key: "letter",
    name: "火漆印章密信",
    tag: "NO.10 · 独家偏爱",
    story: "封在火漆印章底下的悄悄话：在人来人往的世界里，你永远是我坚定不移站在这一边的好朋友。"
  },
  {
    key: "plane",
    name: "任意门登机牌",
    tag: "NO.11 · 出发约定",
    story: "目的地：任何你想去看海或看雪的城市；有效期：永久。随时喊我收拾行李一起出发！"
  },
  {
    key: "crown",
    name: "今日主角皇冠",
    tag: "NO.12 · 全场最佳",
    story: "恭喜抽中第12颗压轴隐藏款！今天这座游乐园所有的灯光、音乐与祝福，全都只为你一个人加冕 👑"
  }
];

const DEFAULT_POLAROIDS = [
  {
    src: "./assets/instax-dinner.jpg",
    skin: "classic",
    caption: "",
    date: "'26 · HOTPOT",
    backNote: "每一张拍立得，都是时间对我们的嘉许。热气腾腾的锅底对面坐着笑弯了眼的你，这就是我心里最幸福的人间烟火。"
  },
  {
    src: "./assets/instax-sparkler.jpg",
    skin: "confetti",
    caption: "",
    date: "'26 · SPARKLER",
    backNote: "身后是转个不停的旋转木马与摩天轮，手里是滋滋发光的仙女棒，希望我们不管几岁都能这样并肩傻笑！"
  },
  {
    src: "./assets/memory-1.jpg",
    skin: "classic",
    caption: "",
    date: "'26 · TWILIGHT",
    backNote: "那天风很轻，烟花升起来的时候我偷偷看了一眼旁边的你——觉得再也没有比这一刻更接近童话的瞬间了。"
  },
  {
    src: "./assets/memory-2.jpg",
    skin: "sakura",
    caption: "",
    date: "'26 · SPRINGTIME",
    backNote: "把所有赶时间的焦虑都关在公园门外，和你分一块草莓蛋糕、看小猫打盹，连发呆都是甜的。"
  },
  {
    src: "./assets/memory-3.jpg",
    skin: "starry",
    caption: "",
    date: "'26 · STARLIGHT",
    backNote: "我们聊过很多天马行空的以后，不管未来搬去哪座城市，天台永远留着属于我们的两杯热可可。"
  }
];

const DEFAULT_SCRATCH_CARDS = [
  {
    code: "LUCKY · 01",
    title: "🧋 奶茶甜品免单卡",
    desc: "凭此刮刮卡截图，随时向我点单任意两杯招牌饮品 + 小蛋糕！"
  },
  {
    code: "SECRET · 02",
    title: "🎁 神秘礼物藏宝线索",
    desc: "除了这座线上游乐园，我还准备了一份小惊喜——快去翻翻你的桌面/包包口袋！"
  },
  {
    code: "VIP · 03",
    title: "🍽️ 钦点大餐霸王券",
    desc: "火锅、烤肉、漂亮饭任你挑一家，本人全包买单且负责剥虾！"
  },
  {
    code: "FOREVER · 04",
    title: "🌟 头等舱偏爱特权",
    desc: "特等奖！无论开心还是难过，你永远拥有我的第一顺位倾听与偏爱。"
  }
];

// 4 Richly Crafted Emotional Theme Presets!
const THEME_PRESETS = {
  birthday: {
    heading: "送给你的生日游乐园",
    occasion: "HAPPY BIRTHDAY · 生日快乐",
    serial: "NO. BIRTHDAY-01",
    recipientLine: "致 我最偏爱的寿星朋友 · 全园无限畅玩券",
    ticketNote: "今天全世界都在祝你长大一岁，而这座小小游乐园只想祝你永远可以开心得像个小孩 ✨",
    orbitWord: "HAPPYBIRTHDAY",
    voices: [
      {
        title: "01 · 入园欢迎词",
        duration: "0:14",
        text: "生日快乐呀！本来想送你一份普通礼物，但想来想去，还是想亲手搭一座不会打烊的小游乐园送给你。",
        audioDataUrl: null
      },
      {
        title: "02 · 藏在歌里的话",
        duration: "0:18",
        text: "谢谢你出现在我的生活里，接住我所有奇奇怪怪的梗和突如其来的情绪。能和你做朋友，一直是我超骄傲的事。",
        audioDataUrl: null
      },
      {
        title: "03 · 新一岁的祝愿",
        duration: "0:16",
        text: "新的一岁不用事事满分，累了就随时来找我充充电。愿你自在如风，永远有人偏爱，永远有糖吃！",
        audioDataUrl: null
      }
    ],
    gashaponItems: [
      {
        key: "clover",
        name: "四叶草书签",
        tag: "NO.01 · 好运buff",
        story: "这是送给你新一岁的「万事顺遂符」：愿你抢票永远手慢无前排秒中，出门永远遇上好天气，想做的事件件有着落。"
      },
      {
        key: "bear",
        name: "热可可小熊杯",
        tag: "NO.02 · 随时陪伴",
        story: "代表我们每次一聊就停不下来的下午茶与宵夜局。不管工作多忙，只要你发一句“出来玩”，我随时有空。"
      },
      {
        key: "cupcake",
        name: "零卡樱桃蛋糕",
        tag: "NO.03 · 快乐多巴胺",
        story: "祝你新一岁拥有「吃甜品光长快乐不长肉」的特权！难过的时候吃一口甜的，剩下的交给我来哄。"
      },
      {
        key: "voucher",
        name: "寿星霸王餐券",
        tag: "NO.04 · 永久有效",
        story: "【寿星专属特权纸条】：凭此券可向我指定任意一家你想吃的餐厅或一次周末短途出游，本人全包且绝不改期！"
      },
      {
        key: "star",
        name: "许愿玻璃星",
        tag: "NO.05 · 隐藏彩蛋",
        story: "最后一颗扭蛋装的是我对你明年的剧透——你会遇到超多温柔的人和事，比过去任何一年都更喜欢自己。"
      }
    ],
    wishHeadline: "✦ 蜡烛吹灭啦，寿星许下的愿望今年统统兑现！ ✦",
    wishLetter: "亲爱的寿星朋友：\n\n生日快乐！当你撕开那张入园门票，一路拧响八音盒、扭开扭蛋、按下拍立得快门，再吹灭这五支小蜡烛时，希望你有感受到这份跨越屏幕的小小拥抱。\n\n我们总在忙着赶路，但今天请一定要好好庆祝“你来到这个世界”这件事。谢谢你一直这么真诚、可爱又温暖，新的一岁，我们继续一起创造更多值得放进拍立得里的闪光回忆吧！",
    wishSign: "—— 永远站你这边的好朋友 ♥"
  },

  anniversary: {
    heading: "属于我们的纪念日游乐园",
    occasion: "HAPPY ANNIVERSARY · 纪念日快乐",
    serial: "NO. OUR-STORY",
    recipientLine: "致 我最心动的人 · 双人回忆漫游券",
    ticketNote: "和你在一起的每一天，都像刚检票踏进游乐园的第一秒一样充满期待 ✨",
    orbitWord: "FOREVERLOVE",
    voices: [
      {
        title: "01 · 见字如晤",
        duration: "0:15",
        text: "纪念日快乐！把我们平时不好意思当面说的肉麻话，偷偷藏进了这座旋转木马音乐盒里。",
        audioDataUrl: null
      },
      {
        title: "02 · 最喜欢的小事",
        duration: "0:19",
        text: "其实最让我心动的不是什么惊天动地的大事，而是每次散步时你自然牵起我的手，还有回头看我时弯起来的眼睛。",
        audioDataUrl: null
      },
      {
        title: "03 · 下一个春夏秋冬",
        duration: "0:16",
        text: "以后的每一个纪念日、每一个普通周末，我都想继续预约你身边的专属位置。",
        audioDataUrl: null
      }
    ],
    gashaponItems: [
      {
        key: "clover",
        name: "初遇四叶草",
        tag: "NO.01 · 心动起点",
        story: "回想刚认识你的时候，怎么也没想到后来我们会一起攒下这么多可爱的日常，遇见你花光了我好多小幸运。"
      },
      {
        key: "bear",
        name: "拥抱小熊杯",
        tag: "NO.02 · 专属体温",
        story: "冬天有热可可，四季有你的拥抱。只要和你待在一块儿，哪怕什么都不做只是刷手机都觉得无比安心。"
      },
      {
        key: "cupcake",
        name: "偏爱小甜点",
        tag: "NO.03 · 第一口给你",
        story: "西瓜最甜的中心给你，蛋糕上的樱桃给你，我攒下来的所有温柔与偏爱也都留给你。"
      },
      {
        key: "voucher",
        name: "无条件和好券",
        tag: "NO.04 · 恋爱特权",
        story: "【专属心愿兑换纸条】：凭此券可随时兑换一次约会惊喜、一次肩颈按摩，或一次无条件抱抱贴贴！"
      },
      {
        key: "star",
        name: "双向奔赴星",
        tag: "NO.05 · 长长久久",
        story: "愿我们永远是彼此最默契的玩伴，岁岁年年，腻在一起看遍人间烟火。"
      }
    ],
    wishHeadline: "✦ 烛光摇曳，愿我们的故事岁岁年年未完待续 ✦",
    wishLetter: "最亲爱的你：\n\n纪念日快乐！做这个小网站的时候，脑海里像放电影一样闪过了好多我们一起走过的路、吃过的饭和拍过的照片。\n\n谢谢你把平凡的日子变成了游乐园。未来的路还很长，我们继续慢慢走、慢慢爱，把更多好风景装进属于我们的相册里吧。",
    wishSign: "—— 最喜欢你的我 ♥"
  },

  farewell: {
    heading: "祝你前程似锦的小小游乐园",
    occasion: "BON VOYAGE · 奔赴山海",
    serial: "NO. SHINING-WAY",
    recipientLine: "致 即将出发去更大世界的你 · 永久返程有效",
    ticketNote: "无论下一站去往多远的地方，回头看时，这里永远存着我们并肩闪耀的时光 ✨",
    orbitWord: "BONVOYAGE",
    voices: [
      {
        title: "01 · 出发快乐",
        duration: "0:14",
        text: "恭喜你开启人生的新地图啦！不许伤感哦，我特意准备了一座快乐游乐园给你壮行！",
        audioDataUrl: null
      },
      {
        title: "02 · 并肩的日子",
        duration: "0:17",
        text: "一起赶过的早八、熬过的夜、在路边吹风畅谈理想的晚上，全都被我好好锁进记忆保险箱里了。",
        audioDataUrl: null
      },
      {
        title: "03 · 顶峰再相见",
        duration: "0:15",
        text: "大胆往前闯吧！到了新城市记得按时吃饭，等下次见面，我们还要举杯聊三天三夜！",
        audioDataUrl: null
      }
    ],
    gashaponItems: [
      {
        key: "clover",
        name: "顺风四叶草",
        tag: "NO.01 · 一路绿灯",
        story: "祝你在新的城市和岗位上一路绿灯，遇到的都是靠谱伙伴，接手的项目全都顺顺利利。"
      },
      {
        key: "bear",
        name: "云端陪伴熊",
        tag: "NO.02 · 距离为零",
        story: "虽然隔着地图上的距离，但微信弹窗只要一响，我们的默契永远零时差。"
      },
      {
        key: "cupcake",
        name: "庆功小蛋糕",
        tag: "NO.03 · 先甜为敬",
        story: "提前为你未来的每一次小晋升、小突破庆祝，记得经常犒劳努力生活的自己！"
      },
      {
        key: "voucher",
        name: "重逢接风券",
        tag: "NO.04 · 随时兑现",
        story: "【重逢接风兑换纸条】：下次无论我去你的城市还是你回来，凭此券第一时间安排接风火锅局！"
      },
      {
        key: "star",
        name: "远航北极星",
        tag: "NO.05 · 熠熠生辉",
        story: "愿你像星星一样在自己的旷野里发光，自由、勇敢、前程万里。"
      }
    ],
    wishHeadline: "✦ 吹灭蜡烛，带着满满祝福勇敢奔赴下一场山海吧 ✦",
    wishLetter: "亲爱的老友：\n\n展信佳！知道你即将踏上新的旅程，心里既有舍不得，更有替你感到的骄傲与期待。\n\n人生就像逛游乐园，我们曾一起坐过最开心的那几趟旋转木马。愿你带着这里的欢笑与底气，在新天地里乘风破浪，我们顶峰相见！",
    wishSign: "—— 永远为你加油的老朋友 ♥"
  },

  cheerup: {
    heading: "给你充电回血的口袋游乐园",
    occasion: "JUST FOR YOU · 今日份开心补给",
    serial: "NO. HAPPY-PILL",
    recipientLine: "致 最近辛苦啦的你 · 烦恼清零畅玩券",
    ticketNote: "不为什么特别的日子，只是突然想送你一颗糖，提醒你今天也很棒 ✨",
    orbitWord: "WONDERLAND",
    voices: [
      {
        title: "01 · 叮咚查收惊喜",
        duration: "0:13",
        text: "猜你今天忙了一整天肯定有点累啦，快进来深呼吸一下，把所有KPI和烦心事都丢在检票口外！",
        audioDataUrl: null
      },
      {
        title: "02 · 你已经超棒了",
        duration: "0:16",
        text: "别对自己太苛刻啦，在我眼里你一直都是那个又温柔又厉害的小太阳，允许自己偶尔偷个懒吧。",
        audioDataUrl: null
      },
      {
        title: "03 · 周末去玩吧",
        duration: "0:14",
        text: "等这阵子忙完，我们去晒太阳、吃漂亮饭、拍好看的照片！",
        audioDataUrl: null
      }
    ],
    gashaponItems: [
      {
        key: "clover",
        name: "退散水逆草",
        tag: "NO.01 · 烦恼清零",
        story: "摸一摸这片四叶草，本周所有琐碎小麻烦自动静音，明天醒来又是轻盈明朗的一天。"
      },
      {
        key: "bear",
        name: "树洞小熊杯",
        tag: "NO.02 · 随时吐槽",
        story: "专属无条件偏爱树洞已上线：想吐槽、想发呆或者只是想发表情包，随时砸过来！"
      },
      {
        key: "cupcake",
        name: "回血小蛋糕",
        tag: "NO.03 · 能量+100%",
        story: "今日份精神甜点已送达，愿你今晚睡个没有闹钟打扰的好觉。"
      },
      {
        key: "voucher",
        name: "奶茶请客券",
        tag: "NO.04 · 即刻生效",
        story: "【快乐投喂纸条】：看到这张纸条请立刻把你想喝的奶茶店定位发给我，远程投喂马上安排！"
      },
      {
        key: "star",
        name: "好梦小星星",
        tag: "NO.05 · 晚安祝福",
        story: "把这颗星星放在枕头边，祝你今夜好梦，明天抬头就能看见好天气。"
      }
    ],
    wishHeadline: "✦ 烦恼随轻烟散去，接下来的日子全都是好消息 ✦",
    wishLetter: "亲爱的朋友：\n\n其实送礼物不一定非要等到生日或者节日。今天突然想起你，就想做这样一个小小的游乐园发给你。\n\n希望这几分钟的小互动能让你嘴角弯一弯。累了就停下来歇一歇，你永远值得世间一切美好的小确幸！",
    wishSign: "—— 挂念你的好朋友 ♥"
  }
};

function ensureTwelveGashapon(items) {
  const list = Array.isArray(items) ? items.slice() : [];
  EXTRA_GASHAPON_ITEMS.forEach((ext) => {
    if (list.length < 12 && !list.some((x) => x.key === ext.key)) {
      list.push(JSON.parse(JSON.stringify(ext)));
    }
  });
  return list.slice(0, 12);
}

function getDefaultConfig() {
  const base = JSON.parse(JSON.stringify(THEME_PRESETS.birthday));
  base.gashaponItems = ensureTwelveGashapon(base.gashaponItems);
  base.polaroids = JSON.parse(JSON.stringify(DEFAULT_POLAROIDS));
  base.scratchCards = JSON.parse(JSON.stringify(DEFAULT_SCRATCH_CARDS));
  base.cakeAge = 18;
  base.cakeStyle = "macaron";
  base.candleMode = "number";
  base.palette = "sakura";
  base.defaultMelody = "waltz";
  base.passcodeEnabled = false;
  base.passcodeQuestion = "入园小暗号：我们的幸运数字是？";
  base.passcodeAnswer = "0520";
  return base;
}

// ==================== STATE ====================
let config = loadConfig();
const SCENE_ORDER = ["carousel", "gashapon", "polaroid", "cake", "scratch", "fireworks"];
let currentParkScene = "carousel";
let isPureGiftMode =
  Boolean(window.__WONDERLAND_FORCE_GIFT_MODE__) ||
  new URLSearchParams(window.location.search).get("mode") === "gift";
let passcodeUnlocked = false;

// Exploration Passport tracking
let listenedVoices = new Set();
let unlockedSet = new Set();
let developedIndices = [];
let hasBlownOutCake = false;
let scratchedSet = new Set();
let hasLaunchedFirework = false;
let voucherStamped = false;

// Carousel state & 60fps 3D Orbit Engine
let isCarouselWound = false;
let carouselMotorOn = false;
let carouselAngle = 0.38;      // current base orbit angle (radians)
let carouselVelocity = 0;      // current angular velocity (rad/sec)
const CAROUSEL_TARGET_SPEED = 0.62; // ~10.1s per full 360deg dreamy revolution
let activeVoiceAudio = null;
let activeVoiceIndex = -1;
let typewriterTimer = null;

// Gashapon state
let knobAngle = 0;
let isCranking = false;

// 20 Extra Prizes + 4 Default = 24 Built-in Non-Repetitive Lucky Scratch Prizes!
const EXTRA_SCRATCH_POOL = [
  { title: "🎬 任选电影包场券", desc: "挑一部你最想看的院线电影，爆米花、冰可乐与最佳座位我来承包！" },
  { title: "📸 专属摄影师一日卡", desc: "陪你去想去的地方拍照打卡，拍到你选出九宫格满意原片为止！" },
  { title: "☕ 早八热咖啡投喂券", desc: "困困的工作日早晨，发个定位立刻远程投喂一杯热拿铁提神！" },
  { title: "🏖️ 周末短途逃跑计划", desc: "挑一个好天气的周末，我们一起去周边城市吹吹风、看日落！" },
  { title: "🍰 深夜甜品召唤卡", desc: "哪怕是晚上十点突然想吃小蛋糕或烧烤，使命必达绝不扫兴！" },
  { title: "🛍️ 心愿清单实现券", desc: "挑一件躺在购物车里纠结很久的小物件，今天直接帮你拿下！" },
  { title: "💆 跑腿代办免操心卡", desc: "不想拿快递、不想做攻略的时候，亮出此卡统统交给我搞定！" },
  { title: "💌 亲笔手写长信一封", desc: "兑换一封认认真真写在信纸上的手写信，装满平时没说出口的感谢。" },
  { title: "🍲 热辣火锅畅吃局", desc: "毛肚、虾滑、肥牛管够，全程免动手，只管开心大口吃肉！" },
  { title: "🎡 游乐园童心通票", desc: "兑现一次真正的线下游乐园或动物园约会，一起去坐旋转木马！" },
  { title: "🎧 深夜专属点歌台", desc: "睡前为你分享或清唱一首最温柔的歌，包管今晚做个好梦。" },
  { title: "💐 鲜花浪漫速递卡", desc: "在任意一个普通日子里，为你送上一束带着露水的应季鲜花！" },
  { title: "🧁 下午茶漂亮饭局", desc: "找一家阳光超好的小店喝下午茶聊八卦，拍美美的富士合照！" },
  { title: "🛡️ 无条件站你这边卡", desc: "不管遇到谁惹你不开心，凭此卡获得本人 100% 偏袒与撑腰！" },
  { title: "🎮 游戏陪玩包赢券", desc: "陪打游戏绝不红温，全程彩虹屁夸夸团在线护航！" },
  { title: "🍦 夏日冰淇淋自由券", desc: "承包你接下来一整个季节的便利店雪糕与网红Gelato！" },
  { title: "📦 盲盒手办惊喜卡", desc: "下次路过潮玩店，任选一盒你最看好的盲盒由我买单开盒！" },
  { title: "🌅 看海看日出约定券", desc: "存下这张卡，挑一个假期我们一起去海边等一场橘子味日出！" },
  { title: "💤 赖床免催促特权卡", desc: "下次约出门允许你心安理得晚起半小时，我买好早餐慢慢等你！" },
  { title: "👑 今日寿星最大特权", desc: "今天你说什么都对！可随时提出一个不过分的小心愿立即生效！" }
];

const CAKE_STYLES = {
  macaron:   { src: "./assets/cake.png",           alt: "双层马卡龙蛋糕" },
  coquette:  { src: "./assets/cake-coquette.png",  alt: "草莓蝴蝶结芭蕾蛋糕" },
  pistachio: { src: "./assets/cake-pistachio.png", alt: "开心果雏菊花园蛋糕" },
  sunset:    { src: "./assets/cake-sunset.png",    alt: "韩式落日蜜桃金箔蛋糕" },
  bear:      { src: "./assets/cake-bear.png",      alt: "焦糖奶萌小熊蛋糕" }
};

// Polaroid / Instax Mini state (10-sheet cartridge pack + delete refund!)
const FILM_PACK_SIZE = 10;
let filmSheetsLeft = FILM_PACK_SIZE;
let nextPolaroidIdx = 0;
let isTakingPhoto = false;
let selectedFilmSkin = "classic";
let selectedBeautyMode = "creamy";
let selfieStream = null;
let isSelfieActive = false;
let currentFacingMode = "user";
let isCountingDown = false;
let topPolaroidZ = 5;
let activeScratchBatch = [];

// Fireworks state
let fwCanvasReady = false;
let autoFireworksOn = true;
let triggerWelcomeFirework = null;

// Cake state (5 Viral Cakes + Dynamic Age Candles!)
const CANDLE_COLORS = ["#f5b6c8", "#9fd8e6", "#f7d494", "#c8b5ea", "#a8dfc2", "#f6c2a8"];
let candlesSpec = [];
let candlesLit = [];

const LEGACY_AUTO_CAPTIONS = new Set([
  "此刻的笑脸 · 镜头实拍",
  "我们的合照",
  "热气腾腾的火锅之夜",
  "游乐园夜色与仙女棒",
  "暮色摩天轮与烟花",
  "樱花树下的午后野餐",
  "天台星光与热可可"
]);

function stripLegacyPolaroidCaptions(list) {
  if (!Array.isArray(list)) return list;
  list.forEach((p) => {
    if (p && LEGACY_AUTO_CAPTIONS.has(String(p.caption || "").trim())) {
      p.caption = "";
    }
  });
  return list;
}

function loadConfig() {
  try {
    // Allow standalone exported gift HTML to inject window.__WONDERLAND_GIFT_CONFIG__!
    if (window.__WONDERLAND_GIFT_CONFIG__) {
      const injected = Object.assign(getDefaultConfig(), window.__WONDERLAND_GIFT_CONFIG__);
      injected.gashaponItems = ensureTwelveGashapon(injected.gashaponItems);
      stripLegacyPolaroidCaptions(injected.polaroids);
      return injected;
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultConfig();
    const parsed = JSON.parse(raw);
    const def = getDefaultConfig();
    const merged = Object.assign(def, parsed);
    merged.gashaponItems = ensureTwelveGashapon(merged.gashaponItems);
    stripLegacyPolaroidCaptions(merged.polaroids);
    return merged;
  } catch {
    return getDefaultConfig();
  }
}

function saveConfig() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    console.warn("Storage quota warning:", e);
  }
}

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  applyGiftViewMode(isPureGiftMode);
  applyConfigToDOM();
  initMobileKeyboardHandler();
  initTicketTear();
  initParkNavigation();
  initCarouselScene();
  initGashaponScene();
  initPolaroidScene();
  initCakeScene();
  initScratchScene();
  initFireworksScene();
  initModalAndCustomizer();
});

// Smooth Mobile Virtual Keyboard & WeChat WebView Viewport Adapter
function initMobileKeyboardHandler() {
  const isTextEntry = (el) =>
    el &&
    ((el.tagName === "INPUT" &&
      el.type !== "range" &&
      el.type !== "checkbox" &&
      el.type !== "file") ||
      el.tagName === "TEXTAREA");

  let blurTimer = null;

  const syncVisualViewport = () => {
    if (window.innerWidth > 820) {
      document.body.classList.remove("kb-open");
      document.documentElement.style.removeProperty("--vvh");
      return;
    }
    const vv = window.visualViewport;
    if (vv) {
      document.documentElement.style.setProperty("--vvh", `${Math.round(vv.height)}px`);
      const keyboardLikelyOpen = window.innerHeight - vv.height > 130;
      if (keyboardLikelyOpen || isTextEntry(document.activeElement)) {
        document.body.classList.toggle("kb-open", keyboardLikelyOpen || isTextEntry(document.activeElement));
      } else {
        document.body.classList.remove("kb-open");
      }
    }
  };

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncVisualViewport);
  }

  document.addEventListener("focusin", (e) => {
    if (window.innerWidth > 820 || !isTextEntry(e.target)) return;
    if (blurTimer) {
      clearTimeout(blurTimer);
      blurTimer = null;
    }
    document.body.classList.add("kb-open");
    syncVisualViewport();
    setTimeout(() => {
      syncVisualViewport();
      if (e.target.closest(".drawer-body")) {
        e.target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 220);
  });

  document.addEventListener("focusout", (e) => {
    if (!isTextEntry(e.target)) return;
    blurTimer = setTimeout(() => {
      if (!isTextEntry(document.activeElement)) {
        document.body.classList.remove("kb-open");
        document.documentElement.style.removeProperty("--vvh");
        // Fix iOS Safari / WeChat WebView stuck scroll offset after keyboard retracts
        if (window.innerWidth <= 820) {
          window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        }
      }
    }, 120);
  });
}

function applyGiftViewMode(pure) {
  isPureGiftMode = pure;
  document.body.setAttribute("data-view-mode", pure ? "gift" : "creator");
  const btn = document.getElementById("toggleGiftModeBtn");
  const lbl = document.getElementById("giftModeLabel");
  if (btn && lbl) {
    btn.classList.toggle("active-mode", pure);
    lbl.textContent = pure ? "✏️ 退出纯享" : "🎀 纯享预览";
  }
}

function applyConfigToDOM() {
  document.body.setAttribute("data-palette", config.palette || "sakura");
  window.wonderlandAudio.setMelody(config.defaultMelody || "waltz");
  document.querySelectorAll("#melodyPickerBar .skin-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.melody === (config.defaultMelody || "waltz"));
  });

  document.getElementById("ticketHeading").textContent = config.heading;
  document.getElementById("ticketOccasion").textContent = config.occasion;
  document.getElementById("ticketSerial").textContent = config.serial;
  document.getElementById("ticketRecipientLine").textContent = config.recipientLine;
  document.getElementById("ticketNote").textContent = config.ticketNote;
  document.getElementById("wishHeadline").textContent = config.wishHeadline;

  applyPasscodeGate();
  renderOrbitLetters(config.orbitWord || "WONDERLAND");
  renderVoiceBubbles();
  renderDomeBalls();
  renderKeepsakeBoard();
  updateGashaponStatus();
  updateFilmCounter();
  renderScratchCards();
  applyCakeStyleAndAge();
}

function renderOrbitLetters(word) {
  const clean = (word || "WONDERLAND").toUpperCase().replace(/[^A-Z0-9]/g, "") || "WONDERLAND";
  const g = document.getElementById("orbitLetters");
  g.innerHTML = "";
  const chars = clean.split("");
  const cx = 120, cy = 120, r = 74;
  const halfCount = Math.ceil(chars.length / 2);
  chars.forEach((ch, idx) => {
    let angleDeg;
    if (idx < halfCount) {
      const step = halfCount > 1 ? 116 / (halfCount - 1) : 0;
      angleDeg = 32 + idx * step;
    } else {
      const rem = chars.length - halfCount;
      const j = idx - halfCount;
      const step = rem > 1 ? 116 / (rem - 1) : 0;
      angleDeg = 212 + j * step;
    }
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const x = cx + r * Math.cos(rad);
    const y = cy + r * Math.sin(rad);
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", x.toFixed(1));
    text.setAttribute("y", y.toFixed(1));
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    text.setAttribute("transform", `rotate(${angleDeg}, ${x.toFixed(1)}, ${y.toFixed(1)})`);
    text.textContent = ch;
    g.appendChild(text);
  });
}

// ==================== STAGE 0 & 1: PASSCODE GATE + TICKET TEAR -> LOADING -> PARK ====================
function applyPasscodeGate() {
  const gateBox = document.getElementById("passcodeGateBox");
  const hintArea = document.getElementById("ticketHintArea");
  const wrapper = document.getElementById("ticketWrapper");
  const qEl = document.getElementById("passcodeQuestionText");
  if (!gateBox || !wrapper) return;

  const needLock = Boolean(config.passcodeEnabled && String(config.passcodeAnswer || "").trim()) && !passcodeUnlocked;
  if (qEl) {
    qEl.textContent = `🔐 ${config.passcodeQuestion || "入园小暗号：请输入专属密码"}`;
  }
  gateBox.hidden = !needLock;
  if (hintArea) hintArea.hidden = needLock;
  wrapper.classList.toggle("locked-ticket", needLock);
}

function initTicketTear() {
  const perf = document.getElementById("ticketPerforation");
  const handle = document.getElementById("tearHandle");
  const fill = document.getElementById("perfTornFill");
  const stub = document.getElementById("ticketStub");
  const quickBtn = document.getElementById("quickTearBtn");
  const replayBtn = document.getElementById("replayTicketBtn");
  const passInput = document.getElementById("passcodeInput");
  const passBtn = document.getElementById("passcodeSubmitBtn");
  const passErr = document.getElementById("passcodeErrorMsg");

  const tryUnlockPasscode = () => {
    const expected = String(config.passcodeAnswer || "").trim().toLowerCase();
    const entered = String(passInput?.value || "").trim().toLowerCase();
    if (!expected || entered === expected) {
      passcodeUnlocked = true;
      if (passErr) passErr.hidden = true;
      window.wonderlandAudio.playCelebrationChime();
      applyPasscodeGate();
    } else {
      if (passErr) passErr.hidden = false;
      window.wonderlandAudio.playTearTick(0.2);
      const gateBox = document.getElementById("passcodeGateBox");
      if (gateBox) {
        gateBox.style.transform = "translateX(-6px)";
        setTimeout(() => { gateBox.style.transform = "translateX(6px)"; }, 70);
        setTimeout(() => { gateBox.style.transform = "none"; }, 150);
      }
    }
  };

  passBtn?.addEventListener("click", tryUnlockPasscode);
  passInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryUnlockPasscode();
  });

  let dragging = false;
  let startY = 0;
  let progress = 0;
  let lastSoundStep = 0;
  let completed = false;

  const isTicketLocked = () =>
    Boolean(config.passcodeEnabled && String(config.passcodeAnswer || "").trim()) && !passcodeUnlocked;

  const updateTearVisual = (p) => {
    progress = Math.max(0, Math.min(1, p));
    const maxTravel = Math.max(100, perf.clientHeight - 48);
    handle.style.top = `${14 + progress * maxTravel}px`;
    fill.style.height = `${progress * 100}%`;
    perf.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    stub.style.transform = `rotate(${progress * 11}deg) translateX(${progress * 10}px)`;

    const step = Math.floor(progress * 7);
    if (step > lastSoundStep) {
      lastSoundStep = step;
      window.wonderlandAudio.playTearTick(progress);
    }
    if (progress >= 0.85 && !completed) {
      completeTear();
    }
  };

  const completeTear = () => {
    if (completed) return;
    completed = true;
    dragging = false;
    handle.classList.remove("dragging");
    fill.style.height = "100%";
    stub.classList.add("torn-away");
    window.wonderlandAudio.playTicketComplete();

    setTimeout(() => {
      switchScreen("screenLoading", "loading");
      setTimeout(() => {
        switchScreen("screenPark", currentParkScene);
      }, 2050);
    }, 600);
  };

  perf.addEventListener("pointerdown", (e) => {
    if (completed || isTicketLocked()) return;
    dragging = true;
    startY = e.clientY - progress * Math.max(100, perf.clientHeight - 48);
    handle.classList.add("dragging");
    perf.setPointerCapture(e.pointerId);
    window.wonderlandAudio.ensureContext();
  });

  perf.addEventListener("pointermove", (e) => {
    if (!dragging || completed) return;
    const maxTravel = Math.max(100, perf.clientHeight - 48);
    updateTearVisual((e.clientY - startY) / maxTravel);
  });

  const endDrag = () => {
    if (!dragging || completed) return;
    dragging = false;
    handle.classList.remove("dragging");
    if (progress < 0.85) {
      updateTearVisual(0);
      lastSoundStep = 0;
    }
  };

  perf.addEventListener("pointerup", endDrag);
  perf.addEventListener("pointercancel", endDrag);

  quickBtn.addEventListener("click", () => {
    if (isTicketLocked()) return;
    window.wonderlandAudio.ensureContext();
    let p = progress;
    const anim = setInterval(() => {
      p += 0.16;
      updateTearVisual(p);
      if (p >= 1) clearInterval(anim);
    }, 36);
  });

  replayBtn.addEventListener("click", () => {
    window.wonderlandAudio.pauseMusicBox();
    window.wonderlandAudio.stopBlowDetection();
    carouselMotorOn = false;
    completed = false;
    lastSoundStep = 0;
    stub.classList.remove("torn-away");
    updateTearVisual(0);
    applyPasscodeGate();
    switchScreen("screenTicket", "ticket");
  });
}

function switchScreen(screenId, bodyScene) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  document.body.setAttribute("data-scene", bodyScene);
}

// ==================== PARK NAVIGATION ====================
function initParkNavigation() {
  document.querySelectorAll(".scene-tab").forEach((tab) => {
    tab.addEventListener("click", () => goToParkScene(tab.dataset.target));
  });

  document.getElementById("prevSceneBtn").addEventListener("click", () => {
    const idx = SCENE_ORDER.indexOf(currentParkScene);
    goToParkScene(SCENE_ORDER[(idx - 1 + SCENE_ORDER.length) % SCENE_ORDER.length]);
  });

  document.getElementById("nextSceneBtn").addEventListener("click", () => {
    const idx = SCENE_ORDER.indexOf(currentParkScene);
    goToParkScene(SCENE_ORDER[(idx + 1) % SCENE_ORDER.length]);
  });

  document.getElementById("toggleGiftModeBtn").addEventListener("click", () => {
    applyGiftViewMode(!isPureGiftMode);
  });
}

function goToParkScene(sceneName) {
  currentParkScene = sceneName;
  document.body.setAttribute("data-scene", sceneName);

  let activeTabEl = null;
  document.querySelectorAll(".scene-tab").forEach((t) => {
    const isAct = t.dataset.target === sceneName;
    t.classList.toggle("active", isAct);
    if (isAct) activeTabEl = t;
  });
  activeTabEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  document.querySelectorAll(".park-scene").forEach((s) => {
    s.classList.toggle("active", s.id === `scene-${sceneName}`);
  });

  const idx = SCENE_ORDER.indexOf(sceneName);
  document.getElementById("pagerIndicator").textContent = `${idx + 1} / ${SCENE_ORDER.length}`;

  if (sceneName !== "cake") {
    window.wonderlandAudio.stopBlowDetection();
    updateMicUI(false);
  }
  if (sceneName !== "polaroid" && isSelfieActive) {
    stopLiveSelfie();
  }
  if (sceneName === "fireworks" && triggerWelcomeFirework) {
    setTimeout(() => triggerWelcomeFirework(), 180);
  }
}

// ==================== SCENE A: CAROUSEL MUSIC BOX ====================
function initCarouselScene() {
  const keyBtn = document.getElementById("windupKeyBtn");
  const boxWrap = document.getElementById("carouselBoxWrap");
  const rig = document.getElementById("carouselRig");
  const orbitContainer = document.getElementById("carouselOrbitContainer");
  const stage = document.querySelector(".carousel-stage");
  const prompt = document.getElementById("carouselPrompt");
  const player = document.getElementById("carouselPlayer");
  const playPauseBtn = document.getElementById("carouselPlayPauseBtn");
  const progressInput = document.getElementById("carouselProgress");
  const timeLabel = document.getElementById("carouselTime");
  const muteBtn = document.getElementById("carouselMuteBtn");
  const recordBtn = document.getElementById("recordVoiceBtn");
  const uploadInput = document.getElementById("uploadVoiceInput");

  document.getElementById("closeTranscriptBtn").addEventListener("click", stopActiveVoice);

  // Build 5 3D Orbiting Riders (Golden Pole + Prancing Horse)
  const HORSE_COUNT = 5;
  const riders = [];
  orbitContainer.innerHTML = "";
  for (let i = 0; i < HORSE_COUNT; i++) {
    const unit = document.createElement("div");
    unit.className = "orbit-rider";
    unit.innerHTML = `
      <div class="rider-pole"></div>
      <img src="./assets/carousel_horse.png" alt="" class="rider-horse" draggable="false" />
    `;
    orbitContainer.appendChild(unit);
    riders.push({
      unit,
      pole: unit.querySelector(".rider-pole"),
      horse: unit.querySelector(".rider-horse"),
      phaseOffset: (i * Math.PI * 2) / HORSE_COUNT
    });
  }

  const renderCarouselFrame = () => {
    for (let i = 0; i < riders.length; i++) {
      const r = riders[i];
      const theta = carouselAngle + r.phaseOffset;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta); // +1 = closest front, -1 = furthest back

      // Depth z-index: 8..19 behind central pillar (20), 21..32 in front of central pillar (20)!
      const zIdx = cosT >= 0 ? 21 + Math.round(cosT * 11) : 19 + Math.round(cosT * 11);
      r.unit.style.zIndex = String(zIdx);

      // Orbit horizontal position (center = 50%, radius = 18.2% on golden turntable deck)
      const xPct = 50 + 18.2 * sinT;
      const yTopPct = 35.5;
      const yFootPct = 71.3 + 1.3 * cosT;

      r.pole.style.left = `${xPct.toFixed(2)}%`;
      r.pole.style.top = `${yTopPct}%`;
      r.pole.style.height = `${(yFootPct - yTopPct).toFixed(2)}%`;

      // Gentle galloping up & down along the golden pole + perspective depth scale
      const bobPct = Math.sin(theta * 2 + i * 1.1) * 2.3;
      const yHorsePct = 55.2 + 1.2 * cosT + bobPct;
      const depthScale = 0.85 + 0.15 * cosT;

      // Direction & smooth corner-rounding foreshortening at left/right edges
      const dir = cosT >= 0 ? 1 : -1;
      const turnForeshorten = 0.34 + 0.66 * Math.pow(Math.abs(cosT), 0.58);
      const scaleX = dir * depthScale * turnForeshorten;
      const scaleY = depthScale;

      // Saddle center of horse sprite is ~45% from left, so nudge +1.2% * dir to keep pole dead-center on saddle
      const saddleAlignPct = xPct + 1.1 * dir * turnForeshorten;
      const bright = (0.91 + 0.11 * cosT).toFixed(2);

      r.horse.style.left = `${saddleAlignPct.toFixed(2)}%`;
      r.horse.style.top = `${yHorsePct.toFixed(2)}%`;
      r.horse.style.transform = `translate(-50%, -50%) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      r.horse.style.filter = `brightness(${bright})`;
    }
  };

  // Initial static render before winding
  renderCarouselFrame();

  // Smooth 60fps physics loop (accelerates on wind-up, coasts & decelerates on pause, supports finger/mouse spin!)
  let lastTs = performance.now();
  let isDraggingRig = false;
  let dragLastX = 0;
  let dragMoved = false;

  const tickCarousel = (now) => {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    if (!isDraggingRig) {
      const targetVel = carouselMotorOn ? CAROUSEL_TARGET_SPEED : 0;
      carouselVelocity += (targetVel - carouselVelocity) * Math.min(1, dt * 2.6);
      if (Math.abs(carouselVelocity) > 0.0008) {
        carouselAngle += carouselVelocity * dt;
        renderCarouselFrame();
      }
    }
    requestAnimationFrame(tickCarousel);
  };
  requestAnimationFrame(tickCarousel);

  const activateMusicBox = () => {
    keyBtn.classList.add("winding");
    window.wonderlandAudio.playWindUpRatchet();
    // Give an immediate spring boost on each wind!
    carouselVelocity = Math.max(carouselVelocity, CAROUSEL_TARGET_SPEED * 1.35);

    setTimeout(() => {
      keyBtn.classList.remove("winding");
      isCarouselWound = true;
      carouselMotorOn = true;
      boxWrap.classList.add("carousel-playing");
      stage.classList.add("is-active");
      prompt.textContent = "听听我想对你说的话 · 点击周围粉色语音胶囊收听（也可左右拨转木马）";
      player.hidden = false;
      playPauseBtn.textContent = "❚❚";
      window.wonderlandAudio.startMusicBox();
    }, 420);
  };

  keyBtn.addEventListener("click", activateMusicBox);

  // Melody Picker Chips (4 Built-in Music Box Arrangements)
  document.querySelectorAll("#melodyPickerBar .skin-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const mKey = chip.dataset.melody || "waltz";
      config.defaultMelody = mKey;
      saveConfig();
      document.querySelectorAll("#melodyPickerBar .skin-chip").forEach((c) =>
        c.classList.toggle("active", c === chip)
      );
      window.wonderlandAudio.setMelody(mKey);
      if (!isCarouselWound) {
        activateMusicBox();
      }
    });
  });

  // Interactive manual drag-to-spin on the 3D carousel rig!
  rig.addEventListener("pointerdown", (e) => {
    isDraggingRig = true;
    dragMoved = false;
    dragLastX = e.clientX;
    rig.setPointerCapture(e.pointerId);
  });

  rig.addEventListener("pointermove", (e) => {
    if (!isDraggingRig) return;
    const dx = e.clientX - dragLastX;
    if (Math.abs(dx) > 3) dragMoved = true;
    dragLastX = e.clientX;
    carouselAngle += dx * 0.014;
    carouselVelocity = dx * 0.45;
    renderCarouselFrame();
  });

  const endRigDrag = () => {
    if (!isDraggingRig) return;
    isDraggingRig = false;
    if (!dragMoved && !isCarouselWound) {
      activateMusicBox();
    }
  };
  rig.addEventListener("pointerup", endRigDrag);
  rig.addEventListener("pointercancel", endRigDrag);

  window.wonderlandAudio.onProgressCallback = (elapsed, total) => {
    const pct = total > 0 ? Math.min(100, (elapsed / total) * 100) : 0;
    progressInput.value = String(pct);
    timeLabel.textContent = `${formatSec(elapsed)} / ${formatSec(total)}`;
  };

  playPauseBtn.addEventListener("click", () => {
    if (window.wonderlandAudio.musicPlaying) {
      window.wonderlandAudio.pauseMusicBox();
      carouselMotorOn = false;
      boxWrap.classList.remove("carousel-playing");
      playPauseBtn.textContent = "▶";
    } else {
      window.wonderlandAudio.startMusicBox();
      carouselMotorOn = true;
      boxWrap.classList.add("carousel-playing");
      playPauseBtn.textContent = "❚❚";
    }
  });

  progressInput.addEventListener("input", (e) => {
    window.wonderlandAudio.seekMusic(Number(e.target.value));
  });

  muteBtn.addEventListener("click", () => {
    const nextMute = !window.wonderlandAudio.muted;
    window.wonderlandAudio.setMuted(nextMute);
    muteBtn.style.opacity = nextMute ? "0.4" : "1";
  });

  recordBtn.addEventListener("click", async () => {
    if (!window.wonderlandAudio.isRecording) {
      try {
        window.wonderlandAudio.pauseMusicBox();
        await window.wonderlandAudio.startVoiceRecording();
        recordBtn.classList.add("recording");
        recordBtn.innerHTML = `<span class="dot-rec"></span> 录音中… 点击保存`;
      } catch (err) {
        alert(err.message || "无法访问麦克风，请使用右侧上传录音功能。");
      }
    } else {
      const dataUrl = await window.wonderlandAudio.stopVoiceRecording();
      recordBtn.classList.remove("recording");
      recordBtn.innerHTML = `<span class="dot-rec"></span> 录一段真声留言`;
      if (dataUrl) {
        config.voices[0] = {
          title: "01 · 亲口录给你的话",
          duration: "真声",
          text: "正在播放刚刚为你亲口录下的专属语音留言 ✦",
          audioDataUrl: dataUrl
        };
        saveConfig();
        renderVoiceBubbles();
        if (!isCarouselWound) activateMusicBox();
        setTimeout(() => playVoiceBubble(0), 500);
      }
    }
  });

  uploadInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      config.voices[0] = {
        title: `01 · ${file.name.replace(/\.[^.]+$/, "").slice(0, 10)}`,
        duration: "音频",
        text: `正在为你播放专属上传音频：「${file.name}」`,
        audioDataUrl: reader.result
      };
      saveConfig();
      renderVoiceBubbles();
      if (!isCarouselWound) activateMusicBox();
      setTimeout(() => playVoiceBubble(0), 500);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });
}

function renderVoiceBubbles() {
  const layer = document.getElementById("voiceBubblesLayer");
  layer.innerHTML = "";
  const barHeights = [5, 10, 14, 8, 15, 11, 6, 13, 9, 14, 7, 11, 6];

  config.voices.slice(0, 3).forEach((v, idx) => {
    const group = document.createElement("div");
    group.className = `voice-pill-group vp-${idx}`;
    const barsHtml = barHeights.map((h) => `<i style="height:${h}px"></i>`).join("");
    group.innerHTML = `
      <span class="vp-caption">${escapeHtml(v.title || `悄悄话 0${idx + 1}`)}</span>
      <button type="button" class="voice-pill" data-idx="${idx}">
        <span class="vp-play-circle" data-role="icon">▶</span>
        <span class="vp-bars">${barsHtml}</span>
        <span class="vp-dur">${escapeHtml(v.duration || "0:15")}</span>
      </button>
    `;
    group.querySelector(".voice-pill").addEventListener("click", () => playVoiceBubble(idx));
    layer.appendChild(group);
  });
}

function playVoiceBubble(idx) {
  const voice = config.voices[idx];
  if (!voice) return;

  if (activeVoiceIndex === idx) {
    stopActiveVoice();
    return;
  }

  stopActiveVoice();
  activeVoiceIndex = idx;
  listenedVoices.add(idx);

  const pills = document.querySelectorAll(".voice-pill");
  if (pills[idx]) {
    pills[idx].classList.add("playing");
    pills[idx].querySelector('[data-role="icon"]').textContent = "❚❚";
  }

  const pop = document.getElementById("voiceTranscriptPop");
  const popTag = document.getElementById("voiceTranscriptTag");
  const popText = document.getElementById("voiceTranscriptText");
  pop.hidden = false;
  popTag.textContent = `✦ ${voice.title || "留给你的悄悄话"}`;
  popText.textContent = "";

  window.wonderlandAudio.playBellNote(783.99, 0.85, 0.1);

  // Gentle typewriter reveal for emotional warmth
  const chars = Array.from(voice.text || "");
  let cIdx = 0;
  typewriterTimer = setInterval(() => {
    if (cIdx < chars.length) {
      popText.textContent += chars[cIdx++];
    } else {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
  }, 42);

  if (voice.audioDataUrl) {
    window.wonderlandAudio.pauseMusicBox();
    activeVoiceAudio = new Audio(voice.audioDataUrl);
    activeVoiceAudio.onended = () => {
      stopActiveVoice();
      if (isCarouselWound) window.wonderlandAudio.startMusicBox();
    };
    activeVoiceAudio.play().catch(() => {});
  } else {
    activeVoiceAudio = setTimeout(() => {
      stopActiveVoice();
    }, Math.max(6500, chars.length * 110));
  }
}

function stopActiveVoice() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  if (activeVoiceAudio) {
    if (typeof activeVoiceAudio === "number") clearTimeout(activeVoiceAudio);
    else if (activeVoiceAudio.pause) activeVoiceAudio.pause();
    activeVoiceAudio = null;
  }
  activeVoiceIndex = -1;
  document.querySelectorAll(".voice-pill").forEach((p) => {
    p.classList.remove("playing");
    const ic = p.querySelector('[data-role="icon"]');
    if (ic) ic.textContent = "▶";
  });
  document.getElementById("voiceTranscriptPop").hidden = true;
}

function formatSec(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? "0" + r : r}`;
}

// ==================== SCENE B: DYNAMIC DOME GASHAPON + SPLIT-SHELL CRACK + 12 KEEPSAKES ====================
const DOME_BALL_COLORS = [
  "linear-gradient(135deg, #ffd4e2 0%, #f39bb6 100%)",
  "linear-gradient(135deg, #d4f0fa 0%, #90cde8 100%)",
  "linear-gradient(135deg, #fff1c2 0%, #ecc670 100%)",
  "linear-gradient(135deg, #d7f5e4 0%, #8cd4ae 100%)",
  "linear-gradient(135deg, #e7dcfb 0%, #bda4ed 100%)",
  "linear-gradient(135deg, #ffe0cf 0%, #f4aa88 100%)",
  "linear-gradient(135deg, #ffd8ec 0%, #ea9bc4 100%)",
  "linear-gradient(135deg, #d9f3ef 0%, #88cfc4 100%)",
  "linear-gradient(135deg, #fbe8d3 0%, #e6ba8a 100%)",
  "linear-gradient(135deg, #e1e8fc 0%, #9db2ec 100%)",
  "linear-gradient(135deg, #fce2e6 0%, #e89aa6 100%)",
  "linear-gradient(135deg, #f3f7d4 0%, #c9d884 100%)"
];

// Gravity-settled circular pile coordinates (left%, top%) inside #gashaponDomeBalls (ball width = 24%)
const DOME_REST_SLOTS = [
  { left: 38, top: 70, rot: -12 },
  { left: 19, top: 64, rot: 18 },
  { left: 57, top: 64, rot: -22 },
  { left: 8,  top: 49, rot: 28 },
  { left: 68, top: 49, rot: -16 },
  { left: 28, top: 51, rot: 9 },
  { left: 48, top: 51, rot: -14 },
  { left: 16, top: 34, rot: 21 },
  { left: 60, top: 34, rot: -25 },
  { left: 38, top: 35, rot: 6 },
  { left: 26, top: 20, rot: -19 },
  { left: 50, top: 20, rot: 15 }
];

function renderDomeBalls(animateRefill = false) {
  const chamber = document.getElementById("gashaponDomeBalls");
  if (!chamber) return;
  chamber.innerHTML = "";

  const remainingIndices = config.gashaponItems
    .map((_, idx) => idx)
    .filter((idx) => !unlockedSet.has(idx));

  remainingIndices.forEach((itemIdx, slotPos) => {
    const slot = DOME_REST_SLOTS[slotPos % DOME_REST_SLOTS.length];
    const ball = document.createElement("div");
    ball.className = "dome-ball";
    ball.dataset.itemIdx = String(itemIdx);
    ball.style.background = DOME_BALL_COLORS[itemIdx % DOME_BALL_COLORS.length];
    if (animateRefill) {
      ball.style.left = `${22 + (slotPos % 4) * 14}%`;
      ball.style.top = "-26%";
      ball.style.transform = "rotate(0deg) scale(0.85)";
      requestAnimationFrame(() => {
        setTimeout(() => {
          ball.style.left = `${slot.left}%`;
          ball.style.top = `${slot.top}%`;
          ball.style.transform = `rotate(${slot.rot}deg) scale(1)`;
        }, slotPos * 32);
      });
    } else {
      ball.style.left = `${slot.left}%`;
      ball.style.top = `${slot.top}%`;
      ball.style.transform = `rotate(${slot.rot}deg)`;
    }
    chamber.appendChild(ball);
  });
}

function swirlDomeBalls(chosenIdx) {
  const chamber = document.getElementById("gashaponDomeBalls");
  if (!chamber) return;
  const balls = Array.from(chamber.querySelectorAll(".dome-ball"));

  const randomizeInSphere = () => {
    balls.forEach((b) => {
      const ang = Math.random() * Math.PI * 2;
      const rad = 6 + Math.random() * 27; // stays cleanly within 36% safe circle radius
      const cx = 50 + Math.cos(ang) * rad;
      const cy = 50 + Math.sin(ang) * rad;
      const rot = Math.round((Math.random() - 0.5) * 220);
      b.style.left = `${(cx - 12).toFixed(1)}%`;
      b.style.top = `${(cy - 12).toFixed(1)}%`;
      b.style.transform = `rotate(${rot}deg) scale(1.03)`;
    });
  };

  randomizeInSphere();
  setTimeout(randomizeInSphere, 185);

  // Suck the selected capsule down the bottom funnel while the rest settle by gravity!
  setTimeout(() => {
    let slotCursor = 0;
    balls.forEach((b) => {
      if (Number(b.dataset.itemIdx) === chosenIdx) {
        b.classList.add("dropping-into-funnel");
      } else {
        const slot = DOME_REST_SLOTS[slotCursor % DOME_REST_SLOTS.length];
        slotCursor++;
        b.style.left = `${slot.left}%`;
        b.style.top = `${slot.top}%`;
        b.style.transform = `rotate(${slot.rot}deg) scale(1)`;
      }
    });
  }, 340);
}

function initGashaponScene() {
  const knob = document.getElementById("gashaponKnob");
  const wrap = document.getElementById("gashaponWrap");
  const capsule = document.getElementById("droppedCapsule");
  const prizePeek = document.getElementById("capPrizePeek");
  const refillBtn = document.getElementById("refillGashaponBtn");

  knob.addEventListener("click", () => {
    if (isCranking) return;
    const remaining = config.gashaponItems
      .map((_, idx) => idx)
      .filter((idx) => !unlockedSet.has(idx));

    if (remaining.length === 0) {
      // Auto-refill if empty or show special voucher
      unlockedSet.clear();
      renderDomeBalls(true);
      renderKeepsakeBoard();
      updateGashaponStatus();
      window.wonderlandAudio.playGashaponCrank();
      return;
    }

    isCranking = true;
    knobAngle += 360;
    knob.style.transform = `translate(-50%, -50%) rotate(${knobAngle}deg)`;
    wrap.classList.add("shaking");
    window.wonderlandAudio.playGashaponCrank();

    // True random draw from remaining capsules inside the dome!
    const chosenIdx = remaining[Math.floor(Math.random() * remaining.length)];
    const chosenItem = config.gashaponItems[chosenIdx];
    const capGrad = DOME_BALL_COLORS[chosenIdx % DOME_BALL_COLORS.length];

    swirlDomeBalls(chosenIdx);

    // Phase 1: Capsule bounces out of the dispenser chute onto the tray
    setTimeout(() => {
      wrap.classList.remove("shaking");
      capsule.style.setProperty("--cap-color", capGrad);
      if (prizePeek && chosenItem) {
        prizePeek.innerHTML = KEEPSAKE_SVGS[chosenItem.key] || KEEPSAKE_SVGS.star;
      }
      capsule.classList.remove("phase-crack");
      capsule.hidden = false;
      capsule.classList.add("phase-bounce");
      window.wonderlandAudio.playBellNote(587.33, 0.35, 0.09);
    }, 440);

    // Phase 2: Capsule levitates & cracks open into two shells with star burst & SVG reveal!
    setTimeout(() => {
      capsule.classList.remove("phase-bounce");
      capsule.classList.add("phase-crack");
      window.wonderlandAudio.playCelebrationChime();
    }, 1040);

    // Phase 3: Collect into 12-slot cabinet & open story modal
    setTimeout(() => {
      capsule.hidden = true;
      capsule.classList.remove("phase-bounce", "phase-crack");
      unlockedSet.add(chosenIdx);
      renderDomeBalls(false);
      renderKeepsakeBoard();
      updateGashaponStatus();
      openKeepsakeModal(chosenIdx);
      isCranking = false;
    }, 1680);
  });

  refillBtn?.addEventListener("click", () => {
    if (isCranking) return;
    unlockedSet.clear();
    window.wonderlandAudio.playGashaponCrank();
    renderDomeBalls(true);
    renderKeepsakeBoard();
    updateGashaponStatus();
  });
}

function renderKeepsakeBoard() {
  const container = document.getElementById("keepsakeSlots");
  container.innerHTML = "";

  config.gashaponItems.forEach((item, idx) => {
    const isUnlocked = unlockedSet.has(idx);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `keepsake-item ${isUnlocked ? "unlocked" : "locked"}`;
    const svgArt = isUnlocked
      ? KEEPSAKE_SVGS[item.key] || KEEPSAKE_SVGS.star
      : `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#efe4d2" stroke="#d8c5aa" stroke-dasharray="4 3" stroke-width="1.8"/><text x="32" y="37" text-anchor="middle" fill="#b8a287" font-size="18" font-family="Georgia">?</text></svg>`;

    btn.innerHTML = `
      <div class="keepsake-art">${svgArt}</div>
      <span class="keepsake-name">${isUnlocked ? escapeHtml(item.name) : "待扭出"}</span>
    `;
    if (isUnlocked) {
      btn.addEventListener("click", () => openKeepsakeModal(idx));
    }
    container.appendChild(btn);
  });
}

function updateGashaponStatus() {
  const prompt = document.getElementById("gashaponPrompt");
  const refillBtn = document.getElementById("refillGashaponBtn");
  const badge = document.getElementById("boardCountBadge");
  const total = config.gashaponItems.length;
  const count = unlockedSet.size;
  const leftInDome = Math.max(0, total - count);
  if (badge) badge.textContent = `已收集 ${count} / ${total}`;
  if (refillBtn) {
    refillBtn.textContent =
      leftInDome === 0 ? `🔮 球舱已空 · 点击重新装满 ${total} 颗扭蛋` : `↻ 重新装满 ${total} 颗扭蛋（舱内剩 ${leftInDome} 颗）`;
  }
  if (count >= total) {
    prompt.textContent = `🎉 ${total} 款专属惊喜全部集齐啦！点击右侧藏品重温，或点击左下方重新装满球舱`;
  } else {
    prompt.textContent = `点击金色旋钮，看球舱翻滚掉落并咔嚓开壳（已收集 ${count} / ${total}）`;
  }
}

function openKeepsakeModal(idx) {
  const item = config.gashaponItems[idx];
  if (!item) return;
  const svg = KEEPSAKE_SVGS[item.key] || KEEPSAKE_SVGS.star;

  const isVoucher = item.key === "voucher";
  const voucherActionHtml = isVoucher
    ? `<div class="voucher-redeem-box" id="voucherRedeemBox">
         ${
           voucherStamped
             ? `<span class="stamp-seal">✦ 已盖章生效 · 截图向送礼人兑现 ✦</span>`
             : `<button type="button" class="primary-pastel-btn" id="stampVoucherBtn">💮 盖章收下这张兑换券</button>`
         }
       </div>`
    : "";

  showDetailModal(`
    <div class="zoom-keepsake-icon">${svg}</div>
    <span class="zoom-badge">${escapeHtml(item.tag)}</span>
    <h3 class="zoom-title">${escapeHtml(item.name)}</h3>
    <p class="zoom-story">${escapeHtml(item.story)}</p>
    ${voucherActionHtml}
  `);

  const stampBtn = document.getElementById("stampVoucherBtn");
  if (stampBtn) {
    stampBtn.addEventListener("click", () => {
      voucherStamped = true;
      window.wonderlandAudio.playBellNote(880, 0.85, 0.12);
      document.getElementById("voucherRedeemBox").innerHTML =
        `<span class="stamp-seal">✦ 已盖章生效 · 截图向送礼人兑现 ✦</span>`;
    });
  }
}

// ==================== SCENE C: FUJIFILM INSTAX MINI + PORTRAIT BEAUTIFIER + LIVE SELFIE + DOODLE ====================
const BEAUTY_PRESETS = {
  creamy: {
    label: "✨ 立体冷白",
    poreSmooth: 0.74,
    edgeThresh: 28,
    highlightSculpt: 0.48, // lifts nose-bridge, brow & cheekbone 3D highlights without darkening shadows!
    featureSharp: 0.32,    // crisp eye catchlights, lashes & hair definition
    baseLift: 0.32,        // bright, airy high-key skin illumination!
    targetLum: 156,        // auto-brightens dim indoor faces up to studio ring-light level!
    ringLight: 0.06,       // pure additive 3D face spotlight (zero corner darkening!)
    lipBoost: 0.16,
    bloom: 0.07,
    rGain: 1.035,
    gGain: 1.012,
    bGain: 1.075,
    rBias: 3,
    gBias: 1,
    bBias: 6
  },
  sculpt: {
    label: "💎 3D骨相光影",
    poreSmooth: 0.68,
    edgeThresh: 26,
    highlightSculpt: 0.65, // strong 3D T-zone & apple-cheek sculptural pop while keeping bright skin!
    featureSharp: 0.40,
    baseLift: 0.28,
    targetLum: 152,
    ringLight: 0.08,
    lipBoost: 0.18,
    bloom: 0.05,
    rGain: 1.032,
    gGain: 1.012,
    bGain: 1.055,
    rBias: 2,
    gBias: 1,
    bBias: 4
  },
  peach: {
    label: "🌸 立体蜜桃",
    poreSmooth: 0.74,
    edgeThresh: 28,
    highlightSculpt: 0.44,
    featureSharp: 0.30,
    baseLift: 0.32,
    targetLum: 156,
    ringLight: 0.06,
    lipBoost: 0.24,
    bloom: 0.08,
    rGain: 1.058,
    gGain: 1.008,
    bGain: 1.042,
    rBias: 5,
    gBias: 1,
    bBias: 4
  },
  ccd: {
    label: "🎞️ 富士立体闪光",
    poreSmooth: 0.66,
    edgeThresh: 27,
    highlightSculpt: 0.52, // bright direct-flash high-key face pop!
    featureSharp: 0.34,
    baseLift: 0.30,
    targetLum: 154,
    ringLight: 0.09,
    lipBoost: 0.16,
    bloom: 0.08,
    rGain: 1.034,
    gGain: 1.022,
    bGain: 1.048,
    rBias: 4,
    gBias: 3,
    bBias: 5
  },
  natural: {
    label: "🌿 原图",
    isNatural: true
  }
};

function cropSourceToInstaxCanvas(sourceEl, srcW, srcH, mirrorX = false) {
  const cw = 552, ch = 744; // 46:62 Instax Mini portrait window
  const cv = document.createElement("canvas");
  cv.width = cw;
  cv.height = ch;
  const ctx = cv.getContext("2d", { willReadFrequently: true });

  const targetAspect = cw / ch;
  let sx = 0, sy = 0, sw = srcW, sh = srcH;
  if (srcW / srcH > targetAspect) {
    sw = srcH * targetAspect;
    sx = (srcW - sw) / 2;
  } else {
    sh = srcW / targetAspect;
    sy = (srcH - sh) / 2;
  }

  ctx.save();
  if (mirrorX) {
    ctx.translate(cw, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(sourceEl, sx, sy, sw, sh, 0, 0, cw, ch);
  ctx.restore();
  return cv;
}

// High-Key Luminous 3D Ring-Light Portrait Beautifier:
// Auto-brightens dim indoor shots + smooths pores + sculpts 3D T-zone/cheekbone highlights without darkening shadows!
function applyPortraitBeautyToCanvas(rawCanvas, modeKey = "creamy") {
  const preset = BEAUTY_PRESETS[modeKey] || BEAUTY_PRESETS.creamy;
  if (preset.isNatural) {
    return rawCanvas.toDataURL("image/jpeg", 0.92);
  }

  const W = rawCanvas.width;
  const H = rawCanvas.height;
  const rawCtx = rawCanvas.getContext("2d", { willReadFrequently: true });

  // Scale 1: Fine Pore-Scale Blur (~3.4px radius via 160x216 pyramid) — isolates pores vs sharp eyes/lashes
  const fineSmall = document.createElement("canvas");
  fineSmall.width = 160;
  fineSmall.height = 216;
  const fsCtx = fineSmall.getContext("2d");
  fsCtx.imageSmoothingEnabled = true;
  fsCtx.imageSmoothingQuality = "high";
  fsCtx.drawImage(rawCanvas, 0, 0, fineSmall.width, fineSmall.height);

  const fineCanvas = document.createElement("canvas");
  fineCanvas.width = W;
  fineCanvas.height = H;
  const fCtx = fineCanvas.getContext("2d", { willReadFrequently: true });
  fCtx.imageSmoothingEnabled = true;
  fCtx.imageSmoothingQuality = "high";
  fCtx.drawImage(fineSmall, 0, 0, W, H);

  // Scale 2: Broad 3D Bone-Structure Blur (~20px radius via 32x43 pyramid) — isolates nose bridge & cheekbones!
  const broadTiny = document.createElement("canvas");
  broadTiny.width = 32;
  broadTiny.height = 43;
  const btCtx = broadTiny.getContext("2d");
  btCtx.imageSmoothingEnabled = true;
  btCtx.imageSmoothingQuality = "high";
  btCtx.drawImage(fineSmall, 0, 0, broadTiny.width, broadTiny.height);

  fsCtx.clearRect(0, 0, fineSmall.width, fineSmall.height);
  fsCtx.drawImage(broadTiny, 0, 0, fineSmall.width, fineSmall.height);

  const broadCanvas = document.createElement("canvas");
  broadCanvas.width = W;
  broadCanvas.height = H;
  const brCtx = broadCanvas.getContext("2d", { willReadFrequently: true });
  brCtx.imageSmoothingEnabled = true;
  brCtx.imageSmoothingQuality = "high";
  brCtx.drawImage(fineSmall, 0, 0, W, H);

  const origData = rawCtx.getImageData(0, 0, W, H).data;
  const fineData = fCtx.getImageData(0, 0, W, H).data;
  const broadData = brCtx.getImageData(0, 0, W, H).data;

  // Measure average portrait FACE zone luminance (x:34%..66%, y:24%..62%) so dim indoor selfies
  // get strong ring-light fill without overexposing bright faces in dark night scenes!
  let lumSum = 0;
  let lumCount = 0;
  const x0 = Math.floor(W * 0.34), x1 = Math.floor(W * 0.66);
  const y0 = Math.floor(H * 0.24), y1 = Math.floor(H * 0.62);
  for (let sy = y0; sy < y1; sy += 5) {
    for (let sx = x0; sx < x1; sx += 5) {
      const p = (sy * W + sx) * 4;
      lumSum += origData[p] * 0.299 + origData[p + 1] * 0.587 + origData[p + 2] * 0.114;
      lumCount++;
    }
  }
  const faceLum = lumCount > 0 ? lumSum / lumCount : 130;
  const autoFillLift = faceLum < preset.targetLum
    ? Math.min(0.40, ((preset.targetLum - faceLum) / 125) * 0.44)
    : 0;
  const totalLift = preset.baseLift + autoFillLift;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = W;
  outCanvas.height = H;
  const outCtx = outCanvas.getContext("2d");
  const outImg = outCtx.createImageData(W, H);
  const dst = outImg.data;

  const {
    poreSmooth,
    edgeThresh,
    highlightSculpt,
    featureSharp,
    ringLight,
    lipBoost,
    rGain,
    gGain,
    bGain,
    rBias,
    gBias,
    bBias
  } = preset;

  const invThresh = 1 / edgeThresh;
  const inv255 = 1 / 255;
  const cx = W * 0.5;
  const cy = H * 0.42;
  const invRx = 1 / (W * 0.56);
  const invRy = 1 / (H * 0.54);

  for (let y = 0; y < H; y++) {
    const dy = (y - cy) * invRy;
    const dy2 = dy * dy;
    let idx = y * W * 4;

    for (let x = 0; x < W; x++, idx += 4) {
      const dx = (x - cx) * invRx;
      const r2 = dx * dx + dy2;

      const r = origData[idx];
      const g = origData[idx + 1];
      const b = origData[idx + 2];

      const fr = fineData[idx];
      const fg = fineData[idx + 1];
      const fb = fineData[idx + 2];

      const br = broadData[idx];
      const bg = broadData[idx + 1];
      const bb = broadData[idx + 2];

      // 1. High-Frequency Separation: Smooth fine pores on skin, sharpen eyes/lashes/brows/lips!
      const hfR = r - fr;
      const hfG = g - fg;
      const hfB = b - fb;
      const hfDiff = (Math.abs(hfR) + Math.abs(hfG) + Math.abs(hfB)) * 0.333333;
      const isSkinTone = fr > 38 && fr > fg * 0.88 && fg > fb * 0.74 && fr - fb > 5;

      let detailScale = 1.0;
      if (isSkinTone && hfDiff < edgeThresh) {
        detailScale = 1.0 - (1 - hfDiff * invThresh) * poreSmooth;
      } else if (hfDiff >= 11 && r2 < 0.85) {
        detailScale = 1.0 + featureSharp * Math.min(1, (hfDiff - 11) * 0.04);
      }

      // 2. Positive-Biased 3D Bone-Structure Highlights (lifts nose bridge & cheekbones, NEVER muddies shadows!)
      const fLum = fr * 0.299 + fg * 0.587 + fb * 0.114;
      const bLum = br * 0.299 + bg * 0.587 + bb * 0.114;
      const diffBand = fLum - bLum;
      const structDelta = diffBand > 0
        ? Math.min(26, diffBand * highlightSculpt * 1.25)
        : Math.max(-3.5, diffBand * 0.14);

      let sr = fr + hfR * detailScale + structDelta;
      let sg = fg + hfG * detailScale + structDelta;
      let sb = fb + hfB * detailScale + structDelta;

      // Pearlescent Specular Pop on Nose-Bridge / Forehead / Cheekbone Peaks
      if (isSkinTone && diffBand > 2.5) {
        const peakGlow = Math.min(12, (diffBand - 2.5) * 0.38);
        sr += peakGlow;
        sg += peakGlow;
        sb += peakGlow * 1.06;
      }

      // 3. Natural Lip & Cheek Rosy Vitality
      const redness = sr - sg;
      if (redness > 20 && sr > 85 && sg < 165) {
        const boost = Math.min(11, (redness - 20) * lipBoost);
        sr += boost;
        sg -= boost * 0.15;
      }

      sr = sr < 0 ? 0 : sr > 255 ? 255 : sr;
      sg = sg < 0 ? 0 : sg > 255 ? 255 : sg;
      sb = sb < 0 ? 0 : sb > 255 ? 255 : sb;

      // 4. High-Key Luminous Ring-Light Lift (keeps pupils <26 crisp dark, lifts all skin & background brightly!)
      const darkAnchor = fLum < 28 ? 0.45 + (fLum / 28) * 0.55 : 1.0;
      const effLift = totalLift * darkAnchor;
      sr += effLift * sr * (255 - sr) * inv255;
      sg += effLift * sg * (255 - sg) * inv255;
      sb += effLift * sb * (255 - sb) * inv255;

      // Pure additive 3D center face spotlight (>= 1.0 everywhere so edges NEVER turn dark or gloomy!)
      const spotBoost = 1.0 + ringLight * Math.max(0, 1 - r2 * 0.95);

      let outR = (sr * rGain + rBias) * spotBoost;
      let outG = (sg * gGain + gBias) * spotBoost;
      let outB = (sb * bGain + bBias) * spotBoost;

      // Smooth film-like highlight roll-off shoulder above 205 so bright skin never clips into flat white!
      if (outR > 205) outR = 205 + (outR - 205) * 0.52;
      if (outG > 205) outG = 205 + (outG - 205) * 0.52;
      if (outB > 205) outB = 205 + (outB - 205) * 0.52;

      dst[idx]     = outR;
      dst[idx + 1] = outG;
      dst[idx + 2] = outB;
      dst[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);

  // 5. Airy Pearlescent Water-Glow Bloom
  if (preset.bloom > 0) {
    outCtx.save();
    outCtx.globalCompositeOperation = "screen";
    outCtx.globalAlpha = preset.bloom;
    outCtx.drawImage(fineCanvas, 0, 0, W, H);
    outCtx.restore();
  }

  return outCanvas.toDataURL("image/jpeg", 0.92);
}

function beautifyImageUrlAsync(sourceUrl, modeKey) {
  return new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      try {
        const rawCv = cropSourceToInstaxCanvas(im, im.naturalWidth || im.width, im.naturalHeight || im.height, false);
        resolve({
          rawSrc: rawCv.toDataURL("image/jpeg", 0.91),
          beautifiedSrc: applyPortraitBeautyToCanvas(rawCv, modeKey)
        });
      } catch {
        resolve({ rawSrc: sourceUrl, beautifiedSrc: sourceUrl });
      }
    };
    im.onerror = () => resolve({ rawSrc: sourceUrl, beautifiedSrc: sourceUrl });
    im.src = sourceUrl;
  });
}

function syncLiveVideoBeautyAttr() {
  const lensVideo = document.getElementById("cameraLensVideo");
  const monVideo = document.getElementById("selfieMonitorVideo");
  if (lensVideo) lensVideo.setAttribute("data-beauty", selectedBeautyMode);
  if (monVideo) monVideo.setAttribute("data-beauty", selectedBeautyMode);
}

function renderInstaxFrameHTML(item, skinOverride, isDeveloping = false) {
  const skin = skinOverride || item.skin || selectedFilmSkin || "classic";
  const cleanCap = String(item.caption || "").trim();
  const doodleImg = item.doodleDataUrl
    ? `<img src="${item.doodleDataUrl}" alt="" class="instax-doodle-layer" draggable="false" />`
    : "";
  return `
    <div class="instax-mini-frame ${isDeveloping ? "instax-developing" : ""}" data-skin="${escapeHtml(skin)}">
      <div class="instax-window">
        <img src="${item.src}" alt="" draggable="false" />
        <div class="instax-chem-veil"></div>
      </div>
      <div class="instax-chin">
        <div class="instax-seam"></div>
        ${cleanCap ? `<p class="instax-caption">${escapeHtml(cleanCap)}</p>` : ""}
      </div>
      ${doodleImg}
    </div>
  `;
}

async function openCameraStream(facingMode) {
  if (selfieStream) {
    selfieStream.getTracks().forEach((t) => t.stop());
    selfieStream = null;
  }
  selfieStream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: { ideal: facingMode }, width: { ideal: 720 }, height: { ideal: 960 } },
    audio: false
  });
  const lensVideo = document.getElementById("cameraLensVideo");
  const monVideo = document.getElementById("selfieMonitorVideo");
  lensVideo.srcObject = selfieStream;
  monVideo.srcObject = selfieStream;
  const isUser = facingMode !== "environment";
  lensVideo.style.transform = isUser ? "scaleX(-1)" : "none";
  monVideo.classList.toggle("mirrored", isUser);
  syncLiveVideoBeautyAttr();
  await Promise.allSettled([lensVideo.play(), monVideo.play()]);
}

function initPolaroidScene() {
  const shutterBtn = document.getElementById("shutterBtn");
  const mainBtn = document.getElementById("takePhotoMainBtn");
  const selfieBtn = document.getElementById("toggleSelfieBtn");
  const flipCamBtn = document.getElementById("flipCameraFacingBtn");
  const uploadInput = document.getElementById("uploadPolaroidInput");

  // Film Skin Selector Chips (scoped to #filmSkinBar)
  document.querySelectorAll("#filmSkinBar .skin-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      selectedFilmSkin = chip.dataset.skin || "classic";
      document.querySelectorAll("#filmSkinBar .skin-chip").forEach((c) => c.classList.toggle("active", c === chip));
    });
  });

  // Beauty Filter Selector Chips (applies to live preview, live capture & uploaded photos!)
  document.querySelectorAll("#beautyFilterBar .beauty-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      selectedBeautyMode = chip.dataset.beauty || "creamy";
      document.querySelectorAll("#beautyFilterBar .beauty-chip").forEach((c) =>
        c.classList.toggle("active", c === chip)
      );
      syncLiveVideoBeautyAttr();
    });
  });

  // Live Camera Lens + Pop-up HD Monitor Selfie Mode
  selfieBtn.addEventListener("click", async () => {
    if (isSelfieActive) {
      stopLiveSelfie();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert("当前环境不支持直接调用摄像头，可点击旁边「📷 手机相机/选图冲印」直接拍照或选图冲印！");
      return;
    }
    try {
      currentFacingMode = "user";
      await openCameraStream(currentFacingMode);
      document.getElementById("lensLiveWrap").hidden = false;
      document.getElementById("selfieMonitorCard").hidden = false;
      isSelfieActive = true;
      selfieBtn.classList.add("recording");
      selfieBtn.textContent = "⏹ 关闭实拍取景";
      document.getElementById("polaroidPrompt").textContent = "取景器已开启！摆好姿势点击快门，倒数 3·2·1 自动闪光冲印富士拍立得";
    } catch {
      alert("未能获取摄像头权限（若在编辑器内嵌预览窗中，建议在系统 Chrome/Safari 打开，或直接点右侧「📷 手机相机/选图冲印」）。");
    }
  });

  flipCamBtn.addEventListener("click", async () => {
    if (!isSelfieActive) return;
    currentFacingMode = currentFacingMode === "user" ? "environment" : "user";
    try {
      await openCameraStream(currentFacingMode);
    } catch {
      currentFacingMode = "user";
    }
  });

  const captureLiveSelfieItem = () => {
    const video = document.getElementById("selfieMonitorVideo") || document.getElementById("cameraLensVideo");
    if (!video || !video.videoWidth) return null;

    const rawCv = cropSourceToInstaxCanvas(
      video,
      video.videoWidth,
      video.videoHeight,
      currentFacingMode !== "environment"
    );
    const rawDataUrl = rawCv.toDataURL("image/jpeg", 0.91);
    const beautifiedDataUrl = applyPortraitBeautyToCanvas(rawCv, selectedBeautyMode);

    const now = new Date();
    const dateStamp = `'${String(now.getFullYear()).slice(-2)} ${String(now.getMonth() + 1).padStart(2, "0")} ${String(now.getDate()).padStart(2, "0")}`;
    return {
      src: beautifiedDataUrl,
      rawSrc: rawDataUrl,
      beauty: selectedBeautyMode,
      skin: selectedFilmSkin,
      caption: "",
      date: dateStamp,
      backNote: "在奇妙游乐园拍立得镜头前定格下的美好瞬间 ✨"
    };
  };

  const reloadFilmPack = () => {
    filmSheetsLeft = FILM_PACK_SIZE;
    window.wonderlandAudio.playGashaponCrank();
    updateFilmCounter();
    document.getElementById("polaroidPrompt").textContent = "🎞️ 已换装全新一盒 10 张富士相纸！快按下快门继续拍照吧";
  };

  document.getElementById("reloadFilmBtn")?.addEventListener("click", reloadFilmPack);

  document.getElementById("clearPolaroidDeskBtn")?.addEventListener("click", () => {
    const wall = document.getElementById("polaroidWall");
    wall.querySelectorAll(".polaroid-card").forEach((c) => c.remove());
    developedIndices = [];
    const emptyHint = document.getElementById("wallEmptyHint");
    if (emptyHint) emptyHint.hidden = false;
    updateDeskToolbar();
  });

  const executeShutterFire = async (forcedItem = null) => {
    if (filmSheetsLeft <= 0) {
      reloadFilmPack();
      return;
    }

    let item = forcedItem;

    if (!item && isSelfieActive) {
      item = captureLiveSelfieItem();
      if (item) {
        config.polaroids.unshift(item);
        saveConfig();
      }
    }

    if (!item) {
      if (config.polaroids.length === 0) return;
      const photoIdx = nextPolaroidIdx % config.polaroids.length;
      const baseItem = config.polaroids[photoIdx];
      const chosenSkin = selectedFilmSkin !== "classic" ? selectedFilmSkin : (baseItem.skin || "classic");
      item = Object.assign({}, baseItem, { skin: chosenSkin });
      // Apply active beauty filter to preset/saved photos too if not yet processed for this mode!
      if (selectedBeautyMode !== "natural" && item.beauty !== selectedBeautyMode) {
        const res = await beautifyImageUrlAsync(item.rawSrc || item.src, selectedBeautyMode);
        item.rawSrc = res.rawSrc;
        item.src = res.beautifiedSrc;
        item.beauty = selectedBeautyMode;
      }
      nextPolaroidIdx++;
    }

    isTakingPhoto = true;
    filmSheetsLeft = Math.max(0, filmSheetsLeft - 1);
    updateFilmCounter();

    const flash = document.getElementById("cameraFlash");
    flash.classList.add("flash-now");
    requestAnimationFrame(() => {
      setTimeout(() => flash.classList.remove("flash-now"), 60);
    });
    window.wonderlandAudio.playShutterSound();

    const ejectZone = document.getElementById("ejectSlotZone");
    ejectZone.innerHTML = `
      <div class="ejecting-polaroid">
        ${renderInstaxFrameHTML(item, item.skin, true)}
      </div>
    `;

    setTimeout(() => {
      ejectZone.innerHTML = "";
      developedIndices.push(nextPolaroidIdx);
      appendPolaroidToWall(item);
      updateFilmCounter();
      updateDeskToolbar();
      isTakingPhoto = false;
    }, 1550);
  };

  const triggerSnap = () => {
    if (isTakingPhoto || isCountingDown) return;
    if (filmSheetsLeft <= 0) {
      reloadFilmPack();
      return;
    }
    const useTimer = isSelfieActive && document.getElementById("selfieTimerToggle")?.checked;
    if (!useTimer) {
      executeShutterFire();
      return;
    }

    // 3 · 2 · 1 Audible Selfie Countdown!
    isCountingDown = true;
    const cdEl = document.getElementById("selfieCountdown");
    let count = 3;
    cdEl.textContent = String(count);
    cdEl.hidden = false;
    window.wonderlandAudio.playBellNote(783.99, 0.35, 0.09);

    const timer = setInterval(() => {
      count--;
      if (count > 0) {
        cdEl.textContent = String(count);
        window.wonderlandAudio.playBellNote(783.99, 0.35, 0.09);
      } else {
        clearInterval(timer);
        cdEl.hidden = true;
        isCountingDown = false;
        executeShutterFire();
      }
    }, 850);
  };

  shutterBtn.addEventListener("click", triggerSnap);
  mainBtn.addEventListener("click", triggerSnap);
  document.querySelector(".polaroid-img").addEventListener("click", triggerSnap);

  uploadInput.addEventListener("change", (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach((file, i) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const res = await beautifyImageUrlAsync(reader.result, selectedBeautyMode);
        const uploadedItem = {
          src: res.beautifiedSrc,
          rawSrc: res.rawSrc,
          beauty: selectedBeautyMode,
          skin: selectedFilmSkin,
          caption: "",
          date: "'26 · INSTAX",
          backNote: "每一张拍立得，都是时间对我们的嘉许 ♥"
        };
        config.polaroids.unshift(uploadedItem);
        nextPolaroidIdx = 1;
        saveConfig();
        updateFilmCounter();
        if (i === 0) executeShutterFire(uploadedItem);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  });
}

function stopLiveSelfie() {
  if (selfieStream) {
    selfieStream.getTracks().forEach((t) => t.stop());
    selfieStream = null;
  }
  isSelfieActive = false;
  isCountingDown = false;
  const wrap = document.getElementById("lensLiveWrap");
  if (wrap) wrap.hidden = true;
  const mon = document.getElementById("selfieMonitorCard");
  if (mon) mon.hidden = true;
  const cd = document.getElementById("selfieCountdown");
  if (cd) cd.hidden = true;
  const btn = document.getElementById("toggleSelfieBtn");
  if (btn) {
    btn.classList.remove("recording");
    btn.textContent = "🤳 镜头实拍自拍";
  }
}

function updateFilmCounter() {
  const badge = document.getElementById("filmCounterBadge");
  const mainBtn = document.getElementById("takePhotoMainBtn");
  const deskCount = document.querySelectorAll("#polaroidWall .polaroid-card").length;
  if (!badge) return;
  if (filmSheetsLeft <= 0) {
    badge.textContent = `相纸已拍完 0 / ${FILM_PACK_SIZE}（桌面 ${deskCount} 张）`;
    badge.classList.add("empty-pack");
    if (mainBtn) mainBtn.textContent = "🎞️ 相纸用完啦 · 点击换新胶卷盒 (+10张)";
  } else {
    badge.textContent = `盒内剩余相纸 ${filmSheetsLeft} / ${FILM_PACK_SIZE}（已洗 ${deskCount} 张）`;
    badge.classList.remove("empty-pack");
    if (mainBtn) mainBtn.textContent = "✦ 按下快门吐片显影";
  }
}

function updateDeskToolbar() {
  const count = document.querySelectorAll("#polaroidWall .polaroid-card").length;
  const clearBtn = document.getElementById("clearPolaroidDeskBtn");
  const lbl = document.getElementById("deskCountLabel");
  if (clearBtn) clearBtn.hidden = count === 0;
  if (lbl) {
    lbl.textContent =
      count > 0
        ? `桌面共 ${count} 张相纸 · 可拖拽摆拍，悬停右上角 ✕ 可删除并退回相纸`
        : "相纸桌面 · 按下左侧快门冲印你的富士拍立得";
  }
  updateFilmCounter();
}

function removePolaroidCard(cardEl) {
  if (!cardEl) return;
  window.wonderlandAudio.playTearTick(0.6);
  cardEl.style.opacity = "0";
  cardEl.style.transform = "scale(0.75) rotate(12deg)";
  // Refund 1 unused sheet back into current 10-pack when deleting an unwanted shot!
  filmSheetsLeft = Math.min(FILM_PACK_SIZE, filmSheetsLeft + 1);
  setTimeout(() => {
    cardEl.remove();
    const wall = document.getElementById("polaroidWall");
    const remainingCards = wall.querySelectorAll(".polaroid-card").length;
    if (remainingCards === 0) {
      const emptyHint = document.getElementById("wallEmptyHint");
      if (emptyHint) emptyHint.hidden = false;
    }
    updateDeskToolbar();
  }, 200);
}

function appendPolaroidToWall(item) {
  const wall = document.getElementById("polaroidWall");
  const emptyHint = document.getElementById("wallEmptyHint");
  if (emptyHint) emptyHint.hidden = true;

  const card = document.createElement("div");
  card.className = "polaroid-card";
  card.title = "可自由拖动摆放 · 轻触放大翻看背面或删除/下载";
  const rotDeg = ((developedIndices.length % 2 === 0 ? 1 : -1) * (2.2 + (developedIndices.length % 3) * 1.6)).toFixed(1);
  let dx = 0, dy = 0;
  card.style.transform = `translate(0px, 0px) rotate(${rotDeg}deg)`;
  card.style.zIndex = String(++topPolaroidZ);

  const renderCardInner = (developing) => {
    card.innerHTML = `
      <button type="button" class="polaroid-del-btn" title="删除这张相纸" aria-label="删除这张相纸">✕</button>
      ${renderInstaxFrameHTML(item, item.skin, developing)}
    `;
    const delBtn = card.querySelector(".polaroid-del-btn");
    delBtn.addEventListener("pointerdown", (ev) => ev.stopPropagation());
    delBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      removePolaroidCard(card);
    });
  };

  renderCardInner(true);
  card._refreshInner = () => renderCardInner(false);

  // Permanently lock developed state once chemical fade finishes so tab switches don't replay it
  setTimeout(() => {
    const frameEl = card.querySelector(".instax-mini-frame");
    if (frameEl) frameEl.classList.remove("instax-developing");
  }, 2900);

  // Shake / Wiggle to accelerate chemical developing!
  let shakeCount = 0;
  card.addEventListener("pointermove", () => {
    shakeCount++;
    if (shakeCount > 12) {
      const veil = card.querySelector(".instax-chem-veil");
      if (veil) veil.style.animationDuration = "0.6s";
    }
  });

  // Free-Drag on Desk vs Click to Open 3D Flip Modal
  let dragging = false;
  let moved = false;
  let sx = 0, sy = 0;

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    sx = e.clientX - dx;
    sy = e.clientY - dy;
    card.style.zIndex = String(++topPolaroidZ);
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const nx = e.clientX - sx;
    const ny = e.clientY - sy;
    if (Math.hypot(nx - dx, ny - dy) > 5) moved = true;
    if (moved) {
      dx = nx;
      dy = ny;
      card.style.transform = `translate(${dx}px, ${dy}px) rotate(${rotDeg}deg)`;
    }
  });

  const finishPointer = () => {
    if (!dragging) return;
    dragging = false;
    if (!moved) {
      openPolaroidFlipModal(item, card);
    }
  };
  card.addEventListener("pointerup", finishPointer);
  card.addEventListener("pointercancel", finishPointer);

  wall.appendChild(card);
}

function openPolaroidFlipModal(item, deskCardEl = null) {
  window.wonderlandAudio.playBellNote(659.25, 0.65, 0.09);
  const curBeauty = item.beauty || "creamy";
  const beautyChipsHtml = Object.entries(BEAUTY_PRESETS)
    .map(
      ([k, v]) =>
        `<button type="button" class="beauty-chip ${curBeauty === k ? "active" : ""}" data-modal-beauty="${k}">${v.label}</button>`
    )
    .join("");

  showDetailModal(`
    <span class="zoom-badge" style="max-width:calc(100% - 52px);">✦ 随时切换美颜 · 轻触相纸翻看背面</span>
    <div class="modal-beauty-bar" id="modalBeautyBar">
      ${beautyChipsHtml}
    </div>
    <div class="doodle-toolbar" id="doodleToolbar" hidden>
      <span style="font-size:11px;color:#8c6a76;">马克笔：</span>
      <button type="button" class="doodle-swatch active" data-ink="#362e34" style="background:#362e34;" title="炭黑签字笔"></button>
      <button type="button" class="doodle-swatch" data-ink="#e06c88" style="background:#e06c88;" title="樱花粉马克笔"></button>
      <button type="button" class="doodle-swatch" data-ink="#d89a36" style="background:#d89a36;" title="香槟金马克笔"></button>
      <button type="button" class="doodle-swatch" data-ink="#4e95c4" style="background:#4e95c4;" title="晴空蓝马克笔"></button>
      <button type="button" class="subtle-link-btn" id="clearDoodleBtn" style="margin-left:4px;">清空涂鸦</button>
    </div>
    <div class="flip-scene" id="polaroidFlipScene" title="点击翻转查看相纸正反面">
      <div class="flip-card-inner">
        <div class="flip-face flip-front">
          ${renderInstaxFrameHTML(item, item.skin, false)}
          <canvas id="instaxDoodleCanvas" class="instax-doodle-canvas" width="270" height="430"></canvas>
        </div>
        <div class="flip-face flip-back">
          <div class="instax-back-paper">
            <span class="flip-back-stamp">${escapeHtml(item.date || "INSTAX MINI")}</span>
            <p class="flip-back-note">“${escapeHtml(item.backNote || "")}”</p>
            <span style="font-size:11px;color:#a88d96;text-align:right;">— 留给特别的你 ♥</span>
          </div>
          <span class="flip-back-foot">FUJIFILM INSTAX MINI · WONDERLAND</span>
        </div>
      </div>
    </div>
    <div class="modal-action-row">
      <button type="button" class="soft-action-pill" id="flipToggleBtn">↻ 翻转背面</button>
      <button type="button" class="soft-action-pill" id="doodleToggleBtn">🖊️ 签绘涂鸦</button>
      <button type="button" class="soft-action-pill" id="deleteModalPolaroidBtn">🗑 删除相纸</button>
      <button type="button" class="primary-pastel-btn" id="downloadInstaxBtn">⬇ 保存拍立得</button>
    </div>
  `);

  const scene = document.getElementById("polaroidFlipScene");
  const toggleBtn = document.getElementById("flipToggleBtn");
  const doodleBtn = document.getElementById("doodleToggleBtn");
  const toolbar = document.getElementById("doodleToolbar");
  const clearBtn = document.getElementById("clearDoodleBtn");
  const dCanvas = document.getElementById("instaxDoodleCanvas");
  const dCtx = dCanvas.getContext("2d");
  const dlBtn = document.getElementById("downloadInstaxBtn");

  // Live Beauty Filter Switcher inside Modal (re-beautifies from rawSrc losslessly!)
  document.querySelectorAll("#modalBeautyBar [data-modal-beauty]").forEach((bChip) => {
    bChip.addEventListener("click", async () => {
      const nextMode = bChip.dataset.modalBeauty || "creamy";
      document.querySelectorAll("#modalBeautyBar [data-modal-beauty]").forEach((c) =>
        c.classList.toggle("active", c === bChip)
      );
      const res = await beautifyImageUrlAsync(item.rawSrc || item.src, nextMode);
      item.rawSrc = res.rawSrc;
      item.src = res.beautifiedSrc;
      item.beauty = nextMode;
      const modalPhotoImg = scene.querySelector(".instax-window img");
      if (modalPhotoImg) modalPhotoImg.src = item.src;
      if (deskCardEl && deskCardEl._refreshInner) deskCardEl._refreshInner();
      saveConfig();
    });
  });

  // Hide static doodle img inside modal front since live canvas renders it interactively
  const staticDoodle = scene.querySelector(".instax-doodle-layer");
  if (staticDoodle) staticDoodle.hidden = true;

  if (item.doodleDataUrl) {
    const prev = new Image();
    prev.onload = () => dCtx.drawImage(prev, 0, 0, dCanvas.width, dCanvas.height);
    prev.src = item.doodleDataUrl;
  }

  let isDoodleMode = false;
  let inkColor = "#362e34";
  let drawing = false;

  const syncDoodleToItem = () => {
    item.doodleDataUrl = dCanvas.toDataURL("image/png");
    if (deskCardEl && deskCardEl._refreshInner) {
      deskCardEl._refreshInner();
    }
  };

  document.getElementById("deleteModalPolaroidBtn")?.addEventListener("click", () => {
    document.getElementById("detailModal").hidden = true;
    if (deskCardEl) removePolaroidCard(deskCardEl);
  });

  doodleBtn.addEventListener("click", () => {
    isDoodleMode = !isDoodleMode;
    scene.classList.remove("is-flipped");
    toggleBtn.textContent = "↻ 翻转看背面";
    scene.classList.toggle("doodle-mode", isDoodleMode);
    toolbar.hidden = !isDoodleMode;
    doodleBtn.classList.toggle("recording", isDoodleMode);
    doodleBtn.textContent = isDoodleMode ? "✓ 完成涂鸦" : "🖊️ 相纸手写涂鸦";
  });

  document.querySelectorAll(".doodle-swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      inkColor = sw.dataset.ink;
      document.querySelectorAll(".doodle-swatch").forEach((s) => s.classList.toggle("active", s === sw));
    });
  });

  clearBtn.addEventListener("click", () => {
    dCtx.clearRect(0, 0, dCanvas.width, dCanvas.height);
    item.doodleDataUrl = null;
    if (deskCardEl && deskCardEl._refreshInner) deskCardEl._refreshInner();
  });

  const getCanvasPt = (e) => {
    const r = dCanvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * dCanvas.width,
      y: ((e.clientY - r.top) / r.height) * dCanvas.height
    };
  };

  dCanvas.addEventListener("pointerdown", (e) => {
    if (!isDoodleMode) return;
    e.stopPropagation();
    drawing = true;
    dCanvas.setPointerCapture(e.pointerId);
    const pt = getCanvasPt(e);
    dCtx.strokeStyle = inkColor;
    dCtx.lineWidth = 3.2;
    dCtx.lineCap = "round";
    dCtx.lineJoin = "round";
    dCtx.beginPath();
    dCtx.moveTo(pt.x, pt.y);
  });

  dCanvas.addEventListener("pointermove", (e) => {
    if (!drawing || !isDoodleMode) return;
    e.stopPropagation();
    const pt = getCanvasPt(e);
    dCtx.lineTo(pt.x, pt.y);
    dCtx.stroke();
  });

  const stopDraw = (e) => {
    if (!drawing) return;
    if (e) e.stopPropagation();
    drawing = false;
    syncDoodleToItem();
  };
  dCanvas.addEventListener("pointerup", stopDraw);
  dCanvas.addEventListener("pointercancel", stopDraw);

  const toggleFlip = () => {
    if (isDoodleMode) return;
    const flipped = scene.classList.toggle("is-flipped");
    toggleBtn.textContent = flipped ? "↻ 翻回正面" : "↻ 翻转看背面";
    window.wonderlandAudio.playTearTick(0.8);
  };
  scene.addEventListener("click", toggleFlip);
  toggleBtn.addEventListener("click", toggleFlip);
  dlBtn.addEventListener("click", () => downloadInstaxCardPng(item));
}

// High-Res 540x860 Authentic Instax Mini PNG Card Exporter!
function downloadInstaxCardPng(item) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const W = 540, H = 860;
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext("2d");

    // 1. Frame stock background
    const skin = item.skin || "classic";
    const grad = ctx.createLinearGradient(0, 0, W, H);
    if (skin === "sakura") {
      grad.addColorStop(0, "#fff5f8");
      grad.addColorStop(1, "#f7d1de");
    } else if (skin === "starry") {
      grad.addColorStop(0, "#2b2748");
      grad.addColorStop(1, "#514378");
    } else {
      grad.addColorStop(0, "#fbfaf5");
      grad.addColorStop(0.65, "#f3f0e8");
      grad.addColorStop(1, "#eae6dc");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Optional Confetti Sprinkles Frame Decoration (matching Reference Photo 2!)
    if (skin === "confetti") {
      const spColors = ["#e87a5d", "#4da6b8", "#edb852", "#6dbf8b", "#734f43", "#5677b8"];
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      for (let i = 0; i < 68; i++) {
        const sx = (i * 97 + 23) % (W - 24) + 12;
        const sy = (i * 131 + 19) % (H - 24) + 12;
        const ang = (i * 1.17) % Math.PI;
        ctx.strokeStyle = spColors[i % spColors.length];
        ctx.beginPath();
        ctx.moveTo(sx - Math.cos(ang) * 9, sy - Math.sin(ang) * 9);
        ctx.lineTo(sx + Math.cos(ang) * 9, sy + Math.sin(ang) * 9);
        ctx.stroke();
      }
    }

    // 2. Inner 460x620 Photo Window at (40, 46)
    const wx = 40, wy = 46, ww = 460, wh = 620;
    ctx.save();
    ctx.beginPath();
    ctx.rect(wx, wy, ww, wh);
    ctx.clip();

    // Center-crop image into 460x620
    const ia = img.width / img.height;
    const ta = ww / wh;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (ia > ta) {
      sw = img.height * ta;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / ta;
      sy = (img.height - sh) / 2;
    }
    ctx.filter = "brightness(1.05) contrast(1.02)";
    ctx.drawImage(img, sx, sy, sw, sh, wx, wy, ww, wh);
    ctx.filter = "none";

    // Pure luminous center flash sheen (zero dark corner vignette!)
    const vig = ctx.createRadialGradient(wx + ww / 2, wy + wh * 0.42, 40, wx + ww / 2, wy + wh / 2, 380);
    vig.addColorStop(0, "rgba(255,253,250,0.10)");
    vig.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = vig;
    ctx.fillRect(wx, wy, ww, wh);

    // Subtle recessed inner window border
    ctx.strokeStyle = "rgba(25,20,24,0.28)";
    ctx.lineWidth = 3;
    ctx.strokeRect(wx, wy, ww, wh);
    ctx.restore();

    // 3. Chemical-pod seam & Pure Blank Fujifilm Instax Bottom Chin (only draw text if user explicitly set one!)
    ctx.strokeStyle = skin === "starry" ? "rgba(255,255,255,0.12)" : "rgba(80,70,64,0.09)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, wy + wh + 14);
    ctx.lineTo(W, wy + wh + 14);
    ctx.stroke();

    const cleanCap = String(item.caption || "").trim();
    if (cleanCap) {
      ctx.fillStyle = skin === "starry" ? "#f8eef4" : "#594a50";
      ctx.font = '24px "Songti SC", "Kaiti SC", Georgia, serif';
      ctx.textAlign = "center";
      ctx.fillText(cleanCap, W / 2, wy + wh + 106);
    }

    const triggerDownload = () => {
      const a = document.createElement("a");
      a.href = cv.toDataURL("image/png");
      a.download = `instax-${(cleanCap || "photo").replace(/\s+/g, "-")}.png`;
      a.click();
    };

    if (item.doodleDataUrl) {
      const dImg = new Image();
      dImg.onload = () => {
        ctx.drawImage(dImg, 0, 0, W, H);
        triggerDownload();
      };
      dImg.src = item.doodleDataUrl;
    } else {
      triggerDownload();
    }
  };
  img.src = item.src;
}

// ==================== SCENE D: 5 VIRAL CAKES + DYNAMIC AGE CANDLES + MIC BLOW ====================
function applyCakeStyleAndAge() {
  const styleKey = CAKE_STYLES[config.cakeStyle] ? config.cakeStyle : "macaron";
  const info = CAKE_STYLES[styleKey];
  const wrap = document.getElementById("cakeWrap");
  const img = document.getElementById("cakeMainImg");
  if (wrap) wrap.setAttribute("data-cake-style", styleKey);
  if (img) {
    img.src = info.src;
    img.alt = info.alt;
  }

  document.querySelectorAll(".cake-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.cake === styleKey);
  });

  const age = Math.max(1, Math.min(999, parseInt(config.cakeAge, 10) || 18));
  config.cakeAge = age;
  const ageInput = document.getElementById("cakeAgeInput");
  if (ageInput) ageInput.value = String(age);

  const mode = config.candleMode === "stick" ? "stick" : "number";
  config.candleMode = mode;
  document.querySelectorAll(".cmode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.cmode === mode);
  });

  buildCandleSpecs(age, mode);
  renderCandles();
}

function buildCandleSpecs(age, mode) {
  const hint = document.getElementById("candleRuleHint");
  candlesSpec = [];

  if (mode === "number") {
    const digits = String(age).split("");
    digits.forEach((d) => candlesSpec.push({ type: "digit", label: d }));
    if (hint) hint.textContent = `${age} 岁立体奶油描金数字蜡烛`;
  } else {
    if (age <= 10) {
      for (let i = 0; i < age; i++) candlesSpec.push({ type: "stick", tall: false });
      if (hint) hint.textContent = `共 ${age} 根缤纷生日细蜡烛`;
    } else if (age <= 99) {
      const tens = Math.floor(age / 10);
      const ones = age % 10;
      for (let t = 0; t < tens; t++) candlesSpec.push({ type: "stick", tall: true });
      for (let o = 0; o < ones; o++) candlesSpec.push({ type: "stick", tall: false });
      if (hint) {
        hint.textContent =
          ones > 0
            ? `${age}岁 = ${tens}根长金烛(${tens * 10}) + ${ones}根短彩烛(${ones})`
            : `${age}岁 = ${tens}根长金烛(每根代表10岁)`;
      }
    } else {
      // >99 special numbers like 520 fall back gracefully to 6 festive sticks
      for (let i = 0; i < 6; i++) candlesSpec.push({ type: "stick", tall: i % 2 === 0 });
      if (hint) hint.textContent = `纪念数字 ${age} · 推荐使用数字蜡烛模式`;
    }
  }

  candlesLit = candlesSpec.map(() => true);
  const banner = document.getElementById("wishCompleteBanner");
  const micBar = document.getElementById("cakeMicBar");
  if (banner) banner.hidden = true;
  if (micBar) micBar.hidden = false;
}

function initCakeScene() {
  applyCakeStyleAndAge();

  const enableMicBtn = document.getElementById("enableMicBtn");
  const tapBlowBtn = document.getElementById("tapBlowBtn");
  const relightBtn = document.getElementById("relightCandlesBtn");
  const openWishBtn = document.getElementById("openWishCardBtn");
  const breathFill = document.getElementById("breathFill");
  const ageInput = document.getElementById("cakeAgeInput");

  // 5 Viral Cake Switcher Chips
  document.querySelectorAll(".cake-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      config.cakeStyle = chip.dataset.cake || "macaron";
      saveConfig();
      applyCakeStyleAndAge();
      window.wonderlandAudio.playBellNote(659.25, 0.5, 0.09);
    });
  });

  // Age Stepper & Direct Input
  const updateAge = (nextAge) => {
    config.cakeAge = Math.max(1, Math.min(999, nextAge || 18));
    saveConfig();
    applyCakeStyleAndAge();
  };
  document.getElementById("ageMinusBtn")?.addEventListener("click", () => updateAge((config.cakeAge || 18) - 1));
  document.getElementById("agePlusBtn")?.addEventListener("click", () => updateAge((config.cakeAge || 18) + 1));
  ageInput?.addEventListener("change", () => updateAge(parseInt(ageInput.value, 10) || 18));

  // Number vs Stick Candle Mode Switcher
  document.querySelectorAll(".cmode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      config.candleMode = btn.dataset.cmode || "number";
      saveConfig();
      applyCakeStyleAndAge();
      window.wonderlandAudio.playBellNote(783.99, 0.45, 0.08);
    });
  });

  enableMicBtn.addEventListener("click", async () => {
    const ok = await window.wonderlandAudio.startBlowDetection(
      (level) => {
        breathFill.style.width = `${Math.round(level * 100)}%`;
        document.querySelectorAll(".candle-unit:not(.blown-out) .candle-flame").forEach((fl, i) => {
          if (level > 0.12) {
            const tilt = (i % 2 === 0 ? 1 : -1) * (10 + level * 32);
            fl.style.transform = `rotate(${tilt}deg) scaleY(${1 - level * 0.35})`;
          } else {
            fl.style.transform = "";
          }
        });
      },
      (strength) => {
        extinguishCandlesStep(strength > 0.62 ? 4 : 2);
      }
    );

    if (ok) {
      updateMicUI(true);
    } else {
      document.getElementById("micStatusText").textContent =
        "浏览器未开启麦克风权限，可直接点击右侧「轻触吹灭蜡烛」许愿";
    }
  });

  tapBlowBtn.addEventListener("click", () => extinguishCandlesStep(candlesLit.length || 5));

  relightBtn.addEventListener("click", () => {
    candlesLit = candlesSpec.map(() => true);
    renderCandles();
    document.getElementById("wishCompleteBanner").hidden = true;
    document.getElementById("cakeMicBar").hidden = false;
    window.wonderlandAudio.playBellNote(523.25, 0.6, 0.1);
  });

  openWishBtn.addEventListener("click", openWishLetterModal);
}

function renderCandles() {
  const row = document.getElementById("candlesRow");
  if (!row) return;
  row.innerHTML = "";
  const total = candlesSpec.length;

  candlesSpec.forEach((spec, idx) => {
    const lit = candlesLit[idx];
    const unit = document.createElement("div");
    unit.className = `candle-unit ${spec.tall ? "tall-tens" : ""} ${lit ? "" : "blown-out"}`;
    // Subtle perspective arc when multiple stick candles are placed
    if (total >= 3) {
      const norm = (idx / (total - 1)) * 2 - 1; // -1 .. +1
      const arcY = Math.round(norm * norm * 6 - 2);
      unit.style.transform = `translateY(${arcY}px)`;
    }

    if (spec.type === "digit") {
      unit.innerHTML = `
        <div class="candle-smoke"></div>
        <div class="candle-flame"></div>
        <div class="candle-wick"></div>
        <div class="number-wax-digit">${escapeHtml(spec.label)}</div>
        <div class="number-toothpick"></div>
      `;
    } else {
      unit.style.setProperty("--stripe", CANDLE_COLORS[idx % CANDLE_COLORS.length]);
      unit.innerHTML = `
        <div class="candle-smoke"></div>
        <div class="candle-flame"></div>
        <div class="candle-wick"></div>
        <div class="candle-stick"></div>
      `;
    }
    row.appendChild(unit);
  });
}

function updateMicUI(listening) {
  const dot = document.getElementById("micDot");
  const txt = document.getElementById("micStatusText");
  const btn = document.getElementById("enableMicBtn");
  if (listening) {
    dot.classList.add("listening");
    txt.textContent = "正在聆听吹气… 请对着麦克风轻轻吹灭蜡烛";
    btn.textContent = "麦克风聆听中…";
    btn.disabled = true;
  } else {
    dot.classList.remove("listening");
    txt.textContent = "先闭上眼睛在心里默念一个愿望，再吹灭蜡烛吧";
    btn.textContent = "开启麦克风吹气灭蜡烛";
    btn.disabled = false;
    document.getElementById("breathFill").style.width = "0%";
  }
}

function extinguishCandlesStep(count = 2) {
  const litIndices = candlesLit.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
  if (litIndices.length === 0) return;

  litIndices.slice(0, count).forEach((candleIdx, k) => {
    setTimeout(() => {
      candlesLit[candleIdx] = false;
      const units = document.querySelectorAll(".candle-unit");
      if (units[candleIdx]) units[candleIdx].classList.add("blown-out");
      if (candlesLit.every((v) => !v)) {
        onAllCandlesBlownOut();
      }
    }, k * 110);
  });
}

function onAllCandlesBlownOut() {
  hasBlownOutCake = true;
  window.wonderlandAudio.stopBlowDetection();
  updateMicUI(false);
  document.getElementById("cakeMicBar").hidden = true;
  document.getElementById("wishCompleteBanner").hidden = false;
  window.wonderlandAudio.playCelebrationChime();
  launchPastelConfetti();
}

function openWishLetterModal() {
  const paragraphs = (config.wishLetter || "")
    .split("\n")
    .map((line) => `<p>${escapeHtml(line) || "&nbsp;"}</p>`)
    .join("");

  const s1 = isCarouselWound || listenedVoices.size > 0;
  const s2 = unlockedSet.size > 0;
  const s3 = developedIndices.length > 0;
  const s4 = hasBlownOutCake;
  const s5 = scratchedSet.size > 0;
  const s6 = hasLaunchedFirework;

  showDetailModal(`
    <span class="zoom-badge">${escapeHtml(config.occasion || "WONDERLAND LETTER")}</span>
    <h3 class="zoom-title">留给你的祝福信 ✦</h3>
    <div class="wish-letter-paper">
      ${paragraphs}
      <p class="wish-letter-sign">${escapeHtml(config.wishSign || "")}</p>
    </div>
    <div class="passport-stub">
      <p class="passport-title">🎟️ 游乐园全园 6 站打卡印章</p>
      <div class="passport-stamps">
        <div class="p-stamp ${s1 ? "done" : ""}">${s1 ? "✦" : "○"} 旋转木马</div>
        <div class="p-stamp ${s2 ? "done" : ""}">${s2 ? "✦" : "○"} 惊喜扭蛋</div>
        <div class="p-stamp ${s3 ? "done" : ""}">${s3 ? "✦" : "○"} 富士拍立得</div>
        <div class="p-stamp ${s4 ? "done" : ""}">${s4 ? "✦" : "○"} 吹灭烛光</div>
        <div class="p-stamp ${s5 ? "done" : ""}">${s5 ? "✦" : "○"} 幸运刮刮乐</div>
        <div class="p-stamp ${s6 ? "done" : ""}">${s6 ? "✦" : "○"} 夜空烟花秀</div>
      </div>
      <div style="margin-top:12px;">
        <button type="button" class="primary-pastel-btn" id="downloadPassportPosterBtn">🖼 保存游乐园纪念票根海报</button>
      </div>
    </div>
  `);

  document.getElementById("downloadPassportPosterBtn")?.addEventListener("click", downloadPassportPosterPng);
}

// High-Res 720x1040 Pastel Souvenir Ticket Poster Exporter!
function downloadPassportPosterPng() {
  const W = 720, H = 1040;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d");

  // Watercolor Aurora Background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#fff2f6");
  bg.addColorStop(0.5, "#fefaf2");
  bg.addColorStop(1, "#eceaff");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Inner Keepsake Card
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.strokeStyle = "#e3c099";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(46, 52, W - 92, H - 104, 24);
  ctx.fill();
  ctx.stroke();

  // Inner dashed gold border
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = "rgba(218, 168, 182, 0.7)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(64, 70, W - 128, H - 140, 18);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = "center";
  ctx.fillStyle = "#c06c84";
  ctx.font = '600 16px Georgia, serif';
  ctx.fillText(config.occasion || "WONDERLAND SOUVENIR PASS", W / 2, 126);

  ctx.fillStyle = "#72505c";
  ctx.font = '600 36px "Songti SC", Georgia, serif';
  ctx.fillText(config.heading || "奇妙游乐园 · 专属纪念票根", W / 2, 182);

  ctx.fillStyle = "#9d7886";
  ctx.font = '20px "Songti SC", Georgia, serif';
  ctx.fillText(config.recipientLine || "致 最特别的你", W / 2, 224);

  // Divider
  ctx.strokeStyle = "rgba(217, 178, 111, 0.45)";
  ctx.beginPath();
  ctx.moveTo(100, 256);
  ctx.lineTo(W - 100, 256);
  ctx.stroke();

  // Wrapped Wish Letter Excerpt
  ctx.fillStyle = "#684f58";
  ctx.font = '21px "Songti SC", Georgia, serif';
  ctx.textAlign = "left";
  const rawLines = (config.wishLetter || "").split("\n");
  let y = 306;
  rawLines.forEach((para) => {
    if (!para.trim()) {
      y += 16;
      return;
    }
    let line = "";
    for (const ch of para) {
      if (ctx.measureText(line + ch).width > W - 210) {
        if (y < 690) ctx.fillText(line, 105, y);
        line = ch;
        y += 34;
      } else {
        line += ch;
      }
    }
    if (line && y < 690) {
      ctx.fillText(line, 105, y);
      y += 36;
    }
  });

  ctx.textAlign = "right";
  ctx.fillStyle = "#a66478";
  ctx.font = '600 21px "Songti SC", Georgia, serif';
  ctx.fillText(config.wishSign || "—— 永远偏爱你的好朋友 ♥", W - 105, Math.min(735, y + 24));

  // 6 Stamps Footer Box
  ctx.fillStyle = "#fdf4f7";
  ctx.beginPath();
  ctx.roundRect(92, 775, W - 184, 155, 16);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#9e6275";
  ctx.font = '600 17px "Songti SC", sans-serif';
  ctx.fillText("✦ WONDERLAND 游乐园通关集章留念 ✦", W / 2, 810);

  const stamps = ["✦ 旋转木马", "✦ 惊喜扭蛋", "✦ 富士拍立得", "✦ 许愿蛋糕", "✦ 幸运刮刮乐", "✦ 夜空烟花秀"];
  stamps.forEach((label, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const sx = 192 + col * 168;
    const sy = 852 + row * 44;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(sx - 72, sy - 22, 144, 32, 99);
    ctx.fill();
    ctx.fillStyle = "#b55d76";
    ctx.font = '600 15px "Songti SC", sans-serif';
    ctx.fillText(label, sx, sy);
  });

  ctx.fillStyle = "#b59ca6";
  ctx.font = '14px Georgia, serif';
  ctx.fillText(`${config.serial || "NO. 20261201"}  ·  KEEP THIS TICKET FOREVER`, W / 2, 964);

  const a = document.createElement("a");
  a.href = cv.toDataURL("image/png");
  a.download = "wonderland-souvenir-ticket.png";
  a.click();
}

// ==================== SCENE E: LUCKY SCRATCH CARD BOOTH (True Random Pool Shuffle!) ====================
function drawRandomScratchBatch(excludePrevTitles = false) {
  const userBase = (config.scratchCards && config.scratchCards.length ? config.scratchCards : DEFAULT_SCRATCH_CARDS);
  const fullPool = [...userBase, ...EXTRA_SCRATCH_POOL];

  // Deduplicate by title
  const seen = new Set();
  const uniquePool = fullPool.filter((item) => {
    if (!item || !item.title || seen.has(item.title)) return false;
    seen.add(item.title);
    return true;
  });

  const prevTitles = new Set(activeScratchBatch.map((c) => c.title));
  let candidates = excludePrevTitles
    ? uniquePool.filter((c) => !prevTitles.has(c.title))
    : uniquePool.slice();
  if (candidates.length < 4) {
    const rest = uniquePool.filter((c) => !candidates.includes(c));
    candidates = [...candidates, ...rest];
  }

  // Fisher-Yates True Random Shuffle
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  const prefixes = ["LUCKY", "SECRET", "STAR", "MAGIC", "SWEET", "WISH"];
  activeScratchBatch = candidates.slice(0, 4).map((item, idx) => ({
    title: item.title,
    desc: item.desc,
    foilVariant: Math.floor(Math.random() * 3),
    code: `${prefixes[(idx + Math.floor(Math.random() * prefixes.length)) % prefixes.length]} · #${Math.floor(100 + Math.random() * 899)}`
  }));
}

function initScratchScene() {
  drawRandomScratchBatch(false);
  renderScratchCards();

  document.getElementById("revealAllScratchBtn")?.addEventListener("click", () => {
    document.querySelectorAll(".scratch-ticket").forEach((el, idx) => {
      scratchedSet.add(idx);
      el.classList.add("revealed");
      const st = el.querySelector(".scratch-status");
      if (st) st.textContent = "✦ 已刮开";
    });
    window.wonderlandAudio.playCelebrationChime();
  });

  document.getElementById("resetScratchBtn")?.addEventListener("click", () => {
    scratchedSet.clear();
    drawRandomScratchBatch(true);
    renderScratchCards();
    window.wonderlandAudio.playGashaponCrank();
  });
}

function renderScratchCards() {
  const grid = document.getElementById("scratchGrid");
  if (!grid) return;
  if (!activeScratchBatch.length) {
    drawRandomScratchBatch(false);
  }
  grid.innerHTML = "";

  activeScratchBatch.forEach((cardData, idx) => {
    const isDone = scratchedSet.has(idx);
    const ticket = document.createElement("div");
    ticket.className = `scratch-ticket ${isDone ? "revealed" : ""}`;
    ticket.innerHTML = `
      <div class="scratch-ticket-head">
        <span class="scratch-no">${escapeHtml(cardData.code)}</span>
        <span class="scratch-status">${isDone ? "✦ 已刮开" : "🪙 待刮开"}</span>
      </div>
      <div class="scratch-well">
        <p class="scratch-prize-title">${escapeHtml(cardData.title)}</p>
        <p class="scratch-prize-desc">${escapeHtml(cardData.desc)}</p>
        <canvas class="scratch-foil-canvas" width="300" height="116"></canvas>
      </div>
    `;
    grid.appendChild(ticket);

    if (!isDone) {
      setupFoilCanvas(ticket, ticket.querySelector(".scratch-foil-canvas"), idx, cardData.foilVariant || 0);
    }
  });
}

function setupFoilCanvas(ticketEl, canvas, idx, foilVariant = 0) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const w = canvas.width, h = canvas.height;

  // Shimmering Rose-Gold, Champagne-Gold & Lavender-Silver metallic foils!
  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (foilVariant === 0) {
    grad.addColorStop(0, "#f2d2db");
    grad.addColorStop(0.45, "#e6b8c6");
    grad.addColorStop(0.75, "#f7e3ea");
    grad.addColorStop(1, "#d9a5b5");
  } else if (foilVariant === 1) {
    grad.addColorStop(0, "#f3e3c6");
    grad.addColorStop(0.48, "#e3c89b");
    grad.addColorStop(0.78, "#fbf0dc");
    grad.addColorStop(1, "#d4b37f");
  } else {
    grad.addColorStop(0, "#e4ddf5");
    grad.addColorStop(0.48, "#cec3eb");
    grad.addColorStop(0.78, "#f3effc");
    grad.addColorStop(1, "#bdb0e0");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle foil pattern & prompt text
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.setLineDash([4, 4]);
  ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.setLineDash([]);

  ctx.fillStyle = "rgba(108, 76, 86, 0.78)";
  ctx.font = '600 14px "Songti SC", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("✦ 按住左右刮开惊喜涂层 ✦", w / 2, h / 2 + 5);

  let scratching = false;
  let strokeCounter = 0;

  const scratchAt = (e) => {
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * w;
    const y = ((e.clientY - r.top) / r.height) * h;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
    window.wonderlandAudio.playScratchTick();

    strokeCounter++;
    if (strokeCounter % 8 === 0) {
      checkScratchProgress();
    }
  };

  const checkScratchProgress = () => {
    if (scratchedSet.has(idx)) return;
    const data = ctx.getImageData(0, 0, w, h).data;
    let clearCount = 0;
    const step = 16;
    let totalSampled = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      totalSampled++;
      if (data[i] < 90) clearCount++;
    }
    if (clearCount / totalSampled >= 0.44) {
      scratchedSet.add(idx);
      ticketEl.classList.add("revealed");
      const st = ticketEl.querySelector(".scratch-status");
      if (st) st.textContent = "✦ 已刮开";
      window.wonderlandAudio.playBellNote(880, 0.75, 0.12);
    }
  };

  canvas.addEventListener("pointerdown", (e) => {
    scratching = true;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!scratching) return;
    scratchAt(e);
  });
  const endScratch = () => {
    if (!scratching) return;
    scratching = false;
    checkScratchProgress();
  };
  canvas.addEventListener("pointerup", endScratch);
  canvas.addEventListener("pointercancel", endScratch);
}

// ==================== SCENE F: HARMONIOUS PASTEL SKY + JEWEL-MACARON & GOLD LEAF FIREWORKS ====================
function initFireworksScene() {
  const stageBox = document.getElementById("fireworksStageBox");
  const canvas = document.getElementById("fireworksSkyCanvas");
  const lanternLayer = document.getElementById("skyLanternsLayer");
  const wishInput = document.getElementById("fireworkWishInput");
  const launchBtn = document.getElementById("launchWishLanternBtn");
  const finaleBtn = document.getElementById("finaleShowBtn");
  const autoToggleBtn = document.getElementById("toggleAutoFwBtn");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const rockets = [];
  const ribbons = [];
  const glitters = [];
  const floatingTexts = [];
  const bgStars = Array.from({ length: 48 }, () => ({
    xr: Math.random(),
    yr: Math.random() * 0.58,
    r: 1.0 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2,
    tint: Math.random() > 0.5 ? "226, 152, 182" : "228, 178, 98"
  }));

  // Vivid Jewel-Macaron & Champagne-Gold Palettes tailored for luminous light watercolor skies!
  const LUXURY_PALETTES = [
    { core: "#d6336c", main: ["#e63973", "#f26496", "#e09124", "#c24494"] }, // Sakura Ruby & Rose Gold
    { core: "#d97706", main: ["#e58519", "#ec5b82", "#d69e17", "#ea6947"] }, // Champagne Gold & Peach
    { core: "#6d4aff", main: ["#7c58f2", "#1aa3c4", "#e64d8f", "#9c5ff0"] }, // Iris Violet & Sky Cyan
    { core: "#c2387e", main: ["#db4690", "#22a894", "#df8d26", "#7358e8"] }  // Berry Macaron & Mint
  ];

  const resizeSky = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resizeSky();
  window.addEventListener("resize", resizeSky);

  const drawFourPointStar = (x, y, radius, alpha, color) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.lineTo(0, -radius);
      ctx.rotate(Math.PI / 4);
      ctx.lineTo(0, -radius * 0.28);
      ctx.rotate(Math.PI / 4);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const launchRocket = (targetX, targetY, shape = "random", wishLabel = "", silent = false) => {
    resizeSky();
    const w = canvas.width;
    const h = canvas.height;
    const tx = targetX ?? w * (0.16 + Math.random() * 0.68);
    const ty = targetY ?? h * (0.14 + Math.random() * 0.34);
    const startX = w * 0.5 + (tx - w * 0.5) * 0.42 + (Math.random() - 0.5) * 70;
    const startY = h * 0.80;
    const frames = 32;

    const chosenShape =
      shape === "random"
        ? ["brocade_pistil", "saturn", "double_heart", "willow", "spiral"][Math.floor(Math.random() * 5)]
        : shape;

    hasLaunchedFirework = true;
    if (!silent) window.wonderlandAudio.playFireworkLaunch();

    rockets.push({
      x: startX,
      y: startY,
      tx,
      ty,
      vx: (tx - startX) / frames,
      vy: (ty - startY) / frames - 0.42,
      age: 0,
      maxAge: frames,
      trail: [],
      palette: LUXURY_PALETTES[Math.floor(Math.random() * LUXURY_PALETTES.length)],
      shape: chosenShape,
      wishLabel
    });
  };

  const spawnSubCrackles = (x, y, color) => {
    for (let m = 0; m < 7; m++) {
      const a = (m / 7) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 1.1 + Math.random() * 1.2;
      ribbons.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        gravity: 0.03,
        drag: 0.94,
        alpha: 0.95,
        decay: 0.032,
        width: 2.2,
        trail: [],
        maxTrail: 6,
        color: "#e09124",
        core: color,
        hasStarTip: m % 2 === 0,
        canSubBurst: false
      });
    }
    glitters.push({ x, y, vy: 0.2, alpha: 1, phase: Math.random() * 8, color });
  };

  const explodeLuxuryShell = (r) => {
    window.wonderlandAudio.playFireworkBurst(r.shape === "double_heart" || Boolean(r.wishLabel));

    // Soft Pastel Bloom Halo
    glitters.push({
      x: r.tx,
      y: r.ty,
      radius: 58,
      alpha: 0.34,
      isHalo: true,
      color: r.palette.main[0]
    });

    if (r.shape === "double_heart") {
      [0.26, 0.15].forEach((sc, ringIdx) => {
        const count = ringIdx === 0 ? 64 : 36;
        for (let i = 0; i < count; i++) {
          const t = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          ribbons.push({
            x: r.tx,
            y: r.ty,
            vx: hx * sc,
            vy: hy * sc,
            gravity: 0.028,
            drag: 0.968,
            alpha: 1,
            decay: 0.012,
            width: ringIdx === 0 ? 3.3 : 2.5,
            trail: [],
            maxTrail: 12,
            color: r.palette.main[(i + ringIdx) % r.palette.main.length],
            core: r.palette.core,
            hasStarTip: i % 6 === 0
          });
        }
      });
    } else if (r.shape === "saturn") {
      const tilt = (Math.random() - 0.5) * 0.7;
      for (let i = 0; i < 58; i++) {
        const t = (i / 58) * Math.PI * 2;
        const rx = Math.cos(t) * 5.2;
        const ry = Math.sin(t) * 1.7;
        const vx = rx * Math.cos(tilt) - ry * Math.sin(tilt);
        const vy = rx * Math.sin(tilt) + ry * Math.cos(tilt);
        ribbons.push({
          x: r.tx,
          y: r.ty,
          vx,
          vy,
          gravity: 0.024,
          drag: 0.972,
          alpha: 1,
          decay: 0.011,
          width: 3.1,
          trail: [],
          maxTrail: 13,
          color: "#df8e1d",
          core: r.palette.core,
          hasStarTip: i % 8 === 0
        });
      }
      for (let j = 0; j < 38; j++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.2 + Math.random() * 2.3;
        ribbons.push({
          x: r.tx,
          y: r.ty,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          gravity: 0.03,
          drag: 0.965,
          alpha: 1,
          decay: 0.015,
          width: 2.7,
          trail: [],
          maxTrail: 9,
          color: r.palette.main[j % r.palette.main.length],
          core: r.palette.core,
          hasStarTip: false
        });
      }
    } else if (r.shape === "willow") {
      const count = 74;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
        const ringSpeed = i % 2 === 0 ? 4.4 + Math.random() * 1.5 : 2.4 + Math.random() * 1.2;
        ribbons.push({
          x: r.tx,
          y: r.ty,
          vx: Math.cos(ang) * ringSpeed,
          vy: Math.sin(ang) * ringSpeed - 0.5,
          gravity: 0.062,
          drag: 0.978,
          alpha: 1,
          decay: 0.0085,
          width: 2.9,
          trail: [],
          maxTrail: 18,
          color: i % 3 === 0 ? "#df9220" : r.palette.main[i % r.palette.main.length],
          core: r.palette.core,
          hasStarTip: i % 5 === 0
        });
      }
    } else if (r.shape === "spiral") {
      const arms = 6;
      const perArm = 13;
      for (let a = 0; a < arms; a++) {
        for (let k = 0; k < perArm; k++) {
          const frac = (k + 1) / perArm;
          const ang = (a / arms) * Math.PI * 2 + frac * 1.35;
          const spd = 1.4 + frac * 3.8;
          ribbons.push({
            x: r.tx,
            y: r.ty,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            gravity: 0.034,
            drag: 0.968,
            alpha: 1,
            decay: 0.012,
            width: 3.1,
            trail: [],
            maxTrail: 12,
            color: r.palette.main[(a + k) % r.palette.main.length],
            core: r.palette.core,
            hasStarTip: k === perArm - 1
          });
        }
      }
    } else {
      const outerCount = 58;
      const innerCount = 34;
      for (let i = 0; i < outerCount; i++) {
        const ang = (i / outerCount) * Math.PI * 2;
        const spd = 4.6 + (i % 3) * 0.5 + Math.random() * 0.35;
        ribbons.push({
          x: r.tx,
          y: r.ty,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          gravity: 0.038,
          drag: 0.966,
          alpha: 1,
          decay: 0.013,
          width: 3.3,
          trail: [],
          maxTrail: 14,
          color: r.palette.main[i % r.palette.main.length],
          core: r.palette.core,
          hasStarTip: i % 4 === 0,
          canSubBurst: i % 9 === 0
        });
      }
      for (let j = 0; j < innerCount; j++) {
        const ang = (j / innerCount) * Math.PI * 2 + 0.1;
        const spd = 2.3 + Math.random() * 0.45;
        ribbons.push({
          x: r.tx,
          y: r.ty,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          gravity: 0.028,
          drag: 0.968,
          alpha: 1,
          decay: 0.015,
          width: 2.6,
          trail: [],
          maxTrail: 9,
          color: "#df9122",
          core: r.palette.core,
          hasStarTip: false
        });
      }
    }

    // Gold-Leaf & Jewel Strobe Glitter Dust!
    for (let k = 0; k < 36; k++) {
      const a = Math.random() * Math.PI * 2;
      const dist = 12 + Math.random() * 115;
      glitters.push({
        x: r.tx + Math.cos(a) * dist,
        y: r.ty + Math.sin(a) * dist,
        vy: 0.22 + Math.random() * 0.35,
        alpha: 1,
        phase: Math.random() * 10,
        color: k % 2 === 0 ? "#df9220" : r.palette.main[k % r.palette.main.length]
      });
    }

    if (r.wishLabel) {
      floatingTexts.push({
        text: `✦ ${r.wishLabel} ✦`,
        x: r.tx,
        y: r.ty - 12,
        alpha: 1
      });
    }
  };

  const releaseSkyLantern = (wishText) => {
    const el = document.createElement("div");
    el.className = "sky-lantern";
    el.style.left = `${14 + Math.random() * 72}%`;
    el.innerHTML = `
      <span class="lantern-wish-tag">${escapeHtml(wishText)}</span>
      <div class="lantern-body"></div>
    `;
    lanternLayer.appendChild(el);
    setTimeout(() => el.remove(), 14200);
  };

  let tFrame = 0;
  let lastAutoLaunch = 0;

  // ==================== 60FPS ROTATING FILIGREE FERRIS WHEEL + GRAVITY-UPRIGHT GONDOLAS ====================
  const FERRIS_CX = 424;
  const FERRIS_CY = 304;
  const FERRIS_PIN_R = 192;
  const GONDOLA_COUNT = 10;
  let ferrisAngle = 0;
  let ferrisExtraSpeed = 0;
  let lastFerrisNow = performance.now();

  const rotorEl = document.getElementById("ferrisWheelRotor");
  const gondolasGroupEl = document.getElementById("ferrisGondolasGroup");
  const gondolaNodes = [];

  if (rotorEl && gondolasGroupEl) {
    // Build Ornate Champagne-Gold Filigree Wheel Rim, Concentric Rings, 12 Spokes & Heart Scrollwork
    const SPOKES = 12;
    let rotorSvg = `
      <circle cx="${FERRIS_CX}" cy="${FERRIS_CY}" r="202" fill="none" stroke="url(#fwGoldRim)" stroke-width="7.5" />
      <circle cx="${FERRIS_CX}" cy="${FERRIS_CY}" r="202" fill="none" stroke="#fff9e6" stroke-width="1.8" opacity="0.72" />
      <circle cx="${FERRIS_CX}" cy="${FERRIS_CY}" r="184" fill="none" stroke="url(#fwGoldRim)" stroke-width="4.2" />
      <circle cx="${FERRIS_CX}" cy="${FERRIS_CY}" r="122" fill="none" stroke="url(#fwGoldRim)" stroke-width="4.2" />
      <circle cx="${FERRIS_CX}" cy="${FERRIS_CY}" r="62"  fill="none" stroke="url(#fwGoldRim)" stroke-width="3.4" />
    `;
    for (let s = 0; s < SPOKES; s++) {
      const a = (s / SPOKES) * Math.PI * 2;
      const aMid = ((s + 0.5) / SPOKES) * Math.PI * 2;
      const aL = ((s + 0.22) / SPOKES) * Math.PI * 2;
      const aR = ((s + 0.78) / SPOKES) * Math.PI * 2;

      const x1 = FERRIS_CX + Math.cos(a) * 26;
      const y1 = FERRIS_CY + Math.sin(a) * 26;
      const x2 = FERRIS_CX + Math.cos(a) * 202;
      const y2 = FERRIS_CY + Math.sin(a) * 202;

      // Outer filigree heart-arch between r=122 and r=184
      const ox1 = FERRIS_CX + Math.cos(a) * 124;
      const oy1 = FERRIS_CY + Math.sin(a) * 124;
      const ox2 = FERRIS_CX + Math.cos(a + (Math.PI * 2) / SPOKES) * 124;
      const oy2 = FERRIS_CY + Math.sin(a + (Math.PI * 2) / SPOKES) * 124;
      const omx = FERRIS_CX + Math.cos(aMid) * 176;
      const omy = FERRIS_CY + Math.sin(aMid) * 176;
      const oc1x = FERRIS_CX + Math.cos(aL) * 182;
      const oc1y = FERRIS_CY + Math.sin(aL) * 182;
      const oc2x = FERRIS_CX + Math.cos(aR) * 182;
      const oc2y = FERRIS_CY + Math.sin(aR) * 182;

      // Inner filigree petal-arch between r=62 and r=122
      const ix1 = FERRIS_CX + Math.cos(a) * 64;
      const iy1 = FERRIS_CY + Math.sin(a) * 64;
      const ix2 = FERRIS_CX + Math.cos(a + (Math.PI * 2) / SPOKES) * 64;
      const iy2 = FERRIS_CY + Math.sin(a + (Math.PI * 2) / SPOKES) * 64;
      const imx = FERRIS_CX + Math.cos(aMid) * 116;
      const imy = FERRIS_CY + Math.sin(aMid) * 116;

      // Warm fairy-light pearls around the outer rim
      const lx = FERRIS_CX + Math.cos(aMid) * 193;
      const ly = FERRIS_CY + Math.sin(aMid) * 193;

      rotorSvg += `
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="url(#fwGoldRim)" stroke-width="4.5" stroke-linecap="round" />
        <path d="M ${ox1.toFixed(1)} ${oy1.toFixed(1)} Q ${oc1x.toFixed(1)} ${oc1y.toFixed(1)} ${omx.toFixed(1)} ${omy.toFixed(1)} Q ${oc2x.toFixed(1)} ${oc2y.toFixed(1)} ${ox2.toFixed(1)} ${oy2.toFixed(1)}" fill="none" stroke="url(#fwGoldRim)" stroke-width="3.2" stroke-linecap="round" />
        <path d="M ${ix1.toFixed(1)} ${iy1.toFixed(1)} Q ${imx.toFixed(1)} ${imy.toFixed(1)} ${ix2.toFixed(1)} ${iy2.toFixed(1)}" fill="none" stroke="url(#fwGoldRim)" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4.2" fill="#fff8da" stroke="#cfa462" stroke-width="1.2" />
      `;
    }
    rotorEl.innerHTML = rotorSvg;

    // Build 10 Soft-3D Porcelain Macaron Gondola Cabins (Sakura, Lilac, Cream, Baby-Blue)
    const GONDOLA_STYLES = [
      { roof: "#f7ece0", bowl: "#eab2be", band: "#f9dfe5", stroke: "#c98b98" }, // Sakura Pink
      { roof: "#f7ece0", bowl: "#c9b6de", band: "#e8dff4", stroke: "#a48ebe" }, // Dreamy Lilac
      { roof: "#f2d6dc", bowl: "#f3e7d6", band: "#fff9ef", stroke: "#cdb99e" }, // Porcelain Cream
      { roof: "#f7ece0", bowl: "#bad6e6", band: "#e3f1f8", stroke: "#94b4c8" }  // Misty Sky
    ];

    gondolasGroupEl.innerHTML = "";
    for (let g = 0; g < GONDOLA_COUNT; g++) {
      const st = GONDOLA_STYLES[g % GONDOLA_STYLES.length];
      const gEl = document.createElementNS("http://www.w3.org/2000/svg", "g");
      gEl.innerHTML = `
        <!-- Hanger rods from rim pivot (0,0) -->
        <line x1="0" y1="0" x2="-13" y2="27" stroke="#cda263" stroke-width="2.4" stroke-linecap="round" />
        <line x1="0" y1="0" x2="13"  y2="27" stroke="#cda263" stroke-width="2.4" stroke-linecap="round" />
        <!-- Domed Parasol Canopy Roof -->
        <path d="M -22 15 C -20 2, 20 2, 22 15 Z" fill="${st.roof}" stroke="#cda368" stroke-width="1.6" />
        <ellipse cx="0" cy="15" rx="22" ry="3.2" fill="#e8dac8" stroke="#cda368" stroke-width="1.2" />
        <!-- 3D Porcelain Macaron Cabin Bowl -->
        <path d="M -23 27 L 23 27 C 23 44, 13 49, 0 49 C -13 49, -23 44, -23 27 Z" fill="${st.bowl}" stroke="${st.stroke}" stroke-width="1.5" />
        <!-- Golden Trim Waistband & Specular Highlight -->
        <path d="M -22.5 31.5 Q 0 34.5 22.5 31.5" fill="none" stroke="#fff7e2" stroke-width="2.2" />
        <ellipse cx="-8" cy="38" rx="5" ry="2.5" fill="#ffffff" opacity="0.35" transform="rotate(-15 -8 38)" />
        <!-- Rim Pivot Pin -->
        <circle cx="0" cy="0" r="4.5" fill="url(#fwGoldHub)" stroke="#fff6de" stroke-width="1.3" />
      `;
      gondolasGroupEl.appendChild(gEl);
      gondolaNodes.push(gEl);
    }
  }

  stageBox?.addEventListener("pointerdown", () => {
    // Give the Ferris wheel a joyful gentle spin boost when tapping around the castle!
    ferrisExtraSpeed = Math.min(0.95, ferrisExtraSpeed + 0.42);
  });

  const updateFerrisWheel = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFerrisNow) / 1000));
    lastFerrisNow = now;
    if (currentParkScene !== "fireworks" || !rotorEl) return;

    ferrisExtraSpeed *= Math.pow(0.45, dt);
    const omega = 0.28 + ferrisExtraSpeed; // ~22.4s per dreamy revolution + tap boost
    ferrisAngle = (ferrisAngle + omega * dt) % (Math.PI * 2);

    const deg = (ferrisAngle * 180) / Math.PI;
    rotorEl.setAttribute("transform", `rotate(${deg.toFixed(2)} ${FERRIS_CX} ${FERRIS_CY})`);

    for (let i = 0; i < gondolaNodes.length; i++) {
      const a = ferrisAngle + (i / GONDOLA_COUNT) * Math.PI * 2;
      const gx = FERRIS_CX + Math.cos(a) * FERRIS_PIN_R;
      const gy = FERRIS_CY + Math.sin(a) * FERRIS_PIN_R;
      // Gentle pendulum breeze sway while staying upright by gravity!
      const swayDeg = Math.sin(now * 0.0023 + i * 1.1) * (2.6 + ferrisExtraSpeed * 4);
      gondolaNodes[i].setAttribute(
        "transform",
        `translate(${gx.toFixed(2)} ${gy.toFixed(2)}) rotate(${swayDeg.toFixed(2)})`
      );
    }
  };

  const renderSky = (now) => {
    tFrame++;
    updateFerrisWheel(now);
    if (currentParkScene === "fireworks") {
      const w = canvas.width, h = canvas.height;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      // Soft pastel rose & champagne sparkles in the airy sky
      bgStars.forEach((s) => {
        const tw = 0.2 + 0.6 * Math.abs(Math.sin(tFrame * 0.03 + s.phase));
        ctx.fillStyle = `rgba(${s.tint}, ${(tw * 0.55).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.xr * w, s.yr * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (autoFireworksOn && now - lastAutoLaunch > 1950 && rockets.length < 4) {
        lastAutoLaunch = now;
        const sideX = w * (0.16 + Math.random() * 0.68);
        const topY = h * (0.14 + Math.random() * 0.28);
        launchRocket(sideX, topY, "random", "", true);
      }

      // 1. Rising Golden Comet Shells (crisp source-over on light pastel sky!)
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.024;
        r.age++;

        if (r.trail.length > 1) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let t = 1; t < r.trail.length; t++) {
            ctx.lineTo(r.trail[t].x, r.trail[t].y);
          }
          ctx.strokeStyle = "rgba(224, 142, 48, 0.78)";
          ctx.lineWidth = 3.0;
          ctx.lineCap = "round";
          ctx.stroke();
          ctx.restore();
        }
        drawFourPointStar(r.x, r.y, 7.0, 0.95, "#e08424");

        if (r.age >= r.maxAge) {
          explodeLuxuryShell(r);
          rockets.splice(i, 1);
        }
      }

      // 2. Soft Watercolor Bloom Halos & Diamond Glitter Dust
      for (let i = glitters.length - 1; i >= 0; i--) {
        const g = glitters[i];
        if (g.isHalo) {
          g.radius += 3.5;
          g.alpha -= 0.024;
          if (g.alpha <= 0) {
            glitters.splice(i, 1);
            continue;
          }
          ctx.save();
          const rad = ctx.createRadialGradient(g.x, g.y, 2, g.x, g.y, g.radius);
          rad.addColorStop(0, g.color);
          rad.addColorStop(1, "rgba(255,255,255,0)");
          ctx.globalAlpha = g.alpha;
          ctx.fillStyle = rad;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          g.y += g.vy;
          g.alpha -= 0.013;
          if (g.alpha <= 0) {
            glitters.splice(i, 1);
            continue;
          }
          const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(tFrame * 0.34 + g.phase));
          drawFourPointStar(g.x, g.y, 5.2 * twinkle, g.alpha * twinkle, g.color);
        }
      }

      // 3. Vivid Jewel-Macaron Silk Ribbons + Secondary Crackling Pistils
      for (let i = ribbons.length - 1; i >= 0; i--) {
        const p = ribbons[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > p.maxTrail) p.trail.shift();

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.canSubBurst && p.alpha < 0.38) {
          p.canSubBurst = false;
          spawnSubCrackles(p.x, p.y, p.color);
        }

        if (p.alpha <= 0) {
          ribbons.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.save();
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (let s = 1; s < p.trail.length; s++) {
            const frac = s / p.trail.length;
            ctx.beginPath();
            ctx.moveTo(p.trail[s - 1].x, p.trail[s - 1].y);
            ctx.lineTo(p.trail[s].x, p.trail[s].y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.alpha * frac * 0.94);
            ctx.lineWidth = p.width * frac;
            ctx.stroke();
          }
          ctx.restore();
        }

        if (p.hasStarTip && p.alpha > 0.22) {
          drawFourPointStar(p.x, p.y, 6.4, p.alpha, p.color);
        } else {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.core;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 4. Crisp Plum-Rose Wish Calligraphy with Luminous White Halo
      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= 0.35;
        ft.alpha -= 0.0075;
        if (ft.alpha <= 0) {
          floatingTexts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.alpha);
        ctx.font = '600 19px "Songti SC", Georgia, serif';
        ctx.textAlign = "center";
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = "#9b3f66";
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
    }
    requestAnimationFrame(renderSky);
  };
  requestAnimationFrame(renderSky);

  const onTapSky = (e) => {
    launchRocket(e.clientX, e.clientY, "random");
    // Twin accent shell slightly offset for extra spectacle!
    setTimeout(() => {
      launchRocket(e.clientX + (Math.random() - 0.5) * 140, e.clientY - 30, "random", "", true);
    }, 160);
  };
  canvas.addEventListener("pointerdown", onTapSky);
  stageBox?.addEventListener("pointerdown", onTapSky);

  autoToggleBtn?.addEventListener("click", () => {
    autoFireworksOn = !autoFireworksOn;
    autoToggleBtn.classList.toggle("active-auto", autoFireworksOn);
    autoToggleBtn.textContent = autoFireworksOn ? "自动巡演: 开" : "自动巡演: 关";
  });

  const fireWish = (customText) => {
    const text = (customText ?? wishInput.value).trim() || "愿你岁岁常欢愉";
    if (!customText) {
      wishInput.value = "";
      wishInput.blur();
    }
    setTimeout(() => {
      resizeSky();
      const w = canvas.width, h = canvas.height;
      launchRocket(w * (0.30 + Math.random() * 0.40), h * 0.24, "double_heart", text);
      releaseSkyLantern(text);
    }, 60);
  };

  launchBtn.addEventListener("click", () => fireWish());
  wishInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") fireWish();
  });

  document.querySelectorAll(".wish-tag-chip").forEach((chip) => {
    chip.addEventListener("click", () => fireWish(chip.dataset.wish));
  });

  finaleBtn.addEventListener("click", () => {
    resizeSky();
    const w = canvas.width, h = canvas.height;
    const shapes = ["brocade_pistil", "double_heart", "saturn", "willow", "spiral", "brocade_pistil"];
    const wishes = ["岁岁常欢愉", "永远开心自由", "万事皆胜意"];
    [0, 220, 460, 720, 980, 1260].forEach((delay, idx) => {
      setTimeout(() => {
        launchRocket(
          w * (0.15 + idx * 0.14),
          h * (0.16 + (idx % 2) * 0.11),
          shapes[idx],
          wishes[idx] || ""
        );
        if (idx < 3) releaseSkyLantern(wishes[idx]);
      }, delay);
    });
  });

  triggerWelcomeFirework = () => {
    resizeSky();
    if (!fwCanvasReady) {
      fwCanvasReady = true;
      launchRocket(canvas.width * 0.28, canvas.height * 0.24, "saturn");
      setTimeout(() => {
        launchRocket(canvas.width * 0.50, canvas.height * 0.20, "double_heart", "欢迎来到城堡烟花大秀");
        launchRocket(canvas.width * 0.72, canvas.height * 0.25, "brocade_pistil", "", true);
        releaseSkyLantern("愿你眼里永远有星光");
      }, 280);
    }
  };
}

// ==================== CONFETTI CELEBRATION ====================
function launchPastelConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#f6b8c8", "#a8dfea", "#fce09b", "#d3bdf0", "#b5e6c8", "#ffcad4"];
  const pieces = Array.from({ length: 85 }, () => ({
    x: canvas.width * 0.5 + (Math.random() - 0.5) * 260,
    y: canvas.height * 0.42,
    vx: (Math.random() - 0.5) * 9,
    vy: -Math.random() * 10 - 3,
    size: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.2,
    alpha: 1
  }));

  let frame = 0;
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.99;
      p.rot += p.vrot;
      if (frame > 85) p.alpha -= 0.018;
      if (p.alpha > 0 && p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        ctx.restore();
      }
    });
    frame++;
    if (alive && frame < 160) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  requestAnimationFrame(tick);
}

// ==================== MODAL & 5-TAB GIFT STUDIO CUSTOMIZER ====================
function showDetailModal(html) {
  const modal = document.getElementById("detailModal");
  document.getElementById("detailModalBody").innerHTML = html;
  modal.hidden = false;
}

function initModalAndCustomizer() {
  const modal = document.getElementById("detailModal");
  document.getElementById("closeDetailModal").addEventListener("click", () => {
    modal.hidden = true;
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  const backdrop = document.getElementById("customizerBackdrop");
  document.getElementById("openCustomizeBtn").addEventListener("click", () => {
    populateCustomizerForm();
    backdrop.hidden = false;
  });
  document.getElementById("closeCustomizerBtn").addEventListener("click", () => {
    backdrop.hidden = true;
  });
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.hidden = true;
  });

  // 5-Tab Studio Switcher
  document.querySelectorAll("#studioTabs .studio-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetPane = tab.dataset.stab;
      document.querySelectorAll("#studioTabs .studio-tab").forEach((t) =>
        t.classList.toggle("active", t === tab)
      );
      document.querySelectorAll(".studio-pane").forEach((pane) => {
        pane.classList.toggle("active", pane.dataset.spane === targetPane);
      });
    });
  });

  // Preset Occasion Theme Chips (scoped to [data-preset])
  document.querySelectorAll(".preset-chip[data-preset]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.preset;
      const preset = THEME_PRESETS[key];
      if (!preset) return;
      document.querySelectorAll(".preset-chip[data-preset]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const currentPolaroids = config.polaroids;
      const currentScratch = config.scratchCards;
      const prevAge = config.cakeAge || 18;
      const prevCakeStyle = config.cakeStyle || "macaron";
      const prevCandleMode = config.candleMode || "number";
      const prevPalette = config.palette || "sakura";
      const prevMelody = config.defaultMelody || "waltz";
      const prevPassEnabled = Boolean(config.passcodeEnabled);
      const prevPassQ = config.passcodeQuestion || "入园小暗号：我们的幸运数字是？";
      const prevPassA = config.passcodeAnswer || "0520";

      config = JSON.parse(JSON.stringify(preset));
      config.gashaponItems = ensureTwelveGashapon(config.gashaponItems);
      config.polaroids = currentPolaroids;
      config.scratchCards = currentScratch;
      config.cakeAge = prevAge;
      config.cakeStyle = prevCakeStyle;
      config.candleMode = prevCandleMode;
      config.palette = prevPalette;
      config.defaultMelody = prevMelody;
      config.passcodeEnabled = prevPassEnabled;
      config.passcodeQuestion = prevPassQ;
      config.passcodeAnswer = prevPassA;
      populateCustomizerForm();
    });
  });

  // Whole-Site Macaron Palette Chips (scoped to #paletteChips)
  document.querySelectorAll("#paletteChips .preset-chip[data-palette]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const pal = chip.dataset.palette || "sakura";
      config.palette = pal;
      document.querySelectorAll("#paletteChips .preset-chip[data-palette]").forEach((c) =>
        c.classList.toggle("active", c === chip)
      );
      document.body.setAttribute("data-palette", pal);
    });
  });

  // Add Custom Scratch Card Button
  document.getElementById("addCustomScratchBtn")?.addEventListener("click", () => {
    readCustomizerForm();
    if (!Array.isArray(config.scratchCards)) {
      config.scratchCards = JSON.parse(JSON.stringify(DEFAULT_SCRATCH_CARDS));
    }
    config.scratchCards.push({
      title: `🎁 专属神秘惊喜券 #${config.scratchCards.length + 1}`,
      desc: "凭此卡截图向送礼人兑换一份专门为你准备的秘密心意！"
    });
    renderScratchEditorList();
  });

  // Reset All Settings to Default
  document.getElementById("resetAllDefaultBtn")?.addEventListener("click", () => {
    if (!confirm("确定要将所有定制内容恢复为初始默认模板吗？")) return;
    config = getDefaultConfig();
    passcodeUnlocked = false;
    unlockedSet.clear();
    scratchedSet.clear();
    saveConfig();
    drawRandomScratchBatch(false);
    populateCustomizerForm();
    applyConfigToDOM();
  });

  // Standalone Single-File HTML Gift Exporter!
  document.getElementById("downloadGiftHtmlBtn")?.addEventListener("click", exportStandaloneGiftHtml);

  document.getElementById("saveCustomizerBtn").addEventListener("click", () => {
    readCustomizerForm();
    passcodeUnlocked = false;
    saveConfig();
    scratchedSet.clear();
    drawRandomScratchBatch(false);
    applyConfigToDOM();
    backdrop.hidden = true;
  });

  document.getElementById("exportGiftJsonBtn").addEventListener("click", () => {
    readCustomizerForm();
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wonderland-gift-config.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("importGiftJsonInput").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        config = Object.assign(getDefaultConfig(), parsed);
        config.gashaponItems = ensureTwelveGashapon(config.gashaponItems);
        passcodeUnlocked = false;
        saveConfig();
        populateCustomizerForm();
        applyConfigToDOM();
      } catch {
        alert("配置文件格式不正确，请选择导出的 JSON 文件。");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });
}

async function fetchAsDataUrl(url) {
  const res = await fetch(url);
  const blob = await res.blob();
  return await new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = reject;
    fr.readAsDataURL(blob);
  });
}

async function exportStandaloneGiftHtml() {
  const btn = document.getElementById("downloadGiftHtmlBtn");
  const origLabel = btn ? btn.textContent : "";
  try {
    readCustomizerForm();
    saveConfig();
    applyConfigToDOM();
    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ 正在打包全部插画与礼物配置，请稍候…";
    }

    const [htmlRaw, cssRaw, audioRaw, appRaw] = await Promise.all([
      fetch("./index.html").then((r) => r.text()),
      fetch("./styles.css").then((r) => r.text()),
      fetch("./audio.js").then((r) => r.text()),
      fetch("./app.js").then((r) => r.text())
    ]);

    // Collect all ./assets/... paths referenced across HTML, CSS, and JS so the exported HTML works 100% offline!
    const assetSet = new Set();
    const assetRegex = /\.\/assets\/[a-zA-Z0-9_.-]+\.(?:png|jpg|jpeg|webp|svg)/g;
    for (const srcText of [htmlRaw, cssRaw, appRaw]) {
      const matches = srcText.match(assetRegex) || [];
      matches.forEach((m) => assetSet.add(m));
    }

    const assetMap = {};
    await Promise.all(
      Array.from(assetSet).map(async (relPath) => {
        try {
          assetMap[relPath] = await fetchAsDataUrl(relPath);
        } catch {
          // keep relative fallback if unreachable
        }
      })
    );

    const replaceAssets = (text) =>
      text.replace(assetRegex, (match) => assetMap[match] || match);

    const exportCfg = JSON.parse(JSON.stringify(config));
    exportCfg.polaroids = (exportCfg.polaroids || []).map((p) =>
      Object.assign({}, p, { src: assetMap[p.src] || p.src })
    );

    const inlineCfgScript = `<script>window.__WONDERLAND_FORCE_GIFT_MODE__ = true; window.__WONDERLAND_GIFT_CONFIG__ = ${JSON.stringify(exportCfg).replace(/<\//g, "<\\/")};</script>`;

    let bundled = replaceAssets(htmlRaw);
    bundled = bundled.replace(
      /<link\s+rel="stylesheet"\s+href="\.\/styles\.css[^"]*"\s*\/?>/i,
      () => `<style>\n${replaceAssets(cssRaw)}\n</style>`
    );
    bundled = bundled.replace(
      /<script\s+src="\.\/audio\.js[^"]*"><\/script>/i,
      () => `${inlineCfgScript}\n<script>\n${audioRaw}\n</script>`
    );
    bundled = bundled.replace(
      /<script\s+src="\.\/app\.js[^"]*"><\/script>/i,
      () => `<script>\n${replaceAssets(appRaw)}\n</script>`
    );

    const blob = new Blob([bundled], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wonderland-gift-${(config.serial || "special").replace(/[^a-zA-Z0-9_-]/g, "")}.html`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error(err);
    alert("打包独立网页时遇到问题，请先使用保存或导出 JSON 功能。");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = origLabel || "🎁 打包导出独立礼物网页 (.html · 发给TA双击即玩)";
    }
  }
}

function renderScratchEditorList() {
  const scrList = document.getElementById("cfgScratchList");
  if (!scrList) return;
  scrList.innerHTML = "";
  (config.scratchCards || DEFAULT_SCRATCH_CARDS).forEach((sc, idx) => {
    const div = document.createElement("div");
    div.className = "cfg-mini-card";
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:11.5px;color:#9e6074;font-weight:600;">自定刮刮卡 #${idx + 1}</span>
        ${
          idx >= 4
            ? `<button type="button" class="subtle-link-btn" data-del-scr="${idx}">删除</button>`
            : ""
        }
      </div>
      <label class="cfg-field">
        <span>奖项标题</span>
        <input type="text" data-scr-title="${idx}" value="${escapeHtml(sc.title)}" />
      </label>
      <label class="cfg-field">
        <span>底牌说明 / 实体礼物藏宝线索</span>
        <textarea rows="2" data-scr-desc="${idx}">${escapeHtml(sc.desc)}</textarea>
      </label>
    `;
    div.querySelector("[data-del-scr]")?.addEventListener("click", () => {
      readCustomizerForm();
      config.scratchCards.splice(idx, 1);
      renderScratchEditorList();
    });
    scrList.appendChild(div);
  });
}

function populateCustomizerForm() {
  // Sync palette chips
  const curPalette = config.palette || "sakura";
  document.querySelectorAll("#paletteChips .preset-chip[data-palette]").forEach((c) => {
    c.classList.toggle("active", c.dataset.palette === curPalette);
  });

  // Sync passcode & default melody
  const passToggle = document.getElementById("cfgPasscodeEnabled");
  const passQ = document.getElementById("cfgPasscodeQuestion");
  const passA = document.getElementById("cfgPasscodeAnswer");
  const melSel = document.getElementById("cfgDefaultMelody");
  if (passToggle) passToggle.checked = Boolean(config.passcodeEnabled);
  if (passQ) passQ.value = config.passcodeQuestion || "入园小暗号：我们的幸运数字是？";
  if (passA) passA.value = config.passcodeAnswer || "0520";
  if (melSel) melSel.value = config.defaultMelody || "waltz";

  document.getElementById("cfgHeading").value = config.heading || "";
  document.getElementById("cfgOccasion").value = config.occasion || "";
  document.getElementById("cfgSerial").value = config.serial || "";
  document.getElementById("cfgRecipientLine").value = config.recipientLine || "";
  document.getElementById("cfgTicketNote").value = config.ticketNote || "";
  document.getElementById("cfgOrbitWord").value = config.orbitWord || "WONDERLAND";
  document.getElementById("cfgCakeAge").value = config.cakeAge || 18;
  document.getElementById("cfgCakeStyle").value = config.cakeStyle || "macaron";
  document.getElementById("cfgWishHeadline").value = config.wishHeadline || "";
  document.getElementById("cfgWishLetter").value = config.wishLetter || "";
  document.getElementById("cfgWishSign").value = config.wishSign || "";

  const voiceList = document.getElementById("cfgVoiceList");
  voiceList.innerHTML = "";
  config.voices.slice(0, 3).forEach((v, idx) => {
    const div = document.createElement("div");
    div.className = "cfg-mini-card";
    div.innerHTML = `
      <label class="cfg-field">
        <span>小标题</span>
        <input type="text" data-voice-title="${idx}" value="${escapeHtml(v.title || "")}" />
      </label>
      <label class="cfg-field">
        <span>文字内容</span>
        <textarea rows="2" data-voice-text="${idx}">${escapeHtml(v.text || "")}</textarea>
      </label>
    `;
    voiceList.appendChild(div);
  });

  const gashList = document.getElementById("cfgGashaponList");
  gashList.innerHTML = "";
  config.gashaponItems.forEach((g, idx) => {
    const div = document.createElement("div");
    div.className = "cfg-mini-card";
    div.innerHTML = `
      <div class="cfg-row-2">
        <label class="cfg-field">
          <span>扭蛋 ${idx + 1} 名称</span>
          <input type="text" data-gash-name="${idx}" value="${escapeHtml(g.name)}" />
        </label>
        <label class="cfg-field">
          <span>编号角标</span>
          <input type="text" data-gash-tag="${idx}" value="${escapeHtml(g.tag)}" />
        </label>
      </div>
      <label class="cfg-field">
        <span>藏品故事寄语</span>
        <textarea rows="2" data-gash-story="${idx}">${escapeHtml(g.story)}</textarea>
      </label>
    `;
    gashList.appendChild(div);
  });

  const polList = document.getElementById("cfgPolaroidList");
  polList.innerHTML = "";
  config.polaroids.forEach((p, idx) => {
    const div = document.createElement("div");
    div.className = "cfg-mini-card";
    div.innerHTML = `
      <label class="cfg-field">
        <span>照片 ${idx + 1} 正面留白手写字（留空即纯白相纸）</span>
        <input type="text" data-pol-cap="${idx}" placeholder="默认留空还原真实富士相纸…" value="${escapeHtml(p.caption)}" />
      </label>
      <label class="cfg-field">
        <span>相纸背面手写悄悄话</span>
        <textarea rows="2" data-pol-note="${idx}">${escapeHtml(p.backNote || "")}</textarea>
      </label>
    `;
    polList.appendChild(div);
  });

  renderScratchEditorList();
}

function readCustomizerForm() {
  const passToggle = document.getElementById("cfgPasscodeEnabled");
  const passQ = document.getElementById("cfgPasscodeQuestion");
  const passA = document.getElementById("cfgPasscodeAnswer");
  const melSel = document.getElementById("cfgDefaultMelody");
  if (passToggle) config.passcodeEnabled = Boolean(passToggle.checked);
  if (passQ) config.passcodeQuestion = passQ.value.trim() || "入园小暗号：我们的幸运数字是？";
  if (passA) config.passcodeAnswer = passA.value.trim();
  if (melSel) config.defaultMelody = melSel.value || "waltz";

  config.heading = document.getElementById("cfgHeading").value.trim() || "送给你的小小游乐园";
  config.occasion = document.getElementById("cfgOccasion").value.trim() || "SPECIAL DAY";
  config.serial = document.getElementById("cfgSerial").value.trim() || "NO. 20261201";
  config.recipientLine = document.getElementById("cfgRecipientLine").value.trim();
  config.ticketNote = document.getElementById("cfgTicketNote").value.trim();
  config.orbitWord = document.getElementById("cfgOrbitWord").value.trim() || "WONDERLAND";
  config.cakeAge = Math.max(1, Math.min(999, parseInt(document.getElementById("cfgCakeAge").value, 10) || 18));
  config.cakeStyle = document.getElementById("cfgCakeStyle").value || "macaron";
  config.wishHeadline = document.getElementById("cfgWishHeadline").value.trim();
  config.wishLetter = document.getElementById("cfgWishLetter").value;
  config.wishSign = document.getElementById("cfgWishSign").value.trim();

  document.querySelectorAll("[data-voice-title]").forEach((el) => {
    const i = Number(el.dataset.voiceTitle);
    if (config.voices[i]) config.voices[i].title = el.value.trim();
  });
  document.querySelectorAll("[data-voice-text]").forEach((el) => {
    const i = Number(el.dataset.voiceText);
    if (config.voices[i]) config.voices[i].text = el.value.trim();
  });

  document.querySelectorAll("[data-gash-name]").forEach((el) => {
    const i = Number(el.dataset.gashName);
    if (config.gashaponItems[i]) config.gashaponItems[i].name = el.value.trim();
  });
  document.querySelectorAll("[data-gash-tag]").forEach((el) => {
    const i = Number(el.dataset.gashTag);
    if (config.gashaponItems[i]) config.gashaponItems[i].tag = el.value.trim();
  });
  document.querySelectorAll("[data-gash-story]").forEach((el) => {
    const i = Number(el.dataset.gashStory);
    if (config.gashaponItems[i]) config.gashaponItems[i].story = el.value.trim();
  });

  document.querySelectorAll("[data-pol-cap]").forEach((el) => {
    const i = Number(el.dataset.polCap);
    if (config.polaroids[i]) config.polaroids[i].caption = el.value.trim();
  });
  document.querySelectorAll("[data-pol-note]").forEach((el) => {
    const i = Number(el.dataset.polNote);
    if (config.polaroids[i]) config.polaroids[i].backNote = el.value.trim();
  });

  document.querySelectorAll("[data-scr-title]").forEach((el) => {
    const i = Number(el.dataset.scrTitle);
    if (config.scratchCards && config.scratchCards[i]) config.scratchCards[i].title = el.value.trim();
  });
  document.querySelectorAll("[data-scr-desc]").forEach((el) => {
    const i = Number(el.dataset.scrDesc);
    if (config.scratchCards && config.scratchCards[i]) config.scratchCards[i].desc = el.value.trim();
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
