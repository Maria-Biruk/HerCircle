import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  BookOpen,
  Compass,
  MapPin,
  Search,
  Volume2,
  Play,
  Pause,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Lock,
  ExternalLink,
  Smartphone,
  Building2,
  UserCheck,
  HeartHandshake,
  Scale,
  Stethoscope,
  Home as HomeIcon,
  Briefcase,
  Download,
  Check,
  X,
  Info,
  MoreHorizontal,
  Layers,
  GitBranch,
  FileCheck,
  Eye,
  Sparkles,
  PhoneOff,
  PhoneCall,
  Wifi,
  Battery,
  Signal,
  BookmarkCheck
} from 'lucide-react';

// ============================================================================
// CUSTOM BRAND EMBLEM (MATCHING HER CIRCLE REFERENCE CARD)
// ============================================================================
const HerCircleLogo = ({ size = 38 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="HER CIRCLE Protective Network Emblem"
  >
    <path
      d="M60 8C31.28 8 8 31.28 8 60C8 74.5 13.9 87.6 23.5 97.1"
      stroke="#E85D04"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d="M60 16C84.3 16 104 35.7 104 60C104 84.3 84.3 104 60 104C45.2 104 32.1 96.7 24.1 85.5"
      stroke="#1F1F1F"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M99 25C108.5 34.8 114 48.2 114 63C114 91.7 90.7 115 62 115"
      stroke="#E85D04"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <circle cx="60" cy="24" r="4.5" fill="#E85D04" />
    <circle cx="33" cy="40" r="4" fill="#1F1F1F" />
    <circle cx="87" cy="40" r="4" fill="#1F1F1F" />
    <circle cx="28" cy="66" r="4" fill="#E85D04" />
    <circle cx="92" cy="66" r="4" fill="#E85D04" />
    <path
      d="M33 40L60 24L87 40M33 40L28 66M87 40L92 66"
      stroke="#1F1F1F"
      strokeWidth="2.2"
      strokeDasharray="3 2"
    />
    <circle cx="60" cy="43" r="6.5" stroke="#E85D04" strokeWidth="2.8" fill="#FDF7F2" />
    <path
      d="M47 68C47 59.5 52.8 54 60 54C67.2 54 73 59.5 73 68"
      stroke="#1F1F1F"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M60 72L73 77.5V87.5C73 95.8 67.4 102.8 60 105.5C52.6 102.8 47 95.8 47 87.5V77.5L60 72Z"
      fill="#E85D04"
      stroke="#1F1F1F"
      strokeWidth="2.2"
    />
    <path
      d="M55.5 88.5L58.5 91.5L65 85"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ============================================================================
// COMPACT MOBILE SPOT ILLUSTRATIONS
// ============================================================================
const SpotIllustration = ({ type }) => {
  switch (type) {
    case 'medical':
      return (
        <svg viewBox="0 0 240 88" className="w-full h-20 rounded-xl">
          <rect width="240" height="88" rx="14" fill="#FDECE0" />
          <circle cx="120" cy="44" r="26" fill="#FFFFFF" stroke="#E85D04" strokeWidth="2.5" />
          <rect x="115.5" y="31" width="9" height="26" rx="3" fill="#E85D04" />
          <rect x="107" y="39.5" width="26" height="9" rx="3" fill="#E85D04" />
          <circle cx="52" cy="30" r="8" fill="#E85D04" fillOpacity="0.18" />
          <circle cx="190" cy="58" r="10" fill="#1F1F1F" fillOpacity="0.1" />
        </svg>
      );
    case 'support':
      return (
        <svg viewBox="0 0 240 88" className="w-full h-20 rounded-xl">
          <rect width="240" height="88" rx="14" fill="#FDECE0" />
          <circle cx="98" cy="37" r="10" fill="#E85D04" />
          <circle cx="142" cy="37" r="10" fill="#1F1F1F" />
          <path d="M80 68C80 56 88 49 98 49C108 49 116 56 116 68" fill="#E85D04" fillOpacity="0.88" />
          <path d="M124 68C124 56 132 49 142 49C152 49 160 56 160 68" fill="#1F1F1F" fillOpacity="0.85" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 88" className="w-full h-20 rounded-xl">
          <rect width="240" height="88" rx="14" fill="#FDECE0" />
          <path d="M120 18L142 27V44C142 57 132.5 68 120 72C107.5 68 98 57 98 44V27L120 18Z" fill="#E85D04" />
          <path d="M112 45L117.5 50.5L129 39" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="64" cy="58" r="7" fill="#1F1F1F" fillOpacity="0.15" />
          <circle cx="178" cy="28" r="6" fill="#E85D04" fillOpacity="0.3" />
        </svg>
      );
  }
};

// ============================================================================
// BILINGUAL DICTIONARY (ENGLISH & AMHARIC)
// ============================================================================
const UI_TEXT = {
  en: {
    brand: 'HER CIRCLE',
    tagline: 'Your Safety. Your Choices. Your Next Step.',
    subtitle: 'Connecting women & girls in Ethiopia to existing GBV support services.',
    tabs: {
      home: 'Home',
      rights: 'Rights',
      guided: 'Guide',
      directory: 'Find',
      more: 'More'
    },
    quickExit: 'Exit',
    heroTitle: 'Your Rights Matter. Knowing Where to Turn Matters Too.',
    heroSub:
      'Explore your rights in plain language, understand available support, and discover verified providers—with zero login required.',
    ctaRights: 'Know Your Rights',
    ctaOptions: 'Understand Your Options',
    ctaDirectory: 'Find Support Near You',
    back: 'Back',
    listenAudio: 'Listen to Audio Summary',
    transcript: 'Written Transcript',
    saveOffline: 'Save Offline',
    savedOffline: 'Saved Offline',
    relatedSupport: 'Explore Related Support',
    startGuided: 'Start 4-Step Guide',
    openDirectory: 'Open Directory'
  },
  am: {
    brand: 'HER CIRCLE',
    tagline: 'ደህንነትዎ። ምርጫዎ። ቀጣይ እርምጃዎ።',
    subtitle: 'በኢትዮጵያ የሚገኙ ሴቶችን እና ልጃገረዶችን ካሉ የድጋፍ ተቋማት ጋር ማገናኘት።',
    tabs: {
      home: 'መነሻ',
      rights: 'መብቶች',
      guided: 'መምሪያ',
      directory: 'ፈልግ',
      more: 'ተጨማሪ'
    },
    quickExit: 'ውጣ',
    heroTitle: 'መብትዎ ዋጋ አለው። ወዴት መሄድ እንዳለብዎ ማወቅም ወሳኝ ነው።',
    heroSub:
      'መብቶችዎን በቀላል ቋንቋ ይረዱ፣ ያሉትን አማራጮች ይመልከቱ እና የተረጋገጡ ተቋማትን ያግኙ—ምዝገባ አያስፈልግም።',
    ctaRights: 'መብትዎን ይወቁ',
    ctaOptions: 'አማራጮችዎን ይረዱ',
    ctaDirectory: 'በአቅራቢያዎ ድጋፍ ይፈልጉ',
    back: 'ተመለስ',
    listenAudio: 'የድምፅ ማብራሪያ ያዳምጡ',
    transcript: 'የጽሑፍ ግልባጭ',
    saveOffline: 'ያለ ኢንተርኔት አስቀምጥ',
    savedOffline: 'ተቀምጧል',
    relatedSupport: 'ተዛማጅ ድጋፍ ይመልከቱ',
    startGuided: 'የ4-ደረጃ መምሪያ ጀምር',
    openDirectory: 'ዝርዝር ክፈት'
  }
};

// ============================================================================
// PILLAR 1: RIGHTS & AWARENESS TOPICS
// ============================================================================
const RIGHTS_TOPICS = [
  {
    id: 'what-is-gbv',
    category: 'Foundations',
    illustration: 'rights',
    duration: '1:45',
    relatedSupportId: 'psychosocial',
    en: {
      title: 'What is Gender-Based Violence (GBV)?',
      shortDesc: 'Understanding harmful acts directed at someone because of their gender—and why it is never your fault.',
      intro:
        'Gender-based violence (GBV) is any harmful act committed against a person’s will based on gender differences. It affects women and girls across homes, workplaces, schools, and public spaces.',
      keyPoints: [
        'GBV is not limited to physical hitting—it includes sexual, emotional, psychological, and economic harm.',
        'Violence can be committed by partners, family members, acquaintances, or strangers.',
        'Experiencing violence is never the survivor’s fault.',
        'Support services in Ethiopia can help without forcing you into a single choice.'
      ],
      transcript:
        'Audio Summary (English): Gender-based violence is any harmful act done against someone’s will because of their gender. It includes physical harm, sexual violence, emotional abuse, and controlling money. It is never your fault, and respectful support services exist.'
    },
    am: {
      title: 'ፆታዊ ጥቃት (GBV) ምንድን ነው?',
      shortDesc: 'በፆታ ላይ ተመስርተው የሚፈፀሙ ጎጂ ድርጊቶችን መረዳት እና ጥቃቱ ፈፅሞ የተጎጂዋ ጥፋት አለመሆኑን ማወቅ።',
      intro:
        'ፆታዊ ጥቃት (GBV) ማለት በፆታ ልዩነት ላይ ተመስርቶ ያለ አንድ ሰው ፈቃድ የሚፈፀም ማንኛውም ጎጂ ድርጊት ነው። በቤት ውስጥ፣ በስራ ቦታ እና በሕዝብ ቦታዎች ሊከሰት ይችላል።',
      keyPoints: [
        'ፆታዊ ጥቃት በአካላዊ ድብደባ ብቻ የተገደበ አይደለም፤ ወሲባዊ፣ ስነ-ልቦናዊ እና ኢኮኖሚያዊ በደሎችንም ያካትታል።',
        'ጥቃት በትዳር አጋር፣ በቤተሰብ አባላት ወይም በማይታወቁ ሰዎች ሊፈፀም ይችላል።',
        'ጥቃት መፈፀሙ በምንም መልኩ የተጎጂዋ ጥፋት አይደለም።',
        'በኢትዮጵያ ውስጥ ያለ ጫና እርዳታ የሚሰጡ ተቋማት ይገኛሉ።'
      ],
      transcript:
        'የድምፅ ማብራሪያ (አማርኛ)፦ ፆታዊ ጥቃት ማለት በፆታ ላይ ተመስርቶ ያለ ፈቃድ የሚፈፀም ማንኛውም ጎጂ ድርጊት ነው። አካላዊ፣ ወሲባዊ፣ ስነ-ልቦናዊ እና የገንዘብ ቁጥጥርን ያካትታል። ይህ ፈፅሞ የእርስዎ ጥፋት አይደለም።'
    }
  },
  {
    id: 'sexual-violence-pep',
    category: 'Urgent Health',
    illustration: 'medical',
    duration: '2:10',
    relatedSupportId: 'medical',
    en: {
      title: 'Sexual Violence & 72-Hour HIV PEP Window',
      shortDesc: 'Why early medical care matters, starting HIV PEP within 72 hours, and why care is still vital afterward.',
      intro:
        'Sexual violence includes any non-consensual sexual act or coercion. Seeking medical care quickly protects your health and does NOT require filing a police report first.',
      keyPoints: [
        'Seek medical care as soon as possible after a possible sexual exposure.',
        'HIV Post-Exposure Prophylaxis (PEP), when indicated by a doctor, should be started ideally within 24 hours and no later than 72 hours.',
        'Do NOT delay seeking medical attention just because 72 hours have passed—doctors can still assess injuries, STIs, and reproductive health.',
        'Medical care and police reporting are separate choices.'
      ],
      transcript:
        'Audio Summary (English): Seek medical care as soon as possible after a possible sexual exposure. HIV PEP may need to be started within 72 hours when indicated. Do not delay seeking medical attention just because 72 hours have passed.'
    },
    am: {
      title: 'ወሲባዊ ጥቃት እና የ72 ሰዓት የኤች.አይ.ቪ መከላከያ (PEP)',
      shortDesc: 'ፈጣን የሕክምና ምርመራ ለምን አስፈላጊ እንደሆነ እና ከ72 ሰዓት በኋላም ሕክምና ማግኘት እንደሚቻል።',
      intro:
        'ወሲባዊ ጥቃት ያለ ሙሉ ፈቃድ የሚፈፀም ማንኛውም ወሲባዊ ድርጊት ነው። ፈጣን የሕክምና እርዳታ ለማግኘት አስቀድሞ ለፖሊስ ሪፖርት ማድረግ ግዴታ አይደለም።',
      keyPoints: [
        'ወሲባዊ ተጋላጭነት ካጋጠመ በተቻለ ፍጥነት ወደ ሕክምና ተቋም ይሂዱ።',
        'በሐኪም ሲታዘዝ፣ የኤች.አይ.ቪ መከላከያ መድኃኒት (HIV PEP) በ24 ሰዓት ውስጥ ቢጀመር ይመረጣል፤ ከ72 ሰዓት መዘግየት የለበትም።',
        '72 ሰዓት ስላለፈ ብቻ ሕክምና መፈለግን አይተዉ—ሐኪሞች ሌሎች ኢንፌክሽኖችን እና ጉዳቶችን መርምረው እርዳታ ይሰጣሉ።',
        'የሕክምና እርዳታ ማግኘት እና ለፖሊስ ማመልከት የተለያዩ ምርጫዎች ናቸው።'
      ],
      transcript:
        'የድምፅ ማብራሪያ (አማርኛ)፦ ወሲባዊ ጥቃት ካጋጠመ በተቻለ ፍጥነት ወደ ሕክምና ተቋም ይሂዱ። የኤች.አይ.ቪ መከላከያ (PEP) በ72 ሰዓት ውስጥ መጀመር አለበት። ነገር ግን 72 ሰዓት ቢያልፍም ወደ ሐኪም መሄድዎን አይተዉ።'
    }
  },
  {
    id: 'physical-violence',
    category: 'Types of GBV',
    illustration: 'rights',
    duration: '1:30',
    relatedSupportId: 'medical',
    en: {
      title: 'Physical Violence',
      shortDesc: 'Recognizing bodily harm, threats of force, and restrictions on movement.',
      intro:
        'Physical violence involves any intentional use of force that causes or risks causing injury or pain—from pushing or hitting to choking or locking someone inside a room.',
      keyPoints: [
        'Includes hitting, kicking, pushing, choking, throwing objects, or locking someone indoors.',
        'Even without visible bruises, physical force against your body violates your rights.',
        'Confidential medical documentation and safety planning can help.'
      ],
      transcript:
        'Audio Summary (English): Physical violence is any deliberate physical force that hurts or threatens your body, such as hitting, pushing, or locking you inside a room. Your bodily safety is protected by law.'
    },
    am: {
      title: 'አካላዊ ጥቃት',
      shortDesc: 'አካላዊ ጉዳትን፣ የኃይል ዛቻን እና የመንቀሳቀስ ገደብን መለየት።',
      intro:
        'አካላዊ ጥቃት ማለት ጉዳት ወይም ህመም የሚያስከትል ማንኛውም ሆን ተብሎ የሚፈፀም የኃይል ድርጊት ነው።',
      keyPoints: [
        'መምታት፣ መርገጥ፣ መግፋት፣ ማነቅ ወይም ቤት ውስጥ መቆለፍን ያካትታል።',
        'የሚታይ ሰንበር ባይኖርም እንኳ በአካልዎ ላይ የሚፈፀም ማንኛውም ኃይል የመብት ጥሰት ነው።',
        'የሕክምና ምርመራ እና ሚስጥራዊ የደህንነት እቅድ ድጋፍ ሊሰጡ ይችላሉ።'
      ],
      transcript:
        'የድምፅ ማብራሪያ (አማርኛ)፦ አካላዊ ጥቃት ማለት ሰውነትዎን የሚጎዳ ወይም የሚያስፈራራ ማንኛውም የኃይል ድርጊት ነው። አካላዊ ደህንነትዎ በሕግ የተጠበቀ ነው።'
    }
  },
  {
    id: 'psychological-abuse',
    category: 'Types of GBV',
    illustration: 'support',
    duration: '1:40',
    relatedSupportId: 'psychosocial',
    en: {
      title: 'Psychological & Emotional Abuse',
      shortDesc: 'Understanding constant humiliation, threats, isolation from family, and intimidation.',
      intro:
        'Psychological abuse harms emotional wellbeing and freedom through fear, humiliation, or control—often without leaving physical marks.',
      keyPoints: [
        'Includes constant insults, belittling, or threatening to harm you or your children.',
        'Isolating you from family, friends, or phone access is a key warning sign.',
        'Counselors offer a confidential, non-judgmental space to talk.'
      ],
      transcript:
        'Audio Summary (English): Psychological abuse uses fear, insults, threats, or isolation to control you. Cutting you off from family or monitoring your phone are warning signs.'
    },
    am: {
      title: 'ስነ-ልቦናዊ እና ስሜታዊ በደል',
      shortDesc: 'ቀጣይነት ያለው ስድብ፣ ማስፈራሪያ፣ ከቤተሰብ መነጠል እና ማሸማቀቅን መረዳት።',
      intro:
        'ስነ-ልቦናዊ በደል አካላዊ ምልክት ባይተውም በፍርሃት፣ በማሸማቀቅ ወይም በቁጥጥር አማካኝነት ስሜታዊ ደህንነትን ይጎዳል።',
      keyPoints: [
        'ቀጣይነት ያለው ስድብ፣ ማንቋሸሽ ወይም በእርስዎ እና በልጆችዎ ላይ ጉዳት አደርሳለሁ ብሎ ማስፈራራትን ያካትታል።',
        'ከቤተሰብ፣ ከጓደኞች ወይም ከስልክ አገልግሎት እንዲርቁ ማድረግ ዋና የማስጠንቀቂያ ምልክት ነው።',
        'የስነ-ልቦና ባለሙያዎች ያለ ፍርድ የሚያዳምጡበት ሚስጥራዊ ድጋፍ ይሰጣሉ።'
      ],
      transcript:
        'የድምፅ ማብራሪያ (አማርኛ)፦ ስነ-ልቦናዊ በደል እርስዎን ለመቆጣጠር ፍርሃትን፣ ስድብን፣ ዛቻን ወይም ከሰዎች መነጠልን ይጠቀማል።'
    }
  },
  {
    id: 'economic-abuse',
    category: 'Types of GBV',
    illustration: 'support',
    duration: '1:35',
    relatedSupportId: 'empowerment',
    en: {
      title: 'Economic Abuse & Warning Signs',
      shortDesc: 'When money, work, schooling, or basic necessities are used to trap or control someone.',
      intro:
        'Economic abuse happens when someone controls your ability to earn, use, or keep money, making you financially dependent and unable to leave safely.',
      keyPoints: [
        'Forbidding you from working, attending school, or earning income.',
        'Taking your wages or withholding money for food, medicine, or children’s needs.',
        'Existing NGOs and community programs offer skills training and empowerment pathways.'
      ],
      transcript:
        'Audio Summary (English): Economic abuse occurs when someone controls money, forbids you from working or studying, or withholds basic necessities to keep you dependent.'
    },
    am: {
      title: 'ኢኮኖሚያዊ በደል እና የማስጠንቀቂያ ምልክቶች',
      shortDesc: 'ገንዘብ፣ ስራ፣ ትምህርት ወይም መሰረታዊ ፍላጎቶች አንድን ሰው ለመቆጣጠር ጥቅም ላይ ሲውሉ።',
      intro:
        'ኢኮኖሚያዊ በደል የሚከሰተው አንድ ሰው ገንዘብ የማግኘት፣ የመጠቀም ወይም የመያዝ መብትዎን ሲቆጣጠር ነው።',
      keyPoints: [
        'ስራ እንዳይሰሩ፣ ትምህርት እንዳይማሩ ወይም ገቢ እንዳያገኙ መከልከል።',
        'ደመወዝዎን መውሰድ ወይም ለምግብ እና ለመድኃኒት የሚሆን ገንዘብ መከልከል።',
        'የክህሎት ስልጠና እና የኢኮኖሚ ማብቃት ድጋፍ የሚሰጡ ተቋማት አሉ።'
      ],
      transcript:
        'የድምፅ ማብራሪያ (አማርኛ)፦ ኢኮኖሚያዊ በደል አንድ ሰው እንዳይሰሩ፣ እንዳይማሩ በመከልከል ወይም መሰረታዊ ፍላጎቶችን በመንፈግ ጥገኛ ሲያደርግዎት ነው።'
    }
  },
  {
    id: 'ethiopian-legal-rights',
    category: 'Legal Protections',
    illustration: 'rights',
    duration: '2:00',
    relatedSupportId: 'legal',
    en: {
      title: 'Women’s & Girls’ Rights Under Ethiopian Law',
      shortDesc: 'Plain-language guide to FDRE Constitution Art. 35, Criminal Code, and Labour Proclamation 1156/2019.',
      intro:
        'Ethiopian law recognizes equal rights for women and girls and prohibits violence and workplace harassment.',
      keyPoints: [
        'FDRE Constitution (Article 35): Guarantees women equal rights with men and protection from harmful laws and practices.',
        'Criminal Code Protections: Prohibits physical assault, rape, sexual violence, abduction, early marriage, and domestic violence.',
        'Labour Proclamation No. 1156/2019: Prohibits workplace sexual harassment and discrimination.',
        'Free legal aid providers can explain your options without forcing a court case.'
      ],
      transcript:
        'Audio Summary (English): Under Article 35 of the Ethiopian Constitution, women have equal rights and protection from harmful practices. Criminal law prohibits physical and sexual violence, and Labour Proclamation 1156/2019 protects against workplace harassment.'
    },
    am: {
      title: 'በኢትዮጵያ ሕግ የሴቶች እና ልጃገረዶች መብቶች',
      shortDesc: 'የሕገ-መንግስት አንቀፅ 35፣ የወንጀል ሕግ እና የአሰሪና ሰራተኛ አዋጅ 1156/2019 በቀላል ቋንቋ።',
      intro:
        'የኢትዮጵያ ሕግ የሴቶችን እና ልጃገረዶችን እኩል መብት ያረጋግጣል፤ ጥቃትን እና የስራ ቦታ ትንኮሳን ይከለክላል።',
      keyPoints: [
        'የኢፌዴሪ ሕገ-መንግስት (አንቀፅ 35)፦ ሴቶች ከወንዶች ጋር እኩል መብት እና ከጎጂ ልማዳዊ ድርጊቶች ጥበቃ አላቸው።',
        'የወንጀል ሕግ ጥበቃዎች፦ አካላዊ ጥቃትን፣ አስገድዶ መድፈርን፣ ወሲባዊ ጥቃትን እና የቤት ውስጥ ጥቃትን ይከለክላል።',
        'የአሰሪና ሰራተኛ አዋጅ ቁጥር 1156/2019፦ በስራ ቦታ የሚፈፀም ወሲባዊ ትንኮሳን ይከለክላል።',
        'ነፃ የሕግ ድጋፍ ሰጪ ተቋማት ወደ ፍርድ ቤት እንዲሄዱ ሳያስገድዱ አማራጮችዎን ያስረዱዎታል።'
      ],
      transcript:
        'የድምፅ ማብራሪያ (አማርኛ)፦ በኢትዮጵያ ሕገ-መንግስት አንቀፅ 35 መሰረት ሴቶች እኩል መብት እና ከጎጂ ልማዳዊ ድርጊቶች ጥበቃ አላቸው።'
    }
  }
];

// ============================================================================
// PILLAR 2: SUPPORT CATEGORIES
// ============================================================================
const SUPPORT_CATEGORIES = [
  {
    id: 'medical',
    icon: Stethoscope,
    en: {
      title: 'Medical & Healthcare Support',
      tagline: 'Injury care, STI testing, and time-sensitive HIV PEP within 72 hours.',
      whatItMeans:
        'Healthcare providers and hospital One-Stop Centers offer confidential medical exam, injury treatment, and preventive medications.',
      whatTheyHelpWith: [
        'Treatment for physical injuries and pain.',
        'Assessment and starter packs for HIV PEP within 72 hours when indicated.',
        'STI testing, treatment, and emergency contraception.',
        'Confidential medical records if you ever choose to use them later.'
      ],
      whenToConsider: 'As soon as possible after physical or sexual violence or possible HIV/STI exposure.',
      whatToExpect:
        'A doctor or nurse checks your health needs. You do NOT have to file a police report to receive medical treatment. HER CIRCLE does not provide diagnosis or treatment.',
      whoProvidesIt: 'Public referral hospitals, health centers, and hospital-based One-Stop Centers.'
    },
    am: {
      title: 'የሕክምና እና የጤና ድጋፍ',
      tagline: 'የጉዳት ህክምና፣ የአባላዘር ምርመራ እና በ72 ሰዓት ውስጥ የሚጀመር HIV PEP።',
      whatItMeans:
        'የጤና ተቋማት እና በሆስፒታሎች ውስጥ የሚገኙ የአንድ ማዕከላት (One-Stop Centers) ሚስጥራዊ የሕክምና ምርመራ እና መከላከያ መድኃኒቶችን ይሰጣሉ።',
      whatTheyHelpWith: [
        'ለአካላዊ ጉዳቶች ህክምና።',
        'በ72 ሰዓት ውስጥ የሚጀመር የኤች.አይ.ቪ መከላከያ (HIV PEP) ምርመራ እና መድኃኒት።',
        'የአባላዘር በሽታዎች ምርመራ እና ድንገተኛ የእርግዝና መከላከያ።',
        'ወደፊት ቢፈልጉ ሊጠቀሙበት የሚችሉት ሚስጥራዊ የሕክምና መዝገብ።'
      ],
      whenToConsider: 'አካላዊ ወይም ወሲባዊ ጥቃት ካጋጠመ በኋላ በተቻለ ፍጥነት።',
      whatToExpect:
        'ሐኪም ወይም ነርስ የጤና ፍላጎትዎን ይመረምራል። ሕክምና ለማግኘት ለፖሊስ ማመልከት ግዴታ አይደለም።',
      whoProvidesIt: 'የመንግስት ሪፈራል ሆስፒታሎች፣ ጤና ጣቢያዎች እና የአንድ ማዕከላት።'
    }
  },
  {
    id: 'psychosocial',
    icon: HeartHandshake,
    en: {
      title: 'Psychological & Psychosocial Support',
      tagline: 'Compassionate, confidential counseling to process trauma, fear, and stress.',
      whatItMeans:
        'Trained counselors and social workers listen without judgment and support your emotional healing and personal choices.',
      whatTheyHelpWith: [
        'One-on-one confidential emotional support.',
        'Support groups where women share strength safely.',
        'Coping strategies for anxiety, sleep trouble, or family pressure.'
      ],
      whenToConsider: 'At any time—whether an incident happened recently or years ago.',
      whatToExpect:
        'You share only what feels comfortable. Counselors will not pressure you to report to police. HER CIRCLE is not a therapy service.',
      whoProvidesIt: 'One-Stop Centers, women’s support NGOs, and hospital counseling units.'
    },
    am: {
      title: 'የስነ-ልቦና እና ማህበራዊ ድጋፍ',
      tagline: 'ጭንቀትን እና ፍርሃትን ለማሸነፍ የሚረዳ ሚስጥራዊ የምክር አገልግሎት።',
      whatItMeans:
        'የሰለጠኑ የስነ-ልቦና ባለሙያዎች ያለ ፍርድ ያዳምጡዎታል፤ ስሜታዊ ማገገምዎን እና የራስዎን ውሳኔ ይደግፋሉ።',
      whatTheyHelpWith: [
        'የግል ሚስጥራዊ የስነ-ልቦና ምክር።',
        'ሴቶች በደህንነት የሚደጋገፉበት የድጋፍ ቡድኖች።',
        'ጭንቀትን እና የቤተሰብ ጫናን መቋቋሚያ መንገዶች።'
      ],
      whenToConsider: 'በማንኛውም ጊዜ—ጥቃቱ በቅርቡም ሆነ ከዓመታት በፊት የተፈፀመ ቢሆን።',
      whatToExpect:
        'ምቾት የሚሰማዎትን ብቻ ይናገራሉ። ባለሙያዎች ለፖሊስ እንዲያመለክቱ አያስገድዱዎትም።',
      whoProvidesIt: 'የአንድ ማዕከላት (One-Stop Centers) እና የሴቶች ድጋፍ ሰጪ ድርጅቶች።'
    }
  },
  {
    id: 'legal',
    icon: Scale,
    en: {
      title: 'Legal Assistance & Protection',
      tagline: 'Understand your rights, protection orders, and justice options.',
      whatItMeans:
        'Legal aid lawyers explain how Ethiopian law applies to your situation and guide you if you choose legal action.',
      whatTheyHelpWith: [
        'Free legal consultation on marriage, divorce, custody, property, or criminal cases.',
        'Help navigating police women & children protection desks and courts.',
        'Explaining legal documents in plain language.'
      ],
      whenToConsider: 'When you want to understand legal protections or pursue justice.',
      whatToExpect:
        'Asking a legal aid clinic for information does NOT automatically open a court case. HER CIRCLE does not provide legal advice.',
      whoProvidesIt: 'Women lawyers’ associations, legal aid clinics, and One-Stop Center legal desks.'
    },
    am: {
      title: 'የሕግ ድጋፍ እና ጥበቃ',
      tagline: 'መብቶችዎን፣ የጥበቃ ትዕዛዞችን እና የፍትህ አማራጮችን ይረዱ።',
      whatItMeans:
        'የሕግ ድጋፍ ሰጪ ጠበቆች የኢትዮጵያ ሕግ ለእርስዎ ሁኔታ እንዴት እንደሚሰራ ያስረዱዎታል።',
      whatTheyHelpWith: [
        'ስለ ጋብቻ፣ ፍቺ፣ የልጆች አስተዳደግ ወይም የወንጀል ክስ ነፃ የሕግ ምክር።',
        'የፖሊስ የሴቶች እና ህፃናት ጥበቃ ክፍሎችን ሂደት ለመረዳት እገዛ።',
        'የሕግ ሰነዶችን በቀላል ቋንቋ ማብራራት።'
      ],
      whenToConsider: 'የሕግ ጥበቃዎችን ለመረዳት ወይም ፍትህ ለመጠየቅ ሲፈልጉ።',
      whatToExpect:
        'የሕግ ምክር መጠየቅ ወዲያውኑ የፍርድ ቤት ክስ አይጀምርም።',
      whoProvidesIt: 'የሴት ጠበቆች ማህበራት፣ ነፃ የሕግ ድጋፍ ክሊኒኮች እና የአንድ ማዕከላት።'
    }
  },
  {
    id: 'shelter',
    icon: HomeIcon,
    en: {
      title: 'Shelter & Safe Accommodation',
      tagline: 'Temporary safe housing through authorized referral pathways.',
      whatItMeans:
        'Specialized shelters offer temporary safe accommodation, meals, counseling, and security for women and girls facing serious danger.',
      whatTheyHelpWith: [
        'Safe housing away from someone causing harm.',
        'On-site counseling, daily necessities, and reintegration planning.',
        'Coordinated medical and legal referrals.'
      ],
      whenToConsider: 'When staying at home puts you or your children in serious safety risk.',
      whatToExpect:
        'Exact shelter street addresses are kept confidential and NEVER published online. Entry happens through an authorized One-Stop Center or social worker.',
      whoProvidesIt: 'Authorized women’s shelters (such as Talitha Hawassa) via vetted referral.'
    },
    am: {
      title: 'መጠለያ እና ደህንነቱ የተጠበቀ ማረፊያ',
      tagline: 'በተፈቀደላቸው አካላት በኩል የሚገኝ ጊዜያዊ የደህንነት መጠለያ።',
      whatItMeans:
        'ልዩ መጠለያዎች ከፍተኛ አደጋ ለገጠማቸው ሴቶች እና ልጃገረዶች ጊዜያዊ ማረፊያ፣ ምግብ እና የስነ-ልቦና ድጋፍ ይሰጣሉ።',
      whatTheyHelpWith: [
        'ጉዳት ከሚያደርስ ሰው ርቆ የሚገኝ ደህንነቱ የተጠበቀ መኖሪያ።',
        'የምክር አገልግሎት፣ መሰረታዊ ፍላጎቶች እና ወደ ማህበረሰቡ የመመለስ እቅድ።',
        'ከሕክምና እና የሕግ አገልግሎቶች ጋር የተቀናጀ ቅብብሎሽ።'
      ],
      whenToConsider: 'ቤት ውስጥ መቆየት ለእርስዎ ወይም ለልጆችዎ ከፍተኛ የደህንነት ስጋት ሲፈጥር።',
      whatToExpect:
        'ትክክለኛ የመጠለያ አድራሻዎች በሚስጥር ይያዛሉ፤ በኢንተርኔት አይለጠፉም። መግባት የሚቻለው በአንድ ማዕከል ወይም በማህበራዊ ሰራተኛ ቅብብሎሽ ነው።',
      whoProvidesIt: 'በቅብብሎሽ የሚሰሩ የተፈቀደላቸው መጠለያዎች (ለምሳሌ ታሊታ ሀዋሳ)።'
    }
  },
  {
    id: 'empowerment',
    icon: Briefcase,
    en: {
      title: 'Recovery & Economic Empowerment',
      tagline: 'Vocational skills and livelihood programs run by external organizations.',
      whatItMeans:
        'Longer-term recovery programs help women build practical skills, financial literacy, and sustainable livelihoods.',
      whatTheyHelpWith: [
        'Vocational training (tailoring, business, digital skills, hospitality).',
        'Savings groups and small-business guidance.',
        'Peer recovery networks.'
      ],
      whenToConsider: 'When ready to explore long-term financial independence and skills training.',
      whatToExpect:
        'Cohorts and eligibility vary by organization. HER CIRCLE does not provide jobs, cash, or guaranteed income—we guide you to external programs.',
      whoProvidesIt: 'Women-focused NGOs and shelter reintegration programs.'
    },
    am: {
      title: 'ማገገሚያ እና የኢኮኖሚ ማብቃት',
      tagline: 'በውጭ ድርጅቶች የሚሰጡ የሙያ ስልጠና እና የገቢ ማስገኛ ፕሮግራሞች።',
      whatItMeans:
        'የማገገሚያ ፕሮግራሞች ሴቶች ተግባራዊ ክህሎቶችን እና ዘላቂ መተዳደሪያን እንዲገነቡ ይረዳሉ።',
      whatTheyHelpWith: [
        'የሙያ ስልጠናዎች (ስፌት፣ ንግድ፣ ዲጂታል ክህሎት)።',
        'የቁጠባ ቡድኖች እና የአነስተኛ ንግድ ምክር።',
        'የማህበረሰብ ድጋፍ መረቦች።'
      ],
      whenToConsider: 'የረጅም ጊዜ ራስን መቻልን እና የክህሎት ስልጠናን ለመጀመር ዝግጁ ሲሆኑ።',
      whatToExpect:
        'መስፈርቶች እንደየድርጅቱ ይለያያሉ። HER CIRCLE ስራ ወይም ገንዘብ አይሰጥም፤ ወደ ውጭ ፕሮግራሞች ይመራዎታል።',
      whoProvidesIt: 'በሴቶች ላይ የሚሰሩ መንግስታዊ ያልሆኑ ድርጅቶች።'
    }
  }
];

// ============================================================================
// DIRECTORY PROVIDERS (SOURCED HAWASSA RECORDS + LABELED PROTOTYPE DEMOS)
// ============================================================================
const INITIAL_PROVIDERS = [
  {
    id: 'osc-hawassa-referral',
    name: 'One-Stop Center — Hawassa Referral Hospital',
    nameAm: 'የአንድ ማዕከል (OSC) — ሀዋሳ ሪፈራል ሆስፒታል',
    region: 'Sidama / Hawassa',
    categories: ['medical', 'psychosocial', 'legal'],
    shortDesc:
      'Hospital-based integrated center offering medical care, counseling, and connections to law enforcement and shelter referrals.',
    shortDescAm:
      'በሆስፒታል ውስጥ የሚገኝ የተቀናጀ ማዕከል፤ የሕክምና ምርመራ፣ የስነ-ልቦና ድጋፍ እና የቅብብሎሽ አገልግሎት ይሰጣል።',
    services: [
      'Medical assessment & injury care',
      'HIV PEP (within 72h) & STI assessment',
      'Psychosocial counseling',
      'Coordination with law enforcement & shelter referrals'
    ],
    locationDisplay: 'Hawassa Referral Hospital Campus, Hawassa, Sidama',
    publicContact: null,
    contactNote:
      'Direct phone line awaiting verification. Approach Hawassa Referral Hospital outpatient/emergency triage directly and ask for the One-Stop Center.',
    contactNoteAm:
      'ቀጥታ ስልክ በማረጋገጥ ላይ ነው። በቀጥታ ወደ ሀዋሳ ሪፈራል ሆስፒታል በመሄድ የአንድ ማዕከል (One-Stop Center) አገልግሎት መጠየቅ ይችላሉ።',
    hours: 'Hospital emergency & clinical intake pathways',
    languages: ['Amharic', 'Sidaamu Afoo', 'English'],
    verificationStatus: 'verified_field',
    lastVerified: '2026-12-04',
    source: 'HER CIRCLE Field Visit & Staff Interview (Hawassa)',
    isDemoRecord: false,
    isPublished: true
  },
  {
    id: 'talitha-hawassa',
    name: 'Talitha Hawassa (Women & Girls Shelter)',
    nameAm: 'ታሊታ ሀዋሳ (የሴቶች እና ልጃገረዶች መጠለያ)',
    region: 'Sidama / Hawassa',
    categories: ['shelter', 'psychosocial', 'empowerment'],
    shortDesc:
      'Protective safe shelter providing temporary accommodation, psychological care, and recovery programs for girls and women facing serious risks.',
    shortDescAm:
      'ከፍተኛ የደህንነት ስጋት ለገጠማቸው ልጃገረዶች እና ሴቶች ጊዜያዊ መጠለያ እና የስነ-ልቦና ድጋፍ የሚሰጥ ተቋም።',
    services: [
      'Confidential temporary safe accommodation',
      'Psychological & emotional counseling',
      'Life skills & recovery support'
    ],
    locationDisplay: 'Hawassa, Sidama (Exact street address withheld for safety)',
    publicContact: null,
    contactNote:
      'Confidential shelter location & intake line are protected. Access is coordinated via Hawassa One-Stop Center or authorized social workers.',
    contactNoteAm:
      'የነዋሪዎችን ደህንነት ለመጠበቅ አድራሻ በሚስጥር የተያዘ ነው። አገልግሎቱን ለማግኘት በሀዋሳ የአንድ ማዕከል ወይም በማህበራዊ ሰራተኞች በኩል ይላካሉ።',
    hours: 'Referral-based intake',
    languages: ['Amharic', 'Sidaamu Afoo'],
    verificationStatus: 'verified_field',
    lastVerified: '2026-12-04',
    source: 'HER CIRCLE Field Visit & Staff Interview (Hawassa)',
    isDemoRecord: false,
    isPublished: true
  },
  {
    id: 'demo-addis-legal',
    name: '[DEMO] Addis Women’s Legal & Psychosocial Aid',
    nameAm: '[ናሙና] የአዲስ አበባ የሴቶች የሕግ እና ስነ-ልቦና ድጋፍ',
    region: 'Addis Ababa',
    categories: ['legal', 'psychosocial'],
    shortDesc:
      'Prototype demo record showing how verified legal aid clinics appear once approved by an administrator.',
    shortDescAm:
      'የተረጋገጡ የሕግ ድጋፍ ክሊኒኮች በአስተዳዳሪ ከፀደቁ በኋላ እንዴት እንደሚታዩ የሚያሳይ ናሙና።',
    services: [
      'Plain-language legal rights consultation',
      'Court & police accompaniment guidance',
      'Confidential counseling referrals'
    ],
    locationDisplay: 'Lideta Sub-City, Addis Ababa (Demo Record)',
    publicContact: '+251-000-000-000 (DEMO)',
    contactNote: 'Fictional demonstration number for prototype preview only. Do not dial.',
    contactNoteAm: 'ለፕሮቶታይፕ ሙከራ ብቻ የተዘጋጀ የናሙና ቁጥር ነው። አይደውሉ።',
    hours: 'Mon–Fri, 8:30 AM – 5:00 PM (Demo)',
    languages: ['Amharic', 'English', 'Afaan Oromo'],
    verificationStatus: 'demo_approved',
    lastVerified: '2026-12-04',
    source: 'Hackathon Prototype Demo Dataset',
    isDemoRecord: true,
    isPublished: true
  },
  {
    id: 'demo-adama-empowerment',
    name: '[DEMO] Adama Skills & Recovery Initiative',
    nameAm: '[ናሙና] የአዳማ የክህሎት እና ማገገሚያ ተነሳሽነት',
    region: 'Oromia',
    categories: ['empowerment', 'psychosocial'],
    shortDesc:
      'Prototype demo record illustrating community vocational training and economic recovery pathways.',
    shortDescAm:
      'የማህበረሰብ የሙያ ስልጠና እና የኢኮኖሚ ማገገሚያ መንገዶችን የሚያሳይ ናሙና።',
    services: ['Vocational tailoring & business workshops', 'Peer recovery support circles'],
    locationDisplay: 'Adama, Oromia (Demo Record)',
    publicContact: null,
    contactNote: 'Contact verification pending administrator review in this prototype.',
    contactNoteAm: 'የመገናኛ መረጃው በዚህ ፕሮቶታይፕ ውስጥ በአስተዳዳሪ እየተረጋገጠ ነው።',
    hours: 'Mon–Fri, 9:00 AM – 4:00 PM (Demo)',
    languages: ['Afaan Oromo', 'Amharic'],
    verificationStatus: 'pending',
    lastVerified: '2026-12-03',
    source: 'Hackathon Prototype Demo Dataset',
    isDemoRecord: true,
    isPublished: true
  }
];

const INITIAL_PENDING_UPDATES = [
  {
    id: 'upd-101',
    providerId: 'osc-hawassa-referral',
    providerName: 'One-Stop Center — Hawassa Referral Hospital',
    submittedBy: 'Hawassa OSC Focal Person (Concept Role)',
    submittedAt: 'Today, 07:45 AM',
    proposedServices: [
      'Medical assessment & injury care',
      'HIV PEP (within 72h) & STI assessment',
      'Psychosocial counseling & social worker intake',
      'Direct referral coordination with Talitha Hawassa'
    ],
    proposedHours: '24/7 Emergency Triage; Dedicated OSC Desk 8:00 AM – 8:00 PM',
    notes: 'Updated intake schedule from December field interview notes.',
    status: 'pending'
  }
];

// ============================================================================
// MAIN MOBILE PWA PROTOTYPE COMPONENT
// ============================================================================
export default function App() {
  // Core Navigation State
  // Primary tabs: 'home' | 'rights' | 'guided' | 'directory' | 'more'
  // Sub-screens: 'topic-detail' | 'options' | 'support-detail' | 'provider-profile' | 'privacy' | 'offline-library' | 'ussd' | 'provider-portal' | 'admin-dashboard' | 'architecture'
  const [screen, setScreen] = useState('home');
  const [lang, setLang] = useState('en');

  // Detail & Filter States
  const [selectedTopicId, setSelectedTopicId] = useState(RIGHTS_TOPICS[0].id);
  const [rightsCategoryChip, setRightsCategoryChip] = useState('ALL');
  const [selectedSupportId, setSelectedSupportId] = useState(SUPPORT_CATEGORIES[0].id);
  const [selectedProviderId, setSelectedProviderId] = useState(INITIAL_PROVIDERS[0].id);

  // Offline Saved Educational Cards
  const [offlineSavedIds, setOfflineSavedIds] = useState(['sexual-violence-pep', 'what-is-gbv']);

  // Guided Support Discovery State
  const [guidedStep, setGuidedStep] = useState(1);
  const [guidedChoice, setGuidedChoice] = useState('medical');

  // Directory Search & Horizontal Filter Chips
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  // Live Shared State for Provider -> Admin -> Public Directory
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [pendingUpdates, setPendingUpdates] = useState(INITIAL_PENDING_UPDATES);

  // Audio Player State (User-initiated only, never autoplays)
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const audioTimerRef = useRef(null);

  // Quick Exit Bottom Sheet State
  const [showQuickExitSheet, setShowQuickExitSheet] = useState(false);

  // USSD Interactive Simulation State
  const [ussdScreen, setUssdScreen] = useState('MAIN');
  const [ussdLang, setUssdLang] = useState('EN');
  const [ussdInput, setUssdInput] = useState('');

  // Provider Portal Form State
  const [provTargetId, setProvTargetId] = useState(INITIAL_PROVIDERS[0].id);
  const [provNewHours, setProvNewHours] = useState('24/7 Emergency Triage; OSC Desk 8:00 AM – 8:00 PM');
  const [provNewService, setProvNewService] = useState('Confidential HIV PEP starter pack & follow-up');
  const [provNotes, setProvNotes] = useState('Verified with center coordinator during field visit.');
  const [provToast, setProvToast] = useState('');

  const scrollContainerRef = useRef(null);
  const t = UI_TEXT[lang];

  useEffect(() => {
    stopAudio();
  }, [selectedTopicId, screen, lang]);

  const stopAudio = () => {
    setIsPlaying(false);
    setAudioProgress(0);
    if (audioTimerRef.current) {
      clearInterval(audioTimerRef.current);
      audioTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const toggleAudio = (transcriptText) => {
    if (isPlaying) {
      stopAudio();
      return;
    }
    setIsPlaying(true);
    setAudioProgress(6);

    if (lang === 'en' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(transcriptText);
        utter.rate = 0.95;
        utter.onend = () => stopAudio();
        window.speechSynthesis.speak(utter);
      } catch (e) {
        // Fallback smoothly to progress bar timer
      }
    }

    audioTimerRef.current = setInterval(() => {
      setAudioProgress((prev) => {
        if (prev >= 100) {
          stopAudio();
          return 0;
        }
        return prev + 2.5;
      });
    }, 300);
  };

  const handleQuickExit = () => {
    stopAudio();
    window.location.replace('https://www.wikipedia.org');
  };

  const toggleOfflineSave = (topicId) => {
    setOfflineSavedIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const go = (targetScreen) => {
    setScreen(targetScreen);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Provider submits update -> queued as Pending
  const handleProviderSubmit = (e) => {
    e.preventDefault();
    const target = providers.find((p) => p.id === provTargetId) || providers[0];
    const newSubmission = {
      id: `upd-${Date.now().toString().slice(-4)}`,
      providerId: target.id,
      providerName: target.name,
      submittedBy: 'Center Focal Person (Concept Role)',
      submittedAt: 'Just now',
      proposedServices: Array.from(new Set([...target.services, provNewService.trim()])).filter(Boolean),
      proposedHours: provNewHours.trim() || target.hours,
      notes: provNotes,
      status: 'pending'
    };
    setPendingUpdates((prev) => [newSubmission, ...prev]);
    setProvToast('Queued for Admin Review! Public directory stays unchanged until approved.');
    setTimeout(() => setProvToast(''), 4500);
  };

  // Admin approves or rejects update -> live update if approved
  const handleAdminDecision = (updateId, decision) => {
    const targetUpd = pendingUpdates.find((u) => u.id === updateId);
    setPendingUpdates((prev) =>
      prev.map((u) => (u.id === updateId ? { ...u, status: decision } : u))
    );
    if (decision === 'approved' && targetUpd) {
      setProviders((prev) =>
        prev.map((p) =>
          p.id === targetUpd.providerId
            ? {
                ...p,
                services: targetUpd.proposedServices,
                hours: targetUpd.proposedHours,
                lastVerified: '2026-12-05 (Approved)',
                verificationStatus: p.isDemoRecord ? 'demo_approved' : 'verified_field'
              }
            : p
        )
      );
    }
  };

  // Active Bottom Tab highlighter
  const activeTab = (() => {
    if (screen === 'home') return 'home';
    if (screen === 'rights' || screen === 'topic-detail') return 'rights';
    if (screen === 'guided') return 'guided';
    if (screen === 'directory' || screen === 'provider-profile') return 'directory';
    return 'more';
  })();

  const pendingCount = pendingUpdates.filter((u) => u.status === 'pending').length;

  const filteredProviders = providers.filter((p) => {
    if (!p.isPublished) return false;
    const matchesRegion = regionFilter === 'ALL' || p.region === regionFilter;
    const matchesCategory = categoryFilter === 'ALL' || p.categories.includes(categoryFilter);
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.nameAm.includes(q) ||
      p.region.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q);
    return matchesRegion && matchesCategory && matchesQuery;
  });

  const filteredRights = RIGHTS_TOPICS.filter(
    (topic) => rightsCategoryChip === 'ALL' || topic.category === rightsCategoryChip
  );

  // Reusable Verification Pill
  const VerificationBadge = ({ status, isDemo }) => {
    if (status === 'verified_field') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E6F4EF] text-[#1F7A5A] border border-[#1F7A5A]/20">
          <CheckCircle2 className="w-3 h-3" />
          {lang === 'en' ? 'Field Verified' : 'በመስክ የተረጋገጠ'}
        </span>
      );
    }
    if (status === 'demo_approved') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
          <FileCheck className="w-3 h-3" />
          {lang === 'en' ? 'Demo (Approved)' : 'ናሙና (የፀደቀ)'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-700 border border-stone-300">
        <Clock className="w-3 h-3" />
        {isDemo ? (lang === 'en' ? 'Demo Pending' : 'ናሙና በመጠባበቅ') : lang === 'en' ? 'Pending' : 'በመጠባበቅ'}
      </span>
    );
  };

  // ============================================================================
  // RENDER: PHONE SHELL WRAPPER (CENTERED MOBILE DEVICE ON DESKTOP, FULL ON PHONE)
  // ============================================================================
  return (
    <div
      className="min-h-screen w-full bg-[#241E1B] sm:py-5 sm:px-4 flex items-center justify-center selection:bg-[#E85D04] selection:text-white"
      style={{ fontFamily: "'Inter', 'Noto Sans Ethiopic', system-ui, -apple-system, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+Ethiopic:wght@400;500;600;700&display=swap');
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* PHONE VIEWPORT CONTAINER */}
      <div className="relative w-full sm:max-w-[420px] h-screen sm:h-[844px] bg-[#FDF7F2] text-[#1F1F1F] sm:rounded-[46px] sm:border-[10px] sm:border-[#141110] sm:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden">
        {/* 1. NATIVE MOBILE STATUS BAR (Visible on device frame) */}
        <div className="hidden sm:flex items-center justify-between px-7 pt-2.5 pb-1 bg-[#FDF7F2] text-[11px] font-bold text-[#1F1F1F] select-none shrink-0">
          <span>9:41</span>
          {/* Dynamic Island / Camera Notch Pill */}
          <div className="w-24 h-5 bg-[#141110] rounded-full flex items-center justify-end pr-2">
            <span className="w-2 h-2 rounded-full bg-stone-800" />
          </div>
          <div className="flex items-center gap-1.5 text-[#1F1F1F]">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* 2. STICKY COMPACT MOBILE APP TOP BAR */}
        <header className="bg-[#FDF7F2]/95 backdrop-blur-md border-b border-[#F3DFD1] px-4 py-2.5 flex items-center justify-between gap-2 shrink-0 z-30">
          <button
            onClick={() => go('home')}
            className="flex items-center gap-2 text-left active:scale-95 transition-transform"
          >
            <HerCircleLogo size={34} />
            <div>
              <div className="font-black text-sm tracking-tight text-[#E85D04] leading-none">
                HER CIRCLE
              </div>
              <div className="text-[10px] font-semibold text-[#5C524B] mt-0.5">
                {lang === 'en' ? 'Your Safety. Your Choices.' : 'ደህንነትዎ። ምርጫዎ።'}
              </div>
            </div>
          </button>

          {/* Compact Right Controls: EN/አማ Pill + Info Icon + Red-Coral Quick Exit Pill */}
          <div className="flex items-center gap-1.5">
            <div className="inline-flex rounded-full bg-[#FDECE0] p-0.5 border border-[#E85D04]/20">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-full text-[10px] font-extrabold transition-all ${
                  lang === 'en' ? 'bg-[#1F1F1F] text-white' : 'text-[#5C524B]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('am')}
                className={`px-2 py-1 rounded-full text-[10px] font-extrabold transition-all ${
                  lang === 'am' ? 'bg-[#1F1F1F] text-white' : 'text-[#5C524B]'
                }`}
              >
                አማ
              </button>
            </div>

            <button
              onClick={() => setShowQuickExitSheet(true)}
              aria-label="How Quick Exit works"
              className="w-8 h-8 rounded-full bg-white border border-[#F3DFD1] flex items-center justify-center text-[#5C524B] active:scale-95"
            >
              <Shield className="w-3.5 h-3.5 text-[#E85D04]" />
            </button>

            <button
              onClick={handleQuickExit}
              title="Leave site immediately (Does not erase browser history)"
              className="inline-flex items-center gap-1 bg-[#C81E1E] hover:bg-red-800 text-white px-3 py-1.5 rounded-full text-[11px] font-extrabold shadow-xs active:scale-95 transition-transform"
            >
              <ExternalLink className="w-3 h-3" />
              <span>{t.quickExit}</span>
            </button>
          </div>
        </header>

        {/* 3. SCROLLABLE APP VIEWPORT AREA */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-8 space-y-4"
        >
          {/* ==================================================================
              TAB 1: HOME (NATIVE MOBILE FEED & QUICK ACTIONS)
          ================================================================== */}
          {screen === 'home' && (
            <div className="space-y-4">
              {/* Mobile Brand Welcome Card */}
              <div className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#FDECE0] pointer-events-none" />
                <div className="relative space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FDECE0] text-[#9A3412] text-[10px] font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 text-[#E85D04]" />
                    <span>{lang === 'en' ? 'No Login • Private Browsing' : 'ያለ ምዝገባ • ነፃ መዳረሻ'}</span>
                  </div>

                  <h1 className="text-xl font-black text-[#1F1F1F] leading-snug">
                    {lang === 'en' ? (
                      <>
                        Your Rights Matter.{' '}
                        <span className="text-[#E85D04]">Knowing Where to Turn</span> Matters Too.
                      </>
                    ) : (
                      t.heroTitle
                    )}
                  </h1>

                  <p className="text-xs text-[#5C524B] leading-relaxed">{t.heroSub}</p>

                  {/* Primary Full-Width Thumb Button */}
                  <button
                    onClick={() => {
                      setGuidedStep(1);
                      go('guided');
                    }}
                    className="w-full py-3.5 px-4 rounded-2xl bg-[#E85D04] active:bg-[#D04E00] text-white font-bold text-sm flex items-center justify-between shadow-xs active:scale-[0.99] transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <Compass className="w-4 h-4" />
                      <span>{t.startGuided}</span>
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 3 Tappable Pillar Action Cards */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5C524B]">
                    {lang === 'en' ? 'Explore Step by Step' : 'ደረጃ በደረጃ ይመልከቱ'}
                  </h2>
                </div>

                {/* Pillar 1 Card */}
                <button
                  onClick={() => go('rights')}
                  className="w-full bg-white rounded-2xl p-4 border border-[#F3DFD1] flex items-center gap-3.5 text-left shadow-2xs active:scale-[0.99] transition-transform"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-extrabold text-[#E85D04] uppercase">
                      {lang === 'en' ? 'Pillar 01' : 'መሰረት 01'}
                    </div>
                    <div className="font-bold text-sm text-[#1F1F1F]">{t.ctaRights}</div>
                    <div className="text-xs text-[#5C524B] truncate">
                      {lang === 'en'
                        ? 'GBV types, 72h HIV PEP & Ethiopian law (Audio + Text)'
                        : 'የጥቃት አይነቶች፣ የ72 ሰዓት HIV PEP እና የኢትዮጵያ ሕግ'}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-stone-400 shrink-0" />
                </button>

                {/* Pillar 2 Card */}
                <button
                  onClick={() => go('options')}
                  className="w-full bg-white rounded-2xl p-4 border border-[#F3DFD1] flex items-center gap-3.5 text-left shadow-2xs active:scale-[0.99] transition-transform"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-extrabold text-[#E85D04] uppercase">
                      {lang === 'en' ? 'Pillar 02' : 'መሰረት 02'}
                    </div>
                    <div className="font-bold text-sm text-[#1F1F1F]">{t.ctaOptions}</div>
                    <div className="text-xs text-[#5C524B] truncate">
                      {lang === 'en'
                        ? 'Medical, counseling, legal, shelter & recovery explained'
                        : 'የሕክምና፣ የስነ-ልቦና፣ የሕግ እና የመጠለያ አማራጮች'}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-stone-400 shrink-0" />
                </button>

                {/* Pillar 3 Card */}
                <button
                  onClick={() => go('directory')}
                  className="w-full bg-white rounded-2xl p-4 border border-[#F3DFD1] flex items-center gap-3.5 text-left shadow-2xs active:scale-[0.99] transition-transform"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#1F1F1F] text-[#E85D04] flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-extrabold text-[#E85D04] uppercase">
                      {lang === 'en' ? 'Pillar 03' : 'መሰረት 03'}
                    </div>
                    <div className="font-bold text-sm text-[#1F1F1F]">{t.ctaDirectory}</div>
                    <div className="text-xs text-[#5C524B] truncate">
                      {lang === 'en'
                        ? 'Sourced One-Stop Centers & verified referral pathways'
                        : 'የተረጋገጡ የአንድ ማዕከላት እና የድጋፍ ተቋማት'}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-stone-400 shrink-0" />
                </button>
              </div>

              {/* Quick Offline Saved Cards Pill Strip */}
              <button
                onClick={() => go('offline-library')}
                className="w-full bg-[#FDECE0]/80 rounded-2xl p-3.5 border border-[#E85D04]/20 flex items-center justify-between text-left active:scale-[0.99]"
              >
                <div className="flex items-center gap-2.5">
                  <BookmarkCheck className="w-5 h-5 text-[#E85D04]" />
                  <div>
                    <div className="text-xs font-bold text-[#1F1F1F]">
                      {lang === 'en'
                        ? `Offline Reading Cards (${offlineSavedIds.length} Saved)`
                        : `ያለ ኢንተርኔት የተቀመጡ (${offlineSavedIds.length})`}
                    </div>
                    <div className="text-[11px] text-[#5C524B]">
                      {lang === 'en'
                        ? 'Educational summaries cached for low connectivity'
                        : 'ለዝቅተኛ ኢንተርኔት የተቀመጡ ትምህርታዊ ካርዶች'}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#9A3412]" />
              </button>

              {/* Compact Hawassa Field Insights Card */}
              <div className="bg-white rounded-2xl p-4 border border-[#F3DFD1] space-y-2">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">
                  <MapPin className="w-3.5 h-3.5 text-[#E85D04]" />
                  <span>{lang === 'en' ? 'Field-Grounded in Hawassa' : 'በሀዋሳ የመስክ ምልከታ የተመሰረተ'}</span>
                </div>
                <p className="text-xs text-[#5C524B] leading-relaxed">
                  {lang === 'en'
                    ? 'Visits to Hawassa Referral Hospital One-Stop Center and Talitha Hawassa shelter showed many nearby residents do not know these services exist. HER CIRCLE bridges that information gap while keeping shelter locations confidential.'
                    : 'በሀዋሳ ሪፈራል ሆስፒታል የአንድ ማዕከል እና ታሊታ ሀዋሳ መጠለያ ባደረግነው ጉብኝት፣ በአቅራቢያው ያሉ ሰዎች እንኳ ስለ አገልግሎቶቹ እንደማያውቁ ተረድተናል። HER CIRCLE ይህን ክፍተት ይሞላል።'}
                </p>
              </div>

              {/* Honest Privacy & Safety Guardrail Card */}
              <div className="bg-[#1F1F1F] text-white rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Do No Harm Design' : 'ጉዳት ያለማድረስ መርህ'}</span>
                  </span>
                  <button
                    onClick={() => go('privacy')}
                    className="text-[11px] font-bold text-[#E85D04] underline"
                  >
                    {lang === 'en' ? 'Safety Guide' : 'የደህንነት መመሪያ'}
                  </button>
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  {lang === 'en'
                    ? 'No account or personal story is ever collected. Note: "Exit" leaves this app immediately, but cannot erase browser history on a shared phone.'
                    : 'ምንም አይነት መለያ ወይም የግል ታሪክ አይሰበሰብም። ማሳሰቢያ፦ "ውጣ" የሚለው ቁልፍ ወዲያውኑ ያስወጣል ነገር ግን የአሳሽ ታሪክን አያጠፋም።'}
                </p>
              </div>
            </div>
          )}

          {/* ==================================================================
              TAB 2: KNOW YOUR RIGHTS (MOBILE TOPIC FEED + FILTER CHIPS)
          ================================================================== */}
          {screen === 'rights' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {lang === 'en' ? 'Pillar 1 • Plain Language & Audio' : 'መሰረት 1 • ቀላል ቋንቋ እና ድምፅ'}
                </span>
                <h1 className="text-xl font-black text-[#1F1F1F]">
                  {lang === 'en' ? 'Know Your Rights' : 'መብትዎን ይወቁ'}
                </h1>
              </div>

              {/* Horizontal Scrollable Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {['ALL', 'Foundations', 'Urgent Health', 'Types of GBV', 'Legal Protections'].map(
                  (chip) => (
                    <button
                      key={chip}
                      onClick={() => setRightsCategoryChip(chip)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 transition-colors ${
                        rightsCategoryChip === chip
                          ? 'bg-[#E85D04] text-white'
                          : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
                      }`}
                    >
                      {chip === 'ALL' ? (lang === 'en' ? 'All Topics' : 'ሁሉም ርዕሶች') : chip}
                    </button>
                  )
                )}
              </div>

              {/* Stacked Mobile Topic Cards */}
              <div className="space-y-3">
                {filteredRights.map((topic) => {
                  const content = topic[lang];
                  const isSaved = offlineSavedIds.includes(topic.id);
                  return (
                    <div
                      key={topic.id}
                      className="bg-white rounded-2xl p-4 border border-[#F3DFD1] shadow-2xs space-y-3"
                    >
                      <SpotIllustration type={topic.illustration} />
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FDECE0] text-[#9A3412]">
                          {topic.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C524B]">
                          <Volume2 className="w-3.5 h-3.5 text-[#E85D04]" />
                          {topic.duration}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-bold text-base text-[#1F1F1F] leading-snug">
                          {content.title}
                        </h3>
                        <p className="text-xs text-[#5C524B] leading-relaxed">{content.shortDesc}</p>
                      </div>

                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
                        <button
                          onClick={() => {
                            setSelectedTopicId(topic.id);
                            go('topic-detail');
                          }}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-[#FDF7F2] hover:bg-[#FDECE0] text-[#E85D04] font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.99]"
                        >
                          <span>{lang === 'en' ? 'Read & Listen' : 'ያንብቡ እና ያዳምጡ'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => toggleOfflineSave(topic.id)}
                          aria-label={t.saveOffline}
                          className={`p-2.5 rounded-xl border transition-colors ${
                            isSaved
                              ? 'bg-[#E6F4EF] border-[#1F7A5A]/30 text-[#1F7A5A]'
                              : 'bg-white border-[#F3DFD1] text-[#5C524B]'
                          }`}
                        >
                          {isSaved ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: EDUCATIONAL TOPIC DETAIL + AUDIO + OFFLINE
          ================================================================== */}
          {screen === 'topic-detail' && (() => {
            const idx = RIGHTS_TOPICS.findIndex((t) => t.id === selectedTopicId);
            const topic = RIGHTS_TOPICS[idx] || RIGHTS_TOPICS[0];
            const content = topic[lang];
            const isSaved = offlineSavedIds.includes(topic.id);
            const relatedSupport =
              SUPPORT_CATEGORIES.find((s) => s.id === topic.relatedSupportId) ||
              SUPPORT_CATEGORIES[0];
            const nextTopic = RIGHTS_TOPICS[(idx + 1) % RIGHTS_TOPICS.length];

            return (
              <div className="space-y-4">
                {/* Sticky Sub-Page Header */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => go('rights')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F] active:scale-95"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                    <span>{t.back}</span>
                  </button>

                  <button
                    onClick={() => toggleOfflineSave(topic.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border ${
                      isSaved
                        ? 'bg-[#E6F4EF] border-[#1F7A5A]/30 text-[#1F7A5A]'
                        : 'bg-white border-[#F3DFD1] text-[#1F1F1F]'
                    }`}
                  >
                    {isSaved ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5 text-[#E85D04]" />}
                    <span>{isSaved ? t.savedOffline : t.saveOffline}</span>
                  </button>
                </div>

                <div className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FDECE0] text-[#9A3412]">
                    {topic.category}
                  </span>
                  <h1 className="text-xl font-black text-[#1F1F1F] leading-snug">{content.title}</h1>
                  <p className="text-xs sm:text-sm text-[#5C524B] leading-relaxed">{content.intro}</p>

                  {/* Native Mobile Audio Player Card (Never autoplays) */}
                  <div className="bg-[#FDF7F2] rounded-2xl p-4 border border-[#E85D04]/25 space-y-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleAudio(content.transcript)}
                        className="w-12 h-12 rounded-2xl bg-[#E85D04] text-white flex items-center justify-center shrink-0 shadow-xs active:scale-95"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-extrabold text-[#1F1F1F]">{t.listenAudio}</div>
                        <div className="text-[11px] text-[#5C524B]">
                          {lang === 'en'
                            ? `Tap Play (${topic.duration}) • Manual start only`
                            : `ለማዳመጥ ይጫኑ (${topic.duration})`}
                        </div>
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#E85D04] transition-all duration-300"
                        style={{ width: `${audioProgress}%` }}
                      />
                    </div>

                    <div className="bg-white rounded-xl p-3 border border-[#F3DFD1] text-xs text-[#5C524B] leading-relaxed">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412] mb-1">
                        {t.transcript}
                      </div>
                      <p>{content.transcript}</p>
                    </div>
                  </div>

                  {/* Key Points */}
                  <div className="space-y-2.5">
                    <h2 className="text-sm font-extrabold text-[#1F1F1F]">
                      {lang === 'en' ? 'Key Points' : 'ዋና ነጥቦች'}
                    </h2>
                    <ul className="space-y-2">
                      {content.keyPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-[#1F1F1F] leading-relaxed">
                          <span className="w-5 h-5 rounded-full bg-[#FDECE0] text-[#E85D04] font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Education-to-Action Bridge Card */}
                <div className="bg-[#FDECE0] rounded-2xl p-4 border border-[#E85D04]/25 space-y-2.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">
                    {lang === 'en' ? 'Related Support Pathway' : 'ተዛማጅ የድጋፍ መንገድ'}
                  </div>
                  <div className="font-bold text-sm text-[#1F1F1F]">{relatedSupport[lang].title}</div>
                  <button
                    onClick={() => {
                      setSelectedSupportId(relatedSupport.id);
                      go('support-detail');
                    }}
                    className="w-full py-3 rounded-xl bg-[#E85D04] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <span>{t.relatedSupport}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setSelectedTopicId(nextTopic.id);
                    if (scrollContainerRef.current) scrollContainerRef.current.scrollTo({ top: 0 });
                  }}
                  className="w-full py-3 rounded-2xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F] flex items-center justify-center gap-1.5"
                >
                  <span>
                    {lang === 'en' ? `Next: ${nextTopic.en.title}` : `ቀጣይ: ${nextTopic.am.title}`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E85D04]" />
                </button>
              </div>
            );
          })()}

          {/* ==================================================================
              SUB-SCREEN: UNDERSTAND YOUR OPTIONS (PILLAR 2)
          ================================================================== */}
          {screen === 'options' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => go('home')}
                  className="p-2 rounded-xl bg-white border border-[#F3DFD1] text-[#1F1F1F]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                </button>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                    {lang === 'en' ? 'Pillar 2 • Support Ecosystem' : 'መሰረት 2 • የድጋፍ ስርዓት'}
                  </span>
                  <h1 className="text-lg font-black text-[#1F1F1F]">{t.ctaOptions}</h1>
                </div>
              </div>

              <p className="text-xs text-[#5C524B] leading-relaxed">
                {lang === 'en'
                  ? 'Tap a category to see what the service actually provides and what to expect before approaching an organization.'
                  : 'አገልግሎቱ ምን እንደሚሰጥ እና ተቋሙን ከመቅረብዎ በፊት ምን እንደሚጠበቅ ለማየት አንዱን ይንኩ።'}
              </p>

              <div className="space-y-3">
                {SUPPORT_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const c = cat[lang];
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedSupportId(cat.id);
                        go('support-detail');
                      }}
                      className="w-full bg-white rounded-2xl p-4 border border-[#F3DFD1] flex items-center gap-3.5 text-left shadow-2xs active:scale-[0.99]"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-[#1F1F1F]">{c.title}</div>
                        <div className="text-xs text-[#5C524B] line-clamp-2 mt-0.5">{c.tagline}</div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-stone-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: SUPPORT CATEGORY DETAIL
          ================================================================== */}
          {screen === 'support-detail' && (() => {
            const cat =
              SUPPORT_CATEGORIES.find((c) => c.id === selectedSupportId) || SUPPORT_CATEGORIES[0];
            const Icon = cat.icon;
            const c = cat[lang];

            return (
              <div className="space-y-4">
                <button
                  onClick={() => go('options')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                  <span>{t.back}</span>
                </button>

                <div className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h1 className="text-lg font-black text-[#1F1F1F] leading-snug">{c.title}</h1>
                  </div>

                  {cat.id === 'medical' && (
                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs leading-relaxed space-y-1">
                      <div className="font-extrabold flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>
                          {lang === 'en' ? '72-Hour HIV PEP Guidance' : 'የ72 ሰዓት የኤች.አይ.ቪ መከላከያ መመሪያ'}
                        </span>
                      </div>
                      <p>
                        {lang === 'en'
                          ? 'Seek medical care as soon as possible after a possible sexual exposure. HIV PEP may need to be started within 72 hours when indicated. Do not delay seeking medical attention just because 72 hours have passed.'
                          : 'ወሲባዊ ተጋላጭነት ካጋጠመ በተቻለ ፍጥነት የሕክምና እርዳታ ይፈልጉ። HIV PEP በ72 ሰዓት ውስጥ መጀመር ቢኖርበትም 72 ሰዓት ስላለፈ ብቻ ሕክምና መፈለግን አይተዉ።'}
                      </p>
                    </div>
                  )}

                  <div className="p-3.5 rounded-2xl bg-[#FDF7F2] space-y-1">
                    <div className="text-xs font-extrabold text-[#1F1F1F]">
                      {lang === 'en' ? 'What This Service Means' : 'ይህ አገልግሎት ምን ማለት ነው?'}
                    </div>
                    <p className="text-xs text-[#5C524B] leading-relaxed">{c.whatItMeans}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-[#1F1F1F]">
                      {lang === 'en' ? 'What a Provider May Help With' : 'አገልግሎት ሰጪው በምን ሊረዳ ይችላል?'}
                    </div>
                    <ul className="space-y-1.5">
                      {c.whatTheyHelpWith.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#1F1F1F]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E85D04] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
                    <div className="text-xs font-extrabold text-[#1F1F1F]">
                      {lang === 'en' ? 'What to Expect' : 'ምን ይጠበቃል?'}
                    </div>
                    <p className="text-xs text-[#5C524B] leading-relaxed">{c.whatToExpect}</p>
                    <p className="text-[11px] font-bold text-[#1F1F1F] pt-1">
                      {lang === 'en' ? `Providers: ${c.whoProvidesIt}` : `ተቋማት: ${c.whoProvidesIt}`}
                    </p>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      onClick={() => {
                        setCategoryFilter(cat.id);
                        go('directory');
                      }}
                      className="w-full py-3.5 rounded-2xl bg-[#E85D04] text-white font-bold text-xs flex items-center justify-center gap-2"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>{lang === 'en' ? 'Find Providers in Directory' : 'በዝርዝሩ ውስጥ ተቋማትን ይፈልጉ'}</span>
                    </button>
                    <button
                      onClick={() => {
                        setGuidedChoice(cat.id);
                        setGuidedStep(2);
                        go('guided');
                      }}
                      className="w-full py-3 rounded-2xl bg-[#1F1F1F] text-white font-bold text-xs flex items-center justify-center gap-2"
                    >
                      <Compass className="w-4 h-4 text-[#E85D04]" />
                      <span>{t.startGuided}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ==================================================================
              TAB 3: GUIDED SUPPORT DISCOVERY (4-STEP CALM MOBILE FLOW)
          ================================================================== */}
          {screen === 'guided' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                    {lang === 'en'
                      ? `Guided Discovery • Step ${guidedStep} of 4`
                      : `የድጋፍ መምሪያ • ደረጃ ${guidedStep} ከ 4`}
                  </span>
                  <h1 className="text-lg font-black text-[#1F1F1F]">
                    {lang === 'en' ? 'Your Choices, Your Pace' : 'ምርጫዎ በራስዎ ፍጥነት'}
                  </h1>
                </div>
                <button
                  onClick={() => go('home')}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#F3DFD1] text-[11px] font-bold text-[#5C524B]"
                >
                  {lang === 'en' ? 'Reset' : 'እንደገና'}
                </button>
              </div>

              {/* Mobile Segmented Progress Bar */}
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 rounded-full transition-colors ${
                      step <= guidedStep ? 'bg-[#E85D04]' : 'bg-stone-200'
                    }`}
                  />
                ))}
              </div>

              <div className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-4">
                {guidedStep === 1 && (
                  <div className="space-y-3">
                    <h2 className="text-base font-extrabold text-[#1F1F1F]">
                      {lang === 'en'
                        ? 'What would you like to explore today?'
                        : 'ዛሬ ምን አይነት መረጃ ማየት ይፈልጋሉ?'}
                    </h2>
                    <p className="text-xs text-[#5C524B]">
                      {lang === 'en'
                        ? 'Zero personal details or incident descriptions are asked.'
                        : 'ምንም አይነት የግል መረጃ ወይም የጥቃት ታሪክ አይጠየቅም።'}
                    </p>

                    <div className="space-y-2">
                      {[
                        ...SUPPORT_CATEGORIES.map((s) => ({
                          id: s.id,
                          label: s[lang].title
                        })),
                        {
                          id: 'unsure',
                          label:
                            lang === 'en'
                              ? 'I am not sure yet — show me a gentle overview'
                              : 'እርግጠኛ አይደለሁም — አጠቃላይ መግለጫ አሳየኝ'
                        }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setGuidedChoice(opt.id)}
                          className={`w-full p-3.5 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                            guidedChoice === opt.id
                              ? 'bg-[#FDECE0] border-[#E85D04] text-[#1F1F1F]'
                              : 'bg-[#FDF7F2] border-[#F3DFD1] text-[#5C524B]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {guidedChoice === opt.id && (
                            <CheckCircle2 className="w-4 h-4 text-[#E85D04] shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {guidedStep === 2 && (() => {
                  const chosen = SUPPORT_CATEGORIES.find((s) => s.id === guidedChoice);
                  return (
                    <div className="space-y-3">
                      <h2 className="text-base font-extrabold text-[#1F1F1F]">
                        {chosen
                          ? chosen[lang].title
                          : lang === 'en'
                          ? 'Understanding Your Options'
                          : 'አማራጮችዎን መረዳት'}
                      </h2>
                      <p className="text-xs text-[#5C524B] leading-relaxed">
                        {chosen
                          ? chosen[lang].whatItMeans
                          : lang === 'en'
                          ? 'Hospital-based One-Stop Centers bring medical care, counseling, and legal referrals together so you do not have to repeat your story across multiple offices.'
                          : 'በሆስፒታሎች ውስጥ የሚገኙ የአንድ ማዕከላት (One-Stop Centers) የሕክምና፣ የምክር እና የሕግ ድጋፍን በአንድ ቦታ ያቀናጃሉ።'}
                      </p>
                      <div className="p-3.5 rounded-2xl bg-[#FDF7F2] text-xs text-[#1F1F1F]">
                        <strong>{lang === 'en' ? 'Your Choice:' : 'ምርጫዎ፦'}</strong>{' '}
                        {lang === 'en'
                          ? 'Exploring support does not force you to report to police.'
                          : 'ድጋፍ መጠየቅ ለፖሊስ እንዲያመለክቱ አያስገድድዎትም።'}
                      </div>
                    </div>
                  );
                })()}

                {guidedStep === 3 && (() => {
                  const chosen = SUPPORT_CATEGORIES.find((s) => s.id === guidedChoice);
                  return (
                    <div className="space-y-3">
                      <h2 className="text-base font-extrabold text-[#1F1F1F]">
                        {lang === 'en' ? 'What to Expect When Approaching' : 'ሲቀርቡ ምን ይጠበቃል?'}
                      </h2>
                      <p className="text-xs text-[#5C524B] leading-relaxed">
                        {chosen
                          ? chosen[lang].whatToExpect
                          : lang === 'en'
                          ? 'You can visit a public referral hospital One-Stop Center and ask privately to speak with a focal person.'
                          : 'ወደ መንግስት ሪፈራል ሆስፒታል የአንድ ማዕከል በመሄድ በግል ባለሙያ ማነጋገር ይችላሉ።'}
                      </p>
                      {guidedChoice === 'medical' && (
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950">
                          {lang === 'en'
                            ? 'Reminder: Seek medical care as soon as possible after possible sexual exposure (HIV PEP within 72h when indicated), though care remains valuable after 72h.'
                            : 'ማሳሰቢያ፦ ወሲባዊ ተጋላጭነት ካጋጠመ በተቻለ ፍጥነት የሕክምና እርዳታ ይፈልጉ (HIV PEP በ72 ሰዓት ውስጥ)።'}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {guidedStep === 4 && (() => {
                  const matches = providers.filter(
                    (p) =>
                      p.isPublished &&
                      (guidedChoice === 'unsure' || p.categories.includes(guidedChoice))
                  );
                  return (
                    <div className="space-y-3">
                      <h2 className="text-base font-extrabold text-[#1F1F1F]">
                        {lang === 'en' ? 'Matching Providers' : 'ተዛማጅ ተቋማት'}
                      </h2>
                      <div className="space-y-2.5">
                        {matches.map((p) => (
                          <div
                            key={p.id}
                            className="p-3.5 rounded-2xl bg-[#FDF7F2] border border-[#F3DFD1] space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold text-[#9A3412]">{p.region}</span>
                              <VerificationBadge status={p.verificationStatus} isDemo={p.isDemoRecord} />
                            </div>
                            <div className="font-bold text-xs text-[#1F1F1F]">
                              {lang === 'en' ? p.name : p.nameAm}
                            </div>
                            <button
                              onClick={() => {
                                setSelectedProviderId(p.id);
                                go('provider-profile');
                              }}
                              className="w-full py-2 rounded-xl bg-[#E85D04] text-white text-xs font-bold"
                            >
                              {lang === 'en' ? 'Open Profile' : 'ዝርዝር ክፈት'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                <div className="pt-2 flex items-center gap-2">
                  {guidedStep > 1 && (
                    <button
                      onClick={() => setGuidedStep((s) => s - 1)}
                      className="px-4 py-3 rounded-2xl bg-stone-100 text-[#1F1F1F] text-xs font-bold"
                    >
                      {t.back}
                    </button>
                  )}
                  {guidedStep < 4 ? (
                    <button
                      onClick={() => setGuidedStep((s) => s + 1)}
                      className="flex-1 py-3 rounded-2xl bg-[#E85D04] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <span>{lang === 'en' ? 'Continue' : 'ቀጥል'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setCategoryFilter(guidedChoice === 'unsure' ? 'ALL' : guidedChoice);
                        go('directory');
                      }}
                      className="flex-1 py-3 rounded-2xl bg-[#1F1F1F] text-white text-xs font-bold"
                    >
                      {t.openDirectory}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================
              TAB 4: FIND WHERE TO GO (SERVICE DIRECTORY)
          ================================================================== */}
          {screen === 'directory' && (
            <div className="space-y-3.5">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {lang === 'en' ? 'Pillar 3 • Sourced Directory' : 'መሰረት 3 • የተረጋገጠ ዝርዝር'}
                </span>
                <h1 className="text-xl font-black text-[#1F1F1F]">
                  {lang === 'en' ? 'Find Where to Go' : 'የት መሄድ እንዳለብዎ ይፈልጉ'}
                </h1>
              </div>

              {/* Sticky Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'en' ? 'Search organization or city...' : 'ተቋም ወይም ከተማ ይፈልጉ...'
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#F3DFD1] text-xs focus:outline-none focus:border-[#E85D04]"
                />
              </div>

              {/* Horizontal Region Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {['ALL', 'Sidama / Hawassa', 'Addis Ababa', 'Oromia'].map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setRegionFilter(reg)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${
                      regionFilter === reg
                        ? 'bg-[#1F1F1F] text-white'
                        : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
                    }`}
                  >
                    {reg === 'ALL' ? (lang === 'en' ? 'All Regions' : 'ሁሉም ክልሎች') : reg}
                  </button>
                ))}
              </div>

              {/* Horizontal Service Category Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                <button
                  onClick={() => setCategoryFilter('ALL')}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${
                    categoryFilter === 'ALL'
                      ? 'bg-[#E85D04] text-white'
                      : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
                  }`}
                >
                  {lang === 'en' ? 'All Services' : 'ሁሉም አገልግሎቶች'}
                </button>
                {SUPPORT_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategoryFilter(c.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${
                      categoryFilter === c.id
                        ? 'bg-[#E85D04] text-white'
                        : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
                    }`}
                  >
                    {c[lang].title.split('&')[0]}
                  </button>
                ))}
              </div>

              {/* Mobile Organization Cards */}
              <div className="space-y-3">
                {filteredProviders.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl p-4 border border-[#F3DFD1] shadow-2xs space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#9A3412] bg-[#FDECE0] px-2 py-0.5 rounded-md">
                        <MapPin className="w-3 h-3 text-[#E85D04]" />
                        {p.region}
                      </span>
                      <VerificationBadge status={p.verificationStatus} isDemo={p.isDemoRecord} />
                    </div>

                    <h3 className="font-bold text-sm text-[#1F1F1F]">
                      {lang === 'en' ? p.name : p.nameAm}
                    </h3>
                    <p className="text-xs text-[#5C524B] leading-relaxed">{lang === 'en' ? p.shortDesc : p.shortDescAm}</p>

                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-[10px] text-stone-500">
                        {lang === 'en' ? `Verified: ${p.lastVerified}` : `ቀን: ${p.lastVerified}`}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedProviderId(p.id);
                          go('provider-profile');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#E85D04] text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        <span>{lang === 'en' ? 'Details' : 'ዝርዝር'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: ORGANIZATION PROFILE
          ================================================================== */}
          {screen === 'provider-profile' && (() => {
            const p = providers.find((item) => item.id === selectedProviderId) || providers[0];
            return (
              <div className="space-y-4">
                <button
                  onClick={() => go('directory')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                  <span>{t.back}</span>
                </button>

                <div className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <VerificationBadge status={p.verificationStatus} isDemo={p.isDemoRecord} />
                    <span className="text-[10px] text-stone-500">{p.lastVerified}</span>
                  </div>

                  <h1 className="text-lg font-black text-[#1F1F1F] leading-snug">
                    {lang === 'en' ? p.name : p.nameAm}
                  </h1>

                  <p className="text-xs text-[#5C524B] flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-[#E85D04] shrink-0" />
                    <span>{p.locationDisplay}</span>
                  </p>

                  <p className="text-xs text-[#1F1F1F] leading-relaxed">
                    {lang === 'en' ? p.shortDesc : p.shortDescAm}
                  </p>

                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-[#1F1F1F]">
                      {lang === 'en' ? 'Services Offered' : 'የሚሰጡ አገልግሎቶች'}
                    </div>
                    <div className="space-y-1.5">
                      {p.services.map((srv, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-[#FDF7F2] text-xs text-[#1F1F1F] flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E85D04] shrink-0 mt-0.5" />
                          <span>{srv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs space-y-1">
                    <div>
                      <strong>{lang === 'en' ? 'Intake / Hours:' : 'የስራ ሰዓት፦'}</strong> {p.hours}
                    </div>
                    <div>
                      <strong>{lang === 'en' ? 'Languages:' : 'ቋንቋዎች፦'}</strong> {p.languages.join(', ')}
                    </div>
                    <div>
                      <strong>{lang === 'en' ? 'Source:' : 'ምንጭ፦'}</strong> {p.source}
                    </div>
                  </div>

                  {/* Verified Contact Box */}
                  <div className="p-4 rounded-2xl bg-[#FDECE0]/80 border border-[#E85D04]/25 space-y-2.5">
                    <div className="text-xs font-extrabold text-[#1F1F1F]">
                      {lang === 'en' ? 'How to Approach' : 'እንዴት መገናኘት ይቻላል?'}
                    </div>
                    <p className="text-xs text-[#5C524B] leading-relaxed">
                      {lang === 'en' ? p.contactNote : p.contactNoteAm}
                    </p>
                    {p.publicContact ? (
                      <div className="p-3 rounded-xl bg-[#1F1F1F] text-white text-xs font-bold flex items-center justify-center gap-2">
                        <PhoneCall className="w-4 h-4 text-[#E85D04]" />
                        <span>{p.publicContact}</span>
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-white border border-[#F3DFD1] text-[11px] font-semibold text-[#5C524B] flex items-center gap-2">
                        <PhoneOff className="w-4 h-4 text-[#E85D04] shrink-0" />
                        <span>
                          {lang === 'en'
                            ? 'No unverified direct phone published — follow guidance above.'
                            : 'ያልተረጋገጠ ቀጥታ ስልክ አልተለጠፈም።'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ==================================================================
              TAB 5: MORE HUB (OFFLINE LIBRARY, PRIVACY, USSD, PROVIDER/ADMIN, FLOWS)
          ================================================================== */}
          {screen === 'more' && (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {lang === 'en' ? 'Safety, Offline & Prototype Tools' : 'ደህንነት፣ ኦፍላይን እና ፕሮቶታይፕ'}
                </span>
                <h1 className="text-xl font-black text-[#1F1F1F]">
                  {lang === 'en' ? 'More & Ecosystem' : 'ተጨማሪ አገልግሎቶች'}
                </h1>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'options',
                    icon: HeartHandshake,
                    title: lang === 'en' ? 'Understand Your Options (5 Pathways)' : 'አማራጮችዎን ይረዱ (5 መንገዶች)',
                    sub: lang === 'en' ? 'Medical, counseling, legal, shelter & recovery' : 'የሕክምና፣ ምክር፣ ሕግ እና መጠለያ'
                  },
                  {
                    id: 'offline-library',
                    icon: BookmarkCheck,
                    title:
                      lang === 'en'
                        ? `Offline & Audio Library (${offlineSavedIds.length} Saved)`
                        : `ያለ ኢንተርኔት እና ድምፅ (${offlineSavedIds.length})`,
                    sub: lang === 'en' ? 'Cached educational cards for low connectivity' : 'ለዝቅተኛ ኢንተርኔት የተቀመጡ'
                  },
                  {
                    id: 'privacy',
                    icon: Shield,
                    title: lang === 'en' ? 'Privacy & Honest Safety Center' : 'የግላዊነት እና ደህንነት ማዕከል',
                    sub: lang === 'en' ? 'Shared device warnings & Quick Exit limits' : 'የጋራ ስልክ ጥንቃቄዎች'
                  },
                  {
                    id: 'ussd',
                    icon: Smartphone,
                    title: 'USSD *123# Simulator (DEMO)',
                    sub: 'Interactive feature-phone menu preview (EN / አማ)'
                  },
                  {
                    id: 'provider-portal',
                    icon: Building2,
                    title: 'Provider Update Portal (CONCEPT)',
                    sub: 'Submit organization updates for admin verification'
                  },
                  {
                    id: 'admin-dashboard',
                    icon: UserCheck,
                    title: `Admin Review Dashboard (${pendingCount} Pending)`,
                    sub: 'Approve or reject updates to publish live'
                  },
                  {
                    id: 'architecture',
                    icon: GitBranch,
                    title: 'App Sitemap & User Flow Map',
                    sub: 'Connected architecture & design tokens'
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => go(item.id)}
                      className="w-full bg-white rounded-2xl p-3.5 border border-[#F3DFD1] flex items-center gap-3 text-left shadow-2xs active:scale-[0.99]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-xs text-[#1F1F1F]">{item.title}</div>
                        <div className="text-[11px] text-[#5C524B] truncate">{item.sub}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: OFFLINE & AUDIO LIBRARY
          ================================================================== */}
          {screen === 'offline-library' && (
            <div className="space-y-4">
              <button
                onClick={() => go('more')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                <span>{t.back}</span>
              </button>

              <h1 className="text-lg font-black text-[#1F1F1F]">
                {lang === 'en' ? 'Offline Educational Cards' : 'ያለ ኢንተርኔት የተቀመጡ ካርዶች'}
              </h1>

              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                {lang === 'en'
                  ? 'Privacy Note: Only general educational cards are cached offline—never personal searches or incident details. Cached cards remain on this device if shared.'
                  : 'የግላዊነት ማሳሰቢያ፦ ያለ ኢንተርኔት የሚቀመጡት አጠቃላይ ትምህርታዊ ካርዶች ብቻ ናቸው።'}
              </div>

              <div className="space-y-2.5">
                {RIGHTS_TOPICS.filter((t) => offlineSavedIds.includes(t.id)).map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-white rounded-2xl p-4 border border-[#F3DFD1] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-xs text-[#1F1F1F] truncate">
                        {topic[lang].title}
                      </div>
                      <div className="text-[11px] text-[#1F7A5A] font-semibold mt-0.5">
                        ✓ {lang === 'en' ? 'Available Offline (Text + Transcript)' : 'ያለ ኢንተርኔት ዝግጁ'}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedTopicId(topic.id);
                        go('topic-detail');
                      }}
                      className="px-3 py-2 rounded-xl bg-[#E85D04] text-white text-xs font-bold shrink-0"
                    >
                      {lang === 'en' ? 'Open' : 'ክፈት'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: PRIVACY & SAFETY CENTER
          ================================================================== */}
          {screen === 'privacy' && (
            <div className="space-y-4">
              <button
                onClick={() => go('more')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                <span>{t.back}</span>
              </button>

              <h1 className="text-lg font-black text-[#1F1F1F]">
                {lang === 'en' ? 'Privacy & Honest Safety' : 'ግላዊነት እና ደህንነት'}
              </h1>

              <div className="space-y-3 text-xs">
                <div className="bg-white rounded-2xl p-4 border border-[#F3DFD1] space-y-1">
                  <div className="font-bold text-[#1F1F1F]">
                    {lang === 'en' ? '1. No Account & No Story Collection' : '1. ምዝገባ እና የታሪክ መዝገብ የለም'}
                  </div>
                  <p className="text-[#5C524B] leading-relaxed">
                    {lang === 'en'
                      ? 'You never register, sign in, or enter your name, phone number, or incident story.'
                      : 'መለያ መክፈት፣ ስምዎን ወይም የግል ታሪክዎን ማስገባት አያስፈልግም።'}
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-[#F3DFD1] space-y-1">
                  <div className="font-bold text-[#1F1F1F]">
                    {lang === 'en' ? '2. No GPS & Protected Shelter Locations' : '2. የጂፒኤስ ክትትል የለም • መጠለያዎች ይጠበቃሉ'}
                  </div>
                  <p className="text-[#5C524B] leading-relaxed">
                    {lang === 'en'
                      ? 'You choose regions manually. Confidential shelter street addresses are never published.'
                      : 'ክልሎችን በእጅዎ ይመርጣሉ። የሚስጥር መጠለያ አድራሻዎች አይለጠፉም።'}
                  </p>
                </div>

                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 space-y-1 text-amber-950">
                  <div className="font-bold">
                    {lang === 'en' ? '3. Honest Quick Exit Limits' : '3. የፈጣን መውጫ ትክክለኛ ገደቦች'}
                  </div>
                  <p className="leading-relaxed">
                    {lang === 'en'
                      ? 'Tapping "Exit" immediately redirects to Wikipedia, but cannot erase browser history, screenshots, call logs, or spyware on a shared phone.'
                      : '"ውጣ" የሚለው ቁልፍ ወዲያውኑ ወደ ዊኪፒዲያ ይወስድዎታል፤ ነገር ግን የአሳሽ ታሪክን ወይም የጥሪ መዝገቦችን ማጥፋት አይችልም።'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: USSD *123# SIMULATION
          ================================================================== */}
          {screen === 'ussd' && (
            <div className="space-y-4">
              <button
                onClick={() => go('more')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                <span>{t.back}</span>
              </button>

              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900">
                  PROTOTYPE SIMULATION ONLY • NOT LIVE TELECOM
                </span>
                <h1 className="text-lg font-black text-[#1F1F1F] mt-1">
                  Feature-Phone USSD (*123#)
                </h1>
              </div>

              <div className="bg-[#1F1F1F] rounded-3xl p-4 space-y-3 shadow-md">
                <div className="bg-[#E8F0E6] text-[#1A2419] font-mono text-[11px] p-3.5 rounded-2xl min-h-[175px] flex flex-col justify-between border border-stone-500">
                  <div className="whitespace-pre-line leading-relaxed">
                    {ussdScreen === 'MAIN' &&
                      (ussdLang === 'EN'
                        ? 'HER CIRCLE (DEMO *123#)\n1. Know Your Rights\n2. Support Options\n3. Find Services (Hawassa)\n4. Language: አማርኛ\n5. Exit'
                        : 'HER CIRCLE (ሙከራ *123#)\n1. መብትዎን ይወቁ\n2. የድጋፍ አማራጮች\n3. አገልግሎቶችን ይፈልጉ\n4. Language: English\n5. ውጣ')}
                    {ussdScreen === 'RIGHTS' &&
                      (ussdLang === 'EN'
                        ? '1. RIGHTS\nGBV is never your fault. After sexual exposure, seek medical care ASAP (HIV PEP within 72h).\n0. Back'
                        : '1. መብቶች\nጥቃት ፈፅሞ የእርስዎ ጥፋት አይደለም። በ72 ሰዓት ውስጥ ሕክምና ያግኙ።\n0. ተመለስ')}
                    {ussdScreen === 'OPTIONS' &&
                      (ussdLang === 'EN'
                        ? '2. OPTIONS\n- Medical (no police report needed first)\n- Counseling & Legal Aid\n- Shelter via referral\n0. Back'
                        : '2. አማራጮች\n- ሕክምና\n- ምክር እና የሕግ ድጋፍ\n- መጠለያ በቅብብሎሽ\n0. ተመለስ')}
                    {ussdScreen === 'SERVICES' &&
                      (ussdLang === 'EN'
                        ? '3. HAWASSA (SOURCED)\n- Hawassa Referral Hospital One-Stop Center\n- Talitha Hawassa Shelter (via referral)\n0. Back'
                        : '3. ሀዋሳ\n- ሀዋሳ ሪፈራል ሆስፒታል አንድ ማዕከል\n- ታሊታ ሀዋሳ መጠለያ\n0. ተመለስ')}
                    {ussdScreen === 'EXIT' &&
                      (ussdLang === 'EN'
                        ? 'Session closed. Note: USSD codes may show in call logs.\n0. Restart'
                        : 'ክፍለ-ጊዜው ተዘግቷል።\n0. እንደገና')}
                  </div>
                  <div className="pt-2 border-t border-stone-400/50 flex justify-between text-[10px] font-bold">
                    <span>Key: {ussdInput || '_'}</span>
                    <span>[DEMO]</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((key) => (
                    <button
                      key={key}
                      onClick={() => {
                        setUssdInput(key);
                        if (ussdScreen === 'MAIN') {
                          if (key === '1') setUssdScreen('RIGHTS');
                          if (key === '2') setUssdScreen('OPTIONS');
                          if (key === '3') setUssdScreen('SERVICES');
                          if (key === '4') setUssdLang((l) => (l === 'EN' ? 'AM' : 'EN'));
                          if (key === '5') setUssdScreen('EXIT');
                        } else if (key === '0') {
                          setUssdScreen('MAIN');
                        }
                      }}
                      className="py-2 rounded-xl bg-stone-800 active:bg-[#E85D04] text-white font-bold text-xs"
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: PROVIDER UPDATE PORTAL (CONCEPT)
          ================================================================== */}
          {screen === 'provider-portal' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => go('more')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                  <span>{t.back}</span>
                </button>
                <button
                  onClick={() => go('admin-dashboard')}
                  className="px-3 py-2 rounded-xl bg-[#1F1F1F] text-white text-[11px] font-bold"
                >
                  Admin Queue ({pendingCount}) →
                </button>
              </div>

              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900">
                  CONCEPT WORKFLOW • TEMPORARY STATE
                </span>
                <h1 className="text-lg font-black text-[#1F1F1F] mt-1">Provider Update Portal</h1>
              </div>

              {provToast && (
                <div className="p-3 rounded-2xl bg-[#E6F4EF] border border-[#1F7A5A]/30 text-[#1F7A5A] text-xs font-bold">
                  {provToast}
                </div>
              )}

              <form
                onSubmit={handleProviderSubmit}
                className="bg-white rounded-3xl p-4 border border-[#F3DFD1] space-y-3 text-xs"
              >
                <div>
                  <label className="block font-bold text-[#1F1F1F] mb-1">Organization</label>
                  <select
                    value={provTargetId}
                    onChange={(e) => setProvTargetId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FDF7F2] border border-[#F3DFD1]"
                  >
                    {providers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1F1F1F] mb-1">Proposed Hours</label>
                  <input
                    type="text"
                    value={provNewHours}
                    onChange={(e) => setProvNewHours(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FDF7F2] border border-[#F3DFD1]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1F1F1F] mb-1">Add Service Description</label>
                  <input
                    type="text"
                    value={provNewService}
                    onChange={(e) => setProvNewService(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FDF7F2] border border-[#F3DFD1]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1F1F1F] mb-1">Verification Note</label>
                  <textarea
                    rows={2}
                    value={provNotes}
                    onChange={(e) => setProvNotes(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FDF7F2] border border-[#F3DFD1]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-[#E85D04] text-white font-bold"
                >
                  Submit Update for Admin Review
                </button>
              </form>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: ADMIN VERIFICATION DASHBOARD (CONCEPT)
          ================================================================== */}
          {screen === 'admin-dashboard' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => go('more')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                  <span>{t.back}</span>
                </button>
                <button
                  onClick={() => go('directory')}
                  className="px-3 py-2 rounded-xl bg-[#E85D04] text-white text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Live Find Tab</span>
                </button>
              </div>

              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900">
                  ADMIN GOVERNANCE CONCEPT
                </span>
                <h1 className="text-lg font-black text-[#1F1F1F] mt-1">
                  Verification Queue ({pendingCount} Pending)
                </h1>
              </div>

              <div className="space-y-3">
                {pendingUpdates.map((upd) => (
                  <div
                    key={upd.id}
                    className="bg-white rounded-2xl p-4 border border-[#F3DFD1] space-y-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#1F1F1F]">{upd.providerName}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          upd.status === 'approved'
                            ? 'bg-[#E6F4EF] text-[#1F7A5A]'
                            : upd.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {upd.status}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FDF7F2] space-y-1 text-[11px] text-[#5C524B]">
                      <div>
                        <strong>Hours:</strong> {upd.proposedHours}
                      </div>
                      <div>
                        <strong>Services:</strong> {upd.proposedServices.join(' • ')}
                      </div>
                      <div>
                        <strong>Note:</strong> {upd.notes}
                      </div>
                    </div>

                    {upd.status === 'pending' && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          onClick={() => handleAdminDecision(upd.id, 'approved')}
                          className="py-2.5 rounded-xl bg-[#1F7A5A] text-white font-bold"
                        >
                          Approve & Publish
                        </button>
                        <button
                          onClick={() => handleAdminDecision(upd.id, 'rejected')}
                          className="py-2.5 rounded-xl bg-stone-200 text-[#1F1F1F] font-bold"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================================
              SUB-SCREEN: APP ARCHITECTURE & USER FLOW BLUEPRINT
          ================================================================== */}
          {screen === 'architecture' && (
            <div className="space-y-4">
              <button
                onClick={() => go('more')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4 text-[#E85D04]" />
                <span>{t.back}</span>
              </button>

              <h1 className="text-lg font-black text-[#1F1F1F]">App Sitemap & User Journeys</h1>

              <div className="bg-white rounded-2xl p-4 border border-[#F3DFD1] space-y-2.5 text-xs">
                <div className="font-extrabold text-[#E85D04]">Connected User Journeys</div>
                <div className="p-3 rounded-xl bg-[#FDF7F2] leading-relaxed">
                  <strong>1. Education → Action:</strong> Home → Rights Topic (Audio + Offline) → Related Support → Verified Provider Profile.
                </div>
                <div className="p-3 rounded-xl bg-[#FDF7F2] leading-relaxed">
                  <strong>2. Calm Guided Flow:</strong> Guide Tab (4 Steps, zero personal data) → Filtered Organizations.
                </div>
                <div className="p-3 rounded-xl bg-[#FDF7F2] leading-relaxed">
                  <strong>3. Accountability Loop:</strong> Provider Portal → Pending Queue → Admin Approve → Live Find Directory.
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#F3DFD1] space-y-2">
                <div className="text-xs font-extrabold text-[#1F1F1F]">Jump to Any Screen</div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  {[
                    { id: 'home', label: 'Home Feed' },
                    { id: 'rights', label: 'Know Your Rights' },
                    { id: 'options', label: 'Support Options' },
                    { id: 'guided', label: '4-Step Guide' },
                    { id: 'directory', label: 'Find Directory' },
                    { id: 'privacy', label: 'Privacy Center' },
                    { id: 'ussd', label: 'USSD *123# Demo' },
                    { id: 'provider-portal', label: 'Provider Concept' },
                    { id: 'admin-dashboard', label: 'Admin Concept' }
                  ].map((node) => (
                    <button
                      key={node.id}
                      onClick={() => go(node.id)}
                      className="p-2.5 rounded-xl bg-[#FDF7F2] border border-[#F3DFD1] font-bold text-left flex items-center justify-between"
                    >
                      <span>{node.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#E85D04]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. NATIVE BOTTOM SHEET MODAL FOR QUICK EXIT HONESTY DISCLOSURE */}
        {showQuickExitSheet && (
          <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end">
            <div className="w-full bg-white rounded-t-3xl p-5 space-y-3.5 shadow-2xl border-t border-[#F3DFD1]">
              <div className="w-10 h-1 rounded-full bg-stone-300 mx-auto" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#E85D04]" />
                  <h3 className="font-extrabold text-sm text-[#1F1F1F]">
                    {lang === 'en' ? 'Honest Safety Note: Exit Button' : 'ግልፅ የደህንነት ማሳሰቢያ'}
                  </h3>
                </div>
                <button
                  onClick={() => setShowQuickExitSheet(false)}
                  className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-[#5C524B] leading-relaxed">
                {lang === 'en'
                  ? 'Tapping "Exit" immediately navigates to Wikipedia. However, it cannot erase browser history, cached files, screenshots, or monitoring software on a shared device.'
                  : '"ውጣ" የሚለው ቁልፍ ወዲያውኑ ወደ ዊኪፒዲያ ይወስድዎታል፤ ነገር ግን የአሳሽ ታሪክን፣ ስክሪንሾቶችን ወይም የስልክ ክትትል ሶፍትዌሮችን ማጥፋት አይችልም።'}
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  onClick={() => setShowQuickExitSheet(false)}
                  className="py-3 rounded-2xl bg-stone-100 text-[#1F1F1F] font-bold text-xs"
                >
                  {lang === 'en' ? 'Stay Here' : 'እዚህ ቆይ'}
                </button>
                <button
                  onClick={handleQuickExit}
                  className="py-3 rounded-2xl bg-[#C81E1E] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Exit Now' : 'አሁን ውጣ'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 5. STICKY NATIVE 5-TAB BOTTOM NAVIGATION BAR */}
        <nav
          aria-label="Primary Mobile Navigation"
          className="bg-white/95 backdrop-blur-md border-t border-[#F3DFD1] px-2 pt-2 pb-2 sm:pb-3 shrink-0 z-30"
        >
          <div className="grid grid-cols-5 gap-1">
            {[
              { id: 'home', icon: HomeIcon, label: t.tabs.home },
              { id: 'rights', icon: BookOpen, label: t.tabs.rights },
              { id: 'guided', icon: Compass, label: t.tabs.guided },
              { id: 'directory', icon: MapPin, label: t.tabs.directory },
              { id: 'more', icon: MoreHorizontal, label: t.tabs.more, badge: pendingCount }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => go(tab.id)}
                  className={`relative flex flex-col items-center justify-center py-1.5 rounded-2xl transition-all active:scale-95 ${
                    isActive ? 'text-[#E85D04]' : 'text-[#5C524B] hover:text-[#1F1F1F]'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#FDECE0]' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-extrabold mt-0.5 tracking-tight">
                    {tab.label}
                  </span>
                  {tab.badge > 0 && (
                    <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-[#E85D04]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Native iOS/Android Bottom Gesture Bar */}
          <div className="hidden sm:block w-32 h-1 bg-[#1F1F1F]/25 rounded-full mx-auto mt-2" />
        </nav>
      </div>
    </div>
  );
}