/*
  KAKUU — 作品データ（ここだけ書き足せば一覧と詳しい画面に出る）
  足し方は KAKUU/brand/site_tools/README_site.md を見る。新しい作品は配列のいちばん上に足す（上から順に表示）。
  文章は en（英語）と ja（日本語）の両方を書く。links の URL は空欄 "" なら表示しない。
  films：音のない動画は sound: false。CC BY の音を使った動画は credit: "Sound: <作者名> (Freesound, CC BY 4.0)" を書く（動画の下に小さく出る）。
*/
window.KAKUU_WORKS = [
  {
    id: "valterno",
    title: "VALTÈRNO",
    date: "2026-12-05",
    type: { en: "Espresso machine — series", ja: "エスプレッソマシン — シリーズ" },
    headline: { en: "357 parts, assembled in order. Then one shot, 28 seconds.", ja: "357 個の部品を順番どおりに。そして 1 杯、28 秒。" },
    text: {
      en: "A two-group espresso machine. Part 1 builds it from the feet and the boiler to every pipe, wire and screw — 357 parts in the order a real one would be assembled. Part 2 pulls one shot: 18 g of coffee, a 28-second extraction, seen from under a bottomless portafilter. A four-part series.",
      ja: "架空ブランドの 2 連エスプレッソマシン。Part 1 は、脚とボイラーから配管、配線、ネジ 1 本まで、357 個の部品を本物と同じ順番で組み立てます。Part 2 は 1 杯淹れます。18g の粉、28 秒の抽出を、底のないポルタフィルターの下から。全 4 回のシリーズ。"
    },
    facts: [
      { k: { en: "Series", ja: "シリーズ" }, v: { en: "Part 1–2 of 4", ja: "全 4 回のうち 1・2 本目" } },
      { k: { en: "Parts", ja: "部品" }, v: { en: "357", ja: "357 個" } },
      { k: { en: "Tools", ja: "ツール" }, v: { en: "Blender, Cycles", ja: "Blender、Cycles" } }
    ],
    card: { src: "media/valterno/card.webp", w: 1080, h: 1350, alt: { en: "VALTÈRNO espresso machine on white", ja: "白背景の VALTÈRNO エスプレッソマシン" } },
    films: [
      { src: "media/valterno/film_part1.mp4", poster: "media/valterno/film_part1.webp", label: { en: "Part 1 — Assembly", ja: "Part 1 — 組み立て" } },
      { src: "media/valterno/film_part2.mp4", poster: "media/valterno/film_part2.webp", label: { en: "Part 2 — Extraction", ja: "Part 2 — 抽出" }, credit: "Sound: dhi67540, dsmolenaers (Freesound, CC BY 4.0)" }
    ],
    images: [
      { src: "media/valterno/01.webp", w: 1800, h: 1081, alt: { en: "The two-group machine on a white background", ja: "白背景の 2 連エスプレッソマシン" } },
      { src: "media/valterno/02.webp", w: 1012, h: 1800, alt: { en: "Group heads and portafilters in a café", ja: "カフェに置いたマシンの抽出口" } },
      { src: "media/valterno/03.webp", w: 1012, h: 1800, alt: { en: "Espresso streaming from a bottomless portafilter", ja: "底のないポルタフィルターから流れるエスプレッソ" } },
      { src: "media/valterno/04.webp", w: 1012, h: 1800, alt: { en: "Espresso filling a white cup", ja: "白いカップに溜まっていくエスプレッソ" } }
    ],
    links: {
      instagram: "", tiktok: "", youtube: "", x: "", threads: "",
      blenderartists: "https://blenderartists.org/t/valterno-espresso-machine-part-1-2/1659633",
      artstation: ""
    }
  },
  {
    id: "halvenne",
    title: "HALVENNE",
    date: "2026-11-27",
    type: { en: "Skeleton watch", ja: "スケルトン腕時計" },
    headline: { en: "265 parts, from the bench.", ja: "265 個の部品を、作業台から。" },
    text: {
      en: "A mechanical skeleton watch. The case, every bracelet link and the visible movement are separate parts — 265 of them, laid out on the bench and assembled. Shown with a white-background product shot, the dial and an exploded view.",
      ja: "架空ブランドの機械式スケルトン腕時計。ケース、ブレスレットのコマ、見えている中の機械まで、265 個の部品を別々に作り、作業台に並べたところから組み上げました。白背景の商品写真、文字盤の寄り、分解図も。"
    },
    facts: [
      { k: { en: "Parts", ja: "部品" }, v: { en: "265", ja: "265 個" } },
      { k: { en: "Stills", ja: "静止画" }, v: { en: "White, dial, exploded view", ja: "白背景、文字盤、分解図" } },
      { k: { en: "Tools", ja: "ツール" }, v: { en: "Blender, Cycles", ja: "Blender、Cycles" } }
    ],
    award: { en: "Featured on BlenderNation — Best of Blender Artists 2026-49", ja: "BlenderNation「Best of Blender Artists 2026-49」に選出", url: "https://www.blendernation.com/2026/12/05/best-of-blender-artists-2026-49/" },
    card: { src: "media/halvenne/card.webp", w: 1080, h: 1350, alt: { en: "HALVENNE skeleton watch on white", ja: "白背景の HALVENNE スケルトン腕時計" } },
    films: [
      { src: "media/halvenne/film.mp4", poster: "media/halvenne/film.webp", label: { en: "Assembly", ja: "組み立て" } }
    ],
    images: [
      { src: "media/halvenne/01.webp", w: 1800, h: 1081, alt: { en: "The watch on a white background", ja: "白背景の HALVENNE" } },
      { src: "media/halvenne/02.webp", w: 1080, h: 1440, alt: { en: "The watch at an angle on black", ja: "黒の上で斜めから見た時計" } },
      { src: "media/halvenne/03.webp", w: 1080, h: 1440, alt: { en: "Close-up of the open-worked dial", ja: "透かしの文字盤の寄り" } },
      { src: "media/halvenne/04.webp", w: 1080, h: 1440, alt: { en: "Exploded view of the case and movement", ja: "ケースと機械の分解図" } }
    ],
    links: { instagram: "", tiktok: "", youtube: "", x: "", threads: "", blenderartists: "", artstation: "" }
  },
  {
    id: "orvelle",
    title: "ORVÉLLE",
    date: "2026-11-27",
    type: { en: "Perfume bottle", ja: "香水瓶" },
    headline: { en: "Built part by part, then cut in half.", ja: "組み上げて、レーザーで真っ二つに。" },
    text: {
      en: "A perfume bottle, built part by part and then cut in half by a laser. The challenge was the thick glass and the amber liquid: clean edges and a readable label on pure white, without blown-out highlights.",
      ja: "架空ブランドの香水瓶。部品をひとつずつ組み上げて、レーザーで真っ二つに。厚いガラスと琥珀色の液体を、真っ白な背景の上でも、ふちがくっきり、ラベルが読めて、光が白く飛ばないように仕上げました。"
    },
    facts: [
      { k: { en: "Focus", ja: "見どころ" }, v: { en: "Thick glass, liquid", ja: "厚いガラス、液体" } },
      { k: { en: "Tools", ja: "ツール" }, v: { en: "Blender, Cycles", ja: "Blender、Cycles" } }
    ],
    card: { src: "media/orvelle/card.webp", w: 1080, h: 1350, alt: { en: "ORVÉLLE perfume bottle on white", ja: "白背景の ORVÉLLE 香水瓶" } },
    films: [
      { src: "media/orvelle/film.mp4", poster: "media/orvelle/film.webp", label: { en: "Assembly and cut", ja: "組み立てと切断" } }
    ],
    images: [
      { src: "media/orvelle/01.webp", w: 1800, h: 1081, alt: { en: "The bottle on a white background", ja: "白背景の ORVÉLLE" } },
      { src: "media/orvelle/02.webp", w: 1012, h: 1800, alt: { en: "The bottle as the laser cuts through it", ja: "レーザーで切れる瞬間の瓶" } }
    ],
    links: { instagram: "", tiktok: "", youtube: "", x: "", threads: "", blenderartists: "", artstation: "" }
  },
  {
    id: "mothveil",
    title: "MOTHVEIL",
    date: "2026-11-25",
    type: { en: "Platform boots", ja: "厚底ブーツ" },
    headline: { en: "Suede, patent, chain and charms.", ja: "スエード、エナメル、チェーン、チャーム。" },
    text: {
      en: "Platform boots in suede and patent leather, with laces, a studded strap and a chain with star and moon charms — every part made one by one. Shown as a white-background shop shot, a studio shot and a close-up.",
      ja: "架空ブランドの厚底ブーツ。スエード、エナメル、靴ひも、スタッズのベルト、星と月のチャーム付きのチェーンまで、部品をひとつずつ作りました。通販サイト風の白背景、全体、チェーンとベルトのアップ。"
    },
    facts: [
      { k: { en: "Materials", ja: "素材" }, v: { en: "Suede, patent, metal", ja: "スエード、エナメル、金属" } },
      { k: { en: "Tools", ja: "ツール" }, v: { en: "Blender, Cycles", ja: "Blender、Cycles" } }
    ],
    card: { src: "media/mothveil/card.webp", w: 1080, h: 1350, alt: { en: "MOTHVEIL platform boot on white", ja: "白背景の MOTHVEIL 厚底ブーツ" } },
    films: [
      { src: "media/mothveil/film.mp4", poster: "media/mothveil/film.webp", label: { en: "Reel", ja: "動画" }, sound: false }
    ],
    images: [
      { src: "media/mothveil/01.webp", w: 1080, h: 1350, alt: { en: "The boot on a white background", ja: "白背景の MOTHVEIL" } },
      { src: "media/mothveil/02.webp", w: 1440, h: 1800, alt: { en: "The boot in violet studio light", ja: "紫のスタジオ光の中のブーツ" } },
      { src: "media/mothveil/03.webp", w: 1440, h: 1800, alt: { en: "Close-up of the strap, chain and charms", ja: "ベルトとチェーン、チャームのアップ" } }
    ],
    links: { instagram: "", tiktok: "", youtube: "", x: "", threads: "", blenderartists: "", artstation: "" }
  }
];
