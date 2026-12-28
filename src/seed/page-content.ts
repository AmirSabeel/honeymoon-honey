import type { Localized } from './content'

interface HelpPage {
  slug: string
  name: Localized
  text: Localized
}

/** Starter help pages. Fill in every "[Add: …]" and "[أضف: …]" in the admin before launch. */
export const helpPages: HelpPage[] = [
  {
    slug: 'contact',
    name: { en: 'Contact', ar: 'تواصل معنا' },
    text: {
      en: `The quickest way to reach us is WhatsApp. You will find the link at the bottom of every page.

## When we reply
[Add: opening days and hours]

Messages sent outside these hours are answered when we open.

## About an order
Send us your order number if you have one. It starts with HM and is in your WhatsApp order message.

If something is wrong with a jar, add a photo so we can help you faster.

## Company and event gifts
Tell us the following and we will send you a price:
- The number of boxes
- The date you need them
- Your budget, if you have one

## Other ways to reach us
Email: [Add: email address]

Address: [Add: shop or office address, and whether customers can visit]`,
      ar: `أسرع طريقة للتواصل معنا هي واتساب. تجد الرابط أسفل كل صفحة.

## أوقات الرد
[أضف: أيام وساعات العمل]

نرد على الرسائل المرسلة خارج هذه الأوقات عند بدء العمل.

## الاستفسار عن طلب
أرسل لنا رقم طلبك إن وُجد. يبدأ الرقم بالحرفين HM وتجده في رسالة الطلب على واتساب.

إذا كانت هناك مشكلة في أحد البرطمانات، فأرفق صورة لنساعدك بشكل أسرع.

## هدايا الشركات والمناسبات
أخبرنا بما يلي وسنرسل لك السعر:
- عدد الصناديق
- التاريخ المطلوب
- الميزانية إن وُجدت

## طرق أخرى للتواصل
البريد الإلكتروني: [أضف: عنوان البريد الإلكتروني]

العنوان: [أضف: عنوان المتجر أو المكتب، وهل يمكن للعملاء زيارته]`,
    },
  },
  {
    slug: 'delivery',
    name: { en: 'Delivery', ar: 'التوصيل' },
    text: {
      en: `We deliver in Qatar only. We confirm your delivery time and any charge on WhatsApp before we send your order.

## Delivery time
[Add: usual delivery time after an order is confirmed]

Tell us if you need your order by a certain date, and we will let you know if we can do it.

## Delivery charge
[Add: delivery charge, and the order total for free delivery if you offer it]

The total in your bag does not include delivery.

## Your address
Send us these details on WhatsApp when we confirm your order:
- Area, street and building number
- Floor and apartment or office number
- A phone number the driver can call

## Sending a gift
Write your gift message in the order note. If the order is going to someone else, give us their name, phone number and address.

## When your order arrives
Please check the jars when you receive them. If one is broken or is not what you ordered, see our Returns and refunds page.`,
      ar: `نوصل داخل قطر فقط. نؤكد لك موعد التوصيل والرسوم إن وُجدت عبر واتساب قبل إرسال طلبك.

## مدة التوصيل
[أضف: مدة التوصيل المعتادة بعد تأكيد الطلب]

أخبرنا إذا كنت تحتاج طلبك قبل تاريخ معين، وسنخبرك إن كان ذلك ممكنًا.

## رسوم التوصيل
[أضف: رسوم التوصيل، والحد الأدنى للتوصيل المجاني إن وُجد]

الإجمالي الظاهر في السلة لا يشمل التوصيل.

## عنوانك
أرسل لنا هذه التفاصيل عبر واتساب عند تأكيد طلبك:
- المنطقة والشارع ورقم المبنى
- الطابق ورقم الشقة أو المكتب
- رقم هاتف يمكن للسائق الاتصال به

## إرسال هدية
اكتب رسالة الهدية في ملاحظة الطلب. وإذا كان الطلب لشخص آخر، فأرسل لنا اسمه ورقم هاتفه وعنوانه.

## عند وصول طلبك
يرجى فحص البرطمانات عند الاستلام. إذا كان أحدها مكسورًا أو مختلفًا عن طلبك، فراجع صفحة الإرجاع والاسترداد.`,
    },
  },
  {
    slug: 'returns',
    name: { en: 'Returns and refunds', ar: 'الإرجاع والاسترداد' },
    text: {
      en: `If a jar arrives broken, faulty or is not what you ordered, we will replace it or return your money.

## Tell us about a problem
Message us on WhatsApp within [Add: number of days] of delivery with:
- Your order number
- A photo of the jar and its label
- A short note about what is wrong

Please keep the jar until we reply.

## If you change your mind
[Add: whether you accept unopened jars back, within how many days, and who pays for collection]

Honey is food, so we cannot take back a jar once its seal is open, unless there is a problem with it.

## Honey that has set
Natural honey can turn thick or grainy over time. This is normal and is not a fault. To make it runny again, stand the closed jar in warm water, not boiling water.

## Refunds
[Add: how refunds are paid and how long they take]

## Cancelling an order
Message us on WhatsApp as soon as you can. You can cancel free of charge until your order is sent out.

## Your rights
Nothing on this page limits the rights you have under the laws of Qatar.`,
      ar: `إذا وصل البرطمان مكسورًا أو معيبًا أو مختلفًا عن طلبك، فسنستبدله أو نعيد لك المبلغ.

## الإبلاغ عن مشكلة
راسلنا عبر واتساب خلال [أضف: عدد الأيام] من التوصيل مع:
- رقم طلبك
- صورة للبرطمان وملصقه
- وصف قصير للمشكلة

يرجى الاحتفاظ بالبرطمان حتى نرد عليك.

## إذا غيّرت رأيك
[أضف: هل تقبلون إرجاع البرطمانات غير المفتوحة، وخلال كم يوم، ومن يتحمل تكلفة الاستلام]

العسل منتج غذائي، لذلك لا يمكننا استرجاع برطمان بعد فتح غطائه المختوم، إلا إذا كانت فيه مشكلة.

## تبلور العسل
قد يصبح العسل الطبيعي كثيفًا أو محببًا مع الوقت. هذا أمر طبيعي وليس عيبًا. لإعادته سائلًا، ضع البرطمان مغلقًا في ماء دافئ غير مغلي.

## استرداد المبلغ
[أضف: طريقة رد المبلغ والمدة التي يستغرقها]

## إلغاء الطلب
راسلنا عبر واتساب في أقرب وقت. يمكنك الإلغاء مجانًا قبل خروج طلبك للتوصيل.

## حقوقك
لا يحد أي شيء في هذه الصفحة من حقوقك بموجب قوانين دولة قطر.`,
    },
  },
  {
    slug: 'terms',
    name: { en: 'Terms and conditions', ar: 'الشروط والأحكام' },
    text: {
      en: `These terms apply when you use this website and order from us. Please read them before you order.

## Who we are
This shop is run by [Add: registered company name], commercial registration number [Add: CR number], in Qatar.

## How an order works
Choosing jars on this website does not place an order by itself.
- You add your name and phone number, and WhatsApp opens with your order written out.
- You press send.
- We reply to confirm the jars, the delivery time and the full price.

Your order is accepted only when we confirm it on WhatsApp.

## Prices and offers
Prices are in Qatari riyal. The total in your bag does not include delivery.

An offer ends on the date shown, or earlier if the jars run out. If a price on the website is clearly wrong, we will tell you the right price before we confirm, and you can cancel.

## Payment
[Add: payment methods, and when customers pay]

## Stock
If a jar is out of stock, we will tell you before you pay. You can choose another one or cancel.

## Product information
Honey is a natural product, so its colour, taste and thickness can vary from the photos and from jar to jar.

Honey is a food, not a medicine. Do not give honey to babies under one year old. If you have an allergy or a health condition, ask your doctor first.

## Delivery and returns
Our Delivery page and our Returns and refunds page are part of these terms.

## Website content
The text, photos and logos on this website belong to us or to our suppliers. Please ask before you use them.

## Law
These terms follow the laws of Qatar.

## Changes
We may update these terms. The terms on this page when you order are the ones that apply to that order.

Last updated: [Add: date]`,
      ar: `تنطبق هذه الشروط عند استخدامك هذا الموقع والطلب منا. يرجى قراءتها قبل الطلب.

## من نحن
تدير هذا المتجر [أضف: اسم الشركة المسجّل]، سجل تجاري رقم [أضف: رقم السجل التجاري]، في قطر.

## كيف يتم الطلب
اختيار البرطمانات في هذا الموقع لا يُعد طلبًا بحد ذاته.
- تضيف اسمك ورقم هاتفك، فيفتح واتساب وفيه طلبك مكتوبًا.
- تضغط إرسال.
- نرد عليك لتأكيد البرطمانات وموعد التوصيل والسعر الكامل.

لا يُعد طلبك مقبولًا إلا بعد أن نؤكده عبر واتساب.

## الأسعار والعروض
الأسعار بالريال القطري. الإجمالي الظاهر في السلة لا يشمل التوصيل.

ينتهي العرض في التاريخ المعروض، أو قبل ذلك إذا نفدت الكمية. وإذا كان سعر في الموقع خاطئًا بشكل واضح، فسنخبرك بالسعر الصحيح قبل التأكيد، ويمكنك الإلغاء.

## الدفع
[أضف: طرق الدفع وموعد الدفع]

## التوفر
إذا لم يتوفر أحد المنتجات، فسنخبرك قبل الدفع. ويمكنك اختيار منتج آخر أو الإلغاء.

## معلومات المنتجات
العسل منتج طبيعي، لذلك قد يختلف لونه وطعمه وكثافته عن الصور ومن برطمان إلى آخر.

العسل غذاء وليس دواء. لا تُعطِ العسل للأطفال دون عمر السنة. وإذا كانت لديك حساسية أو حالة صحية، فاستشر طبيبك أولًا.

## التوصيل والإرجاع
صفحة التوصيل وصفحة الإرجاع والاسترداد جزء من هذه الشروط.

## محتوى الموقع
النصوص والصور والشعارات في هذا الموقع ملك لنا أو لموردينا. يرجى سؤالنا قبل استخدامها.

## القانون
تخضع هذه الشروط لقوانين دولة قطر.

## التغييرات
قد نحدّث هذه الشروط. وتنطبق على طلبك الشروط المنشورة في هذه الصفحة وقت الطلب.

آخر تحديث: [أضف: التاريخ]`,
    },
  },
  {
    slug: 'privacy',
    name: { en: 'Privacy policy', ar: 'سياسة الخصوصية' },
    text: {
      en: `This page explains what details we keep when you order, why we keep them, and how to have them deleted.

## Who is responsible
[Add: registered company name] is responsible for your details.

## What we save
When you press Order on WhatsApp, this website saves:
- Your name and phone number
- Your email address, if you give one
- Your note, if you write one
- The items, prices and total
- The language you used

This is saved before WhatsApp opens, so we have it even if you do not press send.

When you message us on WhatsApp, we also receive what you send there, such as your delivery address.

## Why we use it
We use your details to confirm, prepare and deliver your order, and to help you if there is a problem with it.

## What stays on your device
Your bag is saved in your own browser so it is still there when you come back. You can clear it by emptying your bag or clearing your browser data.

Our website host also handles technical details, such as your IP address, to run the site. We use your IP address for a short time to stop repeated false orders.

## Who else sees it
- WhatsApp, which handles messages under its own privacy policy
- The companies that host our website and its data, which may be outside Qatar
- The driver, who gets only what is needed to deliver your order

We do not sell your details.

## How long we keep it
[Add: how long you keep orders]

## Your choices
Message us on WhatsApp to see, correct or delete your details. We may need to keep some order records if the law requires it.

## Changes
If we change this policy, we will update this page.

Last updated: [Add: date]`,
      ar: `توضح هذه الصفحة البيانات التي نحتفظ بها عند الطلب، وسبب ذلك، وكيفية حذفها.

## الجهة المسؤولة
[أضف: اسم الشركة المسجّل] هي المسؤولة عن بياناتك.

## ما الذي نحفظه
عند الضغط على زر الطلب عبر واتساب، يحفظ هذا الموقع:
- اسمك ورقم هاتفك
- بريدك الإلكتروني إن أدخلته
- ملاحظتك إن كتبتها
- المنتجات والأسعار والإجمالي
- اللغة التي استخدمتها

تُحفظ هذه البيانات قبل فتح واتساب، لذلك تصلنا حتى إذا لم تضغط إرسال.

وعندما تراسلنا عبر واتساب، نستلم أيضًا ما ترسله هناك، مثل عنوان التوصيل.

## لماذا نستخدمها
نستخدم بياناتك لتأكيد طلبك وتجهيزه وتوصيله، ولمساعدتك إذا حدثت مشكلة فيه.

## ما يبقى على جهازك
تُحفظ سلتك في متصفحك لتجدها عند عودتك. ويمكنك حذفها بإفراغ السلة أو مسح بيانات المتصفح.

تعالج الجهة المستضيفة لموقعنا أيضًا بيانات تقنية، مثل عنوان IP، لتشغيل الموقع. ونستخدم عنوان IP لفترة قصيرة لمنع الطلبات الوهمية المتكررة.

## من يطّلع عليها أيضًا
- واتساب، الذي يعالج الرسائل وفق سياسة الخصوصية الخاصة به
- الشركات التي تستضيف موقعنا وبياناته، وقد تكون خارج قطر
- السائق، ويحصل فقط على ما يلزم لتوصيل طلبك

نحن لا نبيع بياناتك.

## مدة الاحتفاظ بها
[أضف: مدة الاحتفاظ بالطلبات]

## خياراتك
راسلنا عبر واتساب للاطلاع على بياناتك أو تصحيحها أو حذفها. وقد نحتاج إلى الاحتفاظ ببعض سجلات الطلبات إذا ألزمنا القانون بذلك.

## التغييرات
إذا غيّرنا هذه السياسة، فسنحدّث هذه الصفحة.

آخر تحديث: [أضف: التاريخ]`,
    },
  },
]
