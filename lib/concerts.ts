export interface Concert {
  isoDate: string;
  image: string; // チラシ画像（596×842）
  hidden?: boolean;
  date: string;
  title: string;
  venue: string;
  map: string;
  time: string;
  ticket: string;
  program: string;
  pianist: string;
  pdf: string;
}

export const concerts: Concert[] = [
  {
    isoDate: '2026-10-11',
    image: '/images/blog/名古屋-愛知-チェロリサイタル-HITOMIホール-2026-10.jpg',
    hidden: true, // 終演したので非表示（情報は残す）
    date: '2026年10月11日（日）',
    title: '坂上諒 チェロリサイタル',
    venue: 'HITOMIホール（名古屋）',
    map: 'HITOMIホール 名古屋市中区葵三丁目21番19号 メニコンANNEX 5F',
    time: '開演 14:15（開場 13:45）',
    ticket: '全自由席 3,000円',
    program: 'バッハ：無伴奏チェロ組曲、他',
    pianist: 'ピアノ：佐々木杏子',
    pdf: '/files/blog/recital-2026-10.pdf',
  },
  {
    isoDate: '2027-02-13',
    image: '/images/blog/名古屋-愛知-チェロリサイタル-フィオリーレ-2027-02.jpg',
    date: '2027年2月13日（土）',
    title: '坂上諒 チェロリサイタル',
    venue: 'スタジオ・フィオリーレ（名古屋）',
    map: 'スタジオ・フィオリーレ 名古屋市中村区鳥居西通1-51 アンジュパティオ中村公園801号',
    time: '開演 14:15（開場 13:45）',
    ticket: '全自由席 3,000円',
    program: 'ブルッフ：コル・ニドライ、ヴィラ＝ロボス：黒鳥の歌、ピアソラ：ル・グラン・タンゴ、ベートーヴェン：魔笛の主題による7つの変奏曲、ベートーヴェン：チェロソナタ第3番 イ長調、他',
    pianist: 'ピアノ：佐々木杏子',
    pdf: '/files/blog/recital-2027-02.pdf',
  },
  {
    isoDate: '2027-05-29',
    image: '/images/blog/名古屋-愛知-ピアノトリオ-HalleRunde-2027-05.jpg',
    hidden: false, // 非表示にするときは true にする
    date: '2027年5月29日（土）',
    title: '長谷部りさ・坂上諒・高見真智人 ピアノトリオコンサート',
    venue: 'Halle Runde（名古屋）',
    map: 'Halle Runde 名古屋市昭和区桜山町1丁目21番',
    time: '開演 14:30（開場 14:00）',
    ticket: '全自由席 4,000円',
    program: 'ベートーヴェン：ピアノ三重奏曲 第7番 変ロ長調 Op.97「大公」、ラヴェル：ピアノ三重奏曲 イ短調',
    pianist: 'ヴァイオリン：長谷部りさ、ピアノ：高見真智人',
    pdf: '/files/blog/trio-2027-05.pdf',
  },
  {
    isoDate: '2027-10-10',
    image: '/images/blog/名古屋-愛知-デュオリサイタル-HITOMIホール-2027-10.jpg',
    hidden: false, // 非表示にするときは true にする
    date: '2027年10月10日（日）',
    title: '坂上諒・水野貴文 デュオリサイタル',
    venue: 'HITOMIホール（名古屋）',
    map: 'HITOMIホール 名古屋市中区葵三丁目21番19号 メニコンANNEX 5F',
    time: '開演 14:00（開場 13:30）',
    ticket: '全自由席 3,000円',
    program: 'シューマン：幻想小曲集、シューベルト：アルペッジョーネ・ソナタ、プロコフィエフ：チェロソナタ ハ長調',
    pianist: 'ピアノ：水野貴文',
    pdf: '/files/blog/duo-2027-10.pdf',
  },
];

// 公演日の夜（日本時間）を過ぎたら自動で外れる
export function getUpcoming(now = new Date()): Concert[] {
  return concerts
    .filter((c) => !c.hidden && new Date(`${c.isoDate}T23:59:59+09:00`) >= now)
    .sort((a, b) => (a.isoDate < b.isoDate ? -1 : 1));
}

export function dateParts(isoDate: string) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const w = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return { y, md: `${m}.${d}`, w };
}
