export const LOCALES = ['en', 'ur'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_META: Record<
  Locale,
  { label: string; htmlLang: string; dir: 'ltr' | 'rtl' }
> = {
  en: { label: 'EN', htmlLang: 'en', dir: 'ltr' },
  ur: { label: 'اردو', htmlLang: 'ur', dir: 'rtl' },
};

const en = {
  nav: {
    home: 'Home',
    destinations: 'Destinations',
    tools: 'Tools',
    assistant: 'Assistant',
    about: 'About',
    blog: 'Blog',
    news: 'News',
    contact: 'Contact',
    planTrip: 'Plan a Trip',
    wishlist: 'Wishlist',
    menu: 'Toggle menu',
  },
  theme: {
    light: 'Light theme',
    dark: 'Dark theme',
  },
  language: {
    label: 'Language',
    switchToUrdu: 'Switch to Urdu',
    switchToEnglish: 'Switch to English',
  },
  wishlist: {
    save: 'Save to wishlist',
    saved: 'Saved to wishlist',
    empty: 'No saved destinations yet.',
    browse: 'Browse destinations',
  },
  compare: {
    add: 'Add to compare',
    added: 'In compare list',
    full: 'Compare list is full (3 destinations)',
  },
  chat: {
    open: 'Open live chat',
    close: 'Close chat',
    title: 'Travel guide',
  },
  alerts: {
    label: 'Travel alerts',
    more: 'Road status & alerts',
  },
  common: {
    print: 'Print / save PDF',
    book: 'Request to book',
  },
  home: {
    hero: {
      eyebrow: '35.8°N · 75.5°E · KARAKORAM RANGE',
      title: 'Discover',
      subtitle: 'Gilgit-Baltistan',
      intro:
        'Explore destinations, plan your journey, discover hidden places, and experience the mountains.',
      explore: 'Explore Destinations',
      plan: 'Plan Your Trip',
    },
    why: {
      eyebrow: 'Why Travel With Us',
      title: 'Why Choose VistaGB',
      intro:
        "Gilgit-Baltistan rewards travelers who go with people who know it. Here's what that looks like in practice.",
      reasons: [
        {
          title: 'Local Expertise',
          detail:
            "Our guides are born and raised across Gilgit-Baltistan — they know the trails, the weather, and the families who'll host you.",
        },
        {
          title: 'Tailored Itineraries',
          detail:
            'No fixed bus tours. Every route is built around your pace, season, and the valleys you actually want to see.',
        },
        {
          title: 'Safety First',
          detail:
            'Licensed drivers, vetted lodges, and trip plans that account for landslide season, altitude, and road conditions.',
        },
        {
          title: 'Fair to Communities',
          detail:
            "We work directly with local homestays, porters, and cooks — your trip supports the valleys you're visiting.",
        },
      ],
    },
    featured: {
      eyebrow: 'Featured This Season',
      explore: 'Explore',
    },
    popular: {
      eyebrow: 'On The Map',
      title: 'Popular Destinations',
      intro:
        'Valleys and plateaus that define a first — or fiftieth — journey through the Karakoram.',
      viewAll: 'View all destinations',
      explore: 'Explore',
    },
    experiences: {
      eyebrow: 'Must See',
      title: 'Top Experiences',
      intro:
        'Places our travelers ask for again — lakes, forts, meadows, and ridges that stay with you.',
    },
    packages: {
      eyebrow: 'Ready Routes',
      title: 'Tour Packages',
      intro:
        'Starting points we tailor to your dates, pace, and the valleys you want most.',
      custom: 'Request a custom quote',
      enquire: 'Enquire',
    },
    faq: {
      eyebrow: 'Before You Go',
      title: 'Frequently Asked Questions',
      intro: 'Practical answers for planning your first Gilgit-Baltistan trip.',
      items: [
        {
          question: 'When is the best time to visit Gilgit-Baltistan?',
          answer:
            'April to October covers most routes. Spring brings apricot blossom in Hunza; July to September opens Deosai and high passes; autumn is clear and golden.',
        },
        {
          question: 'Do you run fixed group tours?',
          answer:
            'We specialise in private, tailored itineraries for friends or families. We do not run large coach-style fixed departures.',
        },
        {
          question: 'How do we get to Skardu or Gilgit?',
          answer:
            'Fly from Islamabad when weather permits, or travel along the Karakoram Highway. We arrange airport pickups and road transfers.',
        },
        {
          question: 'Is altitude a concern?',
          answer:
            'Yes. We build acclimatization into itineraries, monitor symptoms, and adjust the pace when needed.',
        },
        {
          question: "What's included in a typical package?",
          answer:
            'Private transport, licensed drivers or guides, stays, and trip planning. Flights and personal expenses are confirmed before payment.',
        },
        {
          question: 'How far in advance should we book?',
          answer:
            'Four to eight weeks is ideal in peak season. Last-minute trips may be possible outside festivals and long weekends.',
        },
      ],
    },
    cta: {
      eyebrow: 'Ready When You Are',
      title: 'Your journey through the Karakoram starts with one message.',
      intro:
        "Tell us your dates and the valleys you're curious about — we'll build a route around them.",
      request: 'Request dates',
      browse: 'Browse Destinations',
    },
  },
  footer: {
    intro: 'Discover Gilgit-Baltistan.',
    rights: 'All rights reserved.',
  },
};

const ur: typeof en = {
  nav: {
    home: 'ہوم',
    destinations: 'مقامات',
    tools: 'ٹولز',
    assistant: 'اسسٹنٹ',
    about: 'ہمارے بارے',
    blog: 'بلاگ',
    news: 'خبریں',
    contact: 'رابطہ',
    planTrip: 'سفر کی منصوبہ بندی',
    wishlist: 'پسندیدہ',
    menu: 'مینو',
  },
  theme: {
    light: 'روشن تھیم',
    dark: 'تاریک تھیم',
  },
  language: {
    label: 'زبان',
    switchToUrdu: 'اردو منتخب کریں',
    switchToEnglish: 'انگریزی منتخب کریں',
  },
  wishlist: {
    save: 'پسندیدہ میں شامل کریں',
    saved: 'پسندیدہ میں محفوظ',
    empty: 'ابھی کوئی مقام محفوظ نہیں۔',
    browse: 'مقامات دیکھیں',
  },
  compare: {
    add: 'موازنہ میں شامل کریں',
    added: 'موازنہ کی فہرست میں',
    full: 'موازنہ کی فہرست بھری ہوئی ہے (۳ مقامات)',
  },
  chat: {
    open: 'لائیو چیٹ کھولیں',
    close: 'چیٹ بند کریں',
    title: 'سفری گائیڈ',
  },
  alerts: {
    label: 'سفر کی اطلاعات',
    more: 'سڑک کی صورتحال',
  },
  common: {
    print: 'پرنٹ / پی ڈی ایف',
    book: 'بکنگ کی درخواست',
  },
  home: {
    hero: {
      eyebrow: '35.8°N · 75.5°E · قراقرم سلسلہ',
      title: 'دریافت کریں',
      subtitle: 'گلگت بلتستان',
      intro:
        'مقامات دریافت کریں، اپنا سفر منصوبہ بند کریں، پوشیدہ جگہیں تلاش کریں اور پہاڑوں کا لطف اٹھائیں۔',
      explore: 'مقامات دریافت کریں',
      plan: 'اپنا سفر بنائیں',
    },
    why: {
      eyebrow: 'ہمارے ساتھ سفر کیوں',
      title: 'ویسٹا جی بی کیوں منتخب کریں',
      intro:
        'گلگت بلتستان اُن لوگوں کے ساتھ سفر کرنے پر مزید خوب صورت لگتا ہے جو اسے جانتے ہیں۔ یہ عملی طور پر یوں نظر آتا ہے۔',
      reasons: [
        {
          title: 'مقامی مہارت',
          detail:
            'ہمارے گائیڈ گلگت بلتستان میں پیدا ہوئے اور پروان چڑھے ہیں — وہ راستے، موسم اور میزبان خاندانوں کو جانتے ہیں۔',
        },
        {
          title: 'حسب ضرورت پروگرام',
          detail:
            'کوئی طے شدہ بس ٹور نہیں۔ ہر راستہ آپ کی رفتار، موسم اور اُن وادیوں کے مطابق بنایا جاتا ہے جو آپ دیکھنا چاہتے ہیں۔',
        },
        {
          title: 'حفاظت سب سے پہلے',
          detail:
            'لائسنس یافتہ ڈرائیور، قابل اعتماد قیام اور پروگرام جو لینڈ سلائیڈنگ، اونچائی اور سڑک کی صورتحال کو مدنظر رکھتے ہیں۔',
        },
        {
          title: 'کمیونٹیز کے ساتھ انصاف',
          detail:
            'ہم مقامی ہوم اسٹے، پورٹرز اور باورچیوں کے ساتھ براہ راست کام کرتے ہیں — آپ کا سفر ان وادیوں کی مدد کرتا ہے۔',
        },
      ],
    },
    featured: {
      eyebrow: 'اس موسم کی نمایاں تجویز',
      explore: 'دریافت کریں',
    },
    popular: {
      eyebrow: 'نقشے پر',
      title: 'مشہور مقامات',
      intro:
        'قراقرم کے سفر میں آپ کے پہلا یا پچاسواں دورے کو نمایاں کرنے والی وادیاں اور سطح مرتفع۔',
      viewAll: 'تمام مقامات دیکھیں',
      explore: 'دریافت کریں',
    },
    experiences: {
      eyebrow: 'ضروری دیکھیں',
      title: 'بہترین تجربات',
      intro:
        'وہ مقامات جن کے لیے مسافر دوبارہ پوچھتے ہیں — جھیلیں، قلعے، چراگاہیں اور چوٹیوں کے دیدار جو یاد رہتے ہیں۔',
    },
    packages: {
      eyebrow: 'تیار راستے',
      title: 'ٹور پیکیجز',
      intro:
        'وہ نقاط جنہیں ہم آپ کی تاریخوں، رفتار اور پسندیدہ وادیوں کے مطابق تیار کرتے ہیں۔',
      custom: 'حسب ضرورت قیمت کی درخواست',
      enquire: 'تفصیل دریافت کریں',
    },
    faq: {
      eyebrow: 'سفر سے پہلے',
      title: 'اکثر پوچھے جانے والے سوالات',
      intro: 'گلگت بلتستان کے پہلے سفر کی منصوبہ بندی کے لیے عملی جوابات۔',
      items: [
        {
          question: 'گلگت بلتستان جانے کا بہترین وقت کب ہے؟',
          answer:
            'اپریل سے اکتوبر تک زیادہ تر راستے قابلِ سفر ہوتے ہیں۔ بہار میں ہنزہ میں خوبانی کے پھول، جولائی سے ستمبر میں دیوسائی اور اونچے درے، اور خزاں صاف اور طلائی ہوتی ہے۔',
        },
        {
          question: 'کیا آپ طے شدہ گروپ ٹور کرواتے ہیں؟',
          answer:
            'ہم دوستوں یا خاندانوں کے لیے نجی اور حسبِ ضرورت پروگرام تیار کرتے ہیں۔ ہم بڑی کوچ پر مبنی طے شدہ روانگی نہیں کرواتے۔',
        },
        {
          question: 'ہم سکردو یا گلگت کیسے پہنچیں؟',
          answer:
            'موسم کی اجازت ہو تو اسلام آباد سے فلائٹ یا قراقرم ہائی وی پر سفر کیا جا سکتا ہے۔ ہم ایئرپورٹ پک اپ اور زمینی منتقلی کا انتظام کرتے ہیں۔',
        },
        {
          question: 'کیا اونچائی تشویش کا باعث ہے؟',
          answer:
            'جی ہاں۔ ہم پروگرام میں عادت کی تیاری شامل کرتے ہیں، علامات کی نگرانی کرتے ہیں اور ضرورت کے مطابق رفتار کم کرتے ہیں۔',
        },
        {
          question: 'عام پیکیج میں کیا شامل ہے؟',
          answer:
            'نجی نقل و حمل، لائسنس یافتہ ڈرائیور یا گائیڈ، قیام اور سفر کی منصوبہ بندی شامل ہے۔ فلائٹ اور ذاتی اخراجات ادائیگی سے پہلے واضح کیے جاتے ہیں۔',
        },
        {
          question: 'کتنا پہلے بکنگ کرنی چاہیے؟',
          answer:
            'پیک موسم میں چار سے آٹھ ہفتے پہلے بکنگ بہترین ہے۔ تہواروں اور لمبے ہفتے کے علاوہ آخری وقت میں بھی سفر ممکن ہو سکتا ہے۔',
        },
      ],
    },
    cta: {
      eyebrow: 'آمادگی سے ہم ہیں',
      title: 'قراقرم میں آپ کا سفر ایک پیغام سے شروع ہوتا ہے۔',
      intro:
        'ہمیں اپنی تاریخیں اور دلچسپی رکھنے والی وادیوں کے بارے میں بتائیں — ہم ان کے مطابق راستہ بنائیں گے۔',
      request: 'تاریخوں کی درخواست',
      browse: 'مقامات دیکھیں',
    },
  },
  footer: {
    intro: 'گلگت بلتستان دریافت کریں۔',
    rights: 'جملہ حقوق محفوظ ہیں۔',
  },
};

export const messages: Record<Locale, typeof en> = { en, ur };

export type Messages = typeof en;
