import {
  NewsArticle,
  EditorialArticle,
  SpecialEventItem,
  PanchangData,
  SisterPublication,
  AdvertisementSlot,
  CategorySlug,
  BilingualText,
  EPaperEdition,
} from "../types";

export const CATEGORY_METADATA: Record<
  string,
  { slug: CategorySlug; title: BilingualText; description: BilingualText }
> = {
  madhuvan: {
    slug: "madhuvan",
    title: { en: "Madhuvan Purti (મધુવન)", gu: "મધુવન પૂર્તિ" },
    description: {
      en: "Flagship literary, cultural, and family weekly Purti of Janmabhoomi Pravasi.",
      gu: "જન્મભૂમિ પ્રવાસીની લોકપ્રિય સાપ્તાહિક પૂર્તિ 'મધુવન' - સાહિત્યિક લેખો, સંશોધનાત્મક ચિંતન અને જીવનદર્શન.",
    },
  },
  purti: {
    slug: "purti",
    title: { en: "Madhuvan Purti (મધુવન પૂર્તિ)", gu: "મધુવન પૂર્તિ વિશેષ" },
    description: {
      en: "Exclusive weekly magazine supplement covering cultural retrospectives, science, book reviews, and life essays.",
      gu: "સાહિત્યિક લેખો, સંશોધનાત્મક ચિંતન, ગ્રંથ સમીક્ષા અને જીવનદર્શનથી સજ્જ સાપ્તાહિક વિશેષ રંગીન પૂર્તિ.",
    },
  },
  sahitya: {
    slug: "sahitya",
    title: { en: "Literature & Arts (સાહિત્ય)", gu: "સાહિત્ય અને કલા" },
    description: {
      en: "Gujarati prose, poetry, critical essays, book discussions, and literary dialogue curated by Pravasi.",
      gu: "ગુજરાતી ગદ્ય-પદ્ય, વાર્તા, કાવ્ય ગોષ્ઠિ, પુસ્તક પરિચય અને સાહિત્યિક વારસો.",
    },
  },
  family: {
    slug: "family",
    title: { en: "Family & Life (પારિવારિક જીવન)", gu: "પારિવારિક જીવન અને સંસ્કાર" },
    description: {
      en: "Guidance on parenting, relationships, youth careers, health, and harmonious family traditions.",
      gu: "પારિવારિક સંવાદ, સંતાન ઉછેર, જીવનમૂલ્યો, આરોગ્ય અને યુવા માર્ગદર્શન માટેનો સાપ્તાહિક આધારસ્તંભ.",
    },
  },
  national: {
    slug: "national",
    title: { en: "National (રાષ્ટ્રીય)", gu: "રાષ્ટ્રીય પ્રવાહ" },
    description: {
      en: "Comprehensive analysis of Indian policy decisions, parliamentary affairs, and socio-economic developments.",
      gu: "ભારતભરના અગ્રણી નીતિગત નિર્ણયો, શાસન વ્યવસ્થા અને રાષ્ટ્રીય પ્રવાહોનું ઊંડાણપૂર્વક વિશ્લેષણ.",
    },
  },
  city: {
    slug: "city",
    title: { en: "City & Community (શહેર અને સમાજ)", gu: "મુંબઈ-ગુજરાત અને પ્રવાસી સમાજ" },
    description: {
      en: "Dispatches from Mumbai metropolitan civic life, Gujarat regional hubs, and diaspora communities.",
      gu: "મુંબઈ અને ગુજરાતના નાગરિક સમાચારો ઉપરાંત દેશ-વિદેશમાં વસતા ગુજરાતી પ્રવાસી સમાજની ગતિવિધિઓ.",
    },
  },
  editorial: {
    slug: "editorial",
    title: { en: "Editorial (અગ્રલેખ)", gu: "અગ્રલેખ અને વિચારમંચ" },
    description: {
      en: "Thought leadership, institutional perspectives, and independent editorial commentary.",
      gu: "સૌરાષ્ટ્ર ટ્રસ્ટના સ્થાપક આદર્શોને અનુરૂપ નિષ્પક્ષ સાપ્તાહિક ચિંતનાત્મક અગ્રલેખ.",
    },
  },
  culture: {
    slug: "culture",
    title: { en: "Culture & Heritage (સંસ્કૃતિ)", gu: "ધર્મ, દર્શન અને સંસ્કૃતિ" },
    description: {
      en: "Spiritual discourse, architectural heritage, festival traditions, and philosophical perspectives.",
      gu: "ભારતીય તત્વચિંતન, આધ્યાત્મિક વારસો, તહેવારોનું મહત્વ અને પરંપરાગત સાંસ્કૃતિક મૂલ્યો.",
    },
  },
  business: {
    slug: "business",
    title: { en: "Business & Economy (વ્યાપાર)", gu: "વ્યાપાર અને અર્થજગત" },
    description: {
      en: "Macroeconomic perspectives, industry developments, wealth creation, and commerce analysis.",
      gu: "આર્થિક પ્રવાહો, ઉદ્યોગ-વેપાર, બજેટ સમીક્ષા અને પારિવારિક નાણાકીય આયોજન.",
    },
  },
  sports: {
    slug: "sports",
    title: { en: "Sports (રમતગમત)", gu: "રમતગમત વિશ્વ" },
    description: {
      en: "Cricket tournament analysis, national athletics, chess, and inspiring sports biographies.",
      gu: "ક્રિકેટ, રાષ્ટ્રીય રમતો, ચેસ અને પ્રેરણાદાયી રમતવીરોની સંઘર્ષગાથાઓ.",
    },
  },
  entertainment: {
    slug: "entertainment",
    title: { en: "Entertainment & Theatre (મનોરંજન)", gu: "રંગભૂમિ અને મનોરંજન" },
    description: {
      en: "Gujarati stage theatre reviews, classical music, cinema insights, and performing arts.",
      gu: "ગુજરાતી નાટ્ય પરંપરા, સિનેમા સમીક્ષા, શાસ્ત્રીય સંગીત અને લલિત કલા મંચ.",
    },
  },
  "rajkiya-pravaho": {
    slug: "rajkiya-pravaho",
    title: { en: "Madhuvan - Political Currents (મધુવન)", gu: "મધુવન - રાજકીય પ્રવાહો" },
    description: {
      en: "Flagship weekly Weekly political analysis by Kundan Vyas examining national governance and international diplomacy.",
      gu: "કુંદન વ્યાસ દ્વારા લિખિત પ્રખ્યાત સાપ્તાહિક રાજકીય કોલમ: રાષ્ટ્રીય શાસન, સંસદીય પ્રવાહો અને આંતરરાષ્ટ્રીય મુત્સદ્દીગીરીનું ઊંડાણપૂર્વક વિશ્લેષણ.",
    },
  },
  maran: {
    slug: "maran",
    title: { en: "Obituary Notices (મરણ નોંધ)", gu: "શ્રદ્ધાંજલિ અને બેસણું" },
    description: {
      en: "Community obituary announcements, besanu notices, and commemorations published in Pravasi.",
      gu: "જન્મભૂમિ પ્રવાસીમાં પ્રકાશિત થતી સમાજની શ્રદ્ધાંજલિ નોંધ, બેસણું અને સ્મૃતિ અંજલિ.",
    },
  },
  events: {
    slug: "events",
    title: { en: "Events & Forums (કાર્યક્રમો)", gu: "સાહિત્ય બેઠક અને સંવાદ" },
    description: {
      en: "Literary award presentations, Reader assemblies, and educational conferences.",
      gu: "સૌરાષ્ટ્ર ટ્રસ્ટ દ્વારા આયોજિત સાહિત્ય પરિષદો, વ્યાખ્યાનમાળા અને નાગરિક સંવાદ સભાઓ.",
    },
  },
};

export const MOCK_ARTICLES: NewsArticle[] = [
  {
    id: "jp-lead-01",
    publicationId: "pub-pravasi",
    slug: "gujarati-diaspora-literature-global-connect-weekly-special",
    category: "sahitya",
    categoryLabel: { en: "Literature & Culture", gu: "સાહિત્ય અને સંસ્કૃતિ" },
    title: {
      en: "Global Expansion of Gujarati Literature: Connecting the Diaspora Across UK, USA, Africa, and Mumbai",
      gu: "ગુજરાતી સાહિત્ય અને સંસ્કૃતિનો વૈશ્વિક વિસ્તાર: વિશ્વભરના પ્રવાસી ગુજરાતીઓને જોડતી અખંડ સંસ્કાર યાત્રા",
    },
    subtitle: {
      en: "Special investigation reveals how digital archives, literary conclaves, and diaspora youth initiatives are creating a renewed renaissance for Gujarati heritage.",
      gu: "જન્મભૂમિ પ્રવાસી વિશેષ તપાસ: ડિજિટલ પુસ્તકાલયો, સાહિત્ય સભાઓ અને નવી પેઢીના પ્રયાસોથી માતૃભાષાના સંવર્ધનને મળ્યો નવો વેગ.",
    },
    summary: {
      en: "In a landmark feature, scholars and diaspora cultural leaders analyze the evolving role of Gujarati literature across global expatriate hubs and historical institutional ties with Saurashtra Trust.",
      gu: "લંડન, ન્યૂયોર્ક, નૈરોબી અને મુંબઈ વચ્ચે વિસ્તરેલા ગુજરાતી પરિવારોમાં માતૃભાષા અને સાહિત્યિક મૂલ્યોને જીવંત રાખવા માટેના સંનિષ્ઠ પ્રયાસોનું ઊંડાણપૂર્વક પૃથક્કરણ.",
    },
    teaserParagraphs: {
      en: [
        "MUMBAI / LONDON: As Gujarati diaspora communities complete over a century of enterprise across continents, their literary and cultural roots are experiencing a profound digital and generational renaissance.",
        "Speaking to Janmabhoomi Pravasi, prominent literary scholars and community trustees at Janmabhoomi Bhavan highlighted how weekly family reading remains the cultural bridge anchoring expatriate youth to authentic values.",
        "Complete historical documents, archival interviews with legendary Gujarati authors, and detailed diaspora literary reports are featured in today's 16-page Janmabhoomi Pravasi broadsheet and E-Paper edition.",
      ],
      gu: [
        "મુંબઈ / લંડન: વિશ્વભરના વિવિધ દેશોમાં વસતા ગુજરાતી પરિવારો આજે પોતાની સાહિત્યિક અને સાંસ્કૃતિક ધરોહરને નવી પેઢી સુધી પહોંચાડવા માટે એક અભૂતપૂર્વ ચળવળ ચલાવી રહ્યા છે.",
        "જન્મભૂમિ ભવન ખાતે યોજાયેલ સંવાદમાં સાહિત્યકારોએ જણાવ્યું કે ૧૯૩૯થી પ્રગટ થતું જન્મભૂમિ પ્રવાસી સાપ્તાહિક અખબાર દાયકાઓથી દેશ-વિદેશના ગુજરાતી ઘરોમાં સંસ્કાર અને સાહિત્યનું અવિરત સિંચન કરી રહ્યું છે.",
        "આજનો સંપૂર્ણ ૧૬ પૃષ્ઠનો સાપ્તાહિક વિશેષ અંક, સાહિત્યિક પૂર્તિ અને દુર્લભ સંગ્રહો જન્મભૂમિ પ્રવાસી ડિજિટલ ઈ-પેપરમાં ઉપલબ્ધ છે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1200&q=80",
    imageCaption: {
      en: "Centuries of Gujarati literary manuscripts and historical archives preserved for future generations.",
      gu: "ગુજરાતી સાહિત્યિક વારસો અને પ્રવાસી ગુજરાતી સંસ્કૃતિનું ઐતિહાસિક દસ્તાવેજીકરણ.",
    },
    author: { en: "Pravasi Editorial Board", gu: "પ્રવાસી સંપાદકીય મંડળ" },
    location: { en: "Mumbai & Global", gu: "મુંબઈ અને વૈશ્વિક કેન્દ્રો" },
    publishedAt: "2026-11-15T06:00:00+05:30",
    readTimeMinutes: 5,
    isBreaking: false,
    isLeadStory: true,
    epaperPageNumber: 1,
    epaperEdition: { en: "Weekly Broadsheet Edition", gu: "સાપ્તાહિક આવૃત્તિ" },
    isDemonstrationData: true,
  },
  {
    id: "jp-sublead-01",
    publicationId: "pub-pravasi",
    slug: "madhuvan-purti-special-joint-family-values-modern-life",
    category: "purti",
    categoryLabel: { en: "Madhuvan Purti", gu: "મધુવન પૂર્તિ" },
    title: {
      en: "Madhuvan Special: The Changing Dynamics of Joint Families and the Art of Harmonious Living",
      gu: "મધુવન પૂર્તિ વિશેષ: બદલાતા સમયમાં પારિવારિક સંવાદ અને સંયુક્ત પરિવારની અમૂલ્ય પરંપરા",
    },
    subtitle: {
      en: "How modern Gujarati families are striking a healthy balance between individual aspirations and ancestral togetherness.",
      gu: "વ્યક્તિગત કારકિર્દી અને પારિવારિક સૌહાર્દ વચ્ચે સંતુલન જાળવવાની પ્રેરક જીવનશૈલીનું સંવેદનશીલ આલેખન.",
    },
    summary: {
      en: "Psychologists and senior sociologists explore why intergenerational empathy and family meals remain the cornerstone of enduring happiness.",
      gu: "પેઢીઓ વચ્ચેનો સ્નેહસેતુ અને એકબીજાના વિચારોનો આદર કેવી રીતે ઘરના વાતાવરણને આનંદમય રાખે છે તેની વિસ્તૃત છણાવટ.",
    },
    teaserParagraphs: {
      en: [
        "In this week's colorful Madhuvan supplement, Pravasi examines the psychological resilience of families that maintain open communication across grandparents, working parents, and tech-savvy children.",
        "Renowned family counselors share practical wisdom on resolving modern anxieties without sacrificing cultural roots.",
      ],
      gu: [
        "આ સપ્તાહની વિશેષ પૂર્તિમાં પરિવારના વડીલો અને નવી પેઢી વચ્ચેના સુમેળભર્યા સંબંધો પર વિગતવાર ચર્ચા કરવામાં આવી છે.",
        "તણાવમુક્ત જીવન અને પારિવારિક મૂલ્યોને સુરક્ષિત રાખવા માટેના ઉપયોગી વિચારો આજની મધુવન પૂર્તિમાં વાંચી શકાય છે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=80",
    imageCaption: {
      en: "Family togetherness: Three generations sharing morning reading and conversation.",
      gu: "ત્રણ પેઢીઓનો સંગમ: સ્નેહપૂર્ણ વાચન અને પારિવારિક સ્નેહનું રમણીય વાતાવરણ.",
    },
    author: { en: "Family Desk", gu: "પારિવારિક ડેસ્ક" },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: "2026-11-15T06:30:00+05:30",
    readTimeMinutes: 4,
    isSubLead: true,
    epaperPageNumber: 5,
    epaperEdition: { en: "Pravasi Purti Magazine", gu: "પ્રવાસી પૂર્તિ આવૃત્તિ" },
    isDemonstrationData: true,
  },
  {
    id: "jp-sublead-02",
    publicationId: "pub-pravasi",
    slug: "gujarati-theatre-renaissance-mumbai-stages",
    category: "entertainment",
    categoryLabel: { en: "Theatre & Arts", gu: "રંગભૂમિ અને કલા" },
    title: {
      en: "Centenary Traditions of Mumbai's Gujarati Stage: Vibrant New Plays Draw Record Weekend Audiences",
      gu: "મુંબઈની ગુજરાતી રંગભૂમિનો સુવર્ણકાળ: વીકએન્ડમાં નવા સામાજિક નાટકોને મળી રહેલો અભૂતપૂર્વ પ્રતિસાદ",
    },
    subtitle: {
      en: "Playwrights and directors discuss the revival of substantive drama tackling contemporary social dilemmas.",
      gu: "માનવીય સંબંધો, હાસ્ય અને ગંભીર ચિંતનને રંગમંચ પર જીવંત કરતા કલાકારો સાથે પ્રવાસીનો વિશેષ વાર્તાલાપ.",
    },
    summary: {
      en: "A comprehensive retrospective on how the Gujarati stage in Mumbai continues to be a living forum of community debate, laughter, and introspection.",
      gu: "મુંબઈના તેજપાલ, ભવન્સ અને શિવાજી મંદિર જેવા ઐતિહાસિક થિયેટરોમાં ગુજરાતી નાટકોની પ્રસ્તુતિ અને પ્રેક્ષકોનો સ્નેહ.",
    },
    teaserParagraphs: {
      en: [
        "From historical adaptations to cutting-edge family satire, Mumbai's Gujarati theatre scene remains unvanquished by digital streaming.",
        "In today's Pravasi Culture section, leading actors reflect on the sacred connection between stage performers and Gujarati theatre lovers.",
      ],
      gu: [
        "ઓટીટીના આધુનિક યુગમાં પણ જીવંત અભિનય અને નાટ્ય સંવાદોની લોકપ્રિયતા આજે પણ અકબંધ રહી છે.",
        "આજના અંકમાં અગ્રણી દિગ્દર્શકો અને કલાકારો સાથેની વિશેષ મુલાકાત પ્રગટ થઈ છે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1000&q=80",
    imageCaption: {
      en: "A live theatrical performance captivating an auditorium of Gujarati theatre enthusiasts in Mumbai.",
      gu: "મુંબઈના મંચ પર ગુજરાતી નાટકની મનોહર પ્રસ્તુતિ.",
    },
    author: { en: "Culture Reporter", gu: "સાંસ્કૃતિક પ્રતિનિધિ" },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: "2026-11-15T07:00:00+05:30",
    readTimeMinutes: 4,
    isSubLead: true,
    epaperPageNumber: 9,
    epaperEdition: { en: "Pravasi Arts Desk", gu: "પ્રવાસી કલા વિભાગ" },
    isDemonstrationData: true,
  },
  {
    id: "jp-brief-01",
    publicationId: "pub-pravasi",
    slug: "national-economic-outlook-msme-and-cooperative-growth",
    category: "business",
    categoryLabel: { en: "Economy & Trade", gu: "અર્થતંત્ર અને વ્યાપાર" },
    title: {
      en: "Western India Cooperative Credit and MSME Ecosystem Registers Double-Digit Festive Expansion",
      gu: "પશ્ચિમ ભારતના સહકારી ક્ષેત્ર અને લઘુ ઉદ્યોગોમાં તહેવારો બાદ સર્વાંગી આર્થિક વૃદ્ધિ નોંધાઈ",
    },
    summary: {
      en: "Robust balance sheets in cooperative banking hubs in Mumbai, Surat, and Rajkot underscore resilient grassroot commerce.",
      gu: "મુંબઈ, સુરત અને રાજકોટના વેપારી કેન્દ્રોમાં નાણાકીય સ્થિરતા અને ગ્રામીણ અર્થતંત્રમાં નવી તેજી.",
    },
    teaserParagraphs: {
      en: ["Financial planners analyze the steady expansion of credit to self-employed artisans and manufacturers."],
      gu: ["નાના વેપારીઓ અને ઉત્પાદકો માટે સહકારી બેંકોની ભૂમિકા મહત્વપૂર્ણ સાબિત થઈ રહી છે."],
    },
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    imageCaption: { en: "Commercial district", gu: "વેપારી કેન્દ્ર" },
    author: { en: "Commerce Desk", gu: "વાણિજ્ય સંપાદકીય" },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: "2026-11-15T07:15:00+05:30",
    readTimeMinutes: 3,
    isHeadlineBrief: true,
    isBreaking: true,
    epaperPageNumber: 3,
    epaperEdition: { en: "Main Section", gu: "મુખ્ય અંક" },
    isDemonstrationData: true,
  },
  {
    id: "jp-brief-02",
    publicationId: "pub-pravasi",
    slug: "heritage-architecture-restoration-historic-fort-mumbai",
    category: "city",
    categoryLabel: { en: "Heritage & City", gu: "હેરિટેજ અને શહેર" },
    title: {
      en: "Restoration of Heritage Precincts in South Mumbai Nears Completion: Janmabhoomi Marg Architecture Praised",
      gu: "દક્ષિણ મુંબઈના ઐતિહાસિક ફોર્ટ વિસ્તારનું પુનઃસંવર્ધન: જન્મભૂમિ માર્ગના સ્થાપત્યની ભવ્યતા પુનઃ સ્થાપિત",
    },
    summary: {
      en: "Civic heritage committee commends the preservation of century-old stone facades and publishing institutions along Horniman Circle.",
      gu: "મુંબઈના ૧૫૦ વર્ષ જૂના ઐતિહાસિક સ્થાપત્ય અને પુસ્તકાલયોનું સંરક્ષણ સફળતાપૂર્વક પૂર્ણતા તરફ.",
    },
    teaserParagraphs: {
      en: ["Architectural historians reflect on the unique journalistic heritage embedded in the Fort precinct."],
      gu: ["ફોર્ટ વિસ્તારની ઐતિહાસિક ઇમારતો અને પત્રકારિતાના ઈતિહાસ પર વિશેષ નજર."],
    },
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    imageCaption: { en: "Historic Fort precinct", gu: "ઐતિહાસિક ફોર્ટ પરિસર" },
    author: { en: "Civic Bureau", gu: "નાગરિક બ્યુરો" },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: "2026-11-15T07:30:00+05:30",
    readTimeMinutes: 3,
    isHeadlineBrief: true,
    epaperPageNumber: 2,
    epaperEdition: { en: "City Edition", gu: "શહેર આવૃત્તિ" },
    isDemonstrationData: true,
  },
  {
    id: "jp-brief-03",
    publicationId: "pub-pravasi",
    slug: "youth-career-counseling-stem-and-humanities-synergy",
    category: "family",
    categoryLabel: { en: "Youth & Career", gu: "યુવા અને કારકિર્દી" },
    title: {
      en: "Bridging Technology and Humanities: New Career Horizons for Gujarati Youth in Artificial Intelligence and Languages",
      gu: "ટેક્નોલોજી અને ભાષાનો સમન્વય: આર્ટિફિશિયલ ઇન્ટેલિજન્સ અને ભાષાશાસ્ત્રમાં યુવાનો માટે નવી તકો",
    },
    summary: {
      en: "Academic advisors guide parents on encouraging multidisciplinary education combining computational skills with cultural literacy.",
      gu: "માતૃભાષા અને ટેક્નોલોજી બંનેમાં નિપુણતા ધરાવતા યુવાનો માટે વૈશ્વિક સ્તરે ઊભી થઈ રહેલી નવી કારકિર્દી ક્ષિતિજો.",
    },
    teaserParagraphs: {
      en: ["The intersection of Indian language computing and modern tech brings unique career avenues."],
      gu: ["ભારતીય ભાષાઓ અને ડિજિટલ માધ્યમોમાં યુવા પ્રતિભાઓ માટે કારકિર્દી માર્ગદર્શન."],
    },
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    imageCaption: { en: "Students in collaborative study", gu: "યુવા વિદ્યાર્થીઓ અભ્યાસમાં વ્યસ્ત" },
    author: { en: "Education Desk", gu: "શિક્ષણ સંવાદ" },
    location: { en: "Gandhinagar", gu: "ગાંધીનગર" },
    publishedAt: "2026-11-15T08:00:00+05:30",
    readTimeMinutes: 3,
    isHeadlineBrief: true,
    epaperPageNumber: 7,
    epaperEdition: { en: "Pravasi Youth", gu: "પ્રવાસી યુવા" },
    isDemonstrationData: true,
  },
  {
    id: "jp-editorial-01",
    publicationId: "pub-pravasi",
    slug: "editorial-cultural-introspection-and-community-values",
    category: "editorial",
    categoryLabel: { en: "Editorial (અગ્રલેખ)", gu: "અગ્રલેખ અને વિચાર" },
    title: {
      en: "Editorial: Society's Need for Introspection, Cultural Grounding, and Mutual Respect",
      gu: "અગ્રલેખ: શાંતિમાં સમાજનું આત્મનિરીક્ષણ અને મૂલ્યનિષ્ઠ સાંસ્કૃતિક જાગૃતિ",
    },
    subtitle: {
      en: "Why weekly pauses for thoughtful contemplation strengthen our democratic spirit and family bonds.",
      gu: "અઠવાડિયાની દોડધામ વચ્ચે રવિવારની શાંતિમાં પરિવાર અને સમાજના કલ્યાણ માટે ચિંતનની અનિવાર્યતા.",
    },
    summary: {
      en: "The Janmabhoomi Pravasi editorial highlights the moral duty of balanced journalism in encouraging social harmony, mutual tolerance, and civic virtue.",
      gu: "સૌરાષ્ટ્ર ટ્રસ્ટના સ્થાપક આદર્શો મુજબ પત્રકારિતા માત્ર માહિતીનું વિતરણ નથી પરંતુ સમાજની નૈતિક ચેતનાને જાગૃત રાખવાનો પવિત્ર સંકલ્પ છે.",
    },
    teaserParagraphs: {
      en: [
        "In a fast-paced world dominated by sensory overload, The weekend offers a precious sanctuary for contemplation. For over eight decades, Janmabhoomi Pravasi has served not merely as a chronicler of news, but as a weekly companion in moral reflection.",
        "When families gather around the weekly broadsheet, conversation shifts from hurried commercialism to timeless virtues: compassion, cultural depth, and civic responsibility.",
      ],
      gu: [
        "દોડધામ અને ઘોંઘાટથી ભરેલી દિનચર્યા વચ્ચે રવિવાર એ આત્મનિરીક્ષણ અને શાંત ચિંતન માટેનો અમૂલ્ય અવસર છે. છેલ્લાં ૮૭ વર્ષથી જન્મભૂમિ પ્રવાસી માત્ર સમાચાર આપતું અખબાર નથી રહ્યું, પરંતુ દરેક ગુજરાતી પરિવારનું બૌદ્ધિક અને સાંસ્કૃતિક સ્વજન બની રહ્યું છે.",
        "જ્યારે પરિવારના સભ્યો રવિવારે સાથે બેસીને અખબારના પાનાં ઉથલાવે છે ત્યારે ચર્ચા માત્ર નફા-નુકસાનની નહીં, પરંતુ સ્નેહ, સદાચાર અને સમાજ કલ્યાણના પવિત્ર આદર્શોની થાય છે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80",
    imageCaption: {
      en: "Quiet morning contemplation: An enduring hallmark of Janmabhoomi Pravasi readers.",
      gu: "શાંતિ અને વિચારશીલતા: જન્મભૂમિ પ્રવાસી વાચકોની આગવી ઓળખ.",
    },
    author: { en: "Chief Editor, Pravasi", gu: "મુખ્ય સંપાદક, પ્રવાસી" },
    location: { en: "Janmabhoomi Bhavan, Mumbai", gu: "જન્મભૂમિ ભવન, મુંબઈ" },
    publishedAt: "2026-11-15T05:30:00+05:30",
    readTimeMinutes: 4,
    epaperPageNumber: 4,
    epaperEdition: { en: "Editorial Page", gu: "સંપાદકીય પૃષ્ઠ" },
    isDemonstrationData: true,
  },
  {
    id: "jp-culture-01",
    publicationId: "pub-pravasi",
    slug: "classical-gujarati-music-traditions-haveli-sangeet",
    category: "culture",
    categoryLabel: { en: "Culture & Heritage", gu: "સંસ્કૃતિ અને દર્શન" },
    title: {
      en: "Haveli Sangeet and Classical Ragas: Preserving Western India's Timeless Devotional Musical Heritage",
      gu: "હવેલી સંગીત અને શાસ્ત્રીય રાગો: પશ્ચિમ ભારતની પ્રાચીન ભક્તિ સંગીત પરંપરાનું સંરક્ષણ",
    },
    subtitle: {
      en: "A lyrical excursion into authentic dhrupad styles, saint-poet compositions, and seasonal raga frameworks.",
      gu: "નરસિંહ મહેતા, મીરાંબાઈ અને દયારામના પદોમાં ગૂંથાતા રાગો અને કલાકારોની સાધનાનું ભાવપૂર્ણ આલેખન.",
    },
    summary: {
      en: "Musicologists explain the spiritual mathematics and meditative healing embedded in Gujarat's traditional devotional compositions.",
      gu: "ઋતુઓ પ્રમાણે ગવાતા રાગો અને સંગીતના માધ્યમથી માનસિક શાંતિ પ્રાપ્ત કરવાની પાવન પરંપરા.",
    },
    teaserParagraphs: {
      en: [
        "In our cultural focus this week, maestro vocalists explore how devotional classical music continues to inspire inner equilibrium.",
        "The complete analysis and playlist notes are featured in today's cultural supplement.",
      ],
      gu: [
        "શાસ્ત્રીય સંગીત અને ભક્તિ સાધના વચ્ચેના અનોખા સંબંધ પર વિદ્વાનો સાથેનો વિશેષ પરિસંવાદ.",
        "આજના અંકમાં શાસ્ત્રીય રાગો અને તેના સમયચક્ર પર રસપ્રદ વિશ્લેષણ પ્રકાશિત થયું છે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    imageCaption: { en: "Classical musical instrument and devotional setting", gu: "શાસ્ત્રીય વાદ્ય અને ભક્તિમય વાતાવરણ" },
    author: { en: "Music & Culture Desk", gu: "સંગીત અને સંસ્કૃતિ ડેસ્ક" },
    location: { en: "Ahmedabad", gu: "અમદાવાદ" },
    publishedAt: "2026-11-15T08:30:00+05:30",
    readTimeMinutes: 4,
    epaperPageNumber: 8,
    epaperEdition: { en: "Pravasi Cultural Review", gu: "પ્રવાસી સાંસ્કૃતિક સમીક્ષા" },
    isDemonstrationData: true,
  },
  {
    id: "jp-maran-01",
    publicationId: "pub-pravasi",
    slug: "community-tribute-notices-sunday-pravasi",
    category: "maran",
    categoryLabel: { en: "Obituary Notices", gu: "શ્રદ્ધાંજલિ અને બેસણું" },
    title: {
      en: "Pravasi Community Tributes and Besanu Announcements: Weekly Memorial Notices",
      gu: "પ્રવાસી શ્રદ્ધાંજલિ અને બેસણું: સ્વર્ગસ્થ સ્વજનોની સ્મૃતિમાં પારિવારિક પ્રાર્થના સભાઓની સત્તાવાર યાદી",
    },
    summary: {
      en: "Official publication of memorial notices, prayer assembly schedules, and remembrance tributes across Gujarati Samaj in Mumbai and Gujarat.",
      gu: "મુંબઈ, થાણે, સુરત અને ગુજરાતભરના પરિવારો દ્વારા પ્રકાશિત શોક સંદેશા અને પ્રાર્થના સભા વિગતો.",
    },
    teaserParagraphs: {
      en: ["Please refer to page 12 of today's Janmabhoomi Pravasi print and E-Paper edition for complete prayer schedules and family addresses."],
      gu: ["સંપૂર્ણ બેસણું વિગત અને સરનામા માટે આજના જન્મભૂમિ પ્રવાસી ઈ-પેપરનું પાનું ૧૨ જુઓ."],
    },
    imageUrl: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80",
    imageCaption: { en: "Quiet remembrance and prayer", gu: "શાંત સ્મરણ અને પ્રાર્થના" },
    author: { en: "Pravasi Community Desk", gu: "પ્રવાસી સમાજ ડેસ્ક" },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: "2026-11-15T06:00:00+05:30",
    readTimeMinutes: 2,
    epaperPageNumber: 12,
    epaperEdition: { en: "Memorial Section", gu: "સ્મૃતિ પૃષ્ઠ" },
    isDemonstrationData: true,
  },

    {
    id: "jp-rajkiya-01",
    publicationId: "pub-pravasi",
    slug: "madhuvan-rajkiya-pravaho-kundan-vyas-parliament-winter-session-2026",
    category: "rajkiya-pravaho",
    categoryLabel: { en: "Madhuvan - Political Currents", gu: "મધુવન - રાજકીય પ્રવાહો" },
    title: {
      en: "Madhuvan: Parliamentary Winter Session and the Evolving Equilibrium of Indian Democratic Federalism",
      gu: "મધુવન - રાજકીય પ્રવાહો: સંસદના શિયાળુ સત્રના એંધાણ અને ભારતીય લોકશાહીના સંઘીય માળખાનું બદલાતું સંતુલન",
    },
    subtitle: {
      en: "Senior Editor Kundan Vyas analyzes legislative challenges, regional aspirations, and institutional conventions governing Delhi's corridors of power.",
      gu: "વરિષ્ઠ પત્રકાર કુંદન વ્યાસનું સાપ્તાહિક વિશ્લેષણ: સંસદીય કાર્યસૂચિ, રાજ્યોની અપેક્ષાઓ અને લોકતાંત્રિક મર્યાદાઓની કસોટી.",
    },
    summary: {
      en: "In this week's flagship 'Madhuvan' flagship column, Kundan Vyas provides incisive political perspective on how parliamentary debates reflect grassroots socio-economic pressures.",
      gu: "આ સપ્તાહની વિશેષ સાપ્તાહિક કોલમમાં કુંદન વ્યાસ શાસક પક્ષ અને વિપક્ષ વચ્ચેના સંવાદ, નીતિગત નિર્ણયો અને નાગરિકોના હિતો પર થતી અસરનું તલસ્પર્શી પૃથક્કરણ કરે છે.",
    },
    teaserParagraphs: {
      en: [
        "Democracy functions not through rhetorical triumphs alone, but through patient accommodation and institutional restraint. As the parliamentary winter session nears, national focus turns to critical legislative bills affecting agricultural commerce, energy independence, and cooperative federalism.",
        "The delicate constitutional balance between the Union government and regional states demands continual dialogue. Recent GST council deliberations and fiscal devolution formulas highlight how economic sovereignty is intimately tied to administrative consensus.",
        "Kundan Vyas emphasizes that the dignity of the House must be preserved by all elected representatives, setting aside partisan acrimony to address youth employment, technological adaptation, and international geopolitical pressures.",
      ],
      gu: [
        "લોકશાહી માત્ર ચૂંટણી જીતવા પૂરતી સીમિત નથી, પરંતુ સંસદીય પરંપરાઓ અને વિપક્ષી અવાજોના આદરમાં તેની ખરી સાર્થકતા છે. સંસદના આગામી સત્રમાં કૃષિ, સહકારી સંસ્થાઓ અને આર્થિક સુધારાઓ અંગેના મહત્વના ખરડાઓ ચર્ચામાં આવવાના છે.",
        "કેન્દ્ર અને રાજ્યો વચ્ચેનું બંધારણીય સંતુલન એ ભારતીય સંઘીય વ્યવસ્થાનો પ્રાણવાયુ છે. જીએસટી પરિષદના તાજેતરના નિર્ણયો અને નાણાકીય ફાળવણી અંગેના પ્રશ્નો દર્શાવે છે કે આર્થિક સમૃદ્ધિ માટે સર્વસંમતિ સાધવી અનિવાર્ય છે.",
        "કુંદન વ્યાસ તેમના આલેખનમાં સ્પષ્ટપણે નોંધે છે કે સંસદની ગરિમા જાળવવી એ પક્ષ-વિપક્ષ બંનેની સંયુક્ત જવાબદારી છે. નાગરિકોના કરવેરાથી ચાલતી લોકસભા અને રાજ્યસભામાં સાર્થક ચર્ચા થાય તે જ રાષ્ટ્રહિતમાં છે.",
      ],
    },
    imageUrl: "/assets/images/epaper-placeholder.jpg",
    imageCaption: {
      en: "Parliament House, New Delhi: Democratic deliberation and institutional balance under Kundan Vyas's analytical lens.",
      gu: "નવી દિલ્હી સંસદ ભવન: લોકશાહી શાસન અને સંસદીય પ્રણાલિઓનું સાપ્તાહિક વિશ્લેષણ.",
    },
    author: { en: "Kundan Vyas", gu: "કુંદન વ્યાસ" },
    location: { en: "New Delhi / Mumbai", gu: "નવી દિલ્હી / મુંબઈ" },
    publishedAt: "2026-11-15T06:00:00+05:30",
    readTimeMinutes: 6,
    isBreaking: false,
    isLeadStory: false,
    epaperPageNumber: 4,
    epaperEdition: { en: "Main Broadsheet Edition", gu: "મુખ્ય અખબાર આવૃત્તિ" },
    isDemonstrationData: true,
  },
  {
    id: "jp-rajkiya-02",
    publicationId: "pub-pravasi",
    slug: "madhuvan-rajkiya-pravaho-kundan-vyas-global-diplomacy-india-quad",
    category: "rajkiya-pravaho",
    categoryLabel: { en: "Madhuvan - Political Currents", gu: "મધુવન - રાજકીય પ્રવાહો" },
    title: {
      en: "Madhuvan: Strategic Realignment in Indo-Pacific and India's Autonomous Diplomatic Stance",
      gu: "મધુવન - રાજકીય પ્રવાહો: ઇન્ડો-પેસિફિકમાં વ્યુહાત્મક સમીકરણો અને ભારતની સાર્વભૌમ વિદેશનીતિનું ગૌરવ",
    },
    subtitle: {
      en: "An in-depth weekly study by Kundan Vyas on how India bridges bilateral alliances with long-term strategic autonomy in global trade corridors.",
      gu: "કુંદન વ્યાસનું વિશ્લેષણ: વૈશ્વિક મહાસત્તાઓ વચ્ચે સંતુલન સાધીને રાષ્ટ્રહિતને સર્વોપરી રાખતી ભારતની મુત્સદ્દીગીરી.",
    },
    summary: {
      en: "Exploring the diplomatic nuances of Quad maritime security, Middle Eastern trade corridors, and India's vocal advocacy for developing nations in international summits.",
      gu: "ક્વાડ સંમેલન, વેપારી જળમાર્ગો અને વૈશ્વિક અર્થતંત્રમાં ભારતના નિર્ણાયક પ્રભાવ અંગેનું સાપ્તાહિક ચિંતન.",
    },
    teaserParagraphs: {
      en: [
        "In a multipolar world fraught with regional conflicts, foreign policy can no longer be evaluated through binary lenses.",
        "Kundan Vyas traces how Indian diplomacy has consistently prioritized strategic autonomy, energy security, and non-aligned principles inherited from our founding statesmen.",
        "With emerging global supply corridors connecting India to Europe via West Asia, economic statecraft has become the cornerstone of national security.",
      ],
      gu: [
        "બહુધ્રુવીય બનતા જતા આજના વિશ્વમાં વિદેશનીતિ એ માત્ર કોઈ એક જૂથ સાથે જોડાઈ જવાનો વિષય નથી.",
        "કુંદન વ્યાસ દર્શાવે છે કે ભારતીય મુત્સદ્દીગીરીએ પોતાના ઉર્જા હિતો અને વેપારી સ્વાયત્તતાનું રક્ષણ કરીને વિશ્વમંચ પર પોતાનો આગવો પ્રભાવ સ્થાપિત કર્યો છે.",
        "પશ્ચિમ એશિયા થઈને યુરોપ સુધી વિસ્તરતા વેપારી માર્ગો અને ક્વાડ સહયોગથી ભારતના વૈશ્વિક સ્થાનને નવી ઓળખ સાંપડી છે.",
      ],
    },
    imageUrl: "/assets/images/epaper-placeholder.jpg",
    imageCaption: {
      en: "Global diplomatic summits and strategic trade corridors analyzed by Kundan Vyas.",
      gu: "વૈશ્વિક રાજદ્વારી શિખર સંમેલનો અને ભારતની વિદેશનીતિનું વિશ્લેષણ.",
    },
    author: { en: "Kundan Vyas", gu: "કુંદન વ્યાસ" },
    location: { en: "New Delhi / Mumbai", gu: "નવી દિલ્હી / મુંબઈ" },
    publishedAt: "2026-11-08T06:00:00+05:30",
    readTimeMinutes: 5,
    isBreaking: false,
    isLeadStory: false,
    epaperPageNumber: 4,
    epaperEdition: { en: "Main Broadsheet Edition", gu: "મુખ્ય અખબાર આવૃત્તિ" },
    isDemonstrationData: true,
  },
  {
    id: "art-pravasi-national-01",
    publicationId: "pub-pravasi",
    slug: "india-infrastructure-rail-corridors-sunday-report",
    category: "national",
    categoryLabel: { en: "National", gu: "રાષ્ટ્રીય" },
    title: {
      en: "High-Speed Rail & Coastal Corridors Reshape India's Western Trade Belt",
      gu: "હાઈ-સ્પીડ રેલ અને કોસ્ટલ કોરિડોરથી પશ્ચિમ ભારતના વેપાર-ઉદ્યોગને નવી ગતિ",
    },
    summary: {
      en: "A Sunday special report examining how the Mumbai–Ahmedabad high-speed corridor and port modernization are transforming regional commerce.",
      gu: "મુંબઈ-અમદાવાદ હાઈ-સ્પીડ કોરિડોર અને આધુનિક બંદરો ગુજરાત અને મહારાષ્ટ્રના વેપારને કેવી રીતે નવી ઊંચાઈએ લઈ જઈ રહ્યા છે તેનો વિશેષ અહેવાલ.",
    },
    teaserParagraphs: {
      en: [
        "Major national transport corridors linking Mumbai, Surat, Vadodara, and Ahmedabad are entering their decisive phase.",
        "Economists note that faster passenger and freight connectivity will boost MSMEs and textile-diamond hubs across western India.",
      ],
      gu: [
        "મુંબઈ, સુરત, વડોદરા અને અમદાવાદને જોડતા રાષ્ટ્રીય પરિવહન કોરિડોર હવે નિર્ણાયક તબક્કામાં પ્રવેશ્યા છે.",
        "અર્થશાસ્ત્રીઓના મતે ઝડપી મુસાફરી અને માલવહનથી પશ્ચિમ ભારતના નાના-મધ્યમ ઉદ્યોગોને મોટો વેગ મળશે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1532105956626-9569c03602f6?auto=format&fit=crop&w=900&q=80",
    imageCaption: {
      en: "Modern rail and expressway infrastructure connecting western India.",
      gu: "પશ્ચિમ ભારતને જોડતી આધુનિક રેલ અને એક્સપ્રેસવે સુવિધાઓ.",
    },
    author: { en: "Janmabhoomi Pravasi National Desk", gu: "જન્મભૂમિ પ્રવાસી રાષ્ટ્રીય ડેસ્ક" },
    location: { en: "New Delhi / Mumbai", gu: "નવી દિલ્હી / મુંબઈ" },
    publishedAt: "2026-11-22T07:00:00+05:30",
    readTimeMinutes: 4,
    isBreaking: false,
    isLeadStory: false,
    epaperPageNumber: 5,
    epaperEdition: { en: "Janmabhoomi Pravasi Sunday Edition", gu: "જન્મભૂમિ પ્રવાસી રવિવારીય આવૃત્તિ" },
    isDemonstrationData: true,
  },
  {
    id: "art-pravasi-sports-01",
    publicationId: "pub-pravasi",
    slug: "gujarat-young-cricketers-national-squad-spotlight",
    category: "sports",
    categoryLabel: { en: "Sports", gu: "રમતગમત" },
    title: {
      en: "Rising Cricketers from Mumbai & Gujarat Shine in Domestic Season",
      gu: "મુંબઈ અને ગુજરાતના યુવા ક્રિકેટરોનું ઘરેલુ સીઝનમાં શાનદાર પ્રદર્શન",
    },
    summary: {
      en: "Consistent performances in Ranji Trophy and under-23 tournaments put western region youngsters firmly on the national selectors' radar.",
      gu: "રણજી ટ્રોફી અને અંડર-૨૩ ટુર્નામેન્ટમાં સાતત્યપૂર્ણ પ્રદર્શનથી પશ્ચિમ ઝોનના યુવા ખેલાડીઓએ રાષ્ટ્રીય પસંદગીકારોનું ધ્યાન ખેંચ્યું.",
    },
    teaserParagraphs: {
      en: [
        "Young batters and pacers from Saurashtra, Baroda, Gujarat, and Mumbai have delivered standout performances this season.",
        "Coaches credit structured academy training and year-round match exposure for the surge in young talent.",
      ],
      gu: [
        "સૌરાષ્ટ્ર, વડોદરા, ગુજરાત અને મુંબઈના યુવા બેટ્સમેનો અને બોલરોએ આ સીઝનમાં નોંધપાત્ર દેખાવ કર્યો છે.",
        "કોચના જણાવ્યા મુજબ આધુનિક એકેડેમી તાલીમ અને સતત મેચ અનુભવથી નવી પ્રતિભાઓ ખીલી રહી છે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80",
    imageCaption: {
      en: "Domestic cricket action featuring emerging players from Mumbai and Gujarat.",
      gu: "મુંબઈ અને ગુજરાતના ઉભરતા ક્રિકેટરોની ઘરેલુ મેચની ઝલક.",
    },
    author: { en: "Janmabhoomi Pravasi Sports Desk", gu: "જન્મભૂમિ પ્રવાસી રમતગમત ડેસ્ક" },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: "2026-11-22T07:30:00+05:30",
    readTimeMinutes: 3,
    isBreaking: false,
    isLeadStory: false,
    epaperPageNumber: 9,
    epaperEdition: { en: "Janmabhoomi Pravasi Sunday Edition", gu: "જન્મભૂમિ પ્રવાસી રવિવારીય આવૃત્તિ" },
    isDemonstrationData: true,
  },
  {
    id: "art-pravasi-madhuvan-01",
    publicationId: "pub-pravasi",
    slug: "madhuvan-sunday-literary-essays-and-family-reflections",
    category: "madhuvan",
    categoryLabel: { en: "Madhuvan", gu: "મધુવન" },
    title: {
      en: "Madhuvan Special: Mindful Living, Gujarati Literature & Timeless Family Stories",
      gu: "મધુવન વિશેષ: સહજ જીવનશૈલી, ગુજરાતી સાહિત્ય અને હૃદયસ્પર્શી પારિવારિક કથાઓ",
    },
    summary: {
      en: "This Sunday's Madhuvan supplement brings together celebrated columnists on wellness, literature, travelogues, and cultural heritage.",
      gu: "આ રવિવારની મધુવન પૂર્તિમાં જાણીતા લેખકોની કલમે આરોગ્ય, સાહિત્ય, પ્રવાસવર્ણન અને સંસ્કાર ઘડતરના પ્રેરણાદાયી લેખો.",
    },
    teaserParagraphs: {
      en: [
        "Madhuvan has remained the cherished Sunday companion for Gujarati households across India and the global diaspora.",
        "This week's edition features evocative short fiction, Ayurvedic seasonal guidance, and classic poetry.",
      ],
      gu: [
        "મધુવન દાયકાઓથી ભારત અને વિદેશમાં વસતા ગુજરાતી પરિવારોની પ્રિય રવિવારીય પૂર્તિ રહી છે.",
        "આ સપ્તાહના અંકમાં સંવેદનશીલ ટૂંકી વાર્તાઓ, ઋતુ મુજબ આયુર્વેદિક માર્ગદર્શન અને સુંદર કાવ્ય રચનાઓ સામેલ છે.",
      ],
    },
    imageUrl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=900&q=80",
    imageCaption: {
      en: "Madhuvan Sunday magazine supplement — literature, wellness, and culture.",
      gu: "મધુવન રવિવારીય પૂર્તિ — સાહિત્ય, આરોગ્ય અને સંસ્કૃતિનો સંગમ.",
    },
    author: { en: "Madhuvan Editorial Desk", gu: "મધુવન સંપાદકીય ડેસ્ક" },
    location: { en: "Mumbai", gu: "મુંબઈ" },
    publishedAt: "2026-11-22T06:30:00+05:30",
    readTimeMinutes: 5,
    isBreaking: false,
    isLeadStory: false,
    epaperPageNumber: 1,
    epaperEdition: { en: "Madhuvan Sunday Supplement", gu: "મધુવન રવિવારીય પૂર્તિ" },
    isDemonstrationData: true,
  },
];

export const MOCK_EDITORIALS: EditorialArticle[] = [
  {
    id: "ed-pravasi-01",
    publicationId: "pub-pravasi",
    slug: "editorial-cultural-introspection-and-community-values",
    tag: "અગ્રલેખ",
    title: {
      en: "Editorial: Society's Need for Introspection, Cultural Grounding, and Mutual Respect",
      gu: "અગ્રલેખ: શાંતિમાં સમાજનું આત્મનિરીક્ષણ અને મૂલ્યનિષ્ઠ સાંસ્કૃતિક જાગૃતિ",
    },
    excerpt: {
      en: "Why weekly pauses for thoughtful contemplation strengthen our democratic spirit and family bonds.",
      gu: "અઠવાડિયાની દોડધામ વચ્ચે રવિવારની શાંતિમાં પરિવાર અને સમાજના કલ્યાણ માટે ચિંતનની અનિવાર્યતા.",
    },
    summary: {
      en: "The Janmabhoomi Pravasi editorial highlights the moral duty of balanced journalism in encouraging social harmony, mutual tolerance, and civic virtue.",
      gu: "સૌરાષ્ટ્ર ટ્રસ્ટના સ્થાપક આદર્શો મુજબ પત્રકારિતા માત્ર માહિતીનું વિતરણ નથી પરંતુ સમાજની નૈતિક ચેતનાને જાગૃત રાખવાનો પવિત્ર સંકલ્પ છે.",
    },
    teaserParagraphs: {
      en: [
        "In a fast-paced world dominated by sensory overload, The weekend offers a precious sanctuary for contemplation. For over eight decades, Janmabhoomi Pravasi has served not merely as a chronicler of news, but as a weekly companion in moral reflection.",
        "When families gather around the weekly broadsheet, conversation shifts from hurried commercialism to timeless virtues: compassion, cultural depth, and civic responsibility.",
      ],
      gu: [
        "દોડધામ અને ઘોંઘાટથી ભરેલી દિનચર્યા વચ્ચે રવિવાર એ આત્મનિરીક્ષણ અને શાંત ચિંતન માટેનો અમૂલ્ય અવસર છે. છેલ્લાં ૮૭ વર્ષથી જન્મભૂમિ પ્રવાસી માત્ર સમાચાર આપતું અખબાર નથી રહ્યું, પરંતુ દરેક ગુજરાતી પરિવારનું બૌદ્ધિક અને સાંસ્કૃતિક સ્વજન બની રહ્યું છે.",
        "જ્યારે પરિવારના સભ્યો રવિવારે સાથે બેસીને અખબારના પાનાં ઉથલાવે છે ત્યારે ચર્ચા માત્ર નફા-નુકસાનની નહીં, પરંતુ સ્નેહ, સદાચાર અને સમાજ કલ્યાણના પવિત્ર આદર્શોની થાય છે.",
      ],
    },
    author: { en: "Chief Editor, Pravasi", gu: "મુખ્ય સંપાદક, પ્રવાસી" },
    authorRole: { en: "Editor-in-Chief, Saurashtra Trust", gu: "મુખ્ય તંત્રી, સૌરાષ્ટ્ર ટ્રસ્ટ" },
    publishedDate: "2026-11-15",
    publishedAt: "2026-11-15T05:30:00+05:30",
    isTodaysEditorial: true,
    epaperPageNumber: 4,
    isDemonstrationData: true,
  },
  {
    id: "ed-pravasi-02",
    publicationId: "pub-pravasi",
    slug: "preserving-the-mother-tongue-in-a-digital-age",
    tag: "અગ્રલેખ",
    title: {
      en: "Preserving the Mother Tongue in an AI-Driven Digital Age: A Cultural Imperative",
      gu: "અગ્રલેખ: આર્ટિફિશિયલ ઇન્ટેલિજન્સના યુગમાં માતૃભાષાનું ગૌરવ અને આપણી જવાબદારી",
    },
    excerpt: {
      en: "Language is not merely a tool for commercial utility; it is the repository of a civilization's memory.",
      gu: "ભાષા એ માત્ર વ્યવહારનું સાધન નથી, પણ સંસ્કૃતિ અને સંસ્કારોનો અણમોલ વારસો છે.",
    },
    summary: {
      en: "Editorial analysis of how Gujarati families can nurture bilingual excellence without severing mother tongue fluency.",
      gu: "નવી પેઢીને વૈશ્વિક જ્ઞાન સાથે માતૃભાષામાં વાંચન અને લેખન માટે પ્રેરિત કરવાનો સમયસરનો અનુરોધ.",
    },
    teaserParagraphs: {
      en: [
        "As machine translation and digital platforms expand, true linguistic richness is nurtured within the living hearth of the family.",
        "Pravasi has stood as the guardian of pure, evocative Gujarati expression for eighty-seven years.",
      ],
      gu: [
        "ઘરમાં માતૃભાષા બોલવી અને તેના સાહિત્યનું વાંચન કરવું એ સંતાનોના બૌદ્ધિક વિકાસનો પાયો છે.",
        "જન્મભૂમિ પ્રવાસી હંમેશાં શુદ્ધ અને પ્રભાવશાળી ગુજરાતી ભાષાના પ્રસાર માટે સમર્પિત રહ્યું છે.",
      ],
    },
    author: { en: "Pravasi Editorial Desk", gu: "પ્રવાસી સંપાદકીય ડેસ્ક" },
    authorRole: { en: "Editorial Board", gu: "સંપાદકીય મંડળ" },
    publishedDate: "2026-11-08",
    publishedAt: "2026-11-08T05:30:00+05:30",
    isTodaysEditorial: false,
    epaperPageNumber: 4,
    isDemonstrationData: true,
  },
];

export const MOCK_SPECIAL_EVENTS: {
  featuredCoverage: SpecialEventItem;
  events: SpecialEventItem[];
} = {
  featuredCoverage: {
    id: "event-pravasi-01",
    publicationId: "pub-pravasi",
    slug: "saurashtra-trust-annual-literary-conclave",
    type: "special-coverage",
    badge: { en: "Literary Assembly", gu: "સાહિત્યિક સભા" },
    title: {
      en: "Saurashtra Trust Annual Gujarati Literary Conclave and Pravasi Sahitya Puraskar",
      gu: "સૌરાષ્ટ્ર ટ્રસ્ટ વાર્ષિક સાહિત્યિક પરિસંવાદ અને પ્રવાસી સાહિત્ય સન્માન સમારોહ",
    },
    description: {
      en: "Celebrating 87 years of Janmabhoomi Pravasi: Eminent poets, dramatists, and scholars gather at Janmabhoomi Bhavan for three days of cultural dialogue.",
      gu: "જન્મભૂમિ પ્રવાસીની ૮૭ વર્ષની ગૌરવપૂર્ણ યાત્રા નિમિત્તે ત્રણ દિવસીય સાહિત્ય સંગોષ્ઠિ, કાવ્યપઠન અને શ્રેષ્ઠ સર્જકોનું જાહેર સન્માન.",
    },
    dateLabel: { en: "22 November 2026", gu: "૨૨ નવેમ્બર ૨૦૨૬" },
    location: { en: "Janmabhoomi Bhavan, Fort, Mumbai", gu: "જન્મભૂમિ ભવન, ફોર્ટ, મુંબઈ" },
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
    ctaLabel: { en: "Explore Full Conclave Agenda", gu: "સંપૂર્ણ કાર્યક્રમ વિગત જુઓ" },
    isDemonstrationData: true,
  },
  events: [
    {
      id: "event-pravasi-02",
      publicationId: "pub-pravasi",
      slug: "family-health-and-lifestyle-symposium",
      type: "event",
      badge: { en: "Family Health", gu: "પારિવારિક સ્વાસ્થ્ય" },
      title: {
        en: "Family Wellness & Holistic Health Seminar",
        gu: "પારિવારિક સ્વાસ્થ્ય અને દીર્ઘાયુષ પરિસંવાદ",
      },
      description: {
        en: "Leading Ayurvedic physicians and cardiologist experts share practical guidance for multi-generational well-being.",
        gu: "આયુર્વેદ, યોગ અને આધુનિક ચિકિત્સા પદ્ધતિના સમન્વય દ્વારા સમગ્ર પરિવારના નિરોગી જીવન માટેનું માર્ગદર્શન.",
      },
      dateLabel: { en: "29 November 2026", gu: "૨૯ નવેમ્બર ૨૦૨૬" },
      location: { en: "Y.B. Chavan Centre, Nariman Point, Mumbai", gu: "વાય.બી. ચવાણ કેન્દ્ર, નરીમન પોઇન્ટ, મુંબઈ" },
      imageUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80",
      ctaLabel: { en: "Register Free", gu: "નિઃશુલ્ક નોંધણી કરો" },
      isDemonstrationData: true,
    },
    {
      id: "event-pravasi-03",
      publicationId: "pub-pravasi",
      slug: "gujarati-youth-heritage-writers-workshop",
      type: "event",
      badge: { en: "Youth Workshop", gu: "યુવા સર્જક શિબિર" },
      title: {
        en: "New Generation Gujarati Creative Writers & Journalists Workshop",
        gu: "નવી પેઢીના યુવા સર્જકો અને પત્રકારો માટેની સાહિત્યિક શિબિર",
      },
      description: {
        en: "Mentorship sessions conducted by veteran editors of Saurashtra Trust on feature journalism and digital narrative craft.",
        gu: "સૌરાષ્ટ્ર ટ્રસ્ટના વરિષ્ઠ પત્રકારો દ્વારા યુવાનો માટે સર્જનાત્મક લેખન અને સંશોધનાત્મક પત્રકારિતાનું પ્રશિક્ષણ.",
      },
      dateLabel: { en: "6 December 2026", gu: "૬ ડિસેમ્બર ૨૦૨૬" },
      location: { en: "Janmabhoomi Hall, Fort, Mumbai", gu: "જન્મભૂમિ સભાગૃહ, ફોર્ટ, મુંબઈ" },
      imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
      ctaLabel: { en: "View Guidelines", gu: "માર્ગદર્શિકા જુઓ" },
      isDemonstrationData: true,
    },
  ],
};

export const MOCK_PANCHANG: PanchangData = {
  editionCity: { en: "Mumbai", gu: "મુંબઈ" },
  noticeLabel: { en: "Pravasi Authentic Hindu Almanac", gu: "જન્મભૂમિ પ્રવાસી સત્તાવાર પંચાંગ" },
  displayDate: { en: "15 November 2026", gu: "૧૫ નવેમ્બર ૨૦૨૬" },
  vikramSamvat: { en: "Vikram Samvat 2083", gu: "વિક્રમ સંવત ૨૦૮૩" },
  tithi: { en: "Kartak Sud Chhath", gu: "કારતક સુદ છઠ્ઠ" },
  nakshatra: { en: "Shravana (ઉત્તરાષાઢા / શ્રવણ)", gu: "શ્રવણ નક્ષત્ર" },
  yoga: { en: "Vriddhi (વૃદ્ધિ)", gu: "વૃદ્ધિ યોગ" },
  karana: { en: "Kaulava (કૌલવ)", gu: "કૌલવ કરણ" },
  sunrise: "06:48 AM",
  sunset: "05:58 PM",
  rahuKaal: "04:34 PM - 05:58 PM",
  auspiciousNote: {
    en: "Auspicious weekly transit favorable for family gatherings, study, and literary endeavors.",
    gu: "સાપ્તાહિક શુભ મુહૂર્ત: સાહિત્યિક કાર્ય, પારિવારિક સમારોહ અને નૂતન સંકલ્પ માટે ઉત્તમ.",
  },
  choghadiya: {
    day: [
      { name: { en: "Udveg (ઉદ્વેગ - સૂર્ય)", gu: "ઉદ્વેગ" }, quality: "bad", timing: "06:48 - 08:12" },
      { name: { en: "Char (ચલ - શુક્ર)", gu: "ચલ" }, quality: "neutral", timing: "08:12 - 09:36" },
      { name: { en: "Labh (લાભ - બુધ)", gu: "લાભ" }, quality: "good", timing: "09:36 - 11:00" },
      { name: { en: "Amrit (અમૃત - ચંદ્ર)", gu: "અમૃત" }, quality: "good", timing: "11:00 - 12:24" },
      { name: { en: "Kaal (કાળ - શનિ)", gu: "કાળ" }, quality: "bad", timing: "12:24 - 13:48" },
      { name: { en: "Shubh (શુભ - ગુરુ)", gu: "શુભ" }, quality: "good", timing: "13:48 - 15:12" },
      { name: { en: "Rog (રોગ - મંગળ)", gu: "રોગ" }, quality: "bad", timing: "15:12 - 16:36" },
      { name: { en: "Udveg (ઉદ્વેગ - સૂર્ય)", gu: "ઉદ્વેગ" }, quality: "bad", timing: "16:36 - 18:00" },
    ],
    night: [
      { name: { en: "Shubh (શુભ)", gu: "શુભ" }, quality: "good", timing: "18:00 - 19:36" },
      { name: { en: "Amrit (અમૃત)", gu: "અમૃત" }, quality: "good", timing: "19:36 - 21:12" },
      { name: { en: "Char (ચલ)", gu: "ચલ" }, quality: "neutral", timing: "21:12 - 22:48" },
      { name: { en: "Rog (રોગ)", gu: "રોગ" }, quality: "bad", timing: "22:48 - 00:24" },
      { name: { en: "Kaal (કાળ)", gu: "કાળ" }, quality: "bad", timing: "00:24 - 02:00" },
      { name: { en: "Labh (લાભ)", gu: "લાભ" }, quality: "good", timing: "02:00 - 03:36" },
      { name: { en: "Udveg (ઉદ્વેગ)", gu: "ઉદ્વેગ" }, quality: "bad", timing: "03:36 - 05:12" },
      { name: { en: "Shubh (શુભ)", gu: "શુભ" }, quality: "good", timing: "05:12 - 06:48" },
    ],
  },
  isDemonstrationSample: true,
};

export const MOCK_PANCHANG_CITIES: Record<
  "mumbai" | "delhi" | "ahmedabad" | "surat" | "vadodara",
  PanchangData
> = {
  mumbai: MOCK_PANCHANG,
  delhi: {
    ...MOCK_PANCHANG,
    editionCity: { en: "Delhi", gu: "દિલ્હી" },
    sunrise: "06:48 AM",
    sunset: "05:26 PM",
    rahuKaal: "04:06 PM - 05:26 PM",
  },
  ahmedabad: {
    ...MOCK_PANCHANG,
    editionCity: { en: "Ahmedabad", gu: "અમદાવાદ" },
    sunrise: "06:52 AM",
    sunset: "05:54 PM",
    rahuKaal: "04:30 PM - 05:54 PM",
  },
  surat: {
    ...MOCK_PANCHANG,
    editionCity: { en: "Surat", gu: "સુરત" },
    sunrise: "06:51 AM",
    sunset: "05:56 PM",
    rahuKaal: "04:32 PM - 05:56 PM",
  },
  vadodara: {
    ...MOCK_PANCHANG,
    editionCity: { en: "Vadodra", gu: "વડોદરા" },
    sunrise: "06:50 AM",
    sunset: "05:53 PM",
    rahuKaal: "04:29 PM - 05:53 PM",
  },
};

export const MOCK_AD_SLOTS: Record<string, AdvertisementSlot> = {
  homepagePrimaryHorizontal: {
    id: "ad-pravasi-top",
    placementName: "Pravasi Masthead Horizontal Banner",
    dimensionsLabel: "728 × 90 Leaderboard (Responsive)",
    sponsorHeadline: {
      en: "Saurashtra Trust Cultural & Educational Foundation",
      gu: "સૌરાષ્ટ્ર ટ્રસ્ટ શૈક્ષણિક અને સાંસ્કૃતિક પ્રકાશન સેવા",
    },
    sponsorSubtext: {
      en: "Nurturing Gujarati language, authentic journalism, and public welfare since 1931.",
      gu: "૧૯૩૧થી મૂલ્યનિષ્ઠ પત્રકારિતા, સાહિત્ય પ્રસાર અને જાહેર સેવા માટે સમર્પિત ટ્રસ્ટ.",
    },
    ctaText: {
      en: "Read Trust Archives →",
      gu: "ટ્રસ્ટનો ઇતિહાસ જુઓ →",
    },
    ctaHref: "/about",
    isDemoSlot: true,
  },
};

export const MOCK_EPAPER_EDITIONS: EPaperEdition[] = [
  {
    id: "ep-pravasi-main",
    publicationId: "pub-pravasi",
    editionDate: "2026-11-15",
    editionName: {
      en: "Janmabhoomi Pravasi — Main Broadsheet Edition",
      gu: "જન્મભૂમિ પ્રવાસી — મુખ્ય અખબાર આવૃત્તિ",
    },
    language: "gu",
    thumbnail: "/assets/images/epaper-placeholder.jpg",
    pageCount: 12,
    pages: [
      {
        pageNumber: 1,
        label: { en: "Page 1 — Main Front Page", gu: "પાનું ૧ — મુખ્ય મુખપૃષ્ઠ" },
        previewDescription: { en: "Lead investigations, breaking national headlines, and global Gujarati dispatches.", gu: "મુખ્ય અહેવાલ, રાષ્ટ્રીય પ્રવાહો અને પ્રવાસી ગુજરાતી સમાચારો." }
      },
      {
        pageNumber: 2,
        label: { en: "Page 2 — Maharashtra & Mumbai Metro", gu: "પાનું ૨ — મુંબઈ મેટ્રો અને મહારાષ્ટ્ર" },
        previewDescription: { en: "Metropolitan infrastructure, municipal governance, civic initiatives, and community roundups.", gu: "મુંબઈ મહાનગરપાલિકા, નાગરિક સુવિધાઓ, પરિવહન અને સ્થાનિક ગતિવિધિઓ." }
      },
      {
        pageNumber: 3,
        label: { en: "Page 3 — Gujarat State & Saurashtra Region", gu: "પાનું ૩ — ગુજરાત રાજ્ય અને સૌરાષ્ટ્ર" },
        previewDescription: { en: "Regional administrative decisions, ports, agro-economy, and Saurashtra-Kutch reports.", gu: "સૌરાષ્ટ્ર, કચ્છ અને ઉત્તર-દક્ષિણ ગુજરાતના કૃષિ, ઉદ્યોગ અને વિકાસ સમાચારો." }
      },
      {
        pageNumber: 4,
        label: { en: "Page 4 — Madhuvan (Kundan Vyas) & Editorial", gu: "પાનું ૪ — મધુવન (કુંદન વ્યાસ) અને અગ્રલેખ" },
        previewDescription: { en: "Kundan Vyas's flagship column 'Madhuvan - Rajkiya Pravaho' & official editorial.", gu: "કુંદન વ્યાસ લિખિત પ્રખ્યાત કોલમ 'મધુવન - રાજકીય પ્રવાહો' અને સાપ્તાહિક અગ્રલેખ વિચારમંચ." }
      },
      {
        pageNumber: 5,
        label: { en: "Page 5 — National Policy & Parliament", gu: "પાનું ૫ — રાષ્ટ્રીય રાજકારણ અને સંસદ" },
        previewDescription: { en: "Union ministries, judicial proceedings, parliamentary committees, and federal updates.", gu: "કેન્દ્રીય મંત્રીમંડળના નિર્ણયો, સર્વોચ્ચ અદાલત અને રાષ્ટ્રીય નીતિઓનું વિશ્લેષણ." }
      },
      {
        pageNumber: 6,
        label: { en: "Page 6 — Global Affairs & Diaspora", gu: "પાનું ૬ — વિશ્વ પ્રવાસી અને આંતરરાષ્ટ્રીય" },
        previewDescription: { en: "Diaspora events in London, New York, East Africa, Gulf, and geopolitical trends.", gu: "યુકે, અમેરિકા, આફ્રિકા અને ગલ્ફમાં વસતા ગુજરાતી પરિવારો અને વૈશ્વિક સમાચાર." }
      },
      {
        pageNumber: 7,
        label: { en: "Page 7 — Commerce, Markets & Industry", gu: "પાનું ૭ — વ્યાપાર, ઉદ્યોગ અને બજાર" },
        previewDescription: { en: "BSE/NSE stock movements, bullion, textiles, diamond trade, and MSME outlook.", gu: "શેરબજાર, સોના-ચાંદી, કાપડ-હીરા બજાર અને નાના-મધ્યમ ઉદ્યોગોની સમીક્ષા." }
      },
      {
        pageNumber: 8,
        label: { en: "Page 8 — Sports Arena & Cricket", gu: "પાનું ૮ — રમતગમત અને ક્રિકેટ વિશ્વ" },
        previewDescription: { en: "National athletics, Ranji Trophy, international cricket tests, and Olympic updates.", gu: "ટેસ્ટ ક્રિકેટ, રણજી ટ્રોફી, રાષ્ટ્રીય રમતો અને ઉભરતા રમતવીરોની સફળતા." }
      },
      {
        pageNumber: 9,
        label: { en: "Page 9 — Entertainment, Stage & Cinema", gu: "પાનું ૯ — રંગભૂમિ, નાટક અને સિનેમા" },
        previewDescription: { en: "Gujarati commercial theater, classic natak retrospectives, and cultural cinema.", gu: "મુંબઈ ગુજરાતી રંગભૂમિના નાટકો, કલાકારોની મુલાકાત અને મનોરંજન સમીક્ષા." }
      },
      {
        pageNumber: 10,
        label: { en: "Page 10 — Panchang & Astrological Almanac", gu: "પાનું ૧૦ — ખગોળ સિદ્ધ પંચાંગ અને રાશિ ભવિષ્ય" },
        previewDescription: { en: "Official weekly panchang, tithi, nakshatra, auspicious muhurats, and horoscope.", gu: "સાપ્તાહિક પંચાંગ, ચોઘડિયાં, વ્રત-તહેવારોની તિથિ અને રાશિ ભવિષ્ય દર્શન." }
      },
      {
        pageNumber: 11,
        label: { en: "Page 11 — Obituaries & Besanu Notices", gu: "પાનું ૧૧ — મરણ નોંધ, શ્રદ્ધાંજલિ અને બેસણું" },
        previewDescription: { en: "Community obituary notices, besanu announcements, and memorial commemorations.", gu: "સમસ્ત ગુજરાતી સમાજની અધિકૃત મરણ નોંધ, શોકસભા અને સ્મૃતિ વંદના." }
      },
      {
        pageNumber: 12,
        label: { en: "Page 12 — Features & Classifieds", gu: "પાનું ૧૨ — વિશેષ પૂર્તિ અને વર્ગીકૃત જાહેરાતો" },
        previewDescription: { en: "Photo feature, public notices, matrimonial, real estate, and classifieds.", gu: "સચિત્ર ફીચર, સરકારી જાહેર નોટિસ અને વર્ગીકૃત વિજ્ઞાપનો." }
      }
    ],
    status: "available",
    isDemonstrationEdition: true,
  },
  {
    id: "ep-pravasi-purti",
    publicationId: "pub-pravasi",
    editionDate: "2026-11-15",
    editionName: {
      en: "Janmabhoomi Pravasi — Madhuvan Purti (Color Supplement)",
      gu: "જન્મભૂમિ પ્રવાસી — મધુવન વિશેષ પૂર્તિ",
    },
    language: "gu",
    thumbnail: "/assets/images/epaper-placeholder.jpg",
    pageCount: 8,
    pages: [
      {
        pageNumber: 1,
        label: { en: "Purti Page 1 — Cover Story (મુખપૃષ્ઠ)", gu: "પૂર્તિ પાનું ૧ — કવર સ્ટોરી અને જીવનદર્શન" },
        previewDescription: { en: "Madhuvan special thematic investigation on social transitions and cultural identity.", gu: "સામાજિક પરિવર્તન અને સાંસ્કૃતિક ચેતના પર આધારિત મુખપૃષ્ઠ લેખ." }
      },
      {
        pageNumber: 2,
        label: { en: "Purti Page 2 — Sahitya Darshan (સાહિત્ય દર્શન)", gu: "પૂર્તિ પાનું ૨ — સાહિત્ય દર્શન અને વિવેચન" },
        previewDescription: { en: "Literary critique, short story excerpts, essays, and classic Gujarati retrospectives.", gu: "ગુજરાતી ગદ્ય-પદ્ય, લઘુકથા, સંસ્મરણો અને સાહિત્યિક પ્રતિભાઓનું મૂલ્યાંકન." }
      },
      {
        pageNumber: 3,
        label: { en: "Purti Page 3 — Kavya Gosthi & Gazal (કાવ્ય ગોષ્ઠિ)", gu: "પૂર્તિ પાનું ૩ — કાવ્ય ગોષ્ઠિ, ગઝલ અને છંદ" },
        previewDescription: { en: "Contemporary Gujarati poetry, gazals, lyrical verses, and poet discussions.", gu: "અર્વાચીન કવિતાઓ, ગઝલ સંગ્રહ, છંદ રચનાઓ અને જાણીતા કવિઓની કલમે." }
      },
      {
        pageNumber: 4,
        label: { en: "Purti Page 4 — Science, Tech & Exploration", gu: "પાનું ૪ — વિજ્ઞાન, સંશોધન અને જ્ઞાન-વિજ્ઞાન" },
        previewDescription: { en: "Scientific discoveries, astronomy, environment, digital innovations, and space.", gu: "અવકાશ સંશોધન, વિજ્ઞાનની અજાયબીઓ, પર્યાવરણ અને ટેકનોલોજીની નવી ક્ષિતિજો." }
      },
      {
        pageNumber: 5,
        label: { en: "Purti Page 5 — Book Reviews & Library", gu: "પૂર્તિ પાનું ૫ — ગ્રંથ સમીક્ષા અને પુસ્તક પરબ" },
        previewDescription: { en: "Critical reviews of newly published Gujarati and translated world classics.", gu: "નવા પ્રકાશિત પુસ્તકોનો પરિચય, ગ્રંથાલય પ્રવૃત્તિ અને વિચારપ્રેરક વાચન." }
      },
      {
        pageNumber: 6,
        label: { en: "Purti Page 6 — Family, Parenting & Life Values", gu: "પૂર્તિ પાનું ૬ — સંસ્કાર સરવાણી અને પારિવારિક જીવન" },
        previewDescription: { en: "Parenting psychology, youth aspirations, elder care, and domestic harmony.", gu: "સંતાન ઉછેર, વડીલ વંદના, સંબંધોની મીઠાશ અને મૂલ્યનિષ્ઠ પારિવારિક સંવાદ." }
      },
      {
        pageNumber: 7,
        label: { en: "Purti Page 7 — Health, Wellness & Ayurveda", gu: "પૂર્તિ પાનું ૭ — આરોગ્ય સંપદા અને જીવનશૈલી" },
        previewDescription: { en: "Preventive medicine, traditional Ayurveda tips, mental tranquility, and yoga.", gu: "આયુર્વેદિક ઉપચાર, માનસિક શાંતિ, યોગાસન અને સ્વાસ્થ્યપ્રદ આહાર શૈલી." }
      },
      {
        pageNumber: 8,
        label: { en: "Purti Page 8 — Bal-Kishor Manch (બાળ-કિશોર મંચ)", gu: "પૂર્તિ પાનું ૮ — બાળ-કિશોર મંચ અને પ્રેરક પ્રસંગો" },
        previewDescription: { en: "Children's illustrated tales, brain teasers, student puzzles, and moral stories.", gu: "બાળવાર્તા, ઉખાણાં, કિશોરો માટે પ્રેરણાદાયી જીવન પ્રસંગો અને કોયડા મંચ." }
      }
    ],
    status: "available",
    isDemonstrationEdition: true,
  }
];

export const SUBSCRIBER_TARIFF_INFO = {
  planName: {
    en: "Janmabhoomi + Pravasi Annual Digital Subscription",
    gu: "જન્મભૂમિ (દૈનિક) + જન્મભૂમિ પ્રવાસી વાર્ષિક ડિજિટલ લવાજમ",
  },
  price: "₹500",
  duration: { en: "1 Year (Full Access)", gu: "૧ વર્ષ (અમર્યાદિત વાચન)" },
  helpline: "+91 88288 00282",
  whatsappNumber: "918828800282",
  headOffice: {
    en: "Janmabhoomi Bhavan, Janmabhoomi Marg, Fort, Mumbai - 400 001",
    gu: "જન્મભૂમિ ભવન, જન્મભૂમિ માર્ગ, ફોર્ટ, મુંબઈ - ૪૦૦ ૦૦૧",
  },
  comboPlan: {
    name: {
      en: "Saurashtra Trust All-Newspaper Combo (5 Publications)",
      gu: "સૌરાષ્ટ્ર ટ્રસ્ટ ઓલ-અખબાર કોમ્બો (૫ પ્રકાશનો)",
    },
    price: "₹1,600 / year",
  },
};
