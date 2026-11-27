import { NextRequest, NextResponse } from "next/server";

const PUB_META: Record<
  string,
  {
    nameGu: string;
    nameEn: string;
    taglineGu: string;
    city: string;
    accent: string;
    pages: Array<{ labelGu: string; labelEn: string; leadGu: string; subGu: string; col2Gu: string }>;
  }
> = {
  "pub-janmabhoomi": {
    nameGu: "જન્મભૂમિ",
    nameEn: "JANMABHOOMI DAILY",
    taglineGu: "સમાચાર • વિશ્વાસ • નિષ્પક્ષતા • મુંબઈ આવૃત્તિ",
    city: "Mumbai",
    accent: "#016BB7",
    pages: [
      {
        labelGu: "પાનું ૧ • મુખ્ય પ્રથમ પાનું",
        labelEn: "Page 1 • Front Page",
        leadGu: "સેન્સેક્સ ૮૫,૦૦૦ ને પાર: ભારતીય શેરબજારમાં ઐતિહાસિક તેજીનો નવો દોર",
        subGu: "મુંબઈ મેટ્રોના નવા રૂટનું લોકાર્પણ: લાખો મુસાફરોની મુસાફરી સરળ બનશે",
        col2Gu: "વેસ્ટર્ન કોસ્ટલ રોડ અને પોર્ટ કનેક્ટિવિટીથી મહારાષ્ટ્ર-ગુજરાત વ્યાપારને નવી ગતિ",
      },
      {
        labelGu: "પાનું ૨ • શહેર અને મરણ નોંધ",
        labelEn: "Page 2 • City & Obituaries",
        leadGu: "મુંબઈ મહાનગરપાલિકા દ્વારા પાણી પુરવઠા અને માર્ગ સુધારણા માટે નવું પેકેજ",
        subGu: "ઘાટકોપર, બોરીવલી અને મુલુંડમાં સમુદાય બેસણું અને શ્રદ્ધાંજલિ નોંધ",
        col2Gu: "પશ્ચિમ રેલવેમાં ૧૫ કોચની વધુ લોકલ ટ્રેનો દોડાવવાનો નિર્ણય",
      },
      {
        labelGu: "પાનું ૩ • મહારાષ્ટ્ર અને મુંબઈ",
        labelEn: "Page 3 • Mumbai Metropolitan",
        leadGu: "નવી મુંબઈ આંતરરાષ્ટ્રીય એરપોર્ટ પર પ્રથમ કોમર્શિયલ ટ્રાયલ સફળ",
        subGu: "મુંબઈના ગુજરાતી રંગભૂમિ કલાકારોનું વિશેષ સન્માન સમારોહ",
        col2Gu: "દક્ષિણ મુંબઈથી બાંદ્રા સુધી નવા દરિયાઈ પ્રમોનેડનું લોકાર્પણ",
      },
      {
        labelGu: "પાનું ૪ • ગુજરાત અને સૌરાષ્ટ્ર",
        labelEn: "Page 4 • Gujarat & Saurashtra",
        leadGu: "રાજકોટ, ભાવનગર અને કચ્છમાં ઔદ્યોગિક કોરિડોર માટે નવા મૂડીરોકાણ",
        subGu: "ગાંધીનગરમાં રાજ્ય કેબિનેટની બેઠકમાં ખેડૂતો અને MSME માટે રાહત જાહેરાત",
        col2Gu: "સુરત ડાયમંડ બુર્સ અને ટેક્સટાઇલ પાર્કમાં નિકાસ ઓર્ડરમાં વધારો",
      },
    ],
  },
  "pub-pravasi": {
    nameGu: "જન્મભૂમિ પ્રવાસી",
    nameEn: "JANMABHOOMI PRAVASI",
    taglineGu: "સાપ્તાહિક રવિવારીય અખબાર • મુંબઈ અને વૈશ્વિક ગુજરાતી સમાજ",
    city: "Mumbai",
    accent: "#016BB7",
    pages: [
      {
        labelGu: "પાનું ૧ • રવિવારીય મુખ્ય પાનું",
        labelEn: "Page 1 • Sunday Front Page",
        leadGu: "વિશ્વભરમાં વસતા ગુજરાતી ઉદ્યોગસાહસિકોનું વતનના વિકાસમાં ઐતિહાસિક યોગદાન",
        subGu: "રવિવાર વિશેષ: મુંબઈ-ગુજરાત સાંસ્કૃતિક સેતુ અને આધુનિક શિક્ષણના નવા આયામો",
        col2Gu: "લંડન, ન્યૂયોર્ક અને દુબઈમાં ગુજરાતી સાહિત્ય અને ભાષા સંવર્ધન પરિષદ",
      },
      {
        labelGu: "પાનું ૨ • વિચાર અને અગ્રલેખ",
        labelEn: "Page 2 • Editorial & Essays",
        leadGu: "આધુનિક ડિજિટલ યુગમાં વિશ્વસનીય પત્રકારત્વ અને સમાજનું દાયિત્વ",
        subGu: "વરિષ્ઠ કટારલેખકોના વિચારપ્રેરક લેખો અને વાચકોના પત્રો",
        col2Gu: "સૌરાષ્ટ્ર ટ્રસ્ટની ૯૩ વર્ષની ગૌરવશાળી પત્રકારત્વ યાત્રા",
      },
      {
        labelGu: "પાનું ૩ • મુંબઈ મહાનગર અને પ્રાદેશિક",
        labelEn: "Page 3 • Mumbai Metropolitan",
        leadGu: "મુંબઈ કોસ્ટલ રોડ અને અટલ સેતુ કનેક્ટિવિટીથી દક્ષિણ મુંબઈમાં ટ્રાફિક મુક્ત યાત્રા",
        subGu: "ઉપનગરોમાં ગુજરાતી સંસ્થાઓ દ્વારા શિયાળુ સાહિત્યિક અને આરોગ્ય શિબિરોનું આયોજન",
        col2Gu: "દક્ષિણ મુંબઈથી બોરીવલી સુધી મેટ્રો લાઇનના વિસ્તરણની સમીક્ષા",
      },
      {
        labelGu: "પાનું ૪ • ગુજરાત અને સૌરાષ્ટ્ર-કચ્છ",
        labelEn: "Page 4 • Gujarat & Saurashtra",
        leadGu: "ગાંધીનગરમાં સેમિકન્ડક્ટર અને ગ્રીન એનર્જી પાર્ક માટે વૈશ્વિક મૂડીરોકાણ કરાર",
        subGu: "રાજકોટ, ભાવનગર અને જામનગરમાં એન્જિનિયરિંગ ક્લસ્ટરની નિકાસમાં ૨૪% વધારો",
        col2Gu: "કચ્છમાં રણોત્સવ અને ધોળાવીરામાં દેશ-વિદેશના પ્રવાસીઓનો અભૂતપૂર્વ ધસારો",
      },
      {
        labelGu: "પાનું ૫ • રાષ્ટ્રીય અને સંસદ પ્રવાહો",
        labelEn: "Page 5 • National & Governance",
        leadGu: "સંસદમાં ડિજિટલ અર્થતંત્ર અને ખેડૂત કલ્યાણ સુધારણા બિલ પર વ્યાપક ચર્ચા",
        subGu: "રાષ્ટ્રીય રાજમાર્ગો અને વંદે ભારત એક્સપ્રેસ નેટવર્કનું દેશવ્યાપી વિસ્તરણ",
        col2Gu: "નવી દિલ્હીમાં જીએસટી કાઉન્સિલની બેઠકમાં આવશ્યક ચીજો પર કર રાહતની વિચારણા",
      },
      {
        labelGu: "પાનું ૬ • વ્યાપાર, ઉદ્યોગ અને બજાર",
        labelEn: "Page 6 • Business & Economy",
        leadGu: "સેન્સેક્સ અને નિફ્ટીમાં નવી ઐતિહાસિક સપાટી: એફઆઈઆઈ રોકાણમાં ભારે વૃદ્ધિ",
        subGu: "કાપડ, હીરા અને રસાયણ ઉદ્યોગમાં મુંબઈ-અમદાવાદ વેપાર કોરિડોરને નવો વેગ",
        col2Gu: "રિઝર્વ બેંક દ્વારા MSME નિકાસકારો માટે સસ્તી ધિરાણ યોજનાની જાહેરાત",
      },
      {
        labelGu: "પાનું ૭ • આંતરરાષ્ટ્રીય અને ગ્લોબલ ગુજરાતી",
        labelEn: "Page 7 • World & Global Gujarati",
        leadGu: "અમેરિકા અને બ્રિટનમાં વસતા પ્રવાસી ગુજરાતીઓ દ્વારા ટેકનોલોજી અને હેલ્થકેરમાં આગવી ઓળખ",
        subGu: "આફ્રિકા અને ખાડી દેશોમાં ગુજરાતી વેપારી પેઢીઓની શતાબ્દી ઉજવણી",
        col2Gu: "વૈશ્વિક બજારોમાં ભારતીય આઈટી અને ફાર્માસ્યુટિકલ પ્રોડક્ટ્સની ભારે માંગ",
      },
      {
        labelGu: "પાનું ૮ • સાહિત્ય, કલા અને રંગભૂમિ",
        labelEn: "Page 8 • Literature & Theatre",
        leadGu: "ગુજરાતી નાટ્ય મહોત્સવમાં નવા નાટકોને મુંબઈના પ્રેક્ષકોનો ઉત્સાહવર્ધક આવકાર",
        subGu: "સમકાલીન નવલકથા અને કાવ્ય સંગ્રહના વિમોચન પ્રસંગે અગ્રણી સાહિત્યકારોની ઉપસ્થિતિ",
        col2Gu: "મુંબઈ યુનિવર્સિટીમાં ગુજરાતી ભાષા ભવન દ્વારા રાષ્ટ્રીય પરિસંવાદ",
      },
      {
        labelGu: "પાનું ૯ • રમતગમત અને ખેલજગત",
        labelEn: "Page 9 • Sports & Athletics",
        leadGu: "વાનખેડે સ્ટેડિયમમાં ટેસ્ટ ક્રિકેટ શ્રેણી: ભારતીય ટીમે મેળવી નિર્ણાયક સરસાઈ",
        subGu: "રાષ્ટ્રીય રમતોત્સવમાં ગુજરાતના એથ્લેટ્સે એથ્લેટિક્સ અને સ્વિમિંગમાં જીત્યા ગોલ્ડ",
        col2Gu: "ચેસ ઓલિમ્પિયાડ અને બેડમિન્ટન ચેમ્પિયનશિપમાં ભારતીય ખેલાડીઓનું શાનદાર પ્રદર્શન",
      },
      {
        labelGu: "પાનું ૧૦ • પરિવાર, આરોગ્ય અને જીવનશૈલી",
        labelEn: "Page 10 • Family & Lifestyle",
        leadGu: "આધુનિક જીવનશૈલીમાં આયુર્વેદ, યોગ અને માનસિક શાંતિનું વધતું મહત્વ",
        subGu: "શિયાળુ ઋતુચર્યા: પોષક આહાર, પ્રાણાયામ અને આરોગ્યપ્રદ દૈનિક ટેવો",
        col2Gu: "ઘર અને બગીચા સજાવટમાં પર્યાવરણ-મૈત્રીપૂર્ણ ટકાઉ ડિઝાઇન્સની લોકપ્રિયતા",
      },
      {
        labelGu: "પાનું ૧૧ • વિજ્ઞાન, ટેકનોલોજી અને શિક્ષણ",
        labelEn: "Page 11 • Science & Education",
        leadGu: "ઇસરોનું આગામી ચંદ્ર અને શુક્ર મિશન: ભારતીય વૈજ્ઞાનિકોની અદ્યતન તૈયારીઓ",
        subGu: "શિક્ષણમાં આર્ટિફિશિયલ ઇન્ટેલિજન્સ અને ડિજિટલ ક્લાસરૂમ્સના ક્રાંતિકારી લાભો",
        col2Gu: "યુવા વિદ્યાર્થીઓ માટે નવી સ્કોલરશિપ અને આંતરરાષ્ટ્રીય સંશોધન તકો",
      },
      {
        labelGu: "પાનું ૧૨ • છેલ્લું પાનું • રવિવારીય વિશેષ",
        labelEn: "Page 12 • Back Page & Weekend Special",
        leadGu: "સૌરાષ્ટ્ર ટ્રસ્ટના વાચકો સાથે ૯ દાયકાથી અતૂટ સંબંધ: સત્ય અને નિષ્ઠાની પ્રતીતિ",
        subGu: "આગામી રવિવારના અંકમાં પ્રગટ થનાર વિશેષ શ્રેણી અને મધુવન પૂર્તિની આગોતરી ઝલક",
        col2Gu: "સંપાદકીય કાર્યાલય પત્રવ્યવહાર: જન્મભૂમિ ભવન, ફોર્ટ, મુંબઈ ૪૦૦ ૦૦૧",
      },
    ],
  },
  "pub-madhuvan": {
    nameGu: "મધુવન",
    nameEn: "MADHUVAN SUNDAY MAGAZINE",
    taglineGu: "રવિવારીય મધુવન પૂર્તિ • સાહિત્ય, વાર્તા, કાવ્ય, આરોગ્ય અને પરિવાર",
    city: "Mumbai",
    accent: "#B83232",
    pages: [
      {
        labelGu: "પાનું ૧ • મધુવન મુખ્ય કવર સ્ટોરી",
        labelEn: "Page 1 • Madhuvan Cover Story",
        leadGu: "મધુવન રવિવારીય વિશેષ: ગુજરાતી સાહિત્ય, સંસ્કૃતિ અને જીવનમૂલ્યોની ગૌરવયાત્રા",
        subGu: "વિશેષ કવર સ્ટોરી: આપણા સાંસ્કૃતિક વારસાની અણમોલ ધરોહર અને નવી પેઢી",
        col2Gu: "પ્રખ્યાત વાર્તાકારો અને ચિંતકોના વિશિષ્ટ લેખોનો રસથાળ",
      },
      {
        labelGu: "પાનું ૨ • વાર્તા અને નવલકથા હપ્તો",
        labelEn: "Page 2 • Short Fiction & Serials",
        leadGu: "રવિવારીય ટૂંકી વાર્તા: 'અંતરના અજવાળા' — એક હૃદયસ્પર્શી કૌટુંબિક કથા",
        subGu: "ધારાવાહિક નવલકથાનો રોમાંચક આગળનો હપ્તો વાચકો માટે પ્રસ્તુત",
        col2Gu: "વાચકો તરફથી આવેલી શ્રેષ્ઠ લઘુકથાઓ અને પ્રતિભાવો",
      },
      {
        labelGu: "પાનું ૩ • કાવ્ય મંચ અને ગઝલ સંગ્રહ",
        labelEn: "Page 3 • Poetry & Ghazals",
        leadGu: "ગુજરાતી ગઝલ અને અછાંદસ કવિતાનો મહેકતો બગીચો",
        subGu: "મુંબઈ અને ગુજરાતના યુવા કવિઓની મૌલિક અને સંવેદનશીલ રચનાઓ",
        col2Gu: "અમૃત ઘાયલ અને મરીઝના યાદગાર શેરોનું વિશેષ સ્મરણ",
      },
      {
        labelGu: "પાનું ૪ • આરોગ્ય, આયુર્વેદ અને યોગ",
        labelEn: "Page 4 • Health & Wellness",
        leadGu: "શિયાળામાં શરીરનું કાયાકલ્પ: દેશી ઔષધિઓ, પાક અને આયુર્વેદિક ઉપચાર",
        subGu: "રોજિંદા જીવનમાં તણાવમુક્તિ માટે સરળ આસનો અને પ્રાણાયામની રીત",
        col2Gu: "આહાર જ ઔષધ: ગુજરાતી પરંપરાગત વાનગીઓમાં છુપાયેલું સ્વાસ્થ્ય રહસ્ય",
      },
      {
        labelGu: "પાનું ૫ • નારી વિશ્વ અને ગૃહ સજાવટ",
        labelEn: "Page 5 • Women & Home Decor",
        leadGu: "ગૃહણીથી ગ્લોબલ બિઝનેસ વુમન: સફળ ગુજરાતી મહિલા ઉદ્યોગસાહસિકોની પ્રેરણાદાયી ગાથા",
        subGu: "તહેવારો અને ઋતુ અનુસાર ઘરને નવો ઓપ આપવા માટે કિફાયતી ડેકોર આઇડિયાઝ",
        col2Gu: "હેન્ડિક્રાફ્ટ અને પરંપરાગત બાંધણી-પટોળા કળાનું પુનરુત્થાન",
      },
      {
        labelGu: "પાનું ૬ • પ્રવાસ અને સંસ્કૃતિ દર્શન",
        labelEn: "Page 6 • Travel & Heritage",
        leadGu: "અદભુત ભારત: ગુજરાતના પ્રાચીન વાવ સ્થાપત્ય અને યુનેસ્કો હેરિટેજ સાઇટ્સ",
        subGu: "ગીરના જંગલોમાં સિંહ દર્શન અને સોમનાથ-દ્વારકા યાત્રાનો સચિત્ર પ્રવાસ વૃત્તાંત",
        col2Gu: "ઓછા બજેટમાં આયોજનબદ્ધ કુટુંબ પ્રવાસ માટે શ્રેષ્ઠ ગંતવ્યો",
      },
      {
        labelGu: "પાનું ૭ • કિશોર-બાલવાટિકા અને કોયડા",
        labelEn: "Page 7 • Kids & Puzzles",
        leadGu: "બાલવાટિકા: જ્ઞાન સાથે ગમ્મત, પંચતંત્રની વાર્તા અને વિજ્ઞાનના અવનવા પ્રયોગો",
        subGu: "મગજની કસરત: ગુજરાતી ક્રોસવર્ડ પઝલ, સુડોકુ અને શબ્દ શોધ કોયડો",
        col2Gu: "શાળાના બાળ કલાકારોના સુંદર ચિત્રો અને બાળગીતોની રજૂઆત",
      },
      {
        labelGu: "પાનું ૮ • હાસ્ય-વ્યંગ અને ચિંતન સુધા",
        labelEn: "Page 8 • Humour & Philosophy",
        leadGu: "હાસ્ય-વિનોદ: જ્યોતીન્દ્ર દવે શૈલીનો નિર્દોષ કટાક્ષ અને હળવી રમૂજો",
        subGu: "જીવન સંધ્યાએ આનંદ: સાર્થક જીવન જીવવાની કળા અને વડીલો માટે વિચારપ્રેરક માર્ગદર્શન",
        col2Gu: "મધુવન પુસ્તક સમીક્ષા અને આગામી અંકના વિશેષ આકર્ષણો",
      },
    ],
  },
};

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const pubId = searchParams.get("pub") || "pub-janmabhoomi";
  const pageNum = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const dateStr = searchParams.get("date") || "21 November 2026";

  const meta = PUB_META[pubId] || PUB_META["pub-janmabhoomi"];
  const pageContent = meta.pages[(pageNum - 1) % meta.pages.length];

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1420" viewBox="0 0 1000 1420">
  <rect width="1000" height="1420" fill="#FCFBF7"/>
  <rect x="24" y="24" width="952" height="1372" fill="none" stroke="#1F2937" stroke-width="2"/>

  <!-- Top Masthead Bar -->
  <rect x="36" y="36" width="928" height="34" fill="${meta.accent}"/>
  <text x="54" y="58" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="700">${escapeXml(meta.nameEn)} • ${escapeXml(meta.city.toUpperCase())} EDITION</text>
  <text x="946" y="58" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="700" text-anchor="end">${escapeXml(dateStr)} • PAGE ${pageNum}</text>

  <!-- Main Newspaper Title -->
  <text x="500" y="138" fill="${meta.accent}" font-family="sans-serif" font-size="60" font-weight="900" text-anchor="middle">${escapeXml(meta.nameGu)}</text>
  <text x="500" y="168" fill="#374151" font-family="sans-serif" font-size="16" font-weight="600" text-anchor="middle">${escapeXml(meta.taglineGu)}</text>

  <line x1="36" y1="186" x2="964" y2="186" stroke="#1F2937" stroke-width="3"/>
  <line x1="36" y1="192" x2="964" y2="192" stroke="#1F2937" stroke-width="1"/>

  <!-- Section Ribbon -->
  <rect x="36" y="206" width="320" height="28" rx="4" fill="#EBF4FB"/>
  <text x="48" y="225" fill="${meta.accent}" font-family="sans-serif" font-size="14" font-weight="800">${escapeXml(pageContent.labelGu)}</text>
  <text x="960" y="225" fill="#6B7280" font-family="sans-serif" font-size="13" font-weight="600" text-anchor="end">${escapeXml(pageContent.labelEn)}</text>

  <!-- Lead Story Block (Left 2 Columns) -->
  <rect x="36" y="250" width="600" height="440" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.5"/>
  <rect x="52" y="266" width="568" height="220" fill="#E5EEF6" rx="4"/>
  <text x="336" y="382" fill="${meta.accent}" font-family="sans-serif" font-size="22" font-weight="800" text-anchor="middle">${escapeXml(meta.nameGu)} • ${escapeXml(meta.nameEn)}</text>
  <text x="336" y="410" fill="#4B5563" font-family="sans-serif" font-size="14" text-anchor="middle">Official Digital Broadsheet Replica — Page ${pageNum}</text>

  <text x="52" y="522" fill="#111827" font-family="sans-serif" font-size="22" font-weight="800">${escapeXml(pageContent.leadGu.slice(0, 44))}</text>
  <text x="52" y="552" fill="#111827" font-family="sans-serif" font-size="22" font-weight="800">${escapeXml(pageContent.leadGu.slice(44))}</text>
  <line x1="52" y1="570" x2="620" y2="570" stroke="#E5E7EB" stroke-width="1.5"/>

  <text x="52" y="598" fill="#374151" font-family="sans-serif" font-size="15">${escapeXml(pageContent.subGu.slice(0, 62))}</text>
  <text x="52" y="622" fill="#374151" font-family="sans-serif" font-size="15">${escapeXml(pageContent.subGu.slice(62))}</text>
  <text x="52" y="654" fill="#6B7280" font-family="sans-serif" font-size="13">જન્મભૂમિ બ્યુરો • મુંબઈ / ગુજરાત • સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન</text>

  <!-- Right Column Story Block -->
  <rect x="652" y="250" width="312" height="440" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.5"/>
  <rect x="652" y="250" width="312" height="32" fill="#1F2937"/>
  <text x="668" y="271" fill="#FFFFFF" font-family="sans-serif" font-size="13" font-weight="700">મુખ્ય સંક્ષિપ્ત સમાચાર • HIGHLIGHTS</text>
  <text x="668" y="316" fill="#111827" font-family="sans-serif" font-size="16" font-weight="800">${escapeXml(pageContent.col2Gu.slice(0, 32))}</text>
  <text x="668" y="340" fill="#111827" font-family="sans-serif" font-size="16" font-weight="800">${escapeXml(pageContent.col2Gu.slice(32, 64))}</text>
  <text x="668" y="364" fill="#111827" font-family="sans-serif" font-size="16" font-weight="800">${escapeXml(pageContent.col2Gu.slice(64))}</text>
  <line x1="668" y1="386" x2="948" y2="386" stroke="#E5E7EB" stroke-width="1"/>
  <rect x="668" y="404" width="280" height="12" rx="2" fill="#E5E7EB"/>
  <rect x="668" y="426" width="260" height="12" rx="2" fill="#E5E7EB"/>
  <rect x="668" y="448" width="272" height="12" rx="2" fill="#E5E7EB"/>
  <rect x="668" y="470" width="240" height="12" rx="2" fill="#E5E7EB"/>
  <line x1="668" y1="504" x2="948" y2="504" stroke="#E5E7EB" stroke-width="1"/>
  <rect x="668" y="524" width="280" height="140" rx="6" fill="#F0F6FA" stroke="#C5DDF0"/>
  <text x="808" y="586" fill="${meta.accent}" font-family="sans-serif" font-size="16" font-weight="800" text-anchor="middle">સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન</text>
  <text x="808" y="612" fill="#4B5563" font-family="sans-serif" font-size="13" text-anchor="middle">Serving Readers Since 1934</text>

  <!-- Lower 3-Column Broadsheet Section -->
  <rect x="36" y="710" width="298" height="630" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.5"/>
  <rect x="351" y="710" width="298" height="630" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.5"/>
  <rect x="666" y="710" width="298" height="630" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.5"/>

  <text x="52" y="746" fill="${meta.accent}" font-family="sans-serif" font-size="15" font-weight="800">મુંબઈ અને મહારાષ્ટ્ર</text>
  <line x1="52" y1="758" x2="318" y2="758" stroke="${meta.accent}" stroke-width="2"/>
  <rect x="52" y="778" width="266" height="14" rx="2" fill="#D1D5DB"/>
  <rect x="52" y="804" width="250" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="52" y="824" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="52" y="844" width="230" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="52" y="880" width="266" height="160" rx="4" fill="#F3F4F6"/>
  <rect x="52" y="1060" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="52" y="1080" width="254" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="52" y="1100" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="52" y="1120" width="220" height="10" rx="2" fill="#E5E7EB"/>

  <text x="367" y="746" fill="${meta.accent}" font-family="sans-serif" font-size="15" font-weight="800">ગુજરાત અને રાષ્ટ્રીય</text>
  <line x1="367" y1="758" x2="633" y2="758" stroke="${meta.accent}" stroke-width="2"/>
  <rect x="367" y="778" width="266" height="14" rx="2" fill="#D1D5DB"/>
  <rect x="367" y="804" width="260" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="367" y="824" width="246" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="367" y="844" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="367" y="880" width="266" height="160" rx="4" fill="#F3F4F6"/>
  <rect x="367" y="1060" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="367" y="1080" width="244" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="367" y="1100" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="367" y="1120" width="210" height="10" rx="2" fill="#E5E7EB"/>

  <text x="682" y="746" fill="${meta.accent}" font-family="sans-serif" font-size="15" font-weight="800">વ્યાપાર, રમતગમત અને કલા</text>
  <line x1="682" y1="758" x2="948" y2="758" stroke="${meta.accent}" stroke-width="2"/>
  <rect x="682" y="778" width="266" height="14" rx="2" fill="#D1D5DB"/>
  <rect x="682" y="804" width="256" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="682" y="824" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="682" y="844" width="236" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="682" y="880" width="266" height="160" rx="4" fill="#F3F4F6"/>
  <rect x="682" y="1060" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="682" y="1080" width="258" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="682" y="1100" width="266" height="10" rx="2" fill="#E5E7EB"/>
  <rect x="682" y="1120" width="225" height="10" rx="2" fill="#E5E7EB"/>

  <!-- Footer Line -->
  <line x1="36" y1="1362" x2="964" y2="1362" stroke="#1F2937" stroke-width="1.5"/>
  <text x="500" y="1384" fill="#4B5563" font-family="sans-serif" font-size="12" font-weight="600" text-anchor="middle">© Saurashtra Trust • ${escapeXml(meta.nameEn)} • Page ${pageNum}</text>
</svg>`;

  return new NextResponse(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
