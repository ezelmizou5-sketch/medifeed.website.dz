"use client";

export type Language = 'fr' | 'ar';

export const SUPPORTED_LANGUAGES: { code: Language; label: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'fr', label: 'FR', dir: 'ltr' },
  { code: 'ar', label: 'عر', dir: 'rtl' },
];

export const translations = {
  fr: {
    // Navbar
    nav: {
      home: 'Accueil',
      about: 'Qui Sommes-Nous',
      products: 'Nos Produits',
      productsChildren: ['Alimentation Volaille et Bétail'],
      news: 'Nouvelles & Événements',
      contact: 'Nous Contacter',
      cta: 'Obtenir un Devis',
      menuLabel: 'Ouvrir le menu',
      address: 'Mechta Souk EL Arbiaa, Jijel - Algérie.',
      email: 'Contact@medifeed.dz',
      tagline: 'Alimentation Animale',
    },
    // Hero
    hero: {
      slides: [
        {
          tagline: 'MEDIFEED',
          heading: 'Spécialiste en Nutrition Avicole et Animale',
          description: "Optimisez le taux de ponte, stimulez la croissance de vos poulets de chair et décuplez la rentabilité de votre exploitation à l'aide de programmes nutritionnels scientifiquement prouvés.",
          ctaText: 'Explorer Notre Gamme',
        },
        {
          tagline: 'MEDIFEED',
          heading: "Une Approche Globale de la Nutrition Animale",
          description: "De l'aviculture laitière aux bovins laitiers, nos gammes haut de gamme sont élaborées pour concilier performance accrue et épanouissement de votre cheptel.",
          ctaText: 'Voir Nos Produits',
        },
        {
          tagline: 'MEDIFEED',
          heading: 'Une Alimentation Supérieure pour des Performances Pérennes',
          description: "Conçus à partir de composants rigoureusement triés et de procédés technologiques avancés afin de garantir la vitalité et la productivité de votre élevage.",
          ctaText: 'En Apprendre Davantage',
        },
      ],
      prevLabel: 'Diapositive précédente',
      nextLabel: 'Diapositive suivante',
      dotLabel: 'Aller à la diapositive',
    },
    // Features
    features: [
      { title: 'Aliments Certifiés', subtitle: 'Service de Formulation' },
      { title: 'Contrôle de Qualité', subtitle: 'Système Intégré' },
      { title: 'Assistance Technique', subtitle: 'Suivi & Accompagnement' },
    ],
    // About
    about: {
      eyebrow: 'Medifeed',
      heading: "Spécialisée dans la production d'aliments de haute qualité pour le bétail et la volaille, MEDIFEED est le partenaire de confiance des professionnels de l'élevage. Notre engagement est d'offrir une nutrition animale équilibrée, scientifiquement conçue pour préserver la santé de vos animaux, améliorer la rentabilité de votre exploitation et valoriser la qualité de vos produits.",
      subheading: 'La qualité de nos produits est notre priorité absolue.',
      body: "Parce que la santé de votre troupeau est notre première préoccupation, nous nous assurons qu'il bénéficie d'une alimentation parfaitement adaptée. Grâce à la recherche et à l'innovation continue, nous proposons une gamme complète d'aliments et de prémix pour la volaille et le bétail.",
      points: [
        {
          title: "Qualité Garantie\nNos aliments sont élaborés à partir d\'ingrédients rigoureusement triés pour une sécurité sanitaire totale et irréprochable",
        },
        {
          title: "Accompagnement Zootechnique\nNos spécialistes en nutrition animale vous accompagnent au quotidien pour améliorer les performances de votre élevage.",
        },
      ],
      checklist: [
        'Ingrédients nobles pour une digestibilité maximale',
        'Formules techniques pour des performances assurées',
      ],
      cta: 'En Apprendre Davantage',
    },
    // Products
    products: {
      eyebrow: 'Produits MEDIFEED',
      heading: 'La Gamme MEDIFEED',
      items: [
        {
          name: 'MEDIBROIL',
          category: 'Alimentation Volaille',
          description: "Une formule complète spécialement développée pour les poulets de chair, favorisant le gain de poids et améliorant l'indice de conversion alimentaire.",
          tag: 'Poulet de Chair',
        },
        {
          name: 'MEDILAYER',
          category: 'Alimentation Volaille',
          description: "Un aliment spécialisé conçu pour les poules pondeuses, visant à maximiser la production d'œufs et à améliorer la solidité de la coquille.",
          tag: 'Pondeuse',
        },
        {
          name: 'MEDITURKEY',
          category: 'Alimentation Volaille',
          description: 'Un aliment haut de gamme développé spécifiquement pour les dindes, favorisant une croissance rapide et une qualité de viande supérieure.',
          tag: 'Dinde',
        },
        {
          name: 'MEDIREPRO',
          category: 'Alimentation BÉTAIL',
          description: "Maximisez la rentabilité de votre élevage grâce à notre formule avancée, spécialement conçue pour l'engraissement des ovins. Cet aliment riche en énergie et en protéines hautement digestibles est élaboré pour accélérer le Gain Moyen Quotidien et transformer efficacement l'aliment en masse musculaire maigre en un temps record.",
          tag: "Ovin d\'engraissement",
        },
        {
          name: 'MEDIDAIRY',
          category: 'Alimentation BÉTAIL',
          description: 'Un prémix haut de gamme conçu pour les vaches laitières, favorisant une meilleure production de lait, une teneur accrue en matières grasses et une santé mammaire optimale.',
          tag: 'Vache Laitière',
        },
        {
          name: 'MEDIBEEF',
          category: 'Alimentation BÉTAIL',
          description: "Une formule riche en énergie destinée aux bovins à viande en phase d'engraissement, optimisant le gain de poids journalier et la qualité de la carcasse.",
          tag: "Bovin d\'engraissement",
        },
      ],
    },
    // Stats
    stats: [
      { value: '20', suffix: '+', label: 'Produits & Formules Nutritionnelles' },
      { value: '25', suffix: ' T/h', label: 'Capacité de Production' },
      { value: '500', suffix: '+', label: 'Clients Satisfaits' },
      { value: '2 000', suffix: '+', label: 'Éleveurs Accompagnés' },
    ],
    // Vision
    vision: {
      eyebrow: 'Medifeed',
      heading: 'Notre Approche de la Nutrition Animale',
      body: "MEDIFEED soutient les acteurs du monde agricole. La nutrition animale doit aujourd'hui plus que jamais garantir productivité et rentabilité, tout en répondant aux exigences de sécurité alimentaire, de bien-être animal et de respect de l'environnement.",
      badge: 'Référence en Nutrition Animale',
      cta: 'En Apprendre Davantage',
      points: [
        {
          title: 'La Santé par l\'Alimentation',
          description: "En tant que spécialiste de la nutrition et de la santé animale, MEDIFEED s'engage à garantir la santé des animaux d'élevage grâce à une alimentation de précision, adaptée à chaque espèce et à chaque stade de production.",
        },
        {
          title: 'Performance & Rentabilité',
          description: "L'alimentation représente entre 70 et 80% des coûts de production. Il est donc crucial de proposer la meilleure efficacité alimentaire possible à la ferme, afin de maximiser le retour sur investissement pour chaque éleveur que nous accompagnons.",
        },
        {
          title: 'Valorisation des Ressources Locales',
          description: "MEDIFEED développe des produits qui s'intègrent aux matières premières produites ou disponibles localement, afin de concevoir les rations et aliments les plus performants, tout en soutenant les filières agricoles locales.",
        },
      ],
    },
    // News
    news: {
      eyebrow: 'Medifeed',
      heading: 'Nouvelles & Événements',
      items: [
        {
          date: '15', month: 'Mars', year: '2025',
          title: "MEDIFEED Présente au Salon International de l\'Élevage & de l\'Agro-Business 2025",
          category: 'Événement',
        },
        {
          date: '08', month: 'Novembre', year: '2024',
          title: 'Congrès National de Médecine Vétérinaire : MEDIFEED Dévoile sa Nouvelle Gamme de Prémix',
          category: 'Événement',
        },
        {
          date: '22', month: 'Juin', year: '2024',
          title: 'MEDIFEED Présente MEDIBROIL Pro : La Formule de Nouvelle Génération pour Poulets de Chair',
          category: 'Lancement Produit',
        },
        {
          date: '10', month: 'Février', year: '2024',
          title: "MEDIFEED Collabore avec l\'Association Régionale des Éleveurs pour une Session de Formation Technique",
          category: 'Partenariat',
        },
      ],
    },
    // Contact
    contact: {
      eyebrow: 'Contactez-Nous',
      heading: 'Entrez en Contact avec MEDIFEED',
      body: "Vous avez des interrogations sur nos produits ou souhaitez une formulation sur mesure ? Notre équipe de spécialistes en nutrition animale est disponible pour vous accompagner et optimiser les performances de votre exploitation.",
      address: { title: 'Siège Social', value: 'Mechta Souk EL Arbiaa, Jijel - Algérie.' },
      phone: { title: 'Numéros de Téléphone', values: ['+213 555 21 21 91', '+213 555 21 21 92'] },
      emailInfo: { title: 'E-mail', values: ['Contact@medifeed.dz'] },
      form: {
        name: 'Nom & Prénom *',
        namePlaceholder: 'Votre nom et prénom',
        email: 'Adresse E-mail *',
        emailPlaceholder: 'votre@email.com',
        phone: 'Numéro de Téléphone',
        phonePlaceholder: '+213 XXX XXX XXX',
        subject: 'Objet',
        subjectPlaceholder: 'Choisir un objet',
        subjectOptions: [
          { value: 'product', label: 'Information sur un Produit' },
          { value: 'quote', label: 'Demande de Devis' },
          { value: 'technical', label: 'Assistance Technique' },
          { value: 'partnership', label: 'Partenariat' },
          { value: 'other', label: 'Autre' },
        ],
        message: 'Votre Message *',
        messagePlaceholder: 'Décrivez votre élevage et vos besoins spécifiques...',
        submit: 'Transmettre le Message',
      },
      success: {
        title: 'Message Transmis !',
        body: "Merci de nous avoir contactés. Notre équipe vous répondra dans un délai de 24 heures.",
        again: 'Envoyer un Nouveau Message',
      },
    },
    // Footer
    footer: {
      tagline: 'Alimentation Animale',
      description: "Fabricant spécialisé en alimentation pour bétail et volaille, offrant des solutions nutritionnelles élaborées scientifiquement pour garantir une santé animale optimale et améliorer la productivité de votre exploitation.",
      quickLinks: 'Liens Utiles',
      ourProducts: 'Nos Produits',
      locations: 'Nos Sites',
      links: [
        { label: 'Qui Sommes-Nous', href: '#about' },
        { label: 'Notre Gamme', href: '#products' },
        { label: 'Alimentation Volaille et Bétail', href: '#products' },
        { label: 'Nous Contacter', href: '#contact' },
      ],
      offices: [
        { name: 'Mechta Souk EL Arbiaa, Jijel - Algérie.', phone: '+213 555 21 21 91' },
        { name: 'Centre de Distribution – Blida', phone: '+213 555 21 21 92' },
      ],
      copyright: '© 2025 MEDIFEED. Tous droits réservés.',
    },
  },
  ar: {
    // Navbar
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      products: 'منتجاتنا',
      productsChildren: ['غذاء الدواجن والماشية'],
      news: 'أخبار وفعاليات',
      contact: 'راسلنا',
      cta: 'اطلب عرض سعر',
      menuLabel: 'فتح القائمة',
      address: 'مشتة سوق الأربعاء، جيجل - الجزائر.',
      email: 'Contact@medifeed.dz',
      tagline: 'تغذية الحيوانات',
    },
    // Hero
    hero: {
      slides: [
        {
          tagline: 'ميديفيد',
          heading: 'خبراء في تغذية الماشية والدواجن',
          description: 'ارفع مستوى إنتاج البيض، وسرّع نمو دجاج اللحم، وعزّز أداء قطيعك بحلول غذائية مبنية على أسس علمية رصينة.',
          ctaText: 'استكشف مجموعتنا',
        },
        {
          tagline: 'ميديفيد',
          heading: 'مقاربة شاملة لتغذية الحيوانات',
          description: 'من تربية الدواجن إلى الأبقار الحلوب، صُمِّمت تشكيلاتنا الراقية للجمع بين أداء مرتفع وازدهار قطيعك.',
          ctaText: 'تصفح منتجاتنا',
        },
        {
          tagline: 'ميديفيد',
          heading: 'تغذية متفوقة لأداء مستدام',
          description: 'مُصنَّعة من مكونات مُنتقاة بدقة وبعمليات تكنولوجية متقدمة لضمان حيوية وإنتاجية مزرعتك.',
          ctaText: 'اكتشف المزيد',
        },
      ],
      prevLabel: 'الشريحة السابقة',
      nextLabel: 'الشريحة التالية',
      dotLabel: 'الانتقال إلى الشريحة',
    },
    // Features
    features: [
      { title: 'أعلاف معتمدة', subtitle: 'خدمة الصياغة' },
      { title: 'مراقبة الجودة', subtitle: 'نظام متكامل' },
      { title: 'المساعدة التقنية', subtitle: 'متابعة ومرافقة' },
    ],
    // About
    about: {
      eyebrow: 'ميديفيد',
      heading: 'متخصصة في إنتاج أعلاف عالية الجودة للماشية والدواجن، تُعدّ ميديفيد الشريك الموثوق لمحترفي تربية الحيوانات. التزامنا هو تقديم تغذية حيوانية متوازنة، مُصممة وفق معايير علمية دقيقة للحفاظ على صحة حيواناتك، وتحسين ربحية مزرعتك، والارتقاء بجودة منتجاتك.',
      subheading: 'جودة منتجاتنا هي أولويتنا القصوى.',
      body: 'لأن صحة قطيعك تأتي في مقدمة اهتماماتنا، نحرص على توفير تغذية ملائمة ومتوازنة له. وبفضل البحث المستمر والابتكار الدائم، نقدم مجموعة شاملة من الأعلاف الكاملة والبريمكس للدواجن والماشية.',
      points: [
        {
          title: 'جودة مضمونة\nتُصنَّع أعلافنا من مكونات مختارة بدقة عالية لضمان سلامة غذائية تامة لا تقبل المساومة',
        },
        {
          title: 'المرافقة الزراعية\nيقف خبراؤنا في التغذية الحيوانية إلى جانبك يومياً لتحسين أداء مزرعتك وتطوير نتائجها.',
        },
      ],
      checklist: [
        'مكونات عالية الجودة لهضم أمثل',
        'تركيبات تقنية متطورة لأداء مضمون',
      ],
      cta: 'اكتشف المزيد',
    },
    // Products
    products: {
      eyebrow: 'منتجات ميديفيد',
      heading: 'تشكيلة ميديفيد',
      items: [
        {
          name: 'MEDIBROIL',
          category: 'غذاء الدواجن',
          description: 'تركيبة غذائية متكاملة طُوِّرت خصيصاً لدجاج اللحم، تُعزز زيادة الوزن وتُحسّن معامل التحويل الغذائي.',
          tag: 'دجاج اللحم',
        },
        {
          name: 'MEDILAYER',
          category: 'غذاء الدواجن',
          description: 'غذاء متخصص مُصمَّم للدجاج البياض، يهدف إلى تعظيم إنتاج البيض وتحسين متانة القشرة.',
          tag: 'الدجاج البياض',
        },
        {
          name: 'MEDITURKEY',
          category: 'غذاء الدواجن',
          description: 'تركيبة غذائية راقية طُوِّرت خصيصاً للديوك الرومية، تدعم النمو المتسارع وتضمن جودة لحم استثنائية.',
          tag: 'الديك الرومي',
        },
        {
          name: 'MEDIREPRO',
          category: 'غذاء الماشية',
          description: 'عظِّم ربحية مزرعتك مع تركيبتنا المتطورة المصممة خصيصاً لتسمين الأغنام. هذا العلف الغني بالطاقة والبروتينات عالية الهضم أُعدّ لتسريع معدل النمو اليومي المتوسط وتحويل العلف بكفاءة إلى كتلة عضلية خالية من الدهون في وقت قياسي.',
          tag: 'أغنام التسمين',
        },
        {
          name: 'MEDIDAIRY',
          category: 'غذاء الماشية',
          description: 'بريمكس راقٍ مُصمَّم للأبقار الحلوب، يعزز إنتاج الحليب ويرفع نسبة الدهون ويضمن صحة ضرع مثلى.',
          tag: 'الأبقار الحلوب',
        },
        {
          name: 'MEDIBEEF',
          category: 'غذاء الماشية',
          description: 'تركيبة غنية بالطاقة موجَّهة لأبقار اللحم في مرحلة التسمين، تُحسّن الزيادة اليومية في الوزن وجودة الذبيحة.',
          tag: 'أبقار التسمين',
        },
      ],
    },
    // Stats
    stats: [
      { value: '20', suffix: '+', label: 'منتج وتركيبة غذائية متنوعة' },
      { value: '25', suffix: ' ط/س', label: 'طاقة إنتاجية عالية' },
      { value: '500', suffix: '+', label: 'عميل وفيّ' },
      { value: '2,000', suffix: '+', label: 'مربٍّ مرافَق ومدعوم' },
    ],
    // Vision
    vision: {
      eyebrow: 'ميديفيد',
      heading: 'فلسفتنا في تغذية الحيوانات',
      body: 'تسير ميديفيد جنباً إلى جنب مع الفاعلين في القطاع الزراعي. بات على تغذية الحيوانات اليوم أكثر من أي وقت مضى أن تكفل الإنتاجية والربحية، مع الحرص على الأمن الغذائي ورفاهية الحيوان وصون البيئة.',
      badge: 'مرجع في تغذية الحيوانات',
      cta: 'اكتشف المزيد',
      points: [
        {
          title: 'الصحة عبر التغذية السليمة',
          description: 'بوصفها متخصصة في التغذية والصحة الحيوانية، تلتزم ميديفيد بصون صحة حيوانات المزرعة من خلال تغذية دقيقة ومُكيَّفة لكل نوع ومرحلة إنتاج.',
        },
        {
          title: 'الأداء والمردودية',
          description: 'تستحوذ التغذية على ما بين 70 و80% من تكاليف الإنتاج. لذا يغدو توفير أفضل كفاءة غذائية في المزرعة أمراً بالغ الأهمية، بما يُعظّم العائد على الاستثمار لكل مربٍّ نرافقه.',
        },
        {
          title: 'الاستثمار في الموارد المحلية',
          description: 'تُطوِّر ميديفيد منتجات تتكامل مع المواد الخام المُنتَجة أو المتاحة محلياً، بهدف إعداد أكثر الحصص والأعلاف فاعلية، مع دعم المنظومات الزراعية المحلية.',
        },
      ],
    },
    // News
    news: {
      eyebrow: 'ميديفيد',
      heading: 'أخبار وفعاليات',
      items: [
        {
          date: '15', month: 'مارس', year: '2025',
          title: 'ميديفيد حاضرة في المعرض الدولي لتربية المواشي والأعمال الزراعية 2025',
          category: 'فعالية',
        },
        {
          date: '08', month: 'نوفمبر', year: '2024',
          title: 'المؤتمر الوطني للطب البيطري: ميديفيد تكشف عن مجموعتها الجديدة من البريمكس',
          category: 'فعالية',
        },
        {
          date: '22', month: 'يونيو', year: '2024',
          title: 'ميديفيد تُطلق MEDIBROIL Pro: تركيبة الجيل القادم لدجاج اللحم',
          category: 'إطلاق منتج',
        },
        {
          date: '10', month: 'فبراير', year: '2024',
          title: 'ميديفيد تتعاون مع الجمعية الجهوية للمربين لتنظيم دورة تكوينية تقنية',
          category: 'شراكة',
        },
      ],
    },
    // Contact
    contact: {
      eyebrow: 'تواصل معنا',
      heading: 'ابقَ على تواصل مع ميديفيد',
      body: 'هل لديك استفسارات حول منتجاتنا الغذائية أو تودّ الحصول على تركيبة مخصصة؟ فريقنا من المتخصصين في التغذية الحيوانية جاهز لمساعدتك وتحسين أداء مزرعتك.',
      address: { title: 'المقر الرئيسي', value: 'مشتة سوق الأربعاء، جيجل - الجزائر.' },
      phone: { title: 'أرقام الاتصال', values: ['+213 555 21 21 91', '+213 555 21 21 92'] },
      emailInfo: { title: 'البريد الإلكتروني', values: ['Contact@medifeed.dz'] },
      form: {
        name: 'الاسم الكامل *',
        namePlaceholder: 'أدخل اسمك الكامل',
        email: 'البريد الإلكتروني *',
        emailPlaceholder: 'بريدك@الإلكتروني.com',
        phone: 'رقم الهاتف',
        phonePlaceholder: '+213 XXX XXX XXX',
        subject: 'موضوع الرسالة',
        subjectPlaceholder: 'حدد موضوع رسالتك',
        subjectOptions: [
          { value: 'product', label: 'استفسار عن منتج' },
          { value: 'quote', label: 'طلب عرض سعر' },
          { value: 'technical', label: 'الدعم التقني' },
          { value: 'partnership', label: 'طلب شراكة' },
          { value: 'other', label: 'موضوع آخر' },
        ],
        message: 'نص الرسالة *',
        messagePlaceholder: 'حدثنا عن مزرعتك واحتياجاتك الخاصة...',
        submit: 'إرسال الرسالة',
      },
      success: {
        title: 'تم إرسال رسالتك!',
        body: 'نشكرك على تواصلك مع ميديفيد. سيتولى فريقنا الرد عليك في غضون 24 ساعة.',
        again: 'إرسال رسالة جديدة',
      },
    },
    // Footer
    footer: {
      tagline: 'تغذية الحيوانات',
      description: 'مصنّع متخصص في أعلاف الماشية والدواجن، يوفر حلولاً غذائية مُصاغة وفق أسس علمية لضمان صحة الحيوان المثلى وتعزيز إنتاجية مزرعتك.',
      quickLinks: 'روابط مفيدة',
      ourProducts: 'منتجاتنا',
      locations: 'مواقعنا',
      links: [
        { label: 'من نحن', href: '#about' },
        { label: 'تشكيلتنا', href: '#products' },
        { label: 'غذاء الدواجن والماشية', href: '#products' },
        { label: 'راسلنا', href: '#contact' },
      ],
      offices: [
        { name: 'المقر الرئيسي – المدية', phone: '+213 555 21 21 91' },
        { name: 'مركز التوزيع – البليدة', phone: '+213 555 21 21 92' },
      ],
      copyright: '© 2025 MEDIFEED. جميع الحقوق محفوظة.',
    },
  },
};

export type Translations = typeof translations.fr;

export function getTranslations(lang: Language): Translations {
  return translations[lang];
}
