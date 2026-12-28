/** Starter content. Everything here can be edited in the admin afterwards. */

export interface Localized {
  en: string
  ar: string
}

// In Arabic text, \u200e after "20+" keeps the plus sign on the correct side.
const t = (en: string, ar: string): Localized => ({ en, ar })

export const photos = {
  sidr: { file: 'sidr-honey.jpg', alt: t('Honeymoon Sidr honey, 1kg jar', 'عسل السدر من شهر العسل، برطمان 1 كجم') },
  wildflower: {
    file: 'wildflower-honey.jpg',
    alt: t('Honeymoon wildflower honey, 850g jar', 'عسل أزهار برية من شهر العسل، برطمان 850 جم'),
  },
  natural: { file: 'natural-honey.jpg', alt: t('Honeymoon natural honey jar', 'برطمان عسل طبيعي من شهر العسل') },
  manuka20: {
    file: 'manuka-umf20.jpg',
    alt: t('KĀRE Mānuka honey UMF 20+, 250g jar', 'عسل مانوكا كاري UMF 20+\u200e، برطمان 250 جم'),
  },
  manuka25: {
    file: 'manuka-umf25.jpg',
    alt: t('KĀRE Mānuka honey UMF 25+, 130g jar', 'عسل مانوكا كاري UMF 25+\u200e، برطمان 130 جم'),
  },
  honeycomb: {
    file: 'story-honeycomb.jpg',
    alt: t('Honeycomb with a wooden spoon', 'قرص عسل مع ملعقة خشبية'),
  },
  table: {
    file: 'journal-ritual.jpg',
    alt: t('Honey jars, tea and lemon on a table', 'برطمانات عسل وشاي وليمون على طاولة'),
  },
}

export type PhotoKey = keyof typeof photos

export const categories = [
  { slug: 'sidr', image: 'sidr', name: t('Sidr honey', 'عسل السدر'), description: t('Dark amber honey from Sidr blossom.', 'عسل بلون العنبر الداكن من أزهار السدر.') },
  { slug: 'natural', image: 'wildflower', name: t('Wildflower and natural', 'الأزهار البرية والطبيعي'), description: t('Everyday honey for breakfast, tea and baking.', 'عسل يومي للفطور والشاي والخبز.') },
  { slug: 'manuka', image: 'manuka20', name: t('Mānuka honey', 'عسل المانوكا'), description: t('KĀRE Mānuka honey from New Zealand, graded UMF 20+ and 25+.', 'عسل مانوكا كاري من نيوزيلندا بدرجتي UMF 20+\u200e و25+\u200e.') },
] satisfies { slug: string; image: PhotoKey; name: Localized; description: Localized }[]

export const products = [
  {
    slug: 'sidr-honey',
    category: 'sidr',
    photo: 'sidr',
    name: t('Sidr Honey', 'عسل السدر'),
    description: t(
      'Dark amber and thick, with a warm caramel and date taste. Serve it with bread and cream, or by the spoon.\n\nStore at room temperature, away from sunlight. Not suitable for children under 1 year.',
      'عسل كثيف بلون العنبر الداكن، بطعم الكراميل والتمر. يُقدَّم مع الخبز والقشطة أو بالملعقة.\n\nيُحفظ في درجة حرارة الغرفة بعيدًا عن أشعة الشمس. لا يُعطى للأطفال دون السنة.',
    ),
    variants: [
      { grams: 250, price: 85, demoSale: 75 },
      { grams: 500, price: 155, demoSale: 139 },
      { grams: 1000, price: 275, demoSale: 245 },
    ],
  },
  {
    slug: 'wildflower-honey',
    category: 'natural',
    photo: 'wildflower',
    name: t('Wildflower Honey', 'عسل الأزهار البرية'),
    description: t(
      'Golden honey from Türkiye with a light floral taste. The 850g jar comes with a wooden dipper.\n\nIt may crystallise over time. Stand the closed jar in warm water to make it runny again. Not suitable for children under 1 year.',
      'عسل ذهبي من تركيا بطعم زهري خفيف. يأتي برطمان 850 جم مع ملعقة عسل خشبية.\n\nقد يتبلور مع الوقت. ضع البرطمان مغلقًا في ماء دافئ ليعود سائلًا. لا يُعطى للأطفال دون السنة.',
    ),
    variants: [
      { grams: 250, price: 45 },
      { grams: 500, price: 85 },
      { grams: 850, price: 135, demoSale: 119 },
      { grams: 1000, price: 155 },
    ],
  },
  {
    slug: 'natural-honey',
    category: 'natural',
    photo: 'natural',
    name: t('Natural Honey', 'عسل طبيعي'),
    description: t(
      'Pale and creamy, with a mild sweetness. Easy to spread on toast or stir into yoghurt.\n\nKeep the lid closed and store in a cool, dry place. Not suitable for children under 1 year.',
      'عسل فاتح اللون وكريمي القوام بحلاوة معتدلة. سهل الدهن على الخبز أو المزج مع الزبادي.\n\nأحكم إغلاق البرطمان واحفظه في مكان بارد وجاف. لا يُعطى للأطفال دون السنة.',
    ),
    variants: [
      { grams: 250, price: 35 },
      { grams: 500, price: 65 },
      { grams: 1000, price: 115 },
    ],
  },
  {
    slug: 'kare-manuka-umf-20',
    category: 'manuka',
    photo: 'manuka20',
    name: t('KĀRE Mānuka Honey UMF 20+', 'عسل مانوكا كاري UMF 20+\u200e'),
    description: t(
      'Mānuka honey from New Zealand, graded UMF 20+. Dark and thick, with an earthy, herbal taste.\n\nStore below 25°C, away from sunlight. Not suitable for children under 1 year.',
      'عسل مانوكا من نيوزيلندا بدرجة UMF 20+\u200e. داكن وكثيف بطعم عشبي عميق.\n\nيُحفظ في درجة حرارة أقل من 25 مئوية بعيدًا عن أشعة الشمس. لا يُعطى للأطفال دون السنة.',
    ),
    variants: [{ grams: 250, price: 430 }],
  },
  {
    slug: 'kare-manuka-umf-25',
    category: 'manuka',
    photo: 'manuka25',
    name: t('KĀRE Mānuka Honey UMF 25+', 'عسل مانوكا كاري UMF 25+\u200e'),
    description: t(
      'Our highest Mānuka grade, UMF 25+, from New Zealand. Intense and dark, with a molasses finish.\n\nStore below 25°C, away from sunlight. Not suitable for children under 1 year.',
      'أعلى درجة مانوكا لدينا، UMF 25+\u200e، من نيوزيلندا. داكن ومركّز بنكهة الدبس.\n\nيُحفظ في درجة حرارة أقل من 25 مئوية بعيدًا عن أشعة الشمس. لا يُعطى للأطفال دون السنة.',
    ),
    variants: [{ grams: 130, price: 525 }],
  },
] satisfies {
  slug: string
  category: string
  photo: PhotoKey
  name: Localized
  description: Localized
  variants: { grams: number; price: number; demoSale?: number }[]
}[]

export const bundles = [
  {
    slug: 'manuka-umf-20-pair',
    demo: false,
    name: t('Mānuka UMF 20+ Pair', 'مجموعة مانوكا UMF 20+\u200e'),
    description: t('Two 250g jars of KĀRE Mānuka UMF 20+.', 'برطمانان 250 جم من مانوكا كاري UMF 20+\u200e.'),
    price: 820,
    items: [{ product: 'kare-manuka-umf-20', grams: 250, quantity: 2 }],
  },
  {
    slug: 'manuka-umf-25-pair',
    demo: false,
    name: t('Mānuka UMF 25+ Pair', 'مجموعة مانوكا UMF 25+\u200e'),
    description: t('Two 130g jars of KĀRE Mānuka UMF 25+.', 'برطمانان 130 جم من مانوكا كاري UMF 25+\u200e.'),
    price: 995,
    items: [{ product: 'kare-manuka-umf-25', grams: 130, quantity: 2 }],
  },
  {
    slug: 'honey-trio',
    demo: true,
    name: t('Honey Trio Box', 'صندوق العسل الثلاثي'),
    description: t(
      'One jar each of our Sidr, wildflower and natural honey.',
      'برطمان من كل من عسل السدر وعسل الأزهار البرية والعسل الطبيعي.',
    ),
    price: 150,
    items: [
      { product: 'sidr-honey', grams: 250, quantity: 1 },
      { product: 'wildflower-honey', grams: 250, quantity: 1 },
      { product: 'natural-honey', grams: 250, quantity: 1 },
    ],
  },
]

export const homepage = {
  hero: {
    title: t('Honey for every table in Qatar', 'عسل لكل مائدة في قطر'),
    text: t(
      'Sidr, wildflower and Mānuka honey. Choose your jars and order on WhatsApp.',
      'عسل السدر والأزهار البرية والمانوكا. اختر ما تحب واطلب عبر واتساب.',
    ),
    buttonLabel: t('Shop honey', 'تسوّق العسل'),
    trust: [
      { label: t('Delivery in Qatar', 'توصيل داخل قطر') },
      { label: t('Order on WhatsApp', 'الطلب عبر واتساب') },
      { label: t('Gift boxes for companies', 'صناديق هدايا للشركات') },
    ],
  },
  bestSellers: { title: t('Best sellers', 'الأكثر مبيعًا') },
  process: {
    title: t('How to order', 'كيف تطلب'),
    steps: [
      { icon: 'bag', title: t('Fill your bag', 'املأ سلتك'), text: t('Pick the honey and the jar size you want.', 'اختر نوع العسل وحجم البرطمان.') },
      { icon: 'message', title: t('Send it on WhatsApp', 'أرسلها عبر واتساب'), text: t('Your order is written for you. Just press send.', 'رسالة الطلب جاهزة، ما عليك سوى الإرسال.') },
      { icon: 'check', title: t('We confirm', 'نؤكد الطلب'), text: t('We reply with the delivery time and payment details.', 'نرد عليك بموعد التوصيل وتفاصيل الدفع.') },
      { icon: 'delivery', title: t('We deliver', 'نوصل إليك'), text: t('To your home or office, anywhere in Qatar.', 'إلى منزلك أو مكتبك في أي مكان في قطر.') },
    ],
  },
  story: {
    title: t('Shahr Al Asal means honeymoon', 'شهر العسل من قطر'),
    text: t(
      'We are a honey shop in Qatar. We sell Sidr, wildflower and natural honey under our own label, next to KĀRE Mānuka from New Zealand.',
      'نحن متجر عسل في قطر. نقدم عسل السدر والأزهار البرية والعسل الطبيعي بعلامتنا، إلى جانب عسل مانوكا كاري من نيوزيلندا.',
    ),
  },
  corporate: {
    title: t('Honey gifts for your company', 'هدايا عسل لشركتك'),
    text: t(
      'Ordering for staff, clients or an event? Tell us how many boxes you need and we will send you a price.',
      'تطلب لموظفيك أو عملائك أو لمناسبة؟ أخبرنا بعدد الصناديق وسنرسل لك السعر.',
    ),
  },
  faq: {
    items: [
      {
        question: t('How do I order?', 'كيف أطلب؟'),
        answer: t('Add honey to your bag, enter your name and phone number, then send the order on WhatsApp. We reply to confirm it.', 'أضف العسل إلى السلة، واكتب اسمك ورقم هاتفك، ثم أرسل الطلب عبر واتساب. سنرد عليك للتأكيد.'),
      },
      {
        question: t('Where do you deliver?', 'أين توصلون؟'),
        answer: t('We deliver in Qatar only. We confirm the time and any delivery charge on WhatsApp.', 'نوصل داخل قطر فقط. نؤكد الموعد ورسوم التوصيل إن وجدت عبر واتساب.'),
      },
      {
        question: t('My honey has crystallised. Is it still good?', 'تبلور العسل لدي. هل ما زال صالحًا؟'),
        answer: t('Yes. Honey crystallises naturally. Stand the closed jar in warm water, not boiling, and it will become runny again.', 'نعم. التبلور طبيعي في العسل. ضع البرطمان مغلقًا في ماء دافئ غير مغلي وسيعود سائلًا.'),
      },
      {
        question: t('Can I give honey to a baby?', 'هل يمكنني إعطاء العسل لرضيع؟'),
        answer: t('No. Honey is not safe for children under 1 year.', 'لا. العسل غير آمن للأطفال دون السنة.'),
      },
      {
        question: t('What does UMF mean on Mānuka honey?', 'ماذا تعني UMF على عسل المانوكا؟'),
        answer: t('UMF stands for Unique Mānuka Factor, a grading system from New Zealand. A higher number means a higher grade.', 'هي اختصار لـ Unique Mānuka Factor، نظام تصنيف من نيوزيلندا. كلما ارتفع الرقم ارتفعت الدرجة.'),
      },
      {
        question: t('Do you make gifts for companies?', 'هل تقدمون هدايا للشركات؟'),
        answer: t('Yes. Send us the number of boxes and the date on WhatsApp and we will reply with a price.', 'نعم. أرسل لنا عدد الصناديق والتاريخ عبر واتساب وسنرد عليك بالسعر.'),
      },
    ],
  },
}

export const uses = {
  title: t('Find the right jar', 'اختر العسل المناسب'),
  cards: [
    { title: t('For breakfast', 'للفطور'), text: t('Creamy natural honey for toast and yoghurt.', 'عسل طبيعي كريمي للخبز والزبادي.'), image: 'natural', link: { relationTo: 'products', slug: 'natural-honey' } },
    { title: t('With tea', 'مع الشاي'), text: t('Light, floral wildflower honey.', 'عسل أزهار برية بطعم زهري خفيف.'), image: 'wildflower', link: { relationTo: 'products', slug: 'wildflower-honey' } },
    { title: t('For the majlis', 'للمجلس'), text: t('Rich Sidr honey to share with guests.', 'عسل سدر غني لضيوفك.'), image: 'sidr', link: { relationTo: 'products', slug: 'sidr-honey' } },
    { title: t('For Mānuka lovers', 'لمحبي المانوكا'), text: t('UMF 20+ and 25+ from New Zealand.', 'بدرجتي UMF 20+\u200e و25+\u200e من نيوزيلندا.'), image: 'manuka25', link: { relationTo: 'categories', slug: 'manuka' } },
  ],
} satisfies {
  title: Localized
  cards: { title: Localized; text: Localized; image: PhotoKey; link: { relationTo: 'products' | 'categories'; slug: string } }[]
}

export const settings = {
  whatsappNumber: '919605655712',
  // WhatsApp shows text between asterisks in bold.
  orderTemplate: t(
    '*New order for Honeymoon*\nOrder number: {{order}}\n\n{{items}}\n\n*Total: {{total}}*\n\nName: {{name}}\nPhone: {{phone}}\nNote: {{note}}\n\nPlease confirm my order and delivery time.',
    '*طلب جديد من شهر العسل*\nرقم الطلب: {{order}}\n\n{{items}}\n\n*الإجمالي: {{total}}*\n\nالاسم: {{name}}\nالهاتف: {{phone}}\nملاحظة: {{note}}\n\nيرجى تأكيد الطلب وموعد التوصيل.',
  ),
  quoteMessage: t(
    '*Company gift request*\n\nCompany:\nNumber of boxes:\nDate needed:\n\nPlease send me your prices.',
    '*طلب هدايا للشركات*\n\nالشركة:\nعدد الصناديق:\nالتاريخ المطلوب:\n\nيرجى إرسال الأسعار.',
  ),
  deliveryNote: t(
    'Delivery time and any charge are confirmed on WhatsApp.',
    'يتم تأكيد موعد التوصيل والرسوم إن وجدت عبر واتساب.',
  ),
  address: t('Doha, Qatar', 'الدوحة، قطر'),
}

export const demoOffer = t('New Year offer on selected jars', 'عرض العام الجديد على برطمانات مختارة')

/** Stand-ins for the owner's real details. Only the demo seed adds them. */
export const sampleSettings = {
  companyName: t('Sample Company W.L.L.', 'شركة تجريبية ذ.م.م.'),
  commercialRegistration: 'SAMPLE-000000',
  email: 'sample@example.com',
  address: t('Sample Street 1, Doha, Qatar', 'شارع تجريبي 1، الدوحة، قطر'),
}

const SAMPLE_NOTE = t('Sample text. Replace it before launch.', 'نص تجريبي. استبدله قبل الإطلاق.')

export const samplePages = [
  {
    slug: 'contact',
    name: t('Contact', 'تواصل معنا'),
    text: t(
      `${SAMPLE_NOTE.en}\n\nThe quickest way to reach us is WhatsApp. The number is at the bottom of every page.\n\nSample hours: Saturday to Thursday, 9 am to 9 pm. Friday, 2 pm to 9 pm.`,
      `${SAMPLE_NOTE.ar}\n\nأسرع طريقة للتواصل معنا هي واتساب. الرقم موجود أسفل كل صفحة.\n\nأوقات تجريبية: السبت إلى الخميس من 9 صباحًا إلى 9 مساءً، والجمعة من 2 ظهرًا إلى 9 مساءً.`,
    ),
  },
  {
    slug: 'delivery',
    name: t('Delivery', 'التوصيل'),
    text: t(
      `${SAMPLE_NOTE.en}\n\nWe deliver in Qatar only.\n\nSample time: 1 to 2 days after we confirm your order.\n\nSample charge: QAR 20. Free for orders over QAR 200.`,
      `${SAMPLE_NOTE.ar}\n\nنوصل داخل قطر فقط.\n\nمدة تجريبية: من يوم إلى يومين بعد تأكيد الطلب.\n\nرسوم تجريبية: 20 ريالًا. مجانًا للطلبات فوق 200 ريال.`,
    ),
  },
  {
    slug: 'returns',
    name: t('Returns and refunds', 'الإرجاع والاسترداد'),
    text: t(
      `${SAMPLE_NOTE.en}\n\nIf a jar arrives broken or is not what you ordered, send us a photo on WhatsApp within 2 days. We will replace it or return your money.\n\nHoney is food, so we cannot take back a jar once its seal is open.`,
      `${SAMPLE_NOTE.ar}\n\nإذا وصل البرطمان مكسورًا أو مختلفًا عن طلبك، أرسل لنا صورة عبر واتساب خلال يومين. سنستبدله أو نعيد لك المبلغ.\n\nالعسل منتج غذائي، لذلك لا يمكننا استرجاع برطمان بعد فتح غطائه المختوم.`,
    ),
  },
  {
    slug: 'terms',
    name: t('Terms and conditions', 'الشروط والأحكام'),
    text: t(
      `${SAMPLE_NOTE.en}\n\nYour order is placed when you send it on WhatsApp and we confirm it.\n\nPrices are in Qatari riyal. Offers end on the date shown.\n\nIf a jar is out of stock, we tell you before you pay.`,
      `${SAMPLE_NOTE.ar}\n\nيُعد الطلب مؤكدًا بعد إرساله عبر واتساب وردّنا بالتأكيد.\n\nالأسعار بالريال القطري. تنتهي العروض في التاريخ المعروض.\n\nإذا لم يتوفر أحد المنتجات فسنخبرك قبل الدفع.`,
    ),
  },
  {
    slug: 'privacy',
    name: t('Privacy policy', 'سياسة الخصوصية'),
    text: t(
      `${SAMPLE_NOTE.en}\n\nWe use your name, phone number and note only to prepare and deliver your order.\n\nYour bag is saved in your own browser. When you place an order, we save it with these details, and you send it to us on WhatsApp.\n\nTo have your details deleted, message us on WhatsApp.`,
      `${SAMPLE_NOTE.ar}\n\nنستخدم اسمك ورقم هاتفك وملاحظتك لتجهيز طلبك وتوصيله فقط.\n\nتُحفظ سلتك في متصفحك. وعند الطلب نحفظ طلبك مع هذه البيانات، ثم ترسله إلينا عبر واتساب.\n\nلحذف بياناتك، راسلنا عبر واتساب.`,
    ),
  },
]
