
export interface AgpeyaPsalmDetail {
  id: string;
  num: number;
  referenceEn: string;
  referenceAr: string;
  titleEn: string;
  titleAr: string;
  textEn: string;
  textAr: string;
  versesEn?: Array<{ num: number; text: string }>;
  versesAr?: Array<{ num: number; text: string }>;
}

export interface AgpeyaSection {
  titleEn: string;
  titleAr: string;
  title?: string;
  contentEn: string;
  contentAr: string;
  content?: string;
  type?: string;
  psalms?: number[];
  psalmsList?: AgpeyaPsalmDetail[];
}

export interface AgpeyaHour {
  id: string;
  nameEn: string;
  nameAr: string;
  name?: string;
  timeEn: string;
  timeAr: string;
  time?: string;
  themeEn: string;
  themeAr: string;
  theme?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  description?: string;
  sections: AgpeyaSection[];
}

/**
 * COMMON LITURGICAL BLOCKS
 */

const COMMON_INTRO: AgpeyaSection = {
  titleEn: 'The Introduction',
  titleAr: 'صلاة التحضير',
  title: 'The Introduction',
  contentEn: 'In the name of the Father, and the Son, and the Holy Spirit, one God. Amen.\n\nLord have mercy. Lord have mercy. Lord bless us. Amen.\n\nGlory be to the Father, and the Son, and the Holy Spirit, now and forever and unto the ages of all ages, Amen.\n\nLord, make us worthy to pray thankfully:\nOur Father who art in heaven; hallowed be Thy name. Thy kingdom come. Thy will be done on earth as it is in heaven. Give us this day our daily bread. And forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. In Christ Jesus our Lord. For Thine is the kingdom, the power and the glory, forever. Amen.',
  contentAr: 'باسم الآب والابن والروح القدس الإله الواحد آمين.\n\nيا رب ارحم، يا رب ارحم، يا رب بارك آمين.\n\nالمجد للآب والابن والروح القدس الآن وكل أوان وإلى دهر الدهور آمين.\n\nاللهم اجعلنا مستحقين أن نقول بشكر:\nأبانا الذي في السماوات. ليتقدس اسمك. ليأت ملكوتك. لتكن مشيئتك. كما في السماء كذلك على الأرض. خبزنا الذي للغد أعطنا اليوم. واغفر لنا ذنوبنا كما نغفر نحن أيضاً للمذنبين إلينا. ولا تدخلنا في تجربة. لكن نجنا من الشرير. بالمسيح يسوع ربنا. لأن لك الملك والقوة والمجد إلى الأبد. آمين.',
  content: 'In the name of the Father, and the Son, and the Holy Spirit, one God. Amen.'
};

const COMMON_THANKSGIVING: AgpeyaSection = {
  titleEn: 'Prayer of Thanksgiving',
  titleAr: 'صلاة الشكر',
  title: 'Prayer of Thanksgiving',
  contentEn: 'Let us give thanks to the beneficent and merciful God, the Father of our Lord, God and Savior, Jesus Christ, for He has sheltered us, aided us, kept us, received us, spared us, helped us, and brought us to this hour. Let us also ask Him, the Lord our God, the Almighty, to guard us in all peace this holy day and all the days of our life.\n\nO Master, Lord, God the Almighty, the Father of our Lord, God and Savior, Jesus Christ, we thank You for every condition, concerning every condition, and in every condition, for You have sheltered us, aided us, kept us, received us, spared us, helped us, and brought us to this hour.',
  contentAr: 'فلنشكر صانع الخيرات الرحوم الله أبا ربنا وإلهنا ومخلصنا يسوع المسيح، لأنه سترنا، وأعاننا، وحفظنا، وقبلنا إليه، وأشفق علينا، وعضدنا، وأتى بنا إلى هذه الساعة. فلنسأله أيضاً أن يحفظنا في هذا اليوم المقدس وكل أيام حياتنا بكل سلام، الضابط الكل الرب إلهنا.\n\nأيها السيد الرب الإله ضابط الكل أبو ربنا وإلهنا ومخلصنا يسوع المسيح، نشكرك على كل حال، ومن أجل كل حال، وفي كل حال، لأنك سترتنا، وأعنتنا، وحفظتنا، وقبلتنا إليك، وأشفقت علينا، وعضدتنا، وأتيت بنا إلى هذه الساعة.',
  content: 'Let us give thanks to the beneficent and merciful God...'
};

const PSALM_50: AgpeyaSection = {
  titleEn: 'Psalm 50 (Have Mercy on Me)',
  titleAr: 'مزمور ٥٠ (ارحمني يا الله)',
  title: 'Psalm 50 (Have Mercy on Me)',
  contentEn: 'Have mercy upon me, O God, according to Your great mercy; and according to the multitude of Your compassions blot out my iniquity. Wash me thoroughly from my iniquity, and cleanse me from my sin. For I am conscious of my iniquity, and my sin is at all times before me. Against You only have I sinned, and done this evil before You: that You might be just in Your sayings, and might overcome when You are judged.',
  contentAr: 'ارحمني يا الله كعظيم رحمتك، ومثل كثرة رأفاتك تمحو إثمي. اغسلني كثيراً من إثمي ومن خطيتي طهرني. لأني عارف بإثمي وخطيتي أمامي في كل حين. لك وحدك أخطأت والشر قدامك صنعت، لكي تتبرر في أقوالك وتغلب إذا حوكمت.',
  content: 'Have mercy upon me, O God...'
};

const TRISAGION: AgpeyaSection = {
  titleEn: 'The Trisagion (Holy God)',
  titleAr: 'الثلاثة تقديسات',
  title: 'The Trisagion (Holy God)',
  contentEn: 'Holy God, Holy Mighty, Holy Immortal, Who was born of the Virgin, have mercy on us.\nHoly God, Holy Mighty, Holy Immortal, Who was crucified for us, have mercy on us.\nHoly God, Holy Mighty, Holy Immortal, Who rose from the dead and ascended into the heavens, have mercy on us.\n\nGlory be to the Father and to the Son and to the Holy Spirit, now and ever and unto the ages of ages. Amen. O Holy Trinity, have mercy on us.',
  contentAr: 'قدوس الله، قدوس القوي، قدوس الذي لا يموت، الذي ولد من العذراء ارحمنا.\nقدوس الله، قدوس القوي، قدوس الذي لا يموت، الذي صلب عنا ارحمنا.\nقدوس الله، قدوس القوي، قدوس الذي لا يموت، الذي قام من بين الأموات وصعد إلى السماوات ارحمنا.\n\nالمجد للآب والابن والروح القدس، الآن وكل أوان وإلى دهر الدهور. آمين. أيها الثالوث القدوس ارحمنا.'
};

const INTRO_TO_CREED: AgpeyaSection = {
  titleEn: 'Introduction to the Creed',
  titleAr: 'مقدمة قانون الإيمان',
  title: 'Introduction to the Creed',
  contentEn: 'We exalt you, the Mother of the true Light. We glorify you, O Saint and Mother of God (Theotokos), for you have brought forth unto us the Savior of the whole world; He came and saved our souls. Glory be to You, our Master and our King, Christ, the pride of the Apostles, the crown of the martyrs...',
  contentAr: 'نعظمك يا أم النور الحقيقي، ونمجدك أيتها العذراء القديسة والدة الإله، لأنك ولدت لنا مخلص العالم، أتى وخلص نفوسنا. المجد لك يا سيدنا وملكنا المسيح فخر الرسل وإكليل الشهداء...'
};

const ORTHODOX_CREED: AgpeyaSection = {
  titleEn: 'The Orthodox Creed',
  titleAr: 'قانون الإيمان الأرثوذكسي',
  title: 'The Orthodox Creed',
  contentEn: 'We believe in one God, God the Father, the Pantocrator, Who created heaven and earth, and all things seen and unseen. We believe in one Lord Jesus Christ, the Only-Begotten Son of God, begotten of the Father before all ages; Light of Light, true God of true God, begotten not created, of one essence with the Father...',
  contentAr: 'بالحقيقة نؤمن بإله واحد، الله الآب، ضابط الكل، خالق السماء والأرض، ما يُرى وما لا يُرى. نؤمن برب واحد يسوع المسيح، ابن الله الوحيد، المولود من الآب قبل كل الدهور، نور من نور، إله حق من إله حق، مولود غير مخلوق، مساوٍ للآب في الجوهر...'
};

const KYRIE_ELEISON: AgpeyaSection = {
  titleEn: 'Kyrie Eleison (41 Times)',
  titleAr: 'كيرياليصون (٤١ مرة)',
  title: 'Kyrie Eleison (41 Times)',
  type: 'kyrie',
  contentEn: 'Lord have mercy. Lord have mercy. Lord have mercy...',
  contentAr: 'يا رب ارحم. يا رب ارحم. يا رب ارحم...'
};

const HOLY_HOLY_HOLY: AgpeyaSection = {
  titleEn: 'Holy, Holy, Holy',
  titleAr: 'قدوس قدوس قدوس',
  title: 'Holy, Holy, Holy',
  contentEn: 'Holy, Holy, Holy, Lord God of Sabaoth. Heaven and earth are full of Your glory and honor. Have mercy on us, O God the Father, the Pantocrator. O Holy Trinity, have mercy on us. O Lord God of powers, be with us, for we have no helper in our tribulations and afflictions but You. Absolve, forgive, and remit, O God, our transgressions; those which we have committed willingly and those which we have committed unwillingly; those which we have committed knowingly and those which we have committed unknowingly; the hidden and the manifest, O Lord, forgive us, for the sake of Your Holy Name which is called upon us.',
  contentAr: 'قدوس قدوس قدوس، رب الصباؤوت. السماء والأرض مملوءتان من مجدك وكرامتك. ارحمنا يا الله الآب ضابط الكل. أيها الثالوث القدوس ارحمنا. يا رب إله القوات كن معنا، لأنه ليس لنا معين في شدائدنا وضِيقاتنا سواك. حل واغفر واصفح لنا يا الله عن سيئاتنا؛ التي صنعناها بإرادتنا والتي صنعناها بغير إرادتنا، التي فعلناها بمعرفة والتي فعلناها بغير معرفة، الخفية والظاهرة. يا رب اغفرها لنا من أجل اسمك القدوس الذي دُعي علينا.'
};

const CONCLUSION: AgpeyaSection = {
  titleEn: 'The Conclusion of Every Hour',
  titleAr: 'ختام كل ساعة',
  title: 'The Conclusion of Every Hour',
  contentEn: 'Have mercy on us, O God, and have mercy on us. At all times and in every hour, in heaven and on earth, You are worshipped and glorified. Christ our God, the good, the long-suffering, the abundant in mercy, and the great in compassion... Receive from us our prayers in this hour and in every hour. Ease our life, and guide us to act according to Your commandments. Sanctify our souls, purify our bodies, set right our thoughts, cleanse our intentions, heal our sicknesses, forgive our sins, and deliver us from every evil grief and distress of heart.',
  contentAr: 'ارحمنا يا الله ثم ارحمنا. يا من في كل وقت وفي كل ساعة، في السماء وعلى الأرض، مسجود له وممجد. المسيح إلهنا الصالح، الطويل الأناة، الكثير الرحمة، الجزيل التحنن... اقبل منا في هذه الساعة وفي كل ساعة طلباتنا. سهل حياتنا، وأرشدنا إلى العمل بوصاياك. قدس أرواحنا، طهر أجسامنا، قوم أفكارنا، نقِ نياتنا، اشفِ أمراضنا، واغفر خطايانا، ونجنا من كل حزن رديء ووجع قلب.'
};

/**
 * PRIME SPECIFIC READINGS
 */

const PRIME_GOSPEL: AgpeyaSection = {
  titleEn: 'The Holy Gospel (John 1:1-17)',
  titleAr: 'الإنجيل المقدس (يوحنا ١: ١-١٧)',
  title: 'The Holy Gospel (John 1:1-17)',
  contentEn: 'In the beginning was the Word, and the Word was with God, and the Word was God. He was in the beginning with God. All things were made through Him, and without Him nothing was made that was made. In Him was life, and the life was the light of men. And the light shines in the darkness, and the darkness did not comprehend it.\n\nThere was a man sent from God, whose name was John. This man came for a witness, to bear witness of the Light, that all through him might believe. He was not that Light, but was sent to bear witness of that Light. That was the true Light which gives light to every man coming into the world. He was in the world, and the world was made through Him, and the world did not know Him. He came to His own, and His own did not receive Him. But as many as received Him, to them He gave the right to become children of God, to those who believe in His name: who were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.\n\nAnd the Word became flesh and dwelt among us, and we beheld His glory, the glory as of the only begotten of the Father, full of grace and truth. John bore witness of Him and cried out, saying, "This was He of whom I said, ‘He who comes after me is preferred before me, for He was before me.’" And of His fullness we have all received, and grace for grace. For the law was given through Moses, but grace and truth came through Jesus Christ.',
  contentAr: 'في البدء كان الكلمة، والكلمة كان عند الله، وكان الكلمة الله. هذا كان في البدء عند الله. كل شيء به كان، وبغيره لم يكن شيء مما كان. فيه كانت الحياة، والحياة كانت نور الناس. والنور يضيء في الظلمة، والظلمة لم تدركه.\n\nكان إنسان مرسل من الله اسمه يوحنا. هذا جاء للشهادة ليشهد للنور، لكي يؤمن الكل بواسطته. لم يكن هو النور، بل ليشهد للنور. كان النور الحقيقي الذي يضيء لكل إنسان آتياً إلى العالم. كان في العالم، وكون العالم به، ولم يعرفه العالم. جاء إلى خاصته، وخاصته لم تقبله. وأما كل الذين قبلوه فأعطاهم سلطاناً أن يصيروا أولاد الله، أي المؤمنون باسمه. الذين وُلدوا ليس من دم، ولا من مشيئة جسد، ولا من مشيئة رجل، بل من الله.\n\nوالكلمة صار جسداً وحل بيننا، ورأينا مجده، مجداً كما لوحيد من الآب، مملوءاً نعمة وحقاً. يوحنا شهد له ونادى قائلاً: "هذا هو الذي قلت عنه: إن الذي يأتي بعدي صار قدامي، لأنه كان قبلي". ومن ملئه نحن جميعاً أخذنا، ونعمة فوق نعمة. لأن الناموس بموسى أُعطي، أما النعمة والحق فبيسوع المسيح صارا.'
};

const PRIME_LITANIES: AgpeyaSection = {
  titleEn: 'The Morning Litanies',
  titleAr: 'قطع باكر',
  title: 'The Morning Litanies',
  contentEn: '1. O the true Light that gives light to every man that comes into the world, You came into the world through Your love for mankind, and all the creation rejoiced at Your coming. You saved our father Adam from the seduction, and delivered our mother Eve from the pangs of death, and gave us the spirit of adoption; let us, therefore, praise You and bless You saying: Holy, Holy, Holy are You, O Lord.\n\n2. When the morning hour draws near, O Christ our God, the true Light, let the senses of our souls and our thoughts shine, and do not let the darkness of pains cover us; that we may praise You with the mind and say to You: Holy, Holy, Holy are You, O Lord.\n\n3. You are the honored Mother of the Light; from the rising of the sun to its setting, praises are offered to You, O Theotokos, the second heaven, for You are the bright and unchangeable flower, and the ever-virgin mother; for the Father chose You, and the Holy Spirit overshadowed You, and the Son condescended and became incarnate of You. Ask Him to give salvation to the world which He created, and to deliver it from all tribulations.\n\n4. O all you heavenly hosts, praise our God with songs and be cheerful with Him; for the Savior has appeared to us in the flesh. We have seen His glory, and we have believed in His name. Let us praise Him, saying: Holy, Holy, Holy are You, O Lord.',
  contentAr: '١. أيها النور الحقيقي الذي يضيء لكل إنسان آتٍ إلى العالم، أتيت إلى العالم بمحبتك للبشر، وكل الخليقة تهللت بمجيئك. خلصت أبانا آدم من الغواية، وأعتقت أمنا حواء من طلقات الموت، وأعطيتنا روح البنوة. فلنسبحك ونباركك قائلين: قدوس قدوس قدوس أنت يا رب.\n\n٢. عندما يأتي إلينا وقت الصباح، أيها المسيح إلهنا النور الحقيقي، فلتشرق حواسنا الضوئية وأفكارنا النورانية، ولا تغطنا ظلمة الآلام، لكي نسبحك عقلياً ونقول: قدوس قدوس قدوس أنت يا رب.\n\n٣. أنتِ هي أم النور المكرمة، من مشارق الشمس إلى مغاربها يقدمون لكِ تمجيدات يا والدة الإله، السماء الثانية، لأنكِ أنتِ الزهرة النيرة غير المتغيرة، والأم الباقية عذراء، لأن الآب اختاركِ، والروح القدس ظللكِ، والابن تنازل وتجسد منكِ. فاسأليه أن يعطي الخلاص للعالم الذي خلقه، وينجيه من جميع التجارب.\n\n٤. يا جميع صفوف الملائكة سبحوا إلهنا بنغمات، وتهللوا معه، لأن المخلص ظهر لنا بالجسد، ورأينا مجده، وآمنا باسمه. فلنسبحه قائلين: قدوس قدوس قدوس أنت يا رب.'
};

const GLORIA: AgpeyaSection = {
  titleEn: 'Morning Prayer (The Gloria)',
  titleAr: 'تسبحة الملائكة (تمجيد باكر)',
  title: 'Morning Prayer (The Gloria)',
  contentEn: 'Graciously, O Lord, keep us this day without sin. Blessed are You, O Lord, God of our fathers, and exceedingly blessed, and glorified be Your name forever. Amen. Let Your mercy, O Lord, be upon us according to our hope in You. For the eyes of everyone wait upon You, for You give them their food in due season. Hear us, O God our Savior, the hope of all the regions of the earth. And You, O Lord, keep us and save us from this generation and forever. Amen.',
  contentAr: 'تفضل يا رب أن تحفظنا في هذا اليوم بغير خطية. مبارك أنت أيها الرب إله آبائنا، ومتزايد بركة، واسمك القدوس مملوء مجداً إلى الأبد آمين. لتكن رحمتك يا رب علينا كمثل اتكالنا عليك. لأن أعين الكل تترجاك، لأنك أنت الذي تعطيهم طعامهم في حينه. اسمعنا يا الله مخلصنا، يا رجاء جميع أقطار الأرض. وأنت يا رب تحفظنا وتنجينا من هذا الجيل وإلى الأبد. آمين.'
};

const PRIME_ABSOLUTION: AgpeyaSection = {
  titleEn: 'Absolution of the First Hour',
  titleAr: 'تحليل صلاة باكر',
  title: 'Absolution of the First Hour',
  contentEn: 'O Lord, God of all powers, Who exists before all ages and remains forever, Who created the sun to shine by day and the night to give rest to all men; we thank You, O King of the ages, for You have let us pass through this night in peace and brought us to the beginning of this day. Therefore, we ask You, O our King, the Savior of the world, let Your face shine upon us, and the light of Your divine knowledge enlighten us. Grant us that this day may be pleasing to You and without sin, and that we may pass through it in peace with all those who fear You; through the grace, the mercies, and the love for mankind of Your Only-Begotten Son, Jesus Christ our Lord.',
  contentAr: 'يا رب إله القوات، الكائن قبل الدهور والدائم إلى الأبد، الذي خلق الشمس لتضيء بالنهار والليل لراحة جميع البشر. نشكرك يا ملك الدهور، لأنك أجزتنا هذا الليل بسلام وأتيت بنا إلى مبدأ هذا اليوم. لذلك نسألك يا ملكنا مخلص العالم، أن تشرق لنا وجهك، ويضيء لنا نور علمك الإلهي. واجعلنا يا سيد أن نكون في هذا اليوم الحاضر مرضيين لك، بارين من كل خطية، وأن نجوز بقية أيام حياتنا بسلام مع جميع خائفيك. بنعمة ورأفات ومحبة البشر التي لابنك الوحيد يسوع المسيح ربنا.'
};

export const AGPEYA_DATA: AgpeyaHour[] = [
  {
    id: 'Prime',
    nameEn: '1st Hour (Prime - Early Morning)',
    nameAr: 'صلاة باكر (الساعة الأولى)',
    name: '1st Hour (Prime)',
    timeEn: '6:00 AM',
    timeAr: '٦ صباحاً',
    time: '6:00 AM',
    themeEn: 'Commemorates the Resurrection of Christ, the true Light, and the new creation.',
    themeAr: 'تذكار قيامة ربنا يسوع المسيح، النور الحقيقي وتجديد الخليقة.',
    theme: 'Commemorates the Resurrection of Christ and the new creation.',
    description: 'Commemorates the Resurrection of Christ and the new creation.',
    descriptionEn: 'Commemorates the Resurrection of Christ and the new creation.',
    descriptionAr: 'تذكار قيامة ربنا يسوع المسيح، النور الحقيقي وتجديد الخليقة.',
    sections: [
      COMMON_INTRO,
      COMMON_THANKSGIVING,
      PSALM_50,
      {
        titleEn: 'The Psalms',
        titleAr: 'المزامير',
        title: 'The Psalms',
        contentEn: 'The soul is lifted through the songs of David. Read the following Psalms of the first hour.',
        contentAr: 'تلاوة مزامير الساعة الأولى لتسبيح الرب مع داود النبي.',
        content: 'Read the Psalms of the first hour.',
        psalms: [1, 2, 3, 4, 5, 6, 8, 11, 12, 14, 15, 18, 24, 26, 62, 66, 69, 112, 142, 145]
      },
      PRIME_GOSPEL,
      PRIME_LITANIES,
      GLORIA,
      TRISAGION,
      INTRO_TO_CREED,
      ORTHODOX_CREED,
      KYRIE_ELEISON,
      HOLY_HOLY_HOLY,
      PRIME_ABSOLUTION,
      CONCLUSION
    ]
  },
  {
    id: 'Terce',
    nameEn: '3rd Hour (Terce - Mid-Morning)',
    nameAr: 'صلاة الساعة الثالثة',
    name: '3rd Hour (Terce)',
    timeEn: '9:00 AM',
    timeAr: '٩ صباحاً',
    time: '9:00 AM',
    themeEn: 'Descent of the Holy Spirit upon the Disciples and Christ before Pilate.',
    themeAr: 'تذكار حلول الروح القدس على التلاميذ الأطهار ومحاكمة بيلاطس للرب.',
    theme: 'Descent of the Holy Spirit on the Apostles.',
    description: 'Descent of the Holy Spirit on the Apostles.',
    descriptionEn: 'Descent of the Holy Spirit on the Apostles.',
    descriptionAr: 'تذكار حلول الروح القدس على التلاميذ الأطهار ومحاكمة بيلاطس للرب.',
    sections: [
      COMMON_INTRO,
      COMMON_THANKSGIVING,
      PSALM_50,
      {
        titleEn: 'The Psalms',
        titleAr: 'المزامير',
        title: 'The Psalms',
        contentEn: 'Recite the following Psalms of the third hour.',
        contentAr: 'تلاوة مزامير الساعة الثالثة.',
        content: 'Recite the Psalms of the third hour.',
        psalms: [19, 22, 23, 25, 28, 29, 33, 40, 42, 44, 45, 46]
      },
      {
        titleEn: 'Litanies',
        titleAr: 'القطع',
        title: 'Litanies',
        contentEn: 'Your Holy Spirit, O Lord, whom You sent forth upon Your holy disciples and honored apostles at the third hour, take Him not away from us, O Good One, but renew Him within us.',
        contentAr: 'روحك القدوس يا رب، الذي أرسلته على تلاميذك القديسين ورسلك المكرمين في الساعة الثالثة، هذا لا تنزعه منا أيها الصالح، لكن جدده في أحشائنا.'
      },
      CONCLUSION
    ]
  },
  {
    id: 'Sext',
    nameEn: '6th Hour (Sext - Midday)',
    nameAr: 'صلاة الساعة السادسة',
    name: '6th Hour (Sext)',
    timeEn: '12:00 PM',
    timeAr: '١٢ ظهراً',
    time: '12:00 PM',
    themeEn: 'The Crucifixion and Passion of our Lord Jesus Christ.',
    themeAr: 'تذكار صلب مخلصنا الصالح وآلامه المقدسة على الصليب.',
    theme: 'The Crucifixion of Christ.',
    description: 'The Crucifixion of Christ.',
    descriptionEn: 'The Crucifixion of Christ.',
    descriptionAr: 'تذكار صلب مخلصنا الصالح وآلامه المقدسة على الصليب.',
    sections: [
      COMMON_INTRO,
      COMMON_THANKSGIVING,
      PSALM_50,
      {
        titleEn: 'The Psalms',
        titleAr: 'المزامير',
        title: 'The Psalms',
        contentEn: 'Recite the following Psalms of the sixth hour.',
        contentAr: 'تلاوة مزامير الساعة السادسة.',
        content: 'Recite the Psalms of the sixth hour.',
        psalms: [53, 56, 60, 62, 66, 69, 70, 83, 84, 85, 86, 90, 92]
      },
      {
        titleEn: 'Litanies',
        titleAr: 'القطع',
        title: 'Litanies',
        contentEn: 'O You who on the sixth day and at the sixth hour was nailed to the cross for the sake of the sin which our father Adam dared to commit in Paradise, tear asunder the handwriting of our sins, O Christ our God, and save us.',
        contentAr: 'يا من في اليوم السادس وفي الساعة السادسة سُمِرت على الصليب من أجل الخطية التي تجرأ عليها أبونا آدم في الفردوس، مزق صك خطايانا أيها المسيح إلهنا وخلصنا.'
      },
      CONCLUSION
    ]
  },
  {
    id: 'None',
    nameEn: '9th Hour (None - Afternoon)',
    nameAr: 'صلاة الساعة التاسعة',
    name: '9th Hour (None)',
    timeEn: '3:00 PM',
    timeAr: '٣ عصراً',
    time: '3:00 PM',
    themeEn: 'The physical death of Christ on the cross and the salvation of the right-hand thief.',
    themeAr: 'تذكار موت السيد المسيح بالجسد على الصليب وقبول توبة اللص اليمين.',
    theme: 'The death of Christ on the Cross.',
    description: 'The death of Christ on the Cross.',
    descriptionEn: 'The death of Christ on the Cross.',
    descriptionAr: 'تذكار موت السيد المسيح بالجسد على الصليب وقبول توبة اللص اليمين.',
    sections: [
      COMMON_INTRO,
      COMMON_THANKSGIVING,
      PSALM_50,
      {
        titleEn: 'The Psalms',
        titleAr: 'المزامير',
        title: 'The Psalms',
        contentEn: 'Recite the following Psalms of the ninth hour.',
        contentAr: 'تلاوة مزامير الساعة التاسعة.',
        content: 'Recite the Psalms of the ninth hour.',
        psalms: [95, 96, 97, 98, 100, 109, 110, 111, 112, 114, 115, 116]
      },
      {
        titleEn: 'Litanies',
        titleAr: 'القطع',
        title: 'Litanies',
        contentEn: 'O You Who tasted death in the body at the ninth hour for our sake, we sinners, mortify our carnal senses, O Christ our God, and deliver us.',
        contentAr: 'يا من ذاق الموت بالجسد في وقت الساعة التاسعة من أجلنا نحن الخطاة، أمت حواسنا الجسدية أيها المسيح إلهنا ونجنا.'
      },
      CONCLUSION
    ]
  },
  {
    id: 'Vespers',
    nameEn: '11th Hour (Vespers - Sunset)',
    nameAr: 'صلاة الغروب (الساعة الحادية عشرة)',
    name: '11th Hour (Vespers)',
    timeEn: '5:00 PM',
    timeAr: '٥ مساءً',
    time: '5:00 PM',
    themeEn: 'Taking down the body of Christ from the Cross and preparation for rest.',
    themeAr: 'تذكار إنزال جسد المخلص من على الصليب وتكفينه.',
    theme: 'Taking Christ down from the Cross.',
    description: 'Taking Christ down from the Cross.',
    descriptionEn: 'Taking Christ down from the Cross.',
    descriptionAr: 'تذكار إنزال جسد المخلص من على الصليب وتكفينه.',
    sections: [
      COMMON_INTRO,
      COMMON_THANKSGIVING,
      PSALM_50,
      {
        titleEn: 'The Psalms',
        titleAr: 'المزامير',
        title: 'The Psalms',
        contentEn: 'Recite the following Psalms of the eleventh hour.',
        contentAr: 'تلاوة مزامير الساعة الحادية عشرة.',
        content: 'Recite the Psalms of the eleventh hour.',
        psalms: [117, 118, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129]
      },
      {
        titleEn: 'Litanies',
        titleAr: 'القطع',
        title: 'Litanies',
        contentEn: 'If the righteous one is scarcely saved, where shall I, the sinner, appear? The burden of the day and the heat I have not endured because of the weakness of my humanity.',
        contentAr: 'إذا ما كان البار بالجهد يخلص، فأين أظهر أنا الخاطئ؟ ثقل النهار وحره لم أحتمل لضعف بشريتي.'
      },
      CONCLUSION
    ]
  },
  {
    id: 'Compline',
    nameEn: '12th Hour (Compline - Nightfall)',
    nameAr: 'صلاة النوم (الساعة الثانية عشرة)',
    name: '12th Hour (Compline)',
    timeEn: '6:00 PM',
    timeAr: '٦ مساءً',
    time: '6:00 PM',
    themeEn: 'The burial of Christ in the tomb, reflection on the end of life, and repentance.',
    themeAr: 'تذكار وضع جسد المخلص في القبر وتذكر نهاية العمر والتوبة.',
    theme: 'The burial of Christ.',
    description: 'The burial of Christ.',
    descriptionEn: 'The burial of Christ.',
    descriptionAr: 'تذكار وضع جسد المخلص في القبر وتذكر نهاية العمر والتوبة.',
    sections: [
      COMMON_INTRO,
      COMMON_THANKSGIVING,
      PSALM_50,
      {
        titleEn: 'The Psalms',
        titleAr: 'المزامير',
        title: 'The Psalms',
        contentEn: 'Recite the following Psalms of the twelfth hour.',
        contentAr: 'تلاوة مزامير الساعة الثانية عشرة.',
        content: 'Recite the Psalms of the twelfth hour.',
        psalms: [130, 131, 132, 133, 134, 137, 138, 140, 141, 145, 146, 147]
      },
      {
        titleEn: 'Litanies',
        titleAr: 'القطع',
        title: 'Litanies',
        contentEn: 'Behold, I am about to stand before the Just Judge in fear because of my many sins; for a life spent in worldly pleasures deserves condemnation.',
        contentAr: 'ها أنا ذا أوشك أن أقف أمام الديان العادل مرعوباً ومرتعداً من كثرة ذنوبي، لأن العمر المنقضي في الملاهي يستوجب الدينونة.'
      },
      CONCLUSION
    ]
  },
  {
    id: 'Midnight',
    nameEn: 'Midnight Praises (3 Watches)',
    nameAr: 'صلاة نصف الليل (٣ خدم)',
    name: 'Midnight Hour',
    timeEn: '12:00 AM',
    timeAr: '١٢ منتصف الليل',
    time: '12:00 AM',
    themeEn: 'The Second Coming of Christ and the parable of the wise and watchful virgins.',
    themeAr: 'تذكار المجيء الثاني للرب ومثل العذارى الحكيمات الساهرات.',
    theme: 'The Second Coming of Christ.',
    description: 'The Second Coming of Christ.',
    descriptionEn: 'The Second Coming of Christ.',
    descriptionAr: 'تذكار المجيء الثاني للرب ومثل العذارى الحكيمات الساهرات.',
    sections: [
      COMMON_INTRO,
      COMMON_THANKSGIVING,
      PSALM_50,
      {
        titleEn: '1st Watch',
        titleAr: 'الخدمة الأولى',
        title: '1st Watch',
        contentEn: 'Behold, the Bridegroom comes at midnight, blessed is that servant whom He finds watching.',
        contentAr: 'هوذا العريس يأتي في نصف الليل، طوبى للعبد الذي يجده مستيقظاً.'
      },
      CONCLUSION
    ]
  }
];
