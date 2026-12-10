import type { Language } from '@/lib/i18n';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductDetailContent {
  intro: string;
  specs: ProductSpec[];
  usage: string[];
  benefits: { title: string; text: string }[];
}

export interface ProductDetailMeta {
  slug: string;
  name: string;
  image: string;
  alt: string;
  content: Record<Language, ProductDetailContent>;
}

export const productDetailLabels: Record<
  Language,
  {
    back: string;
    specs: string;
    specsSub: string;
    usage: string;
    usageSub: string;
    benefits: string;
    benefitsSub: string;
    otherProducts: string;
    contactCta: string;
    contactText: string;
    notFound: string;
    notFoundText: string;
    allProducts: string;
  }
> = {
  fr: {
    back: 'Retour aux produits',
    specs: 'Spécifications',
    specsSub: 'Caractéristiques techniques',
    usage: "Guide d'utilisation",
    usageSub: 'Recommandations pour de meilleurs résultats',
    benefits: 'Avantages',
    benefitsSub: 'Ce que MEDIFEED apporte à votre élevage',
    otherProducts: 'Autres produits',
    contactCta: 'Nous contacter',
    contactText: 'Besoin de conseils personnalisés ? Notre équipe technique est à votre écoute.',
    notFound: 'Produit introuvable',
    notFoundText: "Ce produit n'existe pas ou n'est plus disponible.",
    allProducts: 'Voir tous les produits',
  },
  ar: {
    back: 'العودة إلى المنتجات',
    specs: 'المواصفات',
    specsSub: 'الخصائص التقنية',
    usage: 'دليل الاستخدام',
    usageSub: 'توصيات للحصول على أفضل النتائج',
    benefits: 'المزايا',
    benefitsSub: 'ما تقدمه ميديفيد لمزرعتك',
    otherProducts: 'منتجات أخرى',
    contactCta: 'تواصل معنا',
    contactText: 'هل تحتاج إلى نصائح مخصصة؟ فريقنا التقني في خدمتك.',
    notFound: 'المنتج غير موجود',
    notFoundText: 'هذا المنتج غير موجود أو لم يعد متوفراً.',
    allProducts: 'عرض جميع المنتجات',
  },
};

export const productDetails: ProductDetailMeta[] = [
  {
    slug: 'medibroil',
    name: 'POULET DE CHAIR',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_10357265f-1783629318015.png',
    alt: 'Poulets de chair dans une ferme avicole moderne',
    content: {
      fr: {
        intro:
          "POULET DE CHAIR est une formule complète spécialement développée pour les poulets de chair, favorisant le gain de poids et améliorant l'indice de conversion alimentaire à chaque phase de croissance.",
        specs: [
          { label: 'Espèce cible', value: 'Poulet de chair' },
          { label: 'Catégorie', value: 'Alimentation volaille' },
          { label: 'Phases', value: 'Démarrage, croissance, finition' },
          { label: 'Forme', value: 'Miette / granulé' },
          { label: 'Conditionnement', value: 'Sacs 50 kg' },
          { label: 'Conservation', value: '3 mois, lieu sec et aéré' },
        ],
        usage: [
          'Distribuer à volonté avec un accès permanent à une eau propre et fraîche.',
          'Utiliser la formule démarrage de 0 à 10 jours, croissance de 11 à 28 jours, puis finition jusqu’à l’abattage.',
          'Changer d’aliment progressivement sur 2 à 3 jours pour éviter les troubles digestifs.',
          'Stocker les sacs sur palettes, à l’abri de l’humidité et de la chaleur.',
        ],
        benefits: [
          { title: 'Croissance rapide', text: 'Un gain de poids optimisé pour atteindre le poids cible plus tôt.' },
          { title: 'Meilleur indice de conversion', text: "Moins d'aliment consommé par kilo de viande produit." },
          { title: 'Santé digestive', text: 'Matières premières sélectionnées pour une digestibilité élevée.' },
          { title: 'Rentabilité accrue', text: "Réduction du coût d'alimentation et homogénéité du lot." },
        ],
      },
      ar: {
        intro:
          'ميديبرويل تركيبة غذائية متكاملة طُوِّرت خصيصاً لدجاج اللحم، تُعزز زيادة الوزن وتُحسّن معامل التحويل الغذائي في كل مرحلة من مراحل النمو.',
        specs: [
          { label: 'النوع المستهدف', value: 'دجاج اللحم' },
          { label: 'الفئة', value: 'غذاء الدواجن' },
          { label: 'المراحل', value: 'بداية، نمو، إنهاء' },
          { label: 'الشكل', value: 'مفتّت / حبيبات' },
          { label: 'التعبئة', value: 'أكياس 50 كغ' },
          { label: 'التخزين', value: '3 أشهر، مكان جاف وجيد التهوية' },
        ],
        usage: [
          'يُقدَّم بحرية مع توفير مياه نظيفة بشكل دائم.',
          'استخدم علف البداية من 0 إلى 10 أيام، والنمو من 11 إلى 28 يوماً، ثم الإنهاء حتى الذبح.',
          'غيّر العلف تدريجياً خلال 2 إلى 3 أيام لتجنب الاضطرابات الهضمية.',
          'خزّن الأكياس على منصات بعيداً عن الرطوبة والحرارة.',
        ],
        benefits: [
          { title: 'نمو سريع', text: 'زيادة وزن مثالية للوصول إلى الوزن المستهدف في وقت أقصر.' },
          { title: 'معامل تحويل أفضل', text: 'استهلاك علف أقل لكل كيلوغرام من اللحم المنتج.' },
          { title: 'صحة الجهاز الهضمي', text: 'مواد أولية مختارة بعناية لهضم عالي.' },
          { title: 'ربحية أعلى', text: 'خفض تكلفة التغذية وتجانس القطيع.' },
        ],
      },
    },
  },
  {
    slug: 'medilayer',
    name: 'POULE PONDEUSE',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_18f7316c8-1772228590157.png',
    alt: "Poules pondeuses dans une installation de production d'œufs en plein air",
    content: {
      fr: {
        intro:
          "POULE PONDEUSE est un aliment spécialisé conçu pour les poules pondeuses, visant à maximiser la production d'œufs et à améliorer la solidité de la coquille tout au long du cycle de ponte.",
        specs: [
          { label: 'Espèce cible', value: 'Poule pondeuse' },
          { label: 'Catégorie', value: 'Alimentation volaille' },
          { label: 'Phases', value: 'Pré-ponte, pic de ponte, fin de ponte' },
          { label: 'Forme', value: 'Farine / miette' },
          { label: 'Conditionnement', value: 'Sacs 50 kg' },
          { label: 'Conservation', value: '3 mois, lieu sec et aéré' },
        ],
        usage: [
          'Distribuer entre 110 et 120 g par poule et par jour, selon la souche et la température.',
          'Assurer un accès permanent à une eau propre et fraîche.',
          "Passer à POULE PONDEUSE dès 16 à 18 semaines, en préparation à l'entrée en ponte.",
          'Conserver les sacs fermés, sur palettes, à l’abri de l’humidité.',
        ],
        benefits: [
          { title: 'Ponte soutenue', text: 'Un pic de ponte plus élevé et plus durable.' },
          { title: 'Coquille résistante', text: 'Apport équilibré en calcium et phosphore pour limiter la casse.' },
          { title: "Qualité de l'œuf", text: 'Calibre régulier et jaune bien pigmenté.' },
          { title: 'Santé de la poule', text: 'Meilleure persistance de ponte et vitalité du lot.' },
        ],
      },
      ar: {
        intro:
          'ميديلاير علف متخصص مُصمَّم للدجاج البياض، يهدف إلى تعظيم إنتاج البيض وتحسين متانة القشرة طوال دورة الإنتاج.',
        specs: [
          { label: 'النوع المستهدف', value: 'الدجاج البياض' },
          { label: 'الفئة', value: 'غذاء الدواجن' },
          { label: 'المراحل', value: 'ما قبل البيض، ذروة الإنتاج، نهاية الإنتاج' },
          { label: 'الشكل', value: 'مطحون / مفتّت' },
          { label: 'التعبئة', value: 'أكياس 50 كغ' },
          { label: 'التخزين', value: '3 أشهر، مكان جاف وجيد التهوية' },
        ],
        usage: [
          'يُقدَّم من 110 إلى 120 غ لكل دجاجة يومياً حسب السلالة ودرجة الحرارة.',
          'توفير مياه نظيفة وباردة بشكل دائم.',
          'الانتقال إلى دجاجة بياضة من الأسبوع 16 إلى 18 استعداداً لبدء الإنتاج.',
          'حفظ الأكياس مغلقة على منصات بعيداً عن الرطوبة.',
        ],
        benefits: [
          { title: 'إنتاج مستمر', text: 'ذروة إنتاج أعلى وأطول مدة.' },
          { title: 'قشرة متينة', text: 'توازن في الكالسيوم والفوسفور للحد من كسر البيض.' },
          { title: 'جودة البيضة', text: 'حجم منتظم وصفار ذو لون جيد.' },
          { title: 'صحة الدجاجة', text: 'استمرارية أفضل في الإنتاج وحيوية القطيع.' },
        ],
      },
    },
  },
  {
    slug: 'mediturkey',
    name: 'DINDE',
    image: '/assets/images/AdobeStock_158632075-1920x1280-1790087279017.jpeg',
    alt: 'Troupeau de dindes dans une ferme avicole spécialisée',
    content: {
      fr: {
        intro:
          'DINDE est un aliment haut de gamme développé spécifiquement pour les dindes, favorisant une croissance rapide et une qualité de viande supérieure.',
        specs: [
          { label: 'Espèce cible', value: 'Dinde' },
          { label: 'Catégorie', value: 'Alimentation volaille' },
          { label: 'Phases', value: 'Démarrage, croissance, finition' },
          { label: 'Forme', value: 'Miette / granulé' },
          { label: 'Conditionnement', value: 'Sacs 50 kg' },
          { label: 'Conservation', value: '3 mois, lieu sec et aéré' },
        ],
        usage: [
          'Distribuer à volonté avec une eau propre toujours disponible.',
          'Adapter la formule à chaque phase : démarrage, croissance puis finition.',
          'Assurer une densité et une mangeoire suffisantes pour un accès uniforme à l’aliment.',
          'Stocker à l’abri de la chaleur, de l’humidité et des nuisibles.',
        ],
        benefits: [
          { title: 'Croissance rapide', text: 'Un développement musculaire soutenu et régulier.' },
          { title: 'Viande de qualité', text: 'Rendement de carcasse et tendreté améliorés.' },
          { title: 'Immunité renforcée', text: 'Apport équilibré en vitamines et minéraux essentiels.' },
          { title: 'Lots homogènes', text: 'Meilleure uniformité du poids à l’abattage.' },
        ],
      },
      ar: {
        intro:
          'ميديتيركي علف راقٍ طُوِّر خصيصاً للديوك الرومية، يدعم النمو المتسارع ويضمن جودة لحم استثنائية.',
        specs: [
          { label: 'النوع المستهدف', value: 'الديك الرومي' },
          { label: 'الفئة', value: 'غذاء الدواجن' },
          { label: 'المراحل', value: 'بداية، نمو، إنهاء' },
          { label: 'الشكل', value: 'مفتّت / حبيبات' },
          { label: 'التعبئة', value: 'أكياس 50 كغ' },
          { label: 'التخزين', value: '3 أشهر، مكان جاف وجيد التهوية' },
        ],
        usage: [
          'يُقدَّم بحرية مع توفر المياه النظيفة دائماً.',
          'اختر التركيبة المناسبة لكل مرحلة: بداية ثم نمو ثم إنهاء.',
          'وفّر كثافة ومعالف كافية لضمان وصول متساوٍ إلى العلف.',
          'خزّنه بعيداً عن الحرارة والرطوبة والآفات.',
        ],
        benefits: [
          { title: 'نمو سريع', text: 'تطور عضلي مستمر ومنتظم.' },
          { title: 'لحم عالي الجودة', text: 'تحسين مردود الذبيحة وطراوة اللحم.' },
          { title: 'مناعة قوية', text: 'توازن في الفيتامينات والمعادن الأساسية.' },
          { title: 'قطيع متجانس', text: 'تجانس أفضل للوزن عند الذبح.' },
        ],
      },
    },
  },
  {
    slug: 'medirepro',
    name: "OVIN D'ENGRAISSEMENT",
    image: '/assets/images/WhatsApp_Image_2026-09-28_at_11.28.39-1790591378097.jpeg',
    alt: 'Moutons dans un environnement de reproduction contrôlé',
    content: {
      fr: {
        intro:
          "OVIN D'ENGRAISSEMENT est une formule avancée, spécialement conçue pour l'engraissement des ovins. Riche en énergie et en protéines hautement digestibles, elle accélère le Gain Moyen Quotidien et transforme efficacement l'aliment en masse musculaire maigre.",
        specs: [
          { label: 'Espèce cible', value: "Ovin d'engraissement" },
          { label: 'Catégorie', value: 'Alimentation bétail' },
          { label: 'Profil', value: 'Riche en énergie et protéines digestibles' },
          { label: 'Forme', value: 'Granulé' },
          { label: 'Conditionnement', value: 'Sacs 50 kg' },
          { label: 'Conservation', value: '3 mois, lieu sec et aéré' },
        ],
        usage: [
          'Introduire progressivement sur 7 à 10 jours pour adapter la flore ruminale.',
          'Distribuer en 2 repas par jour, en complément d’un fourrage de qualité.',
          'Prévoir un accès permanent à une eau propre et à une pierre à lécher.',
          'Ajuster la ration selon le poids, l’âge et l’objectif d’engraissement.',
        ],
        benefits: [
          { title: 'GMQ élevé', text: 'Un gain de poids quotidien accéléré.' },
          { title: 'Muscle maigre', text: 'Transformation efficace de l’aliment en viande de qualité.' },
          { title: 'Cycle plus court', text: 'Atteinte du poids de vente en un temps record.' },
          { title: 'Rentabilité', text: "Meilleur retour sur investissement pour l'éleveur." },
        ],
      },
      ar: {
        intro:
          'أغنام التسمين تركيبة متطورة مصممة خصيصاً لتسمين الأغنام. غنية بالطاقة والبروتينات عالية الهضم، تُسرّع معدل النمو اليومي وتحوّل العلف بكفاءة إلى كتلة عضلية خالية من الدهون.',
        specs: [
          { label: 'النوع المستهدف', value: 'أغنام التسمين' },
          { label: 'الفئة', value: 'غذاء الماشية' },
          { label: 'الخصائص', value: 'غنية بالطاقة والبروتين القابل للهضم' },
          { label: 'الشكل', value: 'حبيبات' },
          { label: 'التعبئة', value: 'أكياس 50 كغ' },
          { label: 'التخزين', value: '3 أشهر، مكان جاف وجيد التهوية' },
        ],
        usage: [
          'يُدخل تدريجياً على مدى 7 إلى 10 أيام لتكييف الكرش.',
          'يُقدَّم في وجبتين يومياً بالإضافة إلى علف خشن جيد.',
          'توفير مياه نظيفة وحجر ملح بشكل دائم.',
          'تعديل الحصة حسب الوزن والعمر وهدف التسمين.',
        ],
        benefits: [
          { title: 'نمو يومي مرتفع', text: 'زيادة وزن يومية متسارعة.' },
          { title: 'لحم قليل الدهن', text: 'تحويل فعّال للعلف إلى لحم عالي الجودة.' },
          { title: 'دورة أقصر', text: 'بلوغ وزن البيع في وقت قياسي.' },
          { title: 'ربحية', text: 'عائد أفضل على استثمار المربي.' },
        ],
      },
    },
  },
  {
    slug: 'medidairy',
    name: 'VACHE LAITIERE',
    image: '/assets/images/Vacheelevage-1790591620314.jpg',
    alt: 'Vaches laitières dans une installation de traite moderne',
    content: {
      fr: {
        intro:
          'VACHE LAITIERE est un prémix haut de gamme conçu pour les vaches laitières, favorisant une meilleure production de lait, une teneur accrue en matières grasses et une santé mammaire optimale.',
        specs: [
          { label: 'Espèce cible', value: 'Vache laitière' },
          { label: 'Catégorie', value: 'Alimentation bétail' },
          { label: 'Type', value: 'Prémix vitaminé et minéral' },
          { label: 'Forme', value: 'Poudre / granulé' },
          { label: 'Conditionnement', value: 'Sacs de 25 kg' },
          { label: 'Conservation', value: '6 mois, lieu sec et aéré' },
        ],
        usage: [
          'Incorporer le prémix à la ration totale mélangée selon le dosage recommandé.',
          'Adapter la quantité au stade de lactation et au niveau de production.',
          'Garantir un accès permanent à l’eau et un fourrage de bonne qualité.',
          'Conserver dans un local sec, à l’abri de la lumière directe.',
        ],
        benefits: [
          { title: 'Plus de lait', text: 'Une production laitière soutenue sur toute la lactation.' },
          { title: 'Matières grasses', text: 'Un taux butyreux et protéique amélioré.' },
          { title: 'Santé mammaire', text: 'Moins de risques de mammites grâce à un apport équilibré.' },
          { title: 'Fertilité', text: 'Soutien de la reproduction et de la vitalité du troupeau.' },
        ],
      },
      ar: {
        intro:
          'ميدي ديري بريمكس راقٍ مُصمَّم للأبقار الحلوب، يعزز إنتاج الحليب ويرفع نسبة الدهون ويضمن صحة ضرع مثلى.',
        specs: [
          { label: 'النوع المستهدف', value: 'الأبقار الحلوب' },
          { label: 'الفئة', value: 'غذاء الماشية' },
          { label: 'النوع', value: 'بريمكس فيتامينات ومعادن' },
          { label: 'الشكل', value: 'مسحوق / حبيبات' },
          { label: 'التعبئة', value: 'أكياس 25 كغ' },
          { label: 'التخزين', value: '6 أشهر، مكان جاف وجيد التهوية' },
        ],
        usage: [
          'يُخلط البريمكس مع الحصة الكاملة حسب الجرعة الموصى بها.',
          'عدّل الكمية حسب مرحلة الحلابة ومستوى الإنتاج.',
          'وفّر الماء بشكل دائم وعلفاً خشناً جيد الجودة.',
          'يُحفظ في مكان جاف بعيداً عن أشعة الشمس المباشرة.',
        ],
        benefits: [
          { title: 'حليب أكثر', text: 'إنتاج حليب مستمر طوال موسم الحلابة.' },
          { title: 'نسبة دهون أعلى', text: 'تحسين نسبة الدهون والبروتين في الحليب.' },
          { title: 'صحة الضرع', text: 'خفض مخاطر التهاب الضرع بفضل التوازن الغذائي.' },
          { title: 'الخصوبة', text: 'دعم التكاثر وحيوية القطيع.' },
        ],
      },
    },
  },
  {
    slug: 'medibeef',
    name: "BOVIN D'ENGRAISSEMENT",
    image: '/assets/images/bovin-1790592219718.webp',
    alt: "Bovins à viande dans un parc d'engraissement",
    content: {
      fr: {
        intro:
          "BOVIN D'ENGRAISSEMENT est une formule riche en énergie destinée aux bovins à viande en phase d'engraissement, optimisant le gain de poids journalier et la qualité de la carcasse.",
        specs: [
          { label: 'Espèce cible', value: "Bovin d'engraissement" },
          { label: 'Catégorie', value: 'Alimentation bétail' },
          { label: 'Profil', value: 'Haute densité énergétique' },
          { label: 'Forme', value: 'Granulé' },
          { label: 'Conditionnement', value: 'Sacs 50 kg' },
          { label: 'Conservation', value: '3 mois, lieu sec et aéré' },
        ],
        usage: [
          'Introduire progressivement sur 10 à 14 jours pour éviter l’acidose.',
          'Distribuer en 2 repas par jour avec un fourrage grossier de qualité.',
          'Prévoir un accès permanent à l’eau propre et à des minéraux.',
          'Ajuster la ration en fonction du poids et de la durée d’engraissement.',
        ],
        benefits: [
          { title: 'Gain de poids', text: 'Un GMQ optimisé tout au long de la période d’engraissement.' },
          { title: 'Carcasse de qualité', text: 'Meilleur rendement et conformation de la carcasse.' },
          { title: 'Efficacité alimentaire', text: 'Moins d’aliment par kilo de poids vif gagné.' },
          { title: 'Rentabilité', text: 'Un cycle d’engraissement plus court et plus rentable.' },
        ],
      },
      ar: {
        intro:
          'ميدي بيف تركيبة غنية بالطاقة موجَّهة لأبقار اللحم في مرحلة التسمين، تُحسّن الزيادة اليومية في الوزن وجودة الذبيحة.',
        specs: [
          { label: 'النوع المستهدف', value: 'أبقار التسمين' },
          { label: 'الفئة', value: 'غذاء الماشية' },
          { label: 'الخصائص', value: 'كثافة طاقية عالية' },
          { label: 'الشكل', value: 'حبيبات' },
          { label: 'التعبئة', value: 'أكياس 50 كغ' },
          { label: 'التخزين', value: '3 أشهر، مكان جاف وجيد التهوية' },
        ],
        usage: [
          'يُدخل تدريجياً على مدى 10 إلى 14 يوماً لتجنب الحموضة.',
          'يُقدَّم في وجبتين يومياً مع علف خشن جيد الجودة.',
          'توفير مياه نظيفة ومعادن بشكل دائم.',
          'تعديل الحصة حسب الوزن ومدة التسمين.',
        ],
        benefits: [
          { title: 'زيادة الوزن', text: 'نمو يومي مُحسَّن طوال فترة التسمين.' },
          { title: 'ذبيحة عالية الجودة', text: 'مردود وتشكيل أفضل للذبيحة.' },
          { title: 'كفاءة غذائية', text: 'علف أقل لكل كيلوغرام من الوزن الحي المكتسب.' },
          { title: 'ربحية', text: 'دورة تسمين أقصر وأكثر ربحاً.' },
        ],
      },
    },
  },
];

export function getProductBySlug(slug: string): ProductDetailMeta | undefined {
  return productDetails.find((p) => p.slug === slug);
}
