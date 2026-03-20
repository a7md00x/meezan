export type Lang = 'en' | 'ar';

export const en = {
  nav: {
    zakat: 'Zakat',
    nisab: 'Nisab',
    murabaha: 'Murabaha',
    ijara: 'Ijara',
    musharaka: 'Musharaka',
    sukuk: 'Sukuk Form/Yield',
    sadaqah: 'Sadaqah',
  },
  common: {
    calculate: 'Calculate',
    results: 'Results',
    showAll: 'Show All',
    methodology: 'Methodology & Sources',
    disclaimer: 'Meezan is an estimation and educational tool. Results are not a fatwa.',
    livePrices: 'Live Prices',
    updated: 'Updated',
    ago: 'ago',
    readMethodology: 'Read the Methodology',
  },
  home: {
    hero: {
      title: 'Precision Islamic Finance',
      subtitle: 'Professional-grade calculators for Zakat, contemporary Islamic banking contracts, and personal financial planning built upon sound scholarly methodology.',
    },
    tools: {
      zakat: { desc: 'Comprehensive wealth, gold, and investment Zakat calculator for multiple schools of thought.' },
      nisab: { desc: 'Live gold and silver pricing to determine minimum wealth obligations.' },
      murabaha: { desc: 'Financing calculator for auto, home, and asset purchases using Islamic cost-plus structures.' },
      ijara: { desc: 'Simulate operating and finance leases (Ijara Muntahia Bittamleek).' },
      musharaka: { desc: 'Diminishing joint-venture calculations for home financing and business equity.' },
      sukuk: { desc: 'Calculate Yield-to-Maturity and capital gains for Islamic bonds.' },
      sadaqah: { desc: 'Determine expiation for broken oaths, missed fasts, and voluntary charity goals.' },
    },
    methodologyPromo: {
      title: 'Transparent Methodology',
      desc: "Our calculators aren't just black boxes. We transparently source our logic from AAOIFI standards and comparative fiqh (jurisprudence), adapting to multiple schools of thought so you can calculate with confidence.",
    }
  },
  zakat: {
    title: 'Zakat Calculator',
    subtitle: 'Calculate your annual obligatory almsgiving',
    arabicName: 'الزكاة',
    sections: {
      cash: 'Cash & Liquid Assets',
      gold: 'Gold & Silver',
      investments: 'Investments',
      business: 'Business Assets',
      deductions: 'Liabilities',
    },
    fields: {
      cashInHand: 'Cash in Hand',
      bankBalance: 'Bank Savings & Deposits',
      goldGrams: 'Gold Weight (grams)',
      goldKarat: 'Gold Purity (karat)',
      silverGrams: 'Silver Weight (grams)',
      stocks: 'Stocks & Shares',
      stockIntent: 'Holding Intention',
      businessInventory: 'Business Inventory',
      receivables: 'Receivables',
      rentalIncome: 'Rental Income',
      otherAssets: 'Other Assets',
      debts: 'Short-term Debts & Liabilities',
    },
    results: {
      due: 'Zakat is due on your wealth',
      notDue: 'Wealth is below Nisab — Zakat not obligatory',
      amount: 'Annual Zakat Due',
      rate: '2.5% of net zakatable wealth',
      breakdown: 'Assets Breakdown',
    },
    tooltips: {
        hawl: 'Zakat is only obligatory on wealth that you have maintained possession of for one complete Islamic lunar year (Hawl).',
        goldKarat: 'The purity of your gold affects its Zakatable value. 24K is pure gold. 18K is 75% gold.'
    },
    hawlConfirm: 'I confirm this wealth has been in my possession above the Nisab threshold for one complete lunar year (Hawl)',
  },
  nisab: {
    title: 'Nisab Thresholds',
    subtitle: 'Live minimum wealth requirements for Zakat',
    goldStandard: 'Gold Standard (20 Dinars)',
    silverStandard: 'Silver Standard (200 Dirhams)',
    pricePerGram: 'Price per gram',
    threshold: 'Nisab Threshold',
    currentMarket: 'Current Market Price',
    tooltips: {
        goldStandard: 'The minimum threshold of wealth requiring Zakat, initially set by the Prophet ﷺ as 20 Dinars (equivalent to 85 grams of pure gold).',
        silverStandard: 'The silver threshold, initially set as 200 Dirhams (equivalent to 595 grams of pure silver). It is generally safer to use this for the benefit of the poor.'
    }
  },
  murabaha: {
    title: 'Murabaha Calculator',
    subtitle: 'Calculate Islamic cost-plus financing installments',
    assetCost: 'Asset Cost',
    downPayment: 'Down Payment',
    profitRate: 'Annual Profit Rate (%)',
    financingTerm: 'Financing Term (Years)',
    monthlyInstallment: 'Monthly Installment',
    totalProfit: 'Total Bank Profit',
    totalSalePrice: 'Total Sale Price',
    tooltips: {
       profitRate: 'The fixed markup percentage the Islamic bank adds to the original asset cost before selling it to you over installments.'
    }
  },
  ijara: {
    title: 'Ijara Calculator',
    subtitle: 'Simulate Islamic leasing schedules',
    assetValue: 'Asset Value',
    residualValue: 'Residual Value',
    leaseTerm: 'Lease Term (Months)',
    profitRate: 'Annual Profit Rate (%)',
    monthlyRent: 'Monthly Rental Payment',
    totalRent: 'Total Rent Paid',
  },
  musharaka: {
    title: 'Musharaka Calculator',
    subtitle: 'Joint-venture and diminishing partnership',
    totalCapital: 'Total Project Capital',
    yourContribution: 'Your Contribution',
    partnerContribution: 'Partner Contribution',
    expectedProfit: 'Expected Annual Profit',
    yourProfitShare: 'Your Profit Share (%)',
    roi: 'Return on Investment (ROI)',
  },
  sukuk: {
    title: 'Sukuk Calculator',
    subtitle: 'Islamic bond yields and returns',
    faceValue: 'Face Value',
    purchasePrice: 'Purchase Price',
    profitRate: 'Annual Profit Rate (%)',
    yearsToMaturity: 'Years to Maturity',
    yieldToMaturity: 'Yield to Maturity (YTM)',
    capitalGain: 'Capital Gain/Loss',
  },
  sadaqah: {
    title: 'Sadaqah & Kaffarah',
    subtitle: 'Calculate expiations and voluntary charity goals',
    monthlyIncome: 'Monthly Income',
    charityGoal: 'Sadaqah Goal (%)',
    missedFasts: 'Missed Fasts (Fidya)',
    brokenOaths: 'Broken Oaths (Kaffarah)',
    totalRecommended: 'Total Recommended Charity',
    mealCost: 'Estimated Cost per Meal',
  },
  about: {
    title: 'About Meezan',
    subtitle: 'Precision Islamic finance tools built on authentic scholarly foundations.',
    mission: 'Our Mission',
    missionText: 'To provide the global Muslim community with accurate, transparent, and easy-to-use computational tools for fulfilling their financial religious obligations. We bridge the gap between complex classical fiqh (jurisprudence) and modern financial realities.',
    methodology: 'Our Technical Methodology',
    methodologyText: 'Meezan calculators are not simple percentage multipliers. They are rule engines built upon the standards of the Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI) and classical texts across multiple schools of thought.',
    openSource: 'Open & Transparent',
    openSourceText: 'We believe that religious tools should be transparent. All of the formulas and source texts driving these calculations are openly documented in our methodology section.'
  },
  disclaimer: {
    title: 'Legal & Religious Disclaimer',
    subtitle: 'Important information regarding the use of Meezan calculators.',
    notFatwaTitle: 'Not a Fatwa',
    notFatwaText: 'The results generated by Meezan are estimations based on programmed algorithms and general Islamic financial principles. They do not constitute a formal Fatwa (religious edict).',
    consultScholar: 'Consult a Scholar',
    consultScholarText: 'Islamic finance is highly dependent on individual circumstances, intentions, and local customs. We strongly advise consulting a qualified Mufti or your local Zakat committee for definitive rulings on your specific financial situation.',
    accuracy: 'Data Accuracy',
    accuracyText: 'While we strive to provide live and accurate pricing for gold, silver, and currencies, market rates fluctuate constantly. Meezan cannot guarantee the real-time accuracy of precious metal or exchange rate data APIs at the exact moment of your calculation.',
    liability: 'No Liability',
    liabilityText: 'Meezan and its creators assume no liability for errors, omissions, or the consequences of financial decisions made based on the results of these calculators.'
  }
};

export const ar = {
  nav: {
    zakat: 'الزكاة',
    nisab: 'النصاب',
    murabaha: 'المرابحة',
    ijara: 'الإجارة',
    musharaka: 'المشاركة',
    sukuk: 'الصكوك',
    sadaqah: 'الصدقة',
  },
  common: {
    calculate: 'احسب',
    results: 'النتائج',
    showAll: 'عرض الكل',
    methodology: 'المنهجية والمصادر',
    disclaimer: 'زكات برو هي أداة تقديرية وتعليمية. النتائج ليست فتوى.',
    livePrices: 'الأسعار الحية',
    updated: 'محدث',
    ago: 'مضت',
    readMethodology: 'اقرأ المنهجية',
  },
  home: {
    hero: {
      title: 'المالية الإسلامية بدقة عصرية',
      subtitle: 'حاسبات احترافية للزكاة والعقود المصرفية الإسلامية المعاصرة والتخطيط المالي الشخصي، مبنية على منهجية فقهية معتمدة.',
    },
    tools: {
      zakat: { desc: 'حاسبة شاملة لزكاة الثروة والذهب والاستثمارات لمختلف المذاهب الفقهية.' },
      nisab: { desc: 'أسعار الذهب والفضة الحية لتحديد النصاب الشرعي للزكاة.' },
      murabaha: { desc: 'حاسبة التمويل لشراء السيارات والمنازل والأصول باستخدام هياكل المرابحة الشرعية.' },
      ijara: { desc: 'محاكاة عقود التأجير التشغيلي والتأجير التمويلي (الإجارة المنتهية بالتمليك).' },
      musharaka: { desc: 'حسابات المشاركة المتناقصة لتمويل المنازل أو حقوق الملكية التجارية.' },
      sukuk: { desc: 'حساب العائد حتى تاريخ الاستحقاق والمكاسب الرأسمالية للصكوك الإسلامية.' },
      sadaqah: { desc: 'تحديد كفارة الأيمان، فدية الصيام، وتقييم أهداف الصدقات التطوعية.' },
    },
    methodologyPromo: {
      title: 'منهجية شفافة',
      desc: 'حاسباتنا ليست مجرد صناديق سوداء. نحن نستمد منطقنا بشفافية من معايير هيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية (AAOIFI) والفقه المقارن، ونتكيف مع المذاهب المختلفة لتتمكن من الحساب بثقة.',
    }
  },
  zakat: {
    title: 'حاسبة الزكاة',
    subtitle: 'احسب صدقتك السنوية الواجبة',
    arabicName: 'الزكاة',
    sections: {
      cash: 'النقد والأصول السائلة',
      gold: 'الذهب والفضة',
      investments: 'الاستثمارات',
      business: 'أصول الأعمال التجارية',
      deductions: 'الالتزامات',
    },
    fields: {
      cashInHand: 'النقد في اليد',
      bankBalance: 'مدخرات وودائع البنك',
      goldGrams: 'وزن الذهب (جرام)',
      goldKarat: 'عيار الذهب',
      silverGrams: 'وزن الفضة (جرام)',
      stocks: 'الأسهم والحصص',
      stockIntent: 'نية الاحتفاظ',
      businessInventory: 'مخزون الأعمال',
      receivables: 'الذمم المدينة',
      rentalIncome: 'إيرادات الإيجار',
      otherAssets: 'أصول أخرى',
      debts: 'الديون والالتزامات قصيرة الأجل',
    },
    results: {
      due: 'الزكاة واجبة في مالك',
      notDue: 'المال دون النصاب — الزكاة غير واجبة',
      amount: 'الزكاة السنوية المستحقة',
      rate: '2.5٪ من صافي الثروة الزكوية',
      breakdown: 'تفصيل الأصول',
    },
    tooltips: {
        hawl: 'تجب الزكاة فقط في المال الذي بلغ النصاب وحال عليه حول قمري إسلامي كامل.',
        goldKarat: 'يؤثر عيار الذهب على قيمته الزكوية. عيار 24 هو ذهب خالص، وعيار 18 يحتوي على 75% ذهب.'
    },
    hawlConfirm: 'أؤكد أن هذه الثروة في حوزتي فوق حد النصاب لحول قمري كامل',
  },
  nisab: {
    title: 'مستويات النصاب',
    subtitle: 'الحد الأدنى للثروة الموجبة للزكاة بناءً على الأسعار الحية',
    goldStandard: 'نصاب الذهب (20 دينارًا)',
    silverStandard: 'نصاب الفضة (200 درهم)',
    pricePerGram: 'سعر الجرام',
    threshold: 'حد النصاب',
    currentMarket: 'سعر السوق الحالي',
    tooltips: {
        goldStandard: 'الحد الأدنى للثروة الموجبة للزكاة، حدده النبي ﷺ بـ 20 ديناراً (ما يعادل 85 جراماً من الذهب الخالص).',
        silverStandard: 'نصاب الفضة، حدد بـ 200 درهم (ما يعادل 595 جراماً من الفضة الخالصة). وهو الأحوط وأنفع للفقراء.'
    }
  },
  murabaha: {
    title: 'حاسبة المرابحة',
    subtitle: 'احسب أقساط التمويل الإسلامي بنظام المرابحة (التكلفة + الربح)',
    assetCost: 'تكلفة الأصل',
    downPayment: 'الدفعة المقدمة',
    profitRate: 'معدل الربح السنوي (٪)',
    financingTerm: 'مدة التمويل (سنوات)',
    monthlyInstallment: 'القسط الشهري',
    totalProfit: 'إجمالي ربح البنك',
    totalSalePrice: 'إجمالي سعر البيع',
    tooltips: {
       profitRate: 'نسبة الربح الثابتة التي يضيفها البنك الإسلامي إلى التكلفة الأصلية للأصل قبل بيعه لك بالتقسيط.'
    }
  },
  ijara: {
    title: 'حاسبة الإجارة',
    subtitle: 'محاكاة جداول التأجير الإسلامي (الإجارة)',
    assetValue: 'قيمة الأصل',
    residualValue: 'القيمة المتبقية',
    leaseTerm: 'مدة الإيجار (أشهر)',
    profitRate: 'معدل الربح السنوي (٪)',
    monthlyRent: 'دفعة الإيجار الشهرية',
    totalRent: 'إجمالي الإيجار المدفوع',
  },
  musharaka: {
    title: 'حاسبة المشاركة',
    subtitle: 'عقود المشاركة الثابتة والمتناقصة',
    totalCapital: 'إجمالي رأس مال المشروع',
    yourContribution: 'مساهمتك',
    partnerContribution: 'مساهمة الشريك',
    expectedProfit: 'الربح السنوي المتوقع',
    yourProfitShare: 'حصتك من الأرباح (٪)',
    roi: 'العائد على الاستثمار (ROI)',
  },
  sukuk: {
    title: 'حاسبة الصكوك',
    subtitle: 'عوائد وأرباح الصكوك الإسلامية',
    faceValue: 'القيمة الاسمية',
    purchasePrice: 'سعر الشراء',
    profitRate: 'معدل الربح السنوي (٪)',
    yearsToMaturity: 'السنوات حتى الاستحقاق',
    yieldToMaturity: 'العائد حتى تاريخ الاستحقاق (YTM)',
    capitalGain: 'المكسب/الخسارة الرأسمالية',
  },
  sadaqah: {
    title: 'الصدقة والكفارة',
    subtitle: 'حساب الكفارات وأهداف الصدقة التطوعية',
    monthlyIncome: 'الدخل الشهري',
    charityGoal: 'هدف الصدقة (٪)',
    missedFasts: 'أيام الصيام الفائتة (فدية)',
    brokenOaths: 'الأيمان الحانثة (كفارة)',
    totalRecommended: 'إجمالي الصدقة الموصى بها',
    mealCost: 'التكلفة التقديرية للوجبة',
  },
  about: {
    title: 'عن زكات برو',
    subtitle: 'أدوات مالية إسلامية دقيقة مبنية على أسس شرعية أصيلة.',
    mission: 'مهمتنا',
    missionText: 'تزويد المجتمع الإسلامي العالمي بأدوات حسابية شفافة ودقيقة وسهلة الاستخدام لأداء التزاماتهم المالية الدينية. نحن نسد الفجوة بين الفقه الكلاسيكي المعقد والواقع المالي الحديث.',
    methodology: 'منهجيتنا التقنية',
    methodologyText: 'حاسبات زكات برو ليست مجرد مضاعفات نسبية بسيطة. بل هي محركات قواعد مبنية على معايير هيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية (AAOIFI) والنصوص الكلاسيكية عبر المذاهب الفقهية المتعددة.',
    openSource: 'مفتوح وشفاف',
    openSourceText: 'نحن نؤمن بأن الأدوات لدينية يجب أن تكون شفافة. جميع المعادلات والنصوص المصدرية التي تحرك هذه الحسابات موثقة بشكل مفتوح في قسم المنهجية لدينا.'
  },
  disclaimer: {
    title: 'إخلاء مسؤولية قانوني وشرعي',
    subtitle: 'معلومات هامة بخصوص استخدام حاسبات زكات برو.',
    notFatwaTitle: 'ليست فتوى',
    notFatwaText: 'النتائج الناتجة عن زكات برو هي تقديرات مبنية على خوارزميات مبرمجة ومبادئ مالية إسلامية عامة. إنها لا تشكل فتوى رسمية بأي حال من الأحوال.',
    consultScholar: 'استشر عالماً',
    consultScholarText: 'التمويل الإسلامي يعتمد بشكل كبير على الظروف الفردية والنوايا والأعراف المحلية. ننصح بشدة باستشارة مفتي مؤهل أو لجنة الزكاة المحلية للحصول على أحكام قاطعة بشأن وضعك المالي الخاص.',
    accuracy: 'دقة البيانات',
    accuracyText: 'بينما نسعى جاهدين لتوفير أسعار حية ودقيقة للذهب والفضة والعملات، فإن أسعار السوق تتقلب باستمرار. لا يمكن لزكات برو ضمان الدقة في الوقت الفعلي لواجهات برمجة تطبيقات (APIs) المعادن الثمينة أو أسعار الصرف في اللحظة المحددة لحسابك.',
    liability: 'إخلاء المسؤولية',
    liabilityText: 'لا يتحمل زكات برو ومصمموه أي مسؤولية عن الأخطاء أو السهو أو عواقب القرارات المالية المتخذة بناءً على نتائج هذه الحاسبات.'
  }
};

export type Translations = typeof en;
