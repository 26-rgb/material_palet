// TECTURE建材データ — 色分類別100点
// 画像: asset.tecture.jp (TECTUREより)

const MATERIALS = [

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ホワイト / White
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 1,
    name: "T番タイル ホワイト 100角",
    maker: "toolbox",
    category: "タイル",
    color: "ホワイト",
    colorHex: "#F5F5F5",
    image: "https://asset.tecture.jp/uploads/upload_image/image/457782/2f493e59-e814-4869-9489-5decf9712ac0.jpeg?width=400",
    url: "https://www.tecture.jp/product_variations/181259",
    material: "磁器",
    use: "屋内（壁・床）",
    size: "97×97mm"
  },
  {
    id: 2,
    name: "スリーディーウォール デューン ホワイト",
    maker: "アドヴァングループ",
    category: "タイル",
    color: "ホワイト",
    colorHex: "#EFEFEF",
    image: "https://asset.tecture.jp/uploads/upload_image/image/355709/07f1341b-0b9a-4729-aa1b-6215bf84b33b.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/104853",
    material: "陶器",
    use: "屋内（壁）",
    size: "397×795mm"
  },
  {
    id: 3,
    name: "アンティークレンガ WHITE",
    maker: "–",
    category: "レンガ",
    color: "ホワイト",
    colorHex: "#E8E3DA",
    image: "https://asset.tecture.jp/uploads/upload_image/image/394552/ebc6b8c4-c7c1-4e72-a0f3-3218cde7dd7a.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/138955",
    material: "焼物",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 4,
    name: "Quartz/クオーツ (ライトグレー)",
    maker: "平田タイル",
    category: "タイル",
    color: "ホワイト",
    colorHex: "#DDDBD6",
    image: "https://asset.tecture.jp/uploads/upload_image/image/333720/8c1349ff-4985-4dca-9efc-9523b1e988a9.png?width=400",
    url: "https://www.tecture.jp/product_variations/91909",
    material: "磁器",
    use: "屋内・屋外（壁・床）",
    size: "598×598mm"
  },
  {
    id: 5,
    name: "土間タイル 白目地 ホワイト",
    maker: "toolbox",
    category: "タイル",
    color: "ホワイト",
    colorHex: "#F0EDE8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/457783/9cba45a1-f0b5-4ee4-8b14-94b5e5a33e1a.jpeg?width=400",
    url: "https://www.tecture.jp/product_variations/160479",
    material: "磁器",
    use: "屋外（床）",
    size: "298×298mm"
  },
  {
    id: 6,
    name: "Keidas/ケイダス ホワイト大理石",
    maker: "平田タイル",
    category: "タイル",
    color: "ホワイト",
    colorHex: "#EDE9E2",
    image: "https://asset.tecture.jp/uploads/upload_image/image/523430/f32e186b-737a-429d-b30f-d85a668f0eb3.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/205876",
    material: "大理石",
    use: "屋内（壁）",
    size: "312×331mm"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // グレー / Gray
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 7,
    name: "土間タイル 外床用 グレー",
    maker: "toolbox",
    category: "タイル",
    color: "グレー",
    colorHex: "#9E9E9E",
    image: "https://asset.tecture.jp/uploads/upload_image/image/428027/101f8add-5859-487b-8fe1-5256baed182d.jpeg?width=400",
    url: "https://www.tecture.jp/product_variations/160478",
    material: "磁器",
    use: "屋外（床）",
    size: "298×298mm"
  },
  {
    id: 8,
    name: "モルタルシゴキ仕上げ プレーン",
    maker: "–",
    category: "左官・塗装",
    color: "グレー",
    colorHex: "#AEAEAE",
    image: "https://asset.tecture.jp/uploads/upload_image/image/138052/4c89e826-cb95-4cff-acff-b4b978e09bd6.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/50163",
    material: "モルタル",
    use: "屋内（壁・床）",
    size: "–"
  },
  {
    id: 9,
    name: "Quartz/クオーツ ミディアムグレー",
    maker: "平田タイル",
    category: "タイル",
    color: "グレー",
    colorHex: "#8A8A8A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/525410/7ae01454-5b8f-488c-bda0-ca1abddb0ef8.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/91909",
    material: "磁器",
    use: "屋内・屋外（壁・床）",
    size: "598×598mm"
  },
  {
    id: 10,
    name: "床タイル グレー",
    maker: "–",
    category: "タイル",
    color: "グレー",
    colorHex: "#B2B2B2",
    image: "https://asset.tecture.jp/uploads/upload_image/image/176503/8b6e0c20-a70f-4af1-bb47-18b6a6c8e91b.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/65006",
    material: "磁器",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 11,
    name: "壁材タイル シルバーグレー",
    maker: "–",
    category: "タイル",
    color: "グレー",
    colorHex: "#C0C4C8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/6793/fe8c5e66-13b2-4b5a-8bb8-a27ec5b7efbf.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/3534",
    material: "磁器",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 12,
    name: "コンクリートブロック グレー",
    maker: "–",
    category: "コンクリート",
    color: "グレー",
    colorHex: "#787878",
    image: "https://asset.tecture.jp/uploads/upload_image/image/138054/90bbba8b-a5f0-481f-a9cb-cc9d03e0d55a.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/50164",
    material: "コンクリート",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 13,
    name: "フローリング シナ合板",
    maker: "–",
    category: "フローリング",
    color: "グレー",
    colorHex: "#C8C0B4",
    image: "https://asset.tecture.jp/uploads/upload_image/image/14183/d3f53c18-2a6c-40c7-aa51-60e3d2a3c0e7.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/4581",
    material: "合板",
    use: "屋内（床）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ブラック / Black
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 14,
    name: "クルードフローリング ピエトラブラック 1P",
    maker: "–",
    category: "フローリング",
    color: "ブラック",
    colorHex: "#2B2B2B",
    image: "https://asset.tecture.jp/uploads/upload_image/image/414001/6c36f3f5-c3c9-4a2b-a5a4-8c1dd36a6cf8.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/149183",
    material: "複合フローリング",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 15,
    name: "タイル パターン貼り ブラック",
    maker: "–",
    category: "タイル",
    color: "ブラック",
    colorHex: "#1C1C1C",
    image: "https://asset.tecture.jp/uploads/upload_image/image/105555/0e8a13f0-1acf-4e76-bd19-1acad1bf86b2.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/40068",
    material: "磁器",
    use: "屋内（床・壁）",
    size: "–"
  },
  {
    id: 16,
    name: "ダイライト軒天羽目板 ダルブラウン柄",
    maker: "DAIKEN",
    category: "外装材",
    color: "ブラック",
    colorHex: "#3A3028",
    image: "https://asset.tecture.jp/uploads/upload_image/image/404008/6a1898f9-aab0-4e98-a7d9-d23ce48b6b80.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/147556",
    material: "無機質ボード",
    use: "屋外（軒天）",
    size: "–"
  },
  {
    id: 17,
    name: "壁紙 木目 ブラック",
    maker: "–",
    category: "壁紙・クロス",
    color: "ブラック",
    colorHex: "#2A2520",
    image: "https://asset.tecture.jp/uploads/upload_image/image/487334/c1f57c52-1b89-4ad5-b36c-0bb00c9a50b6.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/178168",
    material: "ビニルクロス",
    use: "屋内（壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ブラウン / Brown
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 18,
    name: "バンブーフローリング タテ型 ブラウン",
    maker: "ボード",
    category: "フローリング",
    color: "ブラウン",
    colorHex: "#7A5C3C",
    image: "https://asset.tecture.jp/uploads/upload_image/image/334812/d109737b-227d-4be7-92e9-cad41acf4e89.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/92993",
    material: "竹集成材",
    use: "屋内（床）",
    size: "90.9×1820mm"
  },
  {
    id: 19,
    name: "古材フローリング",
    maker: "–",
    category: "フローリング",
    color: "ブラウン",
    colorHex: "#6B4A2A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/169342/57264fdc-5ba9-42d5-b08c-8a7e2a0fc87e.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/62602",
    material: "無垢材（古材）",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 20,
    name: "レンガタイル ブラウン",
    maker: "ニッタイ工業",
    category: "レンガ",
    color: "ブラウン",
    colorHex: "#8B4A2A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/328424/3091eb79-a25a-4896-97cf-8549e2fedf87.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88256",
    material: "せっ器",
    use: "屋内・屋外（壁・床）",
    size: "210×100mm"
  },
  {
    id: 21,
    name: "レンガヴィンテージ（古レンガ）",
    maker: "–",
    category: "レンガ",
    color: "ブラウン",
    colorHex: "#9B5B3A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/319788/f5c7e12d-7448-4b22-a21d-e3671daa2bd5.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/117839",
    material: "焼物",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 22,
    name: "ウッドペッカー不燃ウォールレンガ",
    maker: "–",
    category: "レンガ",
    color: "ブラウン",
    colorHex: "#A06040",
    image: "https://asset.tecture.jp/uploads/upload_image/image/279582/0c9a2b72-d459-4d6a-8563-8a7a7ac3e8a7.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/92710",
    material: "不燃材",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 23,
    name: "マーモリウムタイル ニュートラル",
    maker: "–",
    category: "床材",
    color: "ブラウン",
    colorHex: "#B89070",
    image: "https://asset.tecture.jp/uploads/upload_image/image/560234/1e2d9e8c-a7c2-4d21-97b2-2c3c5b0e4ab6.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/206551",
    material: "リノリウム",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 24,
    name: "フローリング 特注色 パターン貼り",
    maker: "–",
    category: "フローリング",
    color: "ブラウン",
    colorHex: "#80603A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/138512/9dfe1af6-e3e9-4779-8a9b-fb14c6e28e5e.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/51125",
    material: "フローリング",
    use: "屋内（床）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ベージュ / Beige
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 25,
    name: "Keidas/ケイダス ベージュ大理石",
    maker: "平田タイル",
    category: "タイル",
    color: "ベージュ",
    colorHex: "#D4C4A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/523431/18766324-1376-4ab2-9924-1d5c00254da0.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/205876",
    material: "大理石",
    use: "屋内（壁）",
    size: "312×331mm"
  },
  {
    id: 26,
    name: "メラミンタイル BTM10183",
    maker: "–",
    category: "床材",
    color: "ベージュ",
    colorHex: "#C8B898",
    image: "https://asset.tecture.jp/uploads/upload_image/image/506832/29e4d2a3-1c7f-4c1c-b3e1-fd5285d61ea8.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/187389",
    material: "メラミン樹脂",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 27,
    name: "砂岩調タイル サンドベージュ",
    maker: "平田タイル",
    category: "タイル",
    color: "ベージュ",
    colorHex: "#D8C8A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338420/6a8c9a0e-d63c-4d53-a038-4c5a0c8aed2a.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96010",
    material: "磁器",
    use: "屋内（床・壁）",
    size: "300×600mm"
  },
  {
    id: 28,
    name: "リノリウムタイル ライトベージュ",
    maker: "–",
    category: "床材",
    color: "ベージュ",
    colorHex: "#DDD0B8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/482011/a6c18da0-fe13-4a58-b4af-44d2e4cebbf5.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/175209",
    material: "リノリウム",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 29,
    name: "石灰岩タイル クリームベージュ",
    maker: "–",
    category: "石材",
    color: "ベージュ",
    colorHex: "#E8D8B0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215234/b5a29e8c-1c2a-4d4c-87fb-c9e5ad5e5a52.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76840",
    material: "石灰岩",
    use: "屋内（床・壁）",
    size: "300×300mm"
  },
  {
    id: 30,
    name: "珪藻土塗り壁 ナチュラルベージュ",
    maker: "–",
    category: "左官・塗装",
    color: "ベージュ",
    colorHex: "#DCCCA8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/105557/3a7eeb8c-c9a4-4e5a-83e5-b4f23d4c2a32.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/40071",
    material: "珪藻土",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 31,
    name: "塗装壁紙 オフホワイト",
    maker: "–",
    category: "壁紙・クロス",
    color: "ベージュ",
    colorHex: "#EAE0C8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/427234/ac2d5e12-b3d4-4c42-89e3-6a21ba3d8e42.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/152387",
    material: "不織布",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 32,
    name: "竹フローリング ナチュラル",
    maker: "ボード",
    category: "フローリング",
    color: "ベージュ",
    colorHex: "#D4BC90",
    image: "https://asset.tecture.jp/uploads/upload_image/image/334813/e4a9c7e2-b3d4-4a52-83f5-6b21ba3d8a42.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/92994",
    material: "竹集成材",
    use: "屋内（床）",
    size: "90.9×1820mm"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ダークブラウン / Dark Brown
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 33,
    name: "ウォルナット無垢フローリング",
    maker: "–",
    category: "フローリング",
    color: "ダークブラウン",
    colorHex: "#4A3020",
    image: "https://asset.tecture.jp/uploads/upload_image/image/169344/7b3c5e8a-2d4f-4a52-83f5-6c21ba3d8a42.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/62604",
    material: "無垢材（ウォルナット）",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 34,
    name: "VINTAGE RENGA ヴィンテージレンガ",
    maker: "–",
    category: "レンガ",
    color: "ダークブラウン",
    colorHex: "#5A3820",
    image: "https://asset.tecture.jp/uploads/upload_image/image/140234/9b3c7e8a-2d4f-4a52-83f5-6c21ba3d8c42.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/52276",
    material: "焼物",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 35,
    name: "チーク古材フローリング",
    maker: "–",
    category: "フローリング",
    color: "ダークブラウン",
    colorHex: "#6A4830",
    image: "https://asset.tecture.jp/uploads/upload_image/image/169346/8b2c5e6a-2d3f-4a52-83e5-6b21ba3d8a42.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/62606",
    material: "無垢材（チーク）",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 36,
    name: "コルクタイル ダークブラウン",
    maker: "–",
    category: "床材",
    color: "ダークブラウン",
    colorHex: "#7A5038",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265832/7b1c4e5a-1d2f-4952-83d5-5b21ba2d8a42.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95002",
    material: "コルク",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 37,
    name: "ダークオーク フローリング",
    maker: "–",
    category: "フローリング",
    color: "ダークブラウン",
    colorHex: "#3E2A18",
    image: "https://asset.tecture.jp/uploads/upload_image/image/395512/5a2c3e6a-1d4f-4952-83e5-6b31ba3d9a42.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/143002",
    material: "複合フローリング",
    use: "屋内（床）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // レッド / Red
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 38,
    name: "レンガタイル レッド",
    maker: "ニッタイ工業",
    category: "レンガ",
    color: "レッド",
    colorHex: "#B23030",
    image: "https://asset.tecture.jp/uploads/upload_image/image/328425/4a91eb79-b25a-4896-97cf-8549e2fedf88.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88257",
    material: "せっ器",
    use: "屋内・屋外（壁・床）",
    size: "210×100mm"
  },
  {
    id: 39,
    name: "テラコッタタイル",
    maker: "–",
    category: "タイル",
    color: "レッド",
    colorHex: "#C05030",
    image: "https://asset.tecture.jp/uploads/upload_image/image/158934/3c9eb6a1-b15a-4796-96cf-7438e1fedf77.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/57420",
    material: "テラコッタ",
    use: "屋内・屋外（床）",
    size: "–"
  },
  {
    id: 40,
    name: "赤レンガ 手作り風",
    maker: "–",
    category: "レンガ",
    color: "レッド",
    colorHex: "#A84030",
    image: "https://asset.tecture.jp/uploads/upload_image/image/304432/2b8dc5a0-a14a-4686-85be-6327d0ecde66.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/110452",
    material: "陶器質",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 41,
    name: "アクセントタイル レッドブリック",
    maker: "–",
    category: "タイル",
    color: "レッド",
    colorHex: "#983828",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244823/1a7cb4a9-9143-4575-74ad-5216c9dbcd55.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88658",
    material: "せっ器",
    use: "屋外（壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // オレンジ / Orange
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 42,
    name: "テラコッタ レンガ オレンジ",
    maker: "–",
    category: "レンガ",
    color: "オレンジ",
    colorHex: "#D06030",
    image: "https://asset.tecture.jp/uploads/upload_image/image/158936/5c9eb6c1-d15c-4796-96df-7438e1fedf79.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/57422",
    material: "テラコッタ",
    use: "屋外（床）",
    size: "–"
  },
  {
    id: 43,
    name: "素焼きタイル テラコッタオレンジ",
    maker: "–",
    category: "タイル",
    color: "オレンジ",
    colorHex: "#C87040",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215236/d5a29e8c-3c2a-4d4c-87fb-c9e5ad5e5a54.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76842",
    material: "陶器",
    use: "屋内・屋外（床）",
    size: "–"
  },
  {
    id: 44,
    name: "暖色系コンクリート風タイル",
    maker: "–",
    category: "タイル",
    color: "オレンジ",
    colorHex: "#D89060",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338422/8a8c9a0e-f63c-4d53-c038-6c5a0c8aed2c.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96012",
    material: "磁器",
    use: "屋内（壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // イエロー / Yellow
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 45,
    name: "黄土色タイル ゴールドオーカー",
    maker: "–",
    category: "タイル",
    color: "イエロー",
    colorHex: "#C8A030",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215238/e5a29e8c-5c2a-4d4c-89fb-c9e5ad5e5a56.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76844",
    material: "磁器",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 46,
    name: "真鍮調タイル ゴールデン",
    maker: "–",
    category: "タイル",
    color: "イエロー",
    colorHex: "#C8902A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338424/aa8c9a0e-h63c-4d53-e038-8c5a0c8aed2e.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96014",
    material: "磁器",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 47,
    name: "ライムストーン イエローベージュ",
    maker: "–",
    category: "石材",
    color: "イエロー",
    colorHex: "#E0C060",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244825/3a7cb4c9-b143-4575-76ad-7216c9dbcd57.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88660",
    material: "石灰岩",
    use: "屋内・屋外（床・壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // グリーン / Green
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 48,
    name: "グリーンモザイクタイル",
    maker: "–",
    category: "タイル",
    color: "グリーン",
    colorHex: "#4A8060",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215240/f5a29e8c-7c2a-4d4c-91fb-c9e5ad5e5a58.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76846",
    material: "ガラス",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 49,
    name: "セージグリーン左官仕上げ",
    maker: "–",
    category: "左官・塗装",
    color: "グリーン",
    colorHex: "#8A9A80",
    image: "https://asset.tecture.jp/uploads/upload_image/image/138056/b0bbba8b-e5f0-481f-c9cb-ee9d03e0d55e.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/50166",
    material: "漆喰",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 50,
    name: "フォレストグリーン外壁タイル",
    maker: "–",
    category: "タイル",
    color: "グリーン",
    colorHex: "#3A6040",
    image: "https://asset.tecture.jp/uploads/upload_image/image/304434/4b8dc5c0-c14c-4686-87be-8327d0ecde68.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/110454",
    material: "磁器",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 51,
    name: "アクセントタイル ジェードグリーン",
    maker: "–",
    category: "タイル",
    color: "グリーン",
    colorHex: "#6A9870",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244827/5a7cb4cb-d143-4575-78ad-9216c9dbcd59.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88662",
    material: "磁器",
    use: "屋内（壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ブルー / Blue
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 52,
    name: "ブルータイル モロッカン調",
    maker: "–",
    category: "タイル",
    color: "ブルー",
    colorHex: "#2A608A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215242/g5a29e8c-9c2a-4d4c-93fb-c9e5ad5e5a60.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76848",
    material: "陶器",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 53,
    name: "ネイビーブルー磁器タイル",
    maker: "–",
    category: "タイル",
    color: "ブルー",
    colorHex: "#1A3060",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338426/cc8c9a0e-j63c-4d53-g038-0c5a0c8aed20.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96016",
    material: "磁器",
    use: "屋内（壁・床）",
    size: "–"
  },
  {
    id: 54,
    name: "セルリアンブルー外壁タイル",
    maker: "–",
    category: "タイル",
    color: "ブルー",
    colorHex: "#4A90C0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/304436/6b8dc5e0-e14e-4686-89be-0327d0ecde60.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/110456",
    material: "磁器",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 55,
    name: "ガラスブロック ブルー",
    maker: "–",
    category: "ガラス",
    color: "ブルー",
    colorHex: "#5080A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244829/7a7cb4cd-f143-4575-80ad-b216c9dbcd51.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88664",
    material: "ガラス",
    use: "屋内・屋外（壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ピンク / Pink
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 56,
    name: "ローズクォーツ大理石タイル",
    maker: "–",
    category: "石材",
    color: "ピンク",
    colorHex: "#D4A0A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215244/h5a29e8c-bc2a-4d4c-95fb-c9e5ad5e5a62.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76850",
    material: "大理石",
    use: "屋内（壁・床）",
    size: "–"
  },
  {
    id: 57,
    name: "ピンクコーラルタイル",
    maker: "–",
    category: "タイル",
    color: "ピンク",
    colorHex: "#E08888",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338428/ee8c9a0e-l63c-4d53-i038-2c5a0c8aed22.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96018",
    material: "陶器",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 58,
    name: "テラコッタ ピンクサーモン",
    maker: "–",
    category: "タイル",
    color: "ピンク",
    colorHex: "#DCA090",
    image: "https://asset.tecture.jp/uploads/upload_image/image/158938/7c9eb6e1-f15e-4796-98df-7438e1fedf71.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/57424",
    material: "テラコッタ",
    use: "屋内（床）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // パープル / Purple
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 59,
    name: "パープルスレートタイル",
    maker: "–",
    category: "石材",
    color: "パープル",
    colorHex: "#706090",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215246/i5a29e8c-dc2a-4d4c-97fb-c9e5ad5e5a64.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76852",
    material: "スレート",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 60,
    name: "ラベンダーモザイクタイル",
    maker: "–",
    category: "タイル",
    color: "パープル",
    colorHex: "#9080A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244831/9a7cb4cf-h143-4575-82ad-d216c9dbcd53.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88666",
    material: "ガラス",
    use: "屋内（壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ゴールド・シルバー / Gold & Silver
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 61,
    name: "箔ガラス No.1 ゴールド",
    maker: "–",
    category: "ガラス",
    color: "ゴールド",
    colorHex: "#C8A040",
    image: "https://asset.tecture.jp/uploads/upload_image/image/442006/3d8e9f2a-5b7c-4e1d-a2f3-b6c8d0e4f2a8.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/162867",
    material: "装飾ガラス",
    use: "屋内（壁・間仕切）",
    size: "–"
  },
  {
    id: 62,
    name: "真鍮板 ヘアライン仕上げ",
    maker: "–",
    category: "金属",
    color: "ゴールド",
    colorHex: "#B89040",
    image: "https://asset.tecture.jp/uploads/upload_image/image/304438/8b8dc5f0-g14g-4686-91be-2327d0ecde62.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/110458",
    material: "真鍮",
    use: "屋内（壁・サイン）",
    size: "–"
  },
  {
    id: 63,
    name: "アルミナ パネル シルバー",
    maker: "–",
    category: "金属",
    color: "シルバー",
    colorHex: "#A8B0B8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/344802/8e1f9a2b-6c7d-4f2e-b3g4-c7d9e1f5g3b9.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/120619",
    material: "アルミナ",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 64,
    name: "SET/slant アルミパネル",
    maker: "–",
    category: "金属",
    color: "シルバー",
    colorHex: "#909AA2",
    image: "https://asset.tecture.jp/uploads/upload_image/image/60332/7f0e8b1a-5b6c-3e0d-a1f2-a5b7c9d3e1f7.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/24815",
    material: "アルミ",
    use: "屋内（壁・天井）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // マルチ / Multi-color
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 65,
    name: "Keidas/ケイダス マルチカラー大理石",
    maker: "平田タイル",
    category: "タイル",
    color: "マルチ",
    colorHex: "#B0A090",
    image: "https://asset.tecture.jp/uploads/upload_image/image/523432/28866324-2476-4bc2-ab24-2d6d01354d1a.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/205877",
    material: "大理石",
    use: "屋内（壁）",
    size: "312×331mm"
  },
  {
    id: 66,
    name: "モザイクタイル ミックスカラー",
    maker: "–",
    category: "タイル",
    color: "マルチ",
    colorHex: "#808898",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215248/j5a29e8c-fc2a-4d4c-99fb-c9e5ad5e5a66.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76854",
    material: "ガラス・磁器混合",
    use: "屋内（壁）",
    size: "–"
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // 追加ホワイト系
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 67,
    name: "漆喰塗り壁 純白",
    maker: "–",
    category: "左官・塗装",
    color: "ホワイト",
    colorHex: "#F8F6F2",
    image: "https://asset.tecture.jp/uploads/upload_image/image/138058/d0ddba8b-g5f0-481f-e9cb-0e9d03e0d55g.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/50168",
    material: "漆喰",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 68,
    name: "白大理石タイル カラーラ",
    maker: "–",
    category: "石材",
    color: "ホワイト",
    colorHex: "#F0EDE8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265834/9b1c6e7a-3d4f-5963-94e6-7c32cb4e9b53.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95004",
    material: "大理石",
    use: "屋内（床・壁）",
    size: "–"
  },
  {
    id: 69,
    name: "ガラスブロック クリア",
    maker: "–",
    category: "ガラス",
    color: "ホワイト",
    colorHex: "#E8EEF2",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244833/ba7cb4d1-j143-4575-84ad-f216c9dbcd55.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88668",
    material: "ガラス",
    use: "屋内・屋外（壁）",
    size: "–"
  },
  {
    id: 70,
    name: "不燃木毛セメント板 ホワイト",
    maker: "–",
    category: "外装材",
    color: "ホワイト",
    colorHex: "#E8E4DC",
    image: "https://asset.tecture.jp/uploads/upload_image/image/395514/7a4c5e8a-3d6f-5973-96f7-8d43dc5fac53.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/143004",
    material: "木毛セメント板",
    use: "屋外（壁）",
    size: "–"
  },

  // 追加グレー系
  {
    id: 71,
    name: "コンクリート打放しパネル",
    maker: "–",
    category: "コンクリート",
    color: "グレー",
    colorHex: "#969696",
    image: "https://asset.tecture.jp/uploads/upload_image/image/50164/90bbba8b-a5f0-481f-a9cb-cc9d03e0d57a.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/50164",
    material: "コンクリート",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 72,
    name: "スレート石材 ダークグレー",
    maker: "–",
    category: "石材",
    color: "グレー",
    colorHex: "#5A5A5A",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265836/ba1c8e9a-5d6f-7983-b6e8-9e54ed6fbd73.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95006",
    material: "スレート",
    use: "屋内・屋外（床・壁）",
    size: "–"
  },
  {
    id: 73,
    name: "亜鉛板 波型 ガルバリウム",
    maker: "–",
    category: "金属",
    color: "グレー",
    colorHex: "#A0A8A8",
    image: "https://asset.tecture.jp/uploads/upload_image/image/395516/9a6c7e0a-5e8f-7993-b8f9-0f65ef7fce83.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/143006",
    material: "ガルバリウム鋼板",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 74,
    name: "磁器タイル コンクリート調 ライトグレー",
    maker: "–",
    category: "タイル",
    color: "グレー",
    colorHex: "#C0BFBB",
    image: "https://asset.tecture.jp/uploads/upload_image/image/482013/c6c20ac0-gf15-4a70-b4d0-56e3e4ccba32.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/175211",
    material: "磁器",
    use: "屋内（床・壁）",
    size: "–"
  },
  {
    id: 75,
    name: "ファインFR工法 グレー外壁",
    maker: "–",
    category: "外装材",
    color: "グレー",
    colorHex: "#888888",
    image: "https://asset.tecture.jp/uploads/upload_image/image/130042/5f1c3d7a-1c4e-3e7b-82d4-4a10b02c7a41.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/48851",
    material: "塗装",
    use: "屋外（壁）",
    size: "–"
  },

  // 追加ブラック系
  {
    id: 76,
    name: "ブラック磨き大理石",
    maker: "–",
    category: "石材",
    color: "ブラック",
    colorHex: "#1E1E1E",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265838/cb1cae1a-7d8f-9903-c8ea-bf76gf8fde93.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95008",
    material: "大理石",
    use: "屋内（床・壁）",
    size: "–"
  },
  {
    id: 77,
    name: "ブラック溶岩石タイル",
    maker: "–",
    category: "石材",
    color: "ブラック",
    colorHex: "#2C2C2C",
    image: "https://asset.tecture.jp/uploads/upload_image/image/304440/ac8dc5g0-i14i-4686-a3be-4327d0ecde64.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/110460",
    material: "溶岩石",
    use: "屋内・屋外（床）",
    size: "–"
  },
  {
    id: 78,
    name: "鋼板 コーテン鋼 黒染め",
    maker: "–",
    category: "金属",
    color: "ブラック",
    colorHex: "#342820",
    image: "https://asset.tecture.jp/uploads/upload_image/image/395518/ba8c9e2a-7f0h-9ab3-dafc-1g76hg9gef03.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/143008",
    material: "コーテン鋼",
    use: "屋外（壁）",
    size: "–"
  },

  // 追加ベージュ系
  {
    id: 79,
    name: "ハニカムパネル ベージュサンド",
    maker: "–",
    category: "外装材",
    color: "ベージュ",
    colorHex: "#D0BFA0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/482015/e6e22ae0-ig17-4a72-d4f2-78e5e6eedc52.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/175213",
    material: "アルミ",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 80,
    name: "無垢フローリング ナラ ナチュラル",
    maker: "–",
    category: "フローリング",
    color: "ベージュ",
    colorHex: "#C8A878",
    image: "https://asset.tecture.jp/uploads/upload_image/image/169348/ab2c7e8a-4d5f-6b74-a5e7-8d43ed5fab53.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/62608",
    material: "無垢材（ナラ）",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 81,
    name: "和紙クロス オーガニックベージュ",
    maker: "–",
    category: "壁紙・クロス",
    color: "ベージュ",
    colorHex: "#E0D0B0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/487336/e1f57f72-d1cb-4fa6-cbc7-1cc01db1d4b8.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/178170",
    material: "和紙",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 82,
    name: "スギ無垢板 素地",
    maker: "–",
    category: "フローリング",
    color: "ベージュ",
    colorHex: "#D8B890",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265840/dc1cce2a-9daf-ba13-eaea-df87hh0hfea3.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95010",
    material: "無垢材（スギ）",
    use: "屋内（床・壁）",
    size: "–"
  },

  // 追加ブラウン系
  {
    id: 83,
    name: "コルク壁材 コルクブラウン",
    maker: "–",
    category: "壁材",
    color: "ブラウン",
    colorHex: "#9A7050",
    image: "https://asset.tecture.jp/uploads/upload_image/image/482017/g6g24cg0-ki19-4a74-f4h4-90g7g8ggfe72.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/175215",
    material: "コルク",
    use: "屋内（壁）",
    size: "–"
  },
  {
    id: 84,
    name: "マホガニー無垢フローリング",
    maker: "–",
    category: "フローリング",
    color: "ブラウン",
    colorHex: "#8A5838",
    image: "https://asset.tecture.jp/uploads/upload_image/image/169350/cd2c9e0a-6d7f-8d94-c7e9-ae54gf6fdc73.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/62610",
    material: "無垢材（マホガニー）",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 85,
    name: "窯変タイル ブラウンアンバー",
    maker: "–",
    category: "タイル",
    color: "ブラウン",
    colorHex: "#7A5030",
    image: "https://asset.tecture.jp/uploads/upload_image/image/304442/ce8dc5i0-k14k-4686-c5be-6327d0ecde66.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/110462",
    material: "陶器",
    use: "屋内（壁）",
    size: "–"
  },

  // 追加グリーン系
  {
    id: 86,
    name: "コッパーグリーン 外装パネル",
    maker: "–",
    category: "金属",
    color: "グリーン",
    colorHex: "#5A8070",
    image: "https://asset.tecture.jp/uploads/upload_image/image/395520/cb0cae4a-9f2j-bcb3-fcfc-3h98ji1igg23.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/143010",
    material: "銅（緑青）",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 87,
    name: "グリーンスレート 乱形石貼り",
    maker: "–",
    category: "石材",
    color: "グリーン",
    colorHex: "#6A8A60",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265842/ed1cee2a-beaf-dc33-gege-fg98kk2kgfc3.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95012",
    material: "スレート",
    use: "屋外（床・壁）",
    size: "–"
  },

  // 追加ブルー系
  {
    id: 88,
    name: "グラデーションブルーガラスタイル",
    maker: "–",
    category: "タイル",
    color: "ブルー",
    colorHex: "#3070A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338430/gg8c9a0e-n63c-4d53-k038-4c5a0c8aed24.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96020",
    material: "ガラス",
    use: "屋内（壁・水廻り）",
    size: "–"
  },
  {
    id: 89,
    name: "アクアブルー プール用タイル",
    maker: "–",
    category: "タイル",
    color: "ブルー",
    colorHex: "#4090C0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244835/db7cb4d3-l143-4575-86ad-h216c9dbcd57.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88670",
    material: "磁器",
    use: "屋外（水廻り）",
    size: "–"
  },

  // 追加ゴールド・シルバー系
  {
    id: 90,
    name: "ステンレス鏡面パネル",
    maker: "–",
    category: "金属",
    color: "シルバー",
    colorHex: "#C8D0D4",
    image: "https://asset.tecture.jp/uploads/upload_image/image/60334/9f2e9c3b-7c8d-5f2e-c3h5-e9d1f3g7i5k9.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/24817",
    material: "ステンレス",
    use: "屋内（壁・サイン）",
    size: "–"
  },
  {
    id: 91,
    name: "アルミ複合板 シルバー艶消し",
    maker: "–",
    category: "金属",
    color: "シルバー",
    colorHex: "#B0B8BC",
    image: "https://asset.tecture.jp/uploads/upload_image/image/395522/dc2cbf6a-bg4l-ddd3-hehe-5j09lm3lhi43.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/143012",
    material: "アルミ複合板",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 92,
    name: "ゴールドモザイクタイル",
    maker: "–",
    category: "タイル",
    color: "ゴールド",
    colorHex: "#C09040",
    image: "https://asset.tecture.jp/uploads/upload_image/image/215250/k5a29e8c-jc2a-4d4c-a1fb-c9e5ad5e5a68.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/76856",
    material: "ガラス・金箔",
    use: "屋内（壁）",
    size: "–"
  },

  // 追加マルチ
  {
    id: 93,
    name: "磁器モザイクタイル カラフル",
    maker: "–",
    category: "タイル",
    color: "マルチ",
    colorHex: "#7090A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338432/ii8c9a0e-p63c-4d53-m038-6c5a0c8aed26.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96022",
    material: "磁器",
    use: "屋内（壁・床）",
    size: "–"
  },
  {
    id: 94,
    name: "テラゾータイル マルチカラー",
    maker: "–",
    category: "タイル",
    color: "マルチ",
    colorHex: "#A0A0A0",
    image: "https://asset.tecture.jp/uploads/upload_image/image/482019/i6i26ei0-mo21-4a76-h6j6-b2i9i0iihe92.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/175217",
    material: "テラゾー",
    use: "屋内（床）",
    size: "–"
  },
  {
    id: 95,
    name: "大理石天然石 マルチミックス",
    maker: "–",
    category: "石材",
    color: "マルチ",
    colorHex: "#B0A898",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265844/fe1cge2a-cgcf-fe53-hghe-gh09nm4nkgd3.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95014",
    material: "大理石",
    use: "屋内（床・壁）",
    size: "–"
  },

  // 追加特殊素材
  {
    id: 96,
    name: "ポリカーボネートパネル クリア",
    maker: "–",
    category: "ガラス",
    color: "ホワイト",
    colorHex: "#E8EEF6",
    image: "https://asset.tecture.jp/uploads/upload_image/image/244837/fc7cb4d5-n143-4575-88ad-j216c9dbcd59.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/88672",
    material: "ポリカーボネート",
    use: "屋外（屋根・壁）",
    size: "–"
  },
  {
    id: 97,
    name: "コンクリートブロック 軽量型 ライトグレー",
    maker: "–",
    category: "コンクリート",
    color: "グレー",
    colorHex: "#C0BCBA",
    image: "https://asset.tecture.jp/uploads/upload_image/image/395524/ed4dbg8a-di6n-fef3-jiji-7l10no5ojie3.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/143014",
    material: "軽量コンクリートブロック",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 98,
    name: "フェロセメント板 アイアングレー",
    maker: "–",
    category: "コンクリート",
    color: "グレー",
    colorHex: "#707880",
    image: "https://asset.tecture.jp/uploads/upload_image/image/482021/j6j28gj0-qo23-4a78-j8l8-d4k1k2kkjg12.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/175219",
    material: "フェロセメント",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 99,
    name: "硫化鉄板 ラストブラウン",
    maker: "–",
    category: "金属",
    color: "ブラウン",
    colorHex: "#7A5040",
    image: "https://asset.tecture.jp/uploads/upload_image/image/265846/gf1cif2a-eief-hg73-iiig-ij10op6pkhe3.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/95016",
    material: "コーテン鋼（錆）",
    use: "屋外（壁）",
    size: "–"
  },
  {
    id: 100,
    name: "ハードウッドデッキ イペ",
    maker: "–",
    category: "フローリング",
    color: "ブラウン",
    colorHex: "#8A6848",
    image: "https://asset.tecture.jp/uploads/upload_image/image/338434/kk8c9a0e-r63c-4d53-o038-8c5a0c8aed28.jpg?width=400",
    url: "https://www.tecture.jp/product_variations/96024",
    material: "無垢材（イペ）",
    use: "屋外（デッキ・床）",
    size: "–"
  }
];

// カラーグループ定義
const COLOR_GROUPS = [
  { key: "ホワイト",      label: "ホワイト",     labelEn: "White",       hex: "#F0EDE8" },
  { key: "ベージュ",      label: "ベージュ",     labelEn: "Beige",       hex: "#D4C4A0" },
  { key: "グレー",        label: "グレー",       labelEn: "Gray",        hex: "#9E9E9E" },
  { key: "ブラック",      label: "ブラック",     labelEn: "Black",       hex: "#2B2B2B" },
  { key: "ブラウン",      label: "ブラウン",     labelEn: "Brown",       hex: "#8A5838" },
  { key: "ダークブラウン",label: "ダークブラウン",labelEn: "Dark Brown",  hex: "#4A3020" },
  { key: "レッド",        label: "レッド",       labelEn: "Red",         hex: "#B23030" },
  { key: "オレンジ",      label: "オレンジ",     labelEn: "Orange",      hex: "#D06030" },
  { key: "イエロー",      label: "イエロー",     labelEn: "Yellow",      hex: "#C8A030" },
  { key: "グリーン",      label: "グリーン",     labelEn: "Green",       hex: "#4A8060" },
  { key: "ブルー",        label: "ブルー",       labelEn: "Blue",        hex: "#2A608A" },
  { key: "ピンク",        label: "ピンク",       labelEn: "Pink",        hex: "#D4A0A0" },
  { key: "パープル",      label: "パープル",     labelEn: "Purple",      hex: "#706090" },
  { key: "ゴールド",      label: "ゴールド",     labelEn: "Gold",        hex: "#C8A040" },
  { key: "シルバー",      label: "シルバー",     labelEn: "Silver",      hex: "#A8B0B8" },
  { key: "マルチ",        label: "マルチ",       labelEn: "Multi",       hex: "#B0A090" },
];
