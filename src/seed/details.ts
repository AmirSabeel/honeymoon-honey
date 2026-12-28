/**
 * Adds the product page sections to products that have none: `bun run details`.
 * Text already written in the admin is left alone.
 */
import type { Payload } from 'payload'

import type { Localized } from './content'
import { pick, withRowIds } from './localize'

const t = (en: string, ar: string): Localized => ({ en, ar })

interface Details {
  origin?: Localized
  howToEnjoy: Localized
  highlights: { title: Localized; items: { title: Localized; text: Localized }[] }
  about: { sections: { title: Localized; text: Localized }[]; points: { text: Localized }[] }
}

const notForBabies = { text: t('Not for children under 1 year', 'لا يُعطى للأطفال دون السنة') }

const umfSection = {
  title: t('What does UMF mean?', 'ماذا تعني UMF؟'),
  text: t(
    'UMF stands for Unique Mānuka Factor, a grading system from New Zealand. It measures natural compounds in the honey, including methylglyoxal (MGO). A higher number means a higher grade.',
    'هي اختصار لـ Unique Mānuka Factor، نظام تصنيف من نيوزيلندا. يقيس مركبات طبيعية في العسل، منها الميثيل جليوكسال (MGO). كلما ارتفع الرقم ارتفعت الدرجة.',
  ),
}

const manukaOrigin = t(
  'Mānuka honey is made by bees that feed on the flowers of the Mānuka bush, which is native to New Zealand. KĀRE Mānuka is a product of New Zealand.',
  'يصنع النحل عسل المانوكا من أزهار شجيرة المانوكا التي تنمو طبيعيًا في نيوزيلندا. مانوكا كاري منتج نيوزيلندي.',
)

export const productDetails: Record<string, Details> = {
  'sidr-honey': {
    origin: t(
      'Sidr honey is made by bees that feed on the blossom of the Sidr tree, a hardy desert tree known across Arabia.',
      'يصنع النحل عسل السدر من أزهار شجرة السدر، وهي شجرة صحراوية معروفة في الجزيرة العربية.',
    ),
    howToEnjoy: t(
      'By the spoon, or with warm bread and cream.\n\nServe a small bowl with dates and Arabic coffee.',
      'بالملعقة، أو مع الخبز الدافئ والقشطة.\n\nقدّمه في وعاء صغير مع التمر والقهوة العربية.',
    ),
    highlights: {
      title: t('What makes our Sidr special', 'ما يميز عسل السدر لدينا'),
      items: [
        {
          title: t('From Sidr blossom', 'من أزهار السدر'),
          text: t('Made by bees on the flowers of the Sidr tree.', 'يصنعه النحل من أزهار شجرة السدر.'),
        },
        {
          title: t('Dark amber', 'عنبر داكن'),
          text: t('A deep, clear colour that glows in the light.', 'لون عميق وصافٍ يتوهج في الضوء.'),
        },
        {
          title: t('Caramel and date', 'كراميل وتمر'),
          text: t('A warm, rich taste that lingers.', 'طعم دافئ وغني يدوم.'),
        },
        {
          title: t('Made to share', 'للمشاركة'),
          text: t(
            'Thick enough to spoon over bread and cream for your guests.',
            'قوام كثيف يُقدَّم مع الخبز والقشطة لضيوفك.',
          ),
        },
      ],
    },
    about: {
      sections: [
        {
          title: t('What is Sidr honey?', 'ما هو عسل السدر؟'),
          text: t(
            'Sidr honey comes from the blossom of the Sidr tree, a kind of jujube. It is one of the best known honeys in the Gulf, and a common choice for guests and gifts.\n\nOurs is dark amber and thick, with a warm caramel and date taste.',
            'يأتي عسل السدر من أزهار شجرة السدر، المعروفة أيضًا بشجرة النبق. وهو من أشهر أنواع العسل في الخليج، وخيار شائع للضيافة والهدايا.\n\nعسلنا كثيف بلون العنبر الداكن، بطعم دافئ من الكراميل والتمر.',
          ),
        },
        {
          title: t(
            'How is it different from wildflower honey?',
            'ما الفرق بينه وبين عسل الأزهار البرية؟',
          ),
          text: t(
            'Wildflower honey comes from many kinds of flowers and tastes light and floral. Sidr is darker, thicker and richer.',
            'يأتي عسل الأزهار البرية من أنواع كثيرة من الأزهار وطعمه زهري خفيف. أما السدر فأغمق لونًا وأكثف قوامًا وأغنى طعمًا.',
          ),
        },
      ],
      points: [
        { text: t('Dark amber and thick', 'عنبر داكن وقوام كثيف') },
        { text: t('Caramel and date taste', 'بطعم الكراميل والتمر') },
        { text: t('For the majlis and gifts', 'للمجلس والهدايا') },
        notForBabies,
      ],
    },
  },
  'wildflower-honey': {
    origin: t(
      'From Türkiye. Bees gather it from many kinds of wild flowers, not from one plant.',
      'من تركيا. يجمعه النحل من أنواع كثيرة من الأزهار البرية، لا من نبات واحد.',
    ),
    howToEnjoy: t(
      'Stir it into warm tea, or pour it over pancakes and fruit.\n\nUse the wooden dipper that comes with the 850g jar.',
      'أضفه إلى الشاي الدافئ، أو اسكبه على الفطائر والفواكه.\n\nاستخدم ملعقة العسل الخشبية المرفقة مع برطمان 850 جم.',
    ),
    highlights: {
      title: t('What makes our wildflower honey special', 'ما يميز عسل الأزهار البرية لدينا'),
      items: [
        {
          title: t('Many flowers', 'أزهار كثيرة'),
          text: t('Gathered from a mix of wild blossom.', 'من خليط من الأزهار البرية.'),
        },
        {
          title: t('From Türkiye', 'من تركيا'),
          text: t('A golden honey with a light floral taste.', 'عسل ذهبي بطعم زهري خفيف.'),
        },
        {
          title: t('Everyday honey', 'عسل لكل يوم'),
          text: t('Good in tea, on pancakes and in baking.', 'مناسب للشاي والفطائر والخبز.'),
        },
        {
          title: t('Dipper included', 'مع ملعقة خشبية'),
          text: t(
            'The 850g jar comes with a wooden honey dipper.',
            'يأتي برطمان 850 جم مع ملعقة عسل خشبية.',
          ),
        },
      ],
    },
    about: {
      sections: [
        {
          title: t('What is wildflower honey?', 'ما هو عسل الأزهار البرية؟'),
          text: t(
            'Wildflower honey is made from the nectar of many flowers that bloom near the hive. That gives it a light, floral taste that suits everyday use.',
            'يُصنع عسل الأزهار البرية من رحيق أزهار كثيرة تتفتح قرب الخلية. وهذا يمنحه طعمًا زهريًا خفيفًا يناسب كل يوم.',
          ),
        },
        {
          title: t('Why does honey crystallise?', 'لماذا يتبلور العسل؟'),
          text: t(
            'It is natural, and the honey is still good. Stand the closed jar in warm water, not boiling, and it will become runny again.',
            'التبلور طبيعي ويبقى العسل صالحًا. ضع البرطمان مغلقًا في ماء دافئ غير مغلي وسيعود سائلًا.',
          ),
        },
      ],
      points: [
        { text: t('Light floral taste', 'طعم زهري خفيف') },
        { text: t('From Türkiye', 'من تركيا') },
        { text: t('For tea, pancakes and baking', 'للشاي والفطائر والخبز') },
        notForBabies,
      ],
    },
  },
  // We do not know where this honey is from, so it has no origin until the owner adds one.
  'natural-honey': {
    howToEnjoy: t(
      'Spread it on toast, or stir it into yoghurt and porridge.\n\nUse a clean, dry spoon each time.',
      'ادهنه على الخبز المحمص، أو امزجه مع الزبادي والشوفان.\n\nاستخدم ملعقة نظيفة وجافة في كل مرة.',
    ),
    highlights: {
      title: t('What makes our natural honey special', 'ما يميز العسل الطبيعي لدينا'),
      items: [
        {
          title: t('Creamy', 'كريمي'),
          text: t('Smooth and thick, so it stays on the bread.', 'ناعم وكثيف فيبقى على الخبز.'),
        },
        {
          title: t('Pale colour', 'لون فاتح'),
          text: t('Light and soft, from the jar to the spoon.', 'فاتح وناعم من البرطمان إلى الملعقة.'),
        },
        {
          title: t('Mild sweetness', 'حلاوة معتدلة'),
          text: t(
            'A gentle taste that does not cover other flavours.',
            'طعم لطيف لا يطغى على النكهات الأخرى.',
          ),
        },
        {
          title: t('For breakfast', 'للفطور'),
          text: t(
            'On toast, in yoghurt or with porridge.',
            'على الخبز المحمص أو مع الزبادي أو الشوفان.',
          ),
        },
      ],
    },
    about: {
      sections: [
        {
          title: t('Why is some honey pale and creamy?', 'لماذا يكون بعض العسل فاتحًا وكريميًا؟'),
          text: t(
            'Honey is not always clear and runny. When its natural sugars form very fine crystals, it turns pale, thick and smooth. That makes it easy to spread.',
            'لا يكون العسل دائمًا صافيًا وسائلًا. عندما تكوّن سكرياته الطبيعية بلورات دقيقة جدًا يصبح فاتحًا وكثيفًا وناعمًا، فيسهل دهنه.',
          ),
        },
        {
          title: t('Which jar size should I choose?', 'أي حجم أختار؟'),
          text: t(
            'Take 250g to try it, 500g for one or two people, and 1kg for a family breakfast table.',
            'اختر 250 جم للتجربة، و500 جم لشخص أو شخصين، و1 كجم لمائدة فطور العائلة.',
          ),
        },
      ],
      points: [
        { text: t('Pale and creamy', 'فاتح وكريمي') },
        { text: t('Mild sweetness', 'حلاوة معتدلة') },
        { text: t('Easy to spread', 'سهل الدهن') },
        notForBabies,
      ],
    },
  },
  'kare-manuka-umf-20': {
    origin: manukaOrigin,
    howToEnjoy: t(
      'Take a teaspoon on its own, or put it over yoghurt.\n\nLet hot drinks cool a little before you stir it in.',
      'ملعقة صغيرة وحدها، أو فوق الزبادي.\n\nاترك المشروبات الساخنة تبرد قليلًا قبل إضافته.',
    ),
    highlights: {
      title: t('What makes Mānuka UMF 20+ special', 'ما يميز مانوكا UMF 20+\u200e'),
      items: [
        {
          title: t('Graded UMF 20+', 'بدرجة UMF 20+\u200e'),
          text: t(
            'A high grade, printed on the front of the jar.',
            'درجة عالية مطبوعة على واجهة البرطمان.',
          ),
        },
        {
          title: t('From New Zealand', 'من نيوزيلندا'),
          text: t('Home of the Mānuka bush.', 'موطن شجيرة المانوكا.'),
        },
        {
          title: t('Earthy and herbal', 'طعم عشبي عميق'),
          text: t('A deep taste, less sweet than most honey.', 'أقل حلاوة من معظم أنواع العسل.'),
        },
        {
          title: t('Dark and thick', 'داكن وكثيف'),
          text: t('Good by the spoon or over yoghurt.', 'لذيذ بالملعقة أو فوق الزبادي.'),
        },
      ],
    },
    about: {
      sections: [
        umfSection,
        {
          title: t('UMF 20+ or UMF 25+?', 'UMF 20+\u200e أم UMF 25+\u200e؟'),
          text: t(
            'Both are high grades. UMF 20+ comes in a larger 250g jar and has an earthy, herbal taste. UMF 25+ is our highest grade and comes in a 130g jar.',
            'كلاهما من الدرجات العالية. يأتي UMF 20+\u200e في برطمان أكبر بوزن 250 جم وبطعم عشبي عميق. أما UMF 25+\u200e فهو أعلى درجة لدينا ويأتي في برطمان 130 جم.',
          ),
        },
      ],
      points: [
        { text: t('Grade: UMF 20+', 'الدرجة: UMF 20+\u200e') },
        { text: t('Product of New Zealand', 'منتج نيوزيلندي') },
        { text: t('250g jar', 'برطمان 250 جم') },
        notForBabies,
      ],
    },
  },
  'kare-manuka-umf-25': {
    origin: manukaOrigin,
    howToEnjoy: t(
      'Take a small teaspoon on its own and let it melt slowly.\n\nLet hot drinks cool a little before you stir it in.',
      'ملعقة صغيرة وحدها، واتركها تذوب ببطء.\n\nاترك المشروبات الساخنة تبرد قليلًا قبل إضافته.',
    ),
    highlights: {
      title: t('What makes Mānuka UMF 25+ special', 'ما يميز مانوكا UMF 25+\u200e'),
      items: [
        {
          title: t('Our highest grade', 'أعلى درجة لدينا'),
          text: t(
            'UMF 25+, printed on the front of the jar.',
            'درجة UMF 25+\u200e مطبوعة على واجهة البرطمان.',
          ),
        },
        {
          title: t('From New Zealand', 'من نيوزيلندا'),
          text: t('Home of the Mānuka bush.', 'موطن شجيرة المانوكا.'),
        },
        {
          title: t('Molasses finish', 'نكهة الدبس'),
          text: t('Intense and dark, with a taste that lingers.', 'داكن ومركّز بطعم يدوم.'),
        },
        {
          title: t('A fine gift', 'هدية راقية'),
          text: t('A small jar for someone who loves honey.', 'برطمان صغير لمن يحب العسل.'),
        },
      ],
    },
    about: {
      sections: [
        umfSection,
        {
          title: t('UMF 25+ or UMF 20+?', 'UMF 25+\u200e أم UMF 20+\u200e؟'),
          text: t(
            'UMF 25+ is our highest grade and comes in a 130g jar. For more honey in one jar, look at UMF 20+ in 250g.',
            'درجة UMF 25+\u200e هي الأعلى لدينا وتأتي في برطمان 130 جم. إذا أردت كمية أكبر فاختر UMF 20+\u200e بوزن 250 جم.',
          ),
        },
      ],
      points: [
        { text: t('Grade: UMF 25+', 'الدرجة: UMF 25+\u200e') },
        { text: t('Product of New Zealand', 'منتج نيوزيلندي') },
        { text: t('130g jar', 'برطمان 130 جم') },
        notForBabies,
      ],
    },
  },
}

export async function addProductDetails(payload: Payload) {
  const context = { skipRevalidate: true }
  let added = 0
  for (const [slug, details] of Object.entries(productDetails)) {
    const { docs } = await payload.find({
      collection: 'products',
      where: { slug: { equals: slug } },
      depth: 0,
    })
    const product = docs[0]
    const written =
      product?.origin ||
      product?.howToEnjoy ||
      product?.highlights?.title ||
      product?.highlights?.items?.length ||
      product?.about?.sections?.length ||
      product?.about?.points?.length
    if (!product || written) continue
    const target = { collection: 'products', id: product.id, depth: 0, context } as const
    const saved = await payload.update({
      ...target,
      data: pick(details, 'en') as never,
      locale: 'en',
    })
    await payload.update({
      ...target,
      data: withRowIds(pick(details, 'ar'), saved) as never,
      locale: 'ar',
    })
    added++
  }
  payload.logger.info(`Added page sections to ${added} products.`)
}
