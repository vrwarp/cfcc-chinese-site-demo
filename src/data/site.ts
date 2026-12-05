export interface NavChild {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const SITE = {
  name: '中華歸主海沃教會',
  englishName: 'Chinese For Christ Church of Hayward',
  tagline: '這裡是一個屬於神的家 — 愛耶穌、像耶穌、傳耶穌。',
  description:
    '中華歸主海沃教會（Chinese For Christ Church of Hayward）始於 1980 年，位於美國加州東灣海沃（157 Smalley Ave, Hayward, CA），提供中文主日聚會、講道錄音、牧師靈修與各年齡層小組團契。',
  annualYear: '2026',
  annualTheme: '投身使命的門徒',
  email: 'haywardchurch@yahoo.com',
  phone: '(510) 581-1630',
  phoneHref: 'tel:+15105811630',
  address: {
    street: '157 Smalley Ave',
    cityStateZip: 'Hayward, CA 94541',
    full: '157 Smalley Ave, Hayward, CA 94541',
    mapsUrl: 'https://maps.google.com/?q=157+Smalley+Ave,+Hayward,+CA+94541',
  },
  hours: '週二至週五 9:00 AM – 5:00 PM',
  worship: {
    prayerTime: '每週日 9:00 AM – 10:00 AM',
    prayerLocation: '敬拜中心 201 室',
    classesTime: '每週日 10:00 AM – 11:00 AM',
    serviceTime: '每週日 11:15 AM – 12:30 PM',
    serviceNote: '約 75 分鐘（詩歌與信息分享，無需準備）· 9:30 AM–12:30 PM 同步提供嬰幼看顧與兒童課程',
  },
  social: {
    youtubeLive: 'https://www.youtube.com/@CFCCHayard/streams',
    youtubeArchive: 'https://www.youtube.com/@HaywardChineseChurch/playlists',
    facebook: 'https://www.facebook.com/cfcchayward',
    instagram: 'https://www.instagram.com/cfcchayward/',
    englishSite: 'https://chineseforchristchurch.org/',
    pastorChiuMemorial: 'https://chineseforchristchurch.org/pastorchiu/',
    potluck: 'https://chineseforchristchurch.org/potluck/',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: '關於我們',
    href: '/about/our-story',
    children: [
      { label: '新朋友指南', href: '/about/new-here', description: '第一次來？了解聚會流程、服裝與兒童照護' },
      { label: '教會歷史', href: '/about/our-story', description: '始於 1980 年，紮根東灣的信仰足跡' },
      { label: '使命異象及核心價值', href: '/about/mission-and-values', description: '愛耶穌、像耶穌、傳耶穌' },
      { label: '信仰宣言', href: '/about/faith', description: '我們所信靠的聖經真理基石' },
      { label: '教牧同工', href: '/about/pastoral-staff', description: '認識服事教會的牧者與傳道團隊' },
      { label: '停車指引', href: '/about/location-parking', description: '免費停車場位置與交通路線' },
      { label: '福音事工', href: '/about/gospel-ministries', description: '東灣社區關懷與普世宣教' },
      { label: '社群資訊平台', href: '/about/social-media', description: 'YouTube、Facebook 與 Instagram 官方頻道' },
      { label: '聘募公告', href: '/about/hiring', description: '教會事工與同工招募資訊' },
    ],
  },
  {
    label: '教會活動',
    href: '/events',
  },
  {
    label: '敬拜講道',
    href: '/sunday-service',
    children: [
      { label: '主日崇拜', href: '/sunday-service', description: '每週日 11:15 AM 中文主日聚會、10:00 AM 成長課程與 9:00 AM 晨禱' },
      { label: '講道錄音（1980–2026）', href: '/sermons', description: '完整收錄 46 年主日講道錄音、錄影與講義' },
    ],
  },
  {
    label: '小組團契',
    href: '/ministries/adults',
    children: [
      { label: '家庭與成人團契', href: '/ministries/adults', description: '青壯年家庭、婦女與長青查經小組' },
      { label: '兒童事工', href: '/ministries/kids', description: '0–5 歲幼兒照護、小學主日學與暑期 VBS' },
      { label: '青少年事工', href: '/ministries/teens', description: '國高中青少年團契與生命造就' },
      { label: '大學生 / 職青團契', href: '/ministries/young-adults', description: '週五晚間陪伴灣區青年與留學生' },
      { label: '海沃詩班', href: '/ministries/choir', description: '主日與節期聖樂敬拜事奉' },
    ],
  },
  {
    label: '海沃園地',
    href: '/garden',
    children: [
      { label: '海沃園地總覽', href: '/garden', description: '牧師靈修、文集與教會見證專欄' },
      { label: '葉耿齊牧師靈修默想', href: '/garden?cat=rev-yeh-devotion', description: '每日經文默想與《更像基督的思想》系列' },
      { label: '焦源濂牧師文集', href: '/garden?cat=rev-chiu', description: '焦牧師 43 篇珍貴屬靈文字典藏' },
      { label: '緬懷焦牧師（專頁）', href: SITE.social.pastorChiuMemorial, description: '前往焦源濂牧師紀念網站', external: true },
      { label: '一家一菜（專頁）', href: SITE.social.potluck, description: '教會愛筵食譜與溫馨分享', external: true },
    ],
  },
  {
    label: '聯絡我們',
    href: '/contact',
  },
];
