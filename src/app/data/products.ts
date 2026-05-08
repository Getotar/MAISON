export type VolumeOption = {
  label: string;
  price: number;
};

export type Product = {
  id: number;
  name: string;
  brand: string;
  type: string;
  category: 1 | 2;
  notes: { top: string[]; heart: string[]; base: string[] };
  volumes: VolumeOption[];
  img: string;
  desc: string;
};

const CAT1_VOLUMES: VolumeOption[] = [
  { label: "3мл (масло)", price: 6000 },
  { label: "6мл (масло)", price: 12000 },
  { label: "5мл (парфюм)", price: 6000 },
  { label: "10мл (парфюм)", price: 10000 },
  { label: "20мл (парфюм)", price: 18000 },
  { label: "30мл (парфюм)", price: 27000 },
  { label: "50мл (парфюм)", price: 39000 },
];

const CAT2_VOLUMES: VolumeOption[] = [
  { label: "3мл (масло)", price: 4500 },
  { label: "6мл (масло)", price: 8000 },
  { label: "5мл (парфюм)", price: 5500 },
  { label: "10мл (парфюм)", price: 8500 },
  { label: "20мл (парфюм)", price: 15000 },
  { label: "30мл (парфюм)", price: 21000 },
  { label: "50мл (парфюм)", price: 35000 },
];

type RawProduct = Omit<Product, "id" | "volumes"> & { category: 1 | 2 };

const raw: RawProduct[] = [
  // ── Категория 1 ──
  {
    name: "Tygar Le Gemme",
    brand: "Bvlgari",
    type: "Цитрусовый",
    category: 1,
    notes: {
      top: ["Грейпфрут"],
      heart: ["Имбирь", "Амбретта"],
      base: ["Амброксан", "Мускус", "Пачули", "Ветивер"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Bvlgari%20Le%20Gemme%20Tygar%20perfume%20bottle%2C%20luxurious%20golden%20ornate%20cap%20with%20blue%20gemstone%20faceted%20bottle%2C%20cool%20citrus%20background%20with%20light%20haze%20and%20cold%20blue-white%20light%2C%20water%20droplets%2C%20fresh%20grapefruit%20slices%20softly%20blurred%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%20soft%20bokeh%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=101",
    desc: "Контрастный цитрусово-древесный аккорд: сияющий грейпфрут встречает глубокую амбру.",
  },
  {
    name: "Afternoon Swim",
    brand: "Louis Vuitton",
    type: "Цитрусовый",
    category: 1,
    notes: {
      top: ["Мандарин", "Сицилийский апельсин", "Бергамот"],
      heart: ["Имбирь"],
      base: ["Амбра"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Louis%20Vuitton%20Afternoon%20Swim%20perfume%20bottle%2C%20sleek%20modern%20rounded%20glass%20with%20LV%20monogram%20silver%20cap%2C%20bright%20sun-drenched%20citrus%20background%20with%20golden%20warm%20light%2C%20orange%20and%20mandarin%20slices%20blurred%2C%20sparkling%20water%20texture%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%20soft%20bokeh%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=102",
    desc: "Энергичный всплеск цитрусов — солнечное послеполуденное купание в аромате.",
  },
  {
    name: "Imagination",
    brand: "Louis Vuitton",
    type: "Цитрусовый",
    category: 1,
    notes: {
      top: ["Бергамот", "Сицилийский апельсин", "Цитрон"],
      heart: ["Нероли", "Имбирь", "Корица"],
      base: ["Амброксан", "Чёрный чай", "Ладан", "Гваяковое дерево"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Louis%20Vuitton%20Imagination%20perfume%20bottle%2C%20elegant%20rounded%20glass%20with%20signature%20LV%20silver%20cap%2C%20dreamy%20citrus%20background%20with%20soft%20golden%20bergamot%20light%2C%20tea%20leaves%20and%20cinnamon%20subtly%20blurred%2C%20warm%20amber%20glow%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%20soft%20bokeh%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=103",
    desc: "Щедрый амброксан и китайский чай — воображение, обращённое в аромат.",
  },
  {
    name: "L'Immensité",
    brand: "Louis Vuitton",
    type: "Свежий",
    category: 1,
    notes: {
      top: ["Грейпфрут", "Имбирь", "Бергамот"],
      heart: ["Водные ноты", "Розмарин", "Шалфей", "Герань"],
      base: ["Амброксан", "Амбра", "Лабданум"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Louis%20Vuitton%20L%20Immensite%20perfume%20bottle%2C%20sleek%20modern%20rounded%20glass%20with%20silver%20LV%20cap%2C%20vast%20oceanic%20fresh%20background%20with%20cool%20blue%20mist%2C%20clean%20water%20texture%2C%20infinite%20horizon%20feel%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%20soft%20bokeh%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=104",
    desc: "Бескрайний горизонт: свежий грейпфрут и имбирь над тёплой амброй.",
  },
  {
    name: "Aventus",
    brand: "Creed",
    type: "Древесный",
    category: 1,
    notes: {
      top: ["Лимон", "Розовый перец", "Яблоко", "Бергамот", "Чёрная смородина"],
      heart: ["Ананас", "Жасмин", "Пачули"],
      base: ["Берёза", "Амброксан", "Кедр", "Дубовый мох", "Мускус"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Creed%20Aventus%20perfume%20bottle%2C%20iconic%20clear%20glass%20with%20silver%20Creed%20medallion%20cap%20and%20woven%20silver%20top%2C%20warm%20woody%20background%20with%20golden%20light%2C%20birch%20bark%20and%20cedar%20textures%20blurred%2C%20subtle%20smoke%20wisps%2C%20dark%20elegant%20backdrop%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=105",
    desc: "Культовый аромат силы и успеха: ананас, берёза и дымный кедр.",
  },
  {
    name: "Interlude Man",
    brand: "Amouage",
    type: "Восточный",
    category: 1,
    notes: {
      top: ["Бергамот", "Орегано", "Перец пименто"],
      heart: ["Амбра", "Ладан", "Цистус", "Опопонакс"],
      base: ["Кожа", "Уд", "Пачули", "Сандал"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Amouage%20Interlude%20Man%20perfume%20bottle%2C%20dark%20dramatic%20angular%20bottle%20with%20ornate%20golden%20Amouage%20cap%2C%20warm%20oriental%20background%20with%20deep%20amber%20golden%20light%2C%20frankincense%20smoke%20wisps%2C%20oud%20wood%20textures%20blurred%2C%20mysterious%20shadows%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=106",
    desc: "Хаос и гармония: дымный ладан, жжёная кожа и удовое дерево.",
  },
  {
    name: "Black Afgano",
    brand: "Nasomatto",
    type: "Восточный",
    category: 1,
    notes: {
      top: ["Зелёные ноты", "Шафран", "Тимьян"],
      heart: ["Смолы", "Табак", "Кофе", "Корица"],
      base: ["Уд", "Ладан", "Амбра", "Мускус", "Бобы тонка"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Nasomatto%20Black%20Afgano%20perfume%20bottle%2C%20small%20dark%20matte%20black%20bottle%20with%20rough%20wooden%20cap%2C%20deep%20dark%20smoky%20oriental%20background%20with%20warm%20amber%20undertones%2C%20resin%20and%20incense%20smoke%2C%20coffee%20beans%20blurred%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%20dramatic%20lighting%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=107",
    desc: "Тёмный, смолистый и гипнотический — наркотическая глубина уда и дыма.",
  },
  {
    name: "The Hedonist",
    brand: "Ex Nihilo",
    type: "Древесный",
    category: 1,
    notes: {
      top: ["Имбирь", "Бергамот"],
      heart: ["Акигаловуд", "Кедр"],
      base: ["Ветивер", "Мускус", "Бобы тонка"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Ex%20Nihilo%20The%20Hedonist%20perfume%20bottle%2C%20elegant%20clear%20glass%20rectangular%20bottle%20with%20golden%20cap%2C%20warm%20earthy%20woody%20background%20with%20golden%20sunset%20light%2C%20cedar%20and%20vetiver%20textures%20blurred%2C%20warm%20shadows%2C%20natural%20wood%20surface%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=108",
    desc: "Путешествие без конечного пункта: кедр и ветивер — первозданная сила земли.",
  },
  {
    name: "Megamare",
    brand: "Orto Parisi",
    type: "Свежий",
    category: 1,
    notes: {
      top: ["Бергамот", "Лимон"],
      heart: ["Морские водоросли", "Калон", "Гедион"],
      base: ["Мускус", "Амброксан", "Кедр"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Orto%20Parisi%20Megamare%20perfume%20bottle%2C%20distinctive%20small%20dark%20bottle%20with%20artistic%20label%20and%20cap%2C%20deep%20ocean%20marine%20background%20with%20cool%20blue-green%20light%2C%20sea%20foam%20and%20seaweed%20textures%20blurred%2C%20salty%20ocean%20mist%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=109",
    desc: "Бесконечное дыхание океана: солёная сила моря в концентрированной форме.",
  },
  // ── Категория 2 ──
  {
    name: "Madawi Gold",
    brand: "Arabian Oud",
    type: "Восточный",
    category: 2,
    notes: {
      top: ["Кардамон", "Фруктовые ноты"],
      heart: ["Ананас", "Жасмин", "Бобы тонка"],
      base: ["Ваниль", "Пачули"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Arabian%20Oud%20Madawi%20Gold%20perfume%20bottle%2C%20ornate%20golden%20luxury%20Arabian%20bottle%20with%20intricate%20patterns%2C%20warm%20oriental%20background%20with%20deep%20amber%20golden%20light%2C%20cardamom%20and%20exotic%20spices%20blurred%2C%20rich%20velvet%20texture%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=110",
    desc: "Гурманский восточный шедевр: кардамон, тонка и бархатная ваниль.",
  },
  {
    name: "Ombré Leather",
    brand: "Tom Ford",
    type: "Кожаный",
    category: 2,
    notes: {
      top: ["Кардамон"],
      heart: ["Жасмин самбак", "Чёрная кожа"],
      base: ["Пачули", "Белый мох", "Амбра"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Tom%20Ford%20Ombre%20Leather%20perfume%20bottle%2C%20dark%20amber%20rectangular%20glass%20with%20black%20Tom%20Ford%20cap%2C%20deep%20dark%20leather-themed%20background%20with%20rich%20brown%20tones%2C%20leather%20texture%20and%20dark%20shadows%2C%20moody%20strict%20atmosphere%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=111",
    desc: "Сердце американского запада: богатая чёрная кожа с дикой красотой жасмина.",
  },
  {
    name: "Tobacco Vanille",
    brand: "Tom Ford",
    type: "Табачный",
    category: 2,
    notes: {
      top: ["Табачный лист", "Специи"],
      heart: ["Бобы тонка", "Табачный цвет", "Ваниль", "Какао"],
      base: ["Сухофрукты", "Древесные ноты"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Tom%20Ford%20Tobacco%20Vanille%20perfume%20bottle%2C%20dark%20amber%20rectangular%20glass%20with%20black%20Tom%20Ford%20cap%2C%20deep%20warm%20tobacco-themed%20background%20with%20dark%20brown%20and%20golden%20tones%2C%20tobacco%20leaves%20and%20vanilla%20pods%20blurred%2C%20rich%20warm%20shadows%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=112",
    desc: "Тёплая иконическая смесь табака, ванили и сладкого древесного сока.",
  },
  {
    name: "Ganymede",
    brand: "Marc-Antoine Barrois",
    type: "Кожаный",
    category: 2,
    notes: {
      top: ["Мандарин", "Шафран"],
      heart: ["Фиалка", "Китайский османтус"],
      base: ["Акигаловуд", "Бессмертник"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Marc-Antoine%20Barrois%20Ganymede%20perfume%20bottle%2C%20sleek%20modern%20minimalist%20dark%20bottle%20with%20silver%20cap%2C%20deep%20dark%20leather%20background%20with%20cool%20metallic%20tones%2C%20suede%20and%20violet%20textures%20blurred%2C%20strict%20elegant%20atmosphere%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=113",
    desc: "Минеральная элегантность: фиалка и замша на орбите спутника Юпитера.",
  },
  {
    name: "Kirke",
    brand: "Tiziana Terenzi",
    type: "Фруктовый",
    category: 2,
    notes: {
      top: ["Маракуйя", "Персик", "Малина", "Смородина", "Груша"],
      heart: ["Ландыш"],
      base: ["Гелиотроп", "Сандал", "Ваниль", "Пачули", "Мускус"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Tiziana%20Terenzi%20Kirke%20perfume%20bottle%2C%20elegant%20dark%20glass%20bottle%20with%20golden%20Tiziana%20Terenzi%20emblem%20cap%2C%20soft%20pastel%20fruity%20background%20with%20blurred%20peach%20and%20raspberry%20petals%2C%20gentle%20pink%20and%20coral%20tones%2C%20delicate%20floral%20atmosphere%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=114",
    desc: "Пьянящий фруктовый коктейль: маракуйя и персик на бархатном сандале.",
  },
  {
    name: "Angels' Share",
    brand: "Kilian",
    type: "Восточный",
    category: 2,
    notes: {
      top: ["Коньяк"],
      heart: ["Дуб", "Корица"],
      base: ["Бобы тонка", "Сандал", "Ваниль", "Пралине"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Kilian%20Angels%20Share%20perfume%20bottle%2C%20iconic%20black%20lacquered%20case%20with%20golden%20Kilian%20emblem%2C%20warm%20oriental%20background%20with%20deep%20amber%20golden%20light%2C%20cognac%20glass%20and%20oak%20barrel%20textures%20blurred%2C%20rich%20warm%20shadows%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=115",
    desc: "Доля ангелов: выдержанный коньяк, дубовая бочка и бархатная ваниль.",
  },
  {
    name: "Le Beau",
    brand: "Jean Paul Gaultier",
    type: "Свежий",
    category: 2,
    notes: {
      top: ["Бергамот", "Ананас"],
      heart: ["Кокос", "Кипарис", "Ирис"],
      base: ["Кедр", "Сандал", "Бобы тонка"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Jean%20Paul%20Gaultier%20Le%20Beau%20perfume%20bottle%2C%20iconic%20male%20torso%20shaped%20clear%20glass%20bottle%20with%20green%20leaves%20cap%2C%20fresh%20tropical%20background%20with%20cool%20light%2C%20coconut%20and%20pineapple%20textures%20blurred%2C%20clean%20ocean%20breeze%20feel%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=116",
    desc: "Тропическая свежесть: ананас и кокос на базе тёплого сандала.",
  },
  {
    name: "Arabians Tonka",
    brand: "Montale",
    type: "Восточный",
    category: 2,
    notes: {
      top: ["Бергамот", "Шафран"],
      heart: ["Роза", "Уд", "Кожа"],
      base: ["Амбра", "Дубовый мох", "Бобы тонка", "Коричневый сахар", "Белый мускус"],
    },
    img: "https://image.pollinations.ai/prompt/Professional%20studio%20product%20photography%20of%20Montale%20Arabians%20Tonka%20perfume%20bottle%2C%20tall%20slim%20metallic%20silver%20cylindrical%20bottle%20with%20Montale%20branding%2C%20warm%20oriental%20background%20with%20deep%20amber%20golden%20light%2C%20rose%20petals%20and%20oud%20wood%20blurred%2C%20rich%20brown%20sugar%20textures%2C%20high-end%20commercial%20photography%2C%20sharp%20focus%20on%20bottle%2C%208k?width=900&height=1200&model=flux&nologo=true&seed=117",
    desc: "Бестселлер Montale: обволакивающий уд, роза и тонка в восточном шлейфе.",
  },
];

export const products: Product[] = raw.map((p, i) => ({
  ...p,
  id: i + 1,
  volumes: p.category === 1 ? CAT1_VOLUMES : CAT2_VOLUMES,
}));
