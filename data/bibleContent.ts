
/**
 * LOCAL BIBLE DATABASE (Offline Version)
 * Structure: { [Language]: { [BookID]: { [ChapterNum]: [VerseTexts] } } }
 */

export const BIBLE_OFFLINE_DATA: Record<string, Record<string, Record<number, string[]>>> = {
  en: {
    JHN: {
      1: [
        "In the beginning was the Word, and the Word was with God, and the Word was God.",
        "The same was in the beginning with God.",
        "All things were made by him; and without him was not any thing made that was made.",
        "In him was life; and the life was the light of men.",
        "And the light shineth in darkness; and the darkness comprehended it not.",
        "There was a man sent from God, whose name was John.",
        "The same came for a witness, to bear witness of the Light, that all men through him might believe.",
        "He was not that Light, but was sent to bear witness of that Light.",
        "That was the true Light, which lighteth every man that cometh into the world.",
        "He was in the world, and the world was made by him, and the world knew him not.",
        "He came unto his own, and his own received him not.",
        "But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:",
        "Which were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.",
        "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
        "John bare witness of him, and cried, saying, This was he of whom I spake, He that cometh after me is preferred before me: for he was before me.",
        "And of his fulness have all we received, and grace for grace.",
        "For the law was given by Moses, but grace and truth came by Jesus Christ."
      ],
      // [Additional chapters would be populated here in a full production build]
    },
    PSA: {
      1: [
        "Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.",
        "But his delight is in the law of the LORD; and in his law doth he meditate day and night.",
        "And he shall be like a tree planted by the rivers of water, that bringeth forth his fruit in his season; his leaf also shall not wither; and whatsoever he doeth shall prosper.",
        "The ungodly are not so: but are like the chaff which the wind driveth away.",
        "Therefore the ungodly shall not stand in the judgment, nor sinners in the congregation of the righteous.",
        "For the LORD knoweth the way of the righteous: but the way of the ungodly shall perish."
      ],
      23: [
        "The LORD is my shepherd; I shall not want.",
        "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
        "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake.",
        "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
        "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
        "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever."
      ],
      50: [
        "Have mercy upon me, O God, according to thy lovingkindness: according unto the multitude of thy tender mercies blot out my transgressions.",
        "Wash me throughly from mine iniquity, and cleanse me from my sin.",
        "For I acknowledge my transgressions: and my sin is ever before me.",
        "Against thee, thee only, have I sinned, and done this evil in thy sight: that thou mightest be justified when thou speakest, and be clear when thou judgest.",
        "Behold, I was shapen in iniquity; and in sin did my mother conceive me.",
        "Behold, thou desirest truth in the inward parts: and in the hidden part thou shalt make me to know wisdom.",
        "Purge me with hyssop, and I shall be clean: wash me, and I shall be whiter than snow.",
        "Make me to hear joy and gladness; that the bones which thou hast broken may rejoice.",
        "Hide thy face from my sins, and blot out all mine iniquities.",
        "Create in me a clean heart, O God; and renew a right spirit within me."
      ]
    }
  },
  ar: {
    JHN: {
      1: [
        "فِي الْبَدْءِ كَانَ الْكَلِمَةُ، وَالْكَلِمَةُ كَانَ عِنْدَ اللهِ، وَكَانَ الْكَلِمَةُ اللهَ.",
        "هذَا كَانَ فِي الْبَدْءِ عِنْدَ اللهِ.",
        "كُلُّ شَيْءٍ بِهِ كَانَ، وَبِغَيْرِهِ لَمْ يَكُنْ شَيْءٌ مِمَّا كَانَ.",
        "فِيهِ كَانَتِ الْحَيَاةُ، وَالْحَيَاةُ كَانَتْ نُورَ النَّاسِ،",
        "وَالنُّورُ يُضِيءُ فِي الظُّلْمَةِ، وَالظُّلْمَةُ لَمْ تُدْرِكْهُ.",
        "كَانَ إِنْسَانٌ مُرْسَلٌ مِنَ اللهِ اسْمُهُ يُوحَنَّا.",
        "هذَا جَاءَ لِلشَّهَادَةِ لِيَشْهَدَ لِلنُّورِ، لِكَيْ يُؤْمِنَ الْكُلُّ بِوَاسِطَتِهِ.",
        "لَمْ يَكُنْ هُوَ النُّورَ، بَلْ لِيَشْهَدَ لِلنُّورِ.",
        "كَانَ النُّورُ الْحَقِيقِيُّ الَّذِي يُضِيءُ كُلَّ إِنْسَانٍ آتِيًا إِلَى الْعَالَمِ.",
        "كَانَ فِي الْعَالَمِ، وَكُوِّنَ الْعَالَمُ بِهِ، وَلَمْ يَعْرِفْهُ الْعَالَمُ.",
        "إِلَى خَاصَّتِهِ جَاءَ، وَخَاصَّتُهُ لَمْ تَقْبَلْهُ.",
        "وَأَمَّا كُلُّ الَّذِينَ قَبِلُوهُ فَأَعْطَاهُمْ سُلْطَانًا أَنْ يَصِيرُوا أَوْلاَدَ اللهِ، أَيِ الْمُؤْمِنُونَ بِاسْمِهِ.",
        "الَّذِينَ وُلِدُوا لَيْسَ مِنْ دَمٍ، وَلاَ مِنْ مَشِيئَةِ جَسَدٍ، وَلاَ مِنْ مَشِيئَةِ رَجُلٍ، بَلْ مِنَ اللهِ.",
        "وَالْكَلِمَةُ صَارَ جَسَدًا وَحَلَّ بَيْنَنَا، وَرَأَيْنَا مَجْدَهُ، مَجْدًا كَمَا لِوَحِيدٍ مِنَ الآبِ، مَمْلُوءًا نِعْمَةً وَحَقًّا.",
        "يُوحَنَّا شَهِدَ لَهُ وَنَادَى قَائِلاً: «هذَا هُوَ الَّذِي قُلْتُ عَنْهُ: إِنَّ الَّذِي يَأْتِي بَعْدِي صَارَ قُدَّامِي، لأَنَّهُ كَانَ قَبْلِي».",
        "وَمِنْ مِلْئِهِ نَحْنُ جَمِيعًا أَخَذْنَا، وَنِعْمَةً فَوْقَ نِعْمَةٍ.",
        "لأَنَّ النَّامُوسَ بِمُوسَى أُعْطِيَ، أَمَّا النِّعْمَةُ وَالْحَقُّ فَبِيَسُوعَ الْمَسِيحِ صَارَا."
      ]
    },
    PSA: {
      1: [
        "طُوبَى لِلرَّجُلِ الَّذِي لَمْ يَسْلُكْ فِي مَشُورَةِ الأَشْرَارِ، وَفِي طَرِيقِ الْخُطَاةِ لَمْ يَقِفْ، وَفِي مَجْلِسِ الْمُسْتَهْزِئِينَ لَمْ يَجْلِسْ.",
        "لَكِنْ فِي نَامُوسِ الرَّبِّ مَسَرَّتُهُ، وَفِي نَامُوسِهِ يَلْهَجُ نَهَارًا وَلَيْلًا.",
        "فَيَكُونُ كَشَجَرَةٍ مَغْرُوسَةٍ عِنْدَ مَجَارِي الْمِيَاهِ، الَّتِي تُعْطِي ثَمَرَهَا فِي أَوَانِهِ، وَوَرَقُهَا لاَ يَذْبُلُ. وَكُلُّ مَا يَصْنَعُهُ يَنْجَحُ.",
        "لَيْسَ كَذلِكَ الأَشْرَارُ، لَكِنَّهُمْ كَالْعُصَافَةِ الَّتِي تُذَرِّيهَا الرِّيحُ.",
        "لِذلِكَ لاَ تَقُومُ الأَشْرَارُ فِي الدِّينِ، وَلاَ الْخُطَاةُ فِي جَمَاعَةِ الأَبْرَارِ.",
        "لأَنَّ الرَّبَّ يَعْلَمُ طَرِيقَ الأَبْرَارِ، أَمَّا طَرِيقُ الأَشْرَارِ فَتَهْلِكُ."
      ],
      23: [
        "الرَّبُّ رَاعِيَّ فَلاَ يُعْوِزُنِي شَيْءٌ.",
        "فِي مَرَاعٍ خُضْرٍ يُرْبِضُنِي. إِلَى مِيَاهِ الرَّاحَةِ يُورِدُنِي.",
        "يَرُدُّ نَفْسِي. يَهْدِينِي إِلَى سُبُلِ الْبِرِّ مِنْ أَجْلِ اسْمِهِ.",
        "أَيْضًا إِذَا سِرْتُ فِي وَادِي ظِلِّ الْمَوْتِ لاَ أَخَافُ شَرًّا، لأَنَّكَ أَنْتَ مَعِي. عَصَاكَ وَعُكَّازُكَ هُمَا يُعَزِّيَانِنِي.",
        "تُرَتِّبُ قُدَّامِي مَائِدَةً تُجَاهَ مُضَايِقِيَّ. مَسَحْتَ بِالدُّهْنِ رَأْسِي. كَأْسِي رَيَّا.",
        "إِنَّمَا خَيْرٌ وَرَحْمَةٌ يَتْبَعَانِنِي كُلَّ أَيَّامِ حَيَاتِي، وَأَسْكُنُ فِي بَيْتِ الرَّبِّ إِلَى مَدَى الأَيَّامِ."
      ]
    }
  }
};
