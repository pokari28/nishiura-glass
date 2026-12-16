export const shop = {
  name: "西村ガラス",
  kana: "にしむらがらす",
  area: "秋田県大館市",
  tagline: "ガラス・サッシ・玄関・網戸のことなら",
  phone: "0186-42-2183",
  tel: "tel:0186-42-2183",
  hours: "8:00〜17:00",
  closed: "日曜定休",
  postal: "〒017-0827",
  address: "秋田県大館市字谷地町15-3",
  station: "東大館駅から徒歩圏",
  lat: 40.268536,
  lng: 140.56211,
  years: "創業40年以上",
} as const;

export type Service = {
  slug: string;
  title: string;
  trouble: string;
  lead: string;
  image: string;
  imageAlt: string;
  summary: string;
  when: string[];
  includes: string[];
  note: string;
  more?: { src: string; alt: string }[];
};

export const services: Service[] = [
  {
    slug: "glass",
    title: "ガラス交換",
    trouble: "ガラスが割れた",
    lead: "割れたガラスの交換に、すぐ対応します。1枚からご相談ください。",
    image: "/images/hero/01-glass.jpg",
    imageAlt: "窓ガラスをはめている作業のイメージ",
    summary: "飛散した破片の始末から、新しいガラスの入れ替えまで自社で行います。",
    when: [
      "ボールや強風で窓ガラスが割れた",
      "ヒビが入ったまま使っている",
      "型板ガラスや網入りガラスを同じ種類で入れたい",
    ],
    includes: [
      "透明ガラス・型板ガラス・網入りガラスの交換",
      "割れた箇所の確認と、まわりのサッシの点検",
      "飛散防止フィルムのご相談",
    ],
    note: "割れ方やサイズで内容が変わります。写真があると、お電話での見当がつきやすくなります。",
  },
  {
    slug: "screen",
    title: "網戸の張替え",
    trouble: "網戸が破れた",
    lead: "破れた網戸も、きれいに張り替えます。虫の出入りが気になる季節の前がおすすめです。",
    image: "/images/hero/04-screen.jpg",
    imageAlt: "網戸を確認している作業のイメージ",
    summary: "網の張り替えのほか、枠のガタつきや外れもあわせて見ます。",
    when: ["網が破れて虫が入る", "ペットや子どもの引っかかりで穴が開いた", "網戸がレールから外れる"],
    includes: ["網の張替え", "枠のゆがみ・外れの調整", "張替えでは収まらない場合の網戸交換"],
    note: "網の色や細かさは、今お使いのものと見比べてご提案します。",
  },
  {
    slug: "adjust",
    title: "開閉調整・戸車交換",
    trouble: "窓や玄関が開けにくい",
    lead: "重くなった窓や玄関を、開閉調整と戸車交換でスムーズにします。",
    image: "/images/work/roller.jpg",
    imageAlt: "戸車を新しいものに替えている作業のイメージ",
    summary: "建て付けのずれは、ガラスを替える前に直せることもあります。",
    when: ["引き戸が途中で止まる", "閉めると隙間が残る", "戸車が割れたり音がしたりする"],
    includes: ["建て付けの調整", "戸車の交換", "レールの清掃と当たりの確認"],
    note: "鍵がかかりにくい、調子が悪いといった玄関まわりもこのページでご相談ください。",
    more: [
      {
        src: "/images/work/adjust.jpg",
        alt: "引き違い窓の下を調整している作業のイメージ",
      },
    ],
  },
  {
    slug: "pair",
    title: "ペアガラス交換",
    trouble: "寒い・結露・すきま風",
    lead: "曇りや結露が気になる窓は、ペアガラスへの交換ですっきりすることがあります。",
    image: "/images/work/pair.jpg",
    imageAlt: "青空が映る、明るいペアガラスの窓",
    summary: "冬の大館では、窓の冷えと結露の相談が多くなります。",
    when: ["朝になると窓がびっしょり濡れる", "サッシのすきま風が気になる", "今の単板ガラスを二重ガラスにしたい"],
    includes: ["ペアガラスへの入れ替え", "今のサッシに入るかの確認", "入らない場合のサッシ交換のご提案"],
    note: "サッシごと替えた方がよい場合は、無理にガラスだけ替えずにお伝えします。",
  },
  {
    slug: "sash",
    title: "サッシ交換",
    trouble: "サッシが古くなった",
    lead: "古くなった窓を新しいサッシに交換します。開閉の軽さと、断熱のしやすさが変わります。",
    image: "/images/hero/05-spring.jpg",
    imageAlt: "青空の下の新しいサッシ",
    summary: "ガラスだけでは追いつかない、枠ごと傷んだ窓向けの工事です。",
    when: ["枠が腐ったり、レールが削れたりしている", "何度調整しても閉まりきらない", "窓まわりのリフォームをまとめてしたい"],
    includes: ["住宅用サッシの交換", "開閉の確認", "まわりの納まりの点検"],
    note: "外壁や内装をどこまで触るかは、現地を見てからご説明します。",
  },
  {
    slug: "entrance",
    title: "玄関ドア・風除室",
    trouble: "玄関を整えたい",
    lead: "玄関ドアの交換と、雪や風から玄関を守る風除室の取付けを承ります。",
    image: "/images/hero/06-entrance.jpg",
    imageAlt: "晴れた日の風除室",
    summary: "見た目だけでなく、隙間風や雪の吹き込みもまとめて相談できます。",
    when: ["玄関ドアの鍵や建て付けが悪い", "冬に玄関が冷える", "風除室を新しくしたい、直したい"],
    includes: ["玄関ドアの交換", "風除室の設置・補修", "ドアガラスや枠の点検"],
    note: "大館の冬を想定して、風と雪の入り方を見ながら形をご提案します。",
  },
  {
    slug: "other",
    title: "その他のガラス・建具",
    trouble: "どれに当たるか分からない",
    lead: "和紙ガラス、面格子、浴室ドア、飛散防止フィルムなど、窓まわりの細かなご相談もどうぞ。",
    image: "/images/work/lattice.jpg",
    imageAlt: "面格子と型板ガラスの窓",
    summary: "小さな修理も歓迎です。迷ったら、症状をそのままお電話ください。",
    when: [
      "和紙ガラスがゆがんできた、ヒビが入った",
      "面格子を付けたい、取り替える",
      "浴室ドアを交換・調整したい",
      "ガラスの飛散防止フィルムを考えている",
    ],
    includes: ["上記の加工・交換・調整", "内容が分からないときの切り分け", "必要な場合は専門の手配が要ることの説明"],
    note: "お見積りは無料です。作業に入る前に内容と金額をお伝えします。",
  },
];

export const reasons = [
  {
    title: "地域密着",
    body: "大館市を中心に、地元の窓と玄関を長く見ています。",
  },
  {
    title: "自社の職人",
    body: "下請けに出さず、最後まで責任を持って伺います。",
  },
  {
    title: "迅速な対応",
    body: "急な割れは、状況によって最短で当日伺えることがあります。",
  },
  {
    title: "明朗な見積り",
    body: "作業の前に金額をお伝えします。あとから増える心配を減らせます。",
  },
  {
    title: "施工後の対応",
    body: "不具合があれば、責任を持って確認します。",
  },
] as const;

export const steps = [
  { n: "01", title: "お問い合わせ", body: "お電話で、症状とご住所を教えてください。" },
  { n: "02", title: "現地確認・お見積り", body: "状況を見て、無料でお見積りします。" },
  { n: "03", title: "ご提案", body: "直し方と作業日を、一緒に決めます。" },
  { n: "04", title: "作業", body: "職人が丁寧に施工します。" },
  { n: "05", title: "完了・お支払い", body: "仕上がりをご確認いただいてから、お支払いです。" },
] as const;

export const slides = [
  {
    src: "/images/hero/05-spring.jpg",
    alt: "青空と新緑が映る、明るい掃き出し窓",
    kicker: "澄んだ窓",
    title: "光の入る窓に、整えます。",
    body: "ガラス1枚から、サッシまわりまで。大館のガラス屋です。",
  },
  {
    src: "/images/hero/06-entrance.jpg",
    alt: "晴れた日の明るい風除室",
    kicker: "玄関まわり",
    title: "風をやわらげて、明るいまま。",
    body: "玄関ドアの交換と、風除室の取付けもご相談ください。",
  },
  {
    src: "/images/hero/01-glass.jpg",
    alt: "窓ガラスを調整している作業のイメージ",
    kicker: "地域のガラス屋",
    title: "割れた一枚も、すぐに。",
    body: "創業40年以上。自社の職人が、お見積り無料で伺います。",
  },
  {
    src: "/images/hero/04-screen.jpg",
    alt: "網戸を手にしている作業のイメージ",
    kicker: "網戸",
    title: "破れた網戸も、きれいに張り替え。",
    body: "小さな修理も歓迎です。まずはお電話ください。",
  },
] as const;

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  group: "写真" | "サービス" | "ご案内";
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/shop/crack.jpg",
    alt: "ひびの入った窓ガラス",
    caption: "割れたガラス",
    group: "写真",
  },
  {
    src: "/images/shop/screen.jpg",
    alt: "網が破れた網戸",
    caption: "破れた網戸",
    group: "写真",
  },
  {
    src: "/images/shop/condensation.jpg",
    alt: "結露した窓",
    caption: "結露した窓",
    group: "写真",
  },
  {
    src: "/images/shop/sash.jpg",
    alt: "古くなったサッシ",
    caption: "古くなったサッシ",
    group: "写真",
  },
  {
    src: "/images/shop/door.jpg",
    alt: "ガラス入りの玄関ドア",
    caption: "玄関ドア",
    group: "写真",
  },
  {
    src: "/images/work/roller.jpg",
    alt: "戸車を交換している手元",
    caption: "戸車の交換",
    group: "写真",
  },
  {
    src: "/images/work/adjust.jpg",
    alt: "引き違い窓の開閉を調整している作業",
    caption: "開閉調整の作業イメージ",
    group: "写真",
  },
  {
    src: "/images/work/pair.jpg",
    alt: "青空が映るペアガラス",
    caption: "ペアガラスの窓",
    group: "写真",
  },
  {
    src: "/images/work/lattice.jpg",
    alt: "面格子と型板ガラス",
    caption: "面格子と型板ガラス",
    group: "写真",
  },
  {
    src: "/images/hero/05-spring.jpg",
    alt: "青空と新緑が映る窓",
    caption: "明るい掃き出し窓",
    group: "写真",
  },
  {
    src: "/images/hero/06-entrance.jpg",
    alt: "晴れた日の風除室",
    caption: "明るい風除室",
    group: "写真",
  },
  {
    src: "/images/hero/02-window.jpg",
    alt: "雪景色のサッシ",
    caption: "冬のサッシまわり",
    group: "写真",
  },
  {
    src: "/images/hero/03-vestibule.jpg",
    alt: "風除室",
    caption: "風除室の設置イメージ",
    group: "写真",
  },
  {
    src: "/images/hero/04-screen.jpg",
    alt: "網戸",
    caption: "網戸の張替えイメージ",
    group: "写真",
  },
  {
    src: "/images/cards/glass.jpg",
    alt: "ガラス交換の案内",
    caption: "ガラス交換",
    group: "サービス",
  },
  {
    src: "/images/cards/screen.jpg",
    alt: "網戸の張替えの案内",
    caption: "網戸の張替え",
    group: "サービス",
  },
  {
    src: "/images/cards/pair.jpg",
    alt: "ペアガラスの案内",
    caption: "ペアガラス交換",
    group: "サービス",
  },
  {
    src: "/images/cards/sash.jpg",
    alt: "サッシ交換の案内",
    caption: "サッシ交換",
    group: "サービス",
  },
  {
    src: "/images/cards/vestibule.jpg",
    alt: "風除室の案内",
    caption: "風除室の設置",
    group: "サービス",
  },
  {
    src: "/images/archive/cases-b.jpg",
    alt: "ガラス・サッシ・ペアガラスの前後比較",
    caption: "ガラス交換・サッシ交換・ペアガラスのイメージ",
    group: "サービス",
  },
  {
    src: "/images/archive/cases-a.jpg",
    alt: "網戸・玄関ドア・風除室の前後比較",
    caption: "網戸・玄関ドア・風除室のイメージ",
    group: "サービス",
  },
  {
    src: "/images/archive/troubles.jpg",
    alt: "お困りごと六つの案内",
    caption: "よくあるお困りごと",
    group: "ご案内",
  },
  {
    src: "/images/archive/lead.jpg",
    alt: "ガラス1枚からリフォームまでの案内",
    caption: "ガラス1枚からサッシまわりまで",
    group: "ご案内",
  },
  {
    src: "/images/archive/flow.jpg",
    alt: "依頼の流れと安心できる理由",
    caption: "ご依頼の流れ",
    group: "ご案内",
  },
  {
    src: "/images/archive/other.jpg",
    alt: "その他の対応例",
    caption: "その他の対応例",
    group: "ご案内",
  },
  {
    src: "/images/cards/poster.jpg",
    alt: "窓や玄関で困っていませんか、という案内",
    caption: "トップ用の案内絵",
    group: "ご案内",
  },
  {
    src: "/images/archive/banner-header.jpg",
    alt: "西村ガラスの電話番号と受付時間",
    caption: "店舗バナー（受付 8:00〜17:00・日曜定休）",
    group: "ご案内",
  },
];

export function getService(slug: string) {
  return services.find((item) => item.slug === slug);
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.address} 西村ガラス`)}`;

export const mapEmbed = `https://www.openstreetmap.org/export/embed.html?bbox=140.552%2C40.261%2C140.572%2C40.276&layer=mapnik&marker=${shop.lat}%2C${shop.lng}`;
