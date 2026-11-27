import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Award } from "lucide-react";
import { isValidLocale, SupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: SupportedLocale = isValidLocale(lang) ? lang : "gu";
  return {
    title: locale === "gu" ? "અમારા વિશે | જન્મભૂમિ પ્રવાસી" : "About Us | Janmabhoomi Pravasi",
    description:
      locale === "gu"
        ? "૧૯૩૯થી પ્રગટ થતું જન્મભૂમિ પ્રવાસી - સૌરાષ્ટ્ર ટ્રસ્ટનું પ્રતિષ્ઠિત રવિવારીય સાપ્તાહિક સમાચારપત્ર."
        : "A 87+ year legacy of Sunday journalism, literary depth, and family reading under Saurashtra Trust.",
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isGu = lang === "gu";
  const dict = getDictionary(isGu ? "gu" : "en");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Hero */}
      <div className="bg-white border border-brand-primary/20 p-6 sm:p-10 shadow-xs">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
          {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન • સ્થાપના ૧૯૩૯" : "SAURASHTRA TRUST PUBLICATION • ESTD. 1939"}
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-brand-dark mt-2 leading-tight">
          {isGu ? "જન્મભૂમિ પ્રવાસી" : "Janmabhoomi Pravasi"}
        </h1>
        <p className="mt-2 text-base sm:text-lg font-bold text-brand-primary">
          {isGu
            ? "રવિવારીય સાપ્તાહિક પારિવારિક સમાચારપત્ર — સંસ્કૃતિ, સાહિત્ય અને ચિંતનનો ત્રિવેણી સંગમ"
            : "Sunday Weekly Family Newspaper — A harmonious union of culture, literature, and civic reflection"}
        </p>
        <p className="mt-4 text-sm text-gray-700 leading-relaxed font-serif">
          {isGu
            ? "૧૯૩૯માં શરૂ થયેલું 'જન્મભૂમિ પ્રવાસી' ગુજરાતી પ્રકાશન જગતમાં એક અનન્ય સ્થાન ધરાવે છે. દૈનિક અખબારોની તાત્કાલિક ગતિવિધિઓથી આગળ વધીને, પ્રવાસી રવિવારની શાંત પળોમાં સમગ્ર પરિવાર માટે સાહિત્યિક ઊંડાણ, સામાજિક વિશ્લેષણ, પારિવારિક જીવનમૂલ્યો અને વૈશ્વિક ગુજરાતી ડાયસ્પોરાના પ્રવાહોને રજૂ કરે છે."
            : "Established in 1939, Janmabhoomi Pravasi occupies a distinguished position in Gujarati publishing. Transcending daily spot news, Pravasi offers families in-depth literary essays, social critiques, cultural features, and diasporic chronicles tailored for mindful Sunday reading."}
        </p>
      </div>

      {/* 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 p-6 shadow-xs">
          <BookOpen className="w-8 h-8 text-brand-primary mb-3" />
          <h3 className="font-serif font-bold text-lg text-brand-dark mb-2">
            {isGu ? "સાહિત્યિક વારસો" : "Literary Heritage"}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {isGu
              ? "ગુજરાતના શ્રેષ્ઠ કવિઓ, વાર્તાકારો અને વિચારકોની કલમે લખાયેલા લેખો, પુસ્તક પરિચય અને કલા સંસારની રજૂઆત."
              : "Celebrated essays, short stories, and book reviews contributed by eminent Gujarati literati over eight decades."}
          </p>
        </div>

        <div className="bg-white border border-gray-200 p-6 shadow-xs">
          <ShieldCheck className="w-8 h-8 text-brand-primary mb-3" />
          <h3 className="font-serif font-bold text-lg text-brand-dark mb-2">
            {isGu ? "પારિવારિક મૂલ્યો" : "Family Orientation"}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {isGu
              ? "સંયુક્ત કુટુંબ, નવી પેઢીનું ઘડતર, આરોગ્ય, પ્રવાસન અને જીવનશૈલીના માર્ગદર્શક સ્તંભો."
              : "Dedicated features addressing joint family dynamics, youth development, health, wellness, and generational harmony."}
          </p>
        </div>

        <div className="bg-white border border-gray-200 p-6 shadow-xs">
          <Award className="w-8 h-8 text-brand-primary mb-3" />
          <h3 className="font-serif font-bold text-lg text-brand-dark mb-2">
            {isGu ? "વિશ્વ પ્રવાસી સેતુ" : "Global Diaspora Bridge"}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {isGu
              ? "યુકે, યુએસએ, આફ્રિકા અને ગલ્ફમાં વસતા ગુજરાતીઓના સામાજિક-સાંસ્કૃતિક જીવન સાથે વતનની માટીનો અતૂટ સંબંધ."
              : "Connecting the global Gujarati diaspora across East Africa, the UK, North America, and the Gulf with their cultural homeland."}
          </p>
        </div>
      </div>

      {/* Trust Lineage — Official About Saurashtra Trust Document */}
      <div className="bg-amber-50/70 border border-amber-200 p-6 sm:p-8">
        <h3 className="font-serif font-bold text-xl text-brand-dark mb-3">
          {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ વિશે" : "About Saurashtra Trust"}
        </h3>
        <div className="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <p>
            {isGu
              ? "મહાન દેશભક્ત અને સ્વાતંત્ર્ય સેનાની શ્રી અમૃતલાલ શેઠે ૧૯૩૧માં 'સૌરાષ્ટ્ર ટ્રસ્ટ'ની સ્થાપના કરી હતી. તેમણે ૯ જૂન, ૧૯૩૪ના રોજ મુંબઈથી 'જનની જન્મભૂમિશ્ચ સ્વર્ગાદપિ ગરીયસી' (માતા અને માતૃભૂમિ સ્વર્ગ કરતાં પણ શ્રેષ્ઠ છે) - આ સૂત્ર સાથે ગુજરાતી દૈનિક 'જન્મભૂમિ'નું પ્રકાશન શરૂ કર્યું."
              : "Shri Amrutlal Sheth, a great patriot and freedom fighter established \"Saurashtra Trust\" in 1931 and on 9th June 1934, started publishing Gujarati Daily ‘Janmabhoomi’ from Mumbai, with a motto of ‘जननी जन्मभूमिश्च स्वर्गादपि गरीयसी’ (Mother and motherland are superior to Heaven.)"}
          </p>
          <p>
            {isGu
              ? "આ ટ્રસ્ટની સ્થાપનાનો મુખ્ય ઉદ્દેશ્ય સમાચારપત્રો અને સામયિકોનું પ્રકાશન કરવાનો, તેમજ સામાજિક સંસ્થાઓને તેમના કાર્યો અને પ્રયાસોમાં મદદરૂપ થવાનો હતો. આ ટ્રસ્ટ કોઈ પણ રાજકીય પક્ષ સાથે જોડાયેલું નથી કે તેની સાથે કોઈ રાજકીય સંબંધ ધરાવતું નથી."
              : "The main aim of establishing the Trust was to publish newspapers and magazines and also to be helpful to social institutions in their work and efforts. This trust is not politically affiliated or associated with any political party."}
          </p>
          <p>
            {isGu
              ? "સૌરાષ્ટ્ર ટ્રસ્ટનો આશય અને દ્રષ્ટિકોણ સાચા અર્થમાં રાષ્ટ્રવાદી રહેવાનો છે. ટ્રસ્ટ વિશ્વસનીય સમાચાર અને તટસ્થ વિશ્લેષણ પ્રદાન કરવા માટે પ્રતિબદ્ધ છે. 'જન્મભૂમિ' પ્રકાશન સમૂહ - જેમાં 'જન્મભૂમિ', 'જન્મભૂમિ પ્રવાસી' (સાપ્તાહિક), 'વ્યાપાર' (ગુજરાતી અને હિન્દી), 'ફૂલછાબ' (રાજકોટ), 'કચ્છમિત્ર' (ભુજ), 'કવિતા' (દ્વિ-માસિક) અને 'જન્મભૂમિ પંચાંગ' (વાર્ષિક)નો સમાવેશ થાય છે - તે આ સિદ્ધાંતનું પાલન કરે છે."
              : "The intention and vision of Saurashtra Trust is to be nationalist in real sense. Trust is committed to its trustworthy news and its neutral analysis. Janmabhoomi Group of publications viz. Janmabhoomi, Janmabhoomi Pravasi (Weekly), Vyapar (Gujarati and Hindi), Phulchhab (Rajkot), Kutchmitra (Bhuj), Kavita (Two monthly) and Janmabhoomi Panchang (Yearly) follows this principle."}
          </p>
        </div>
        <div className="mt-4 pt-4 border-t border-amber-300 flex items-center justify-between">
          <span className="text-xs font-semibold text-brand-primary">
            {isGu ? "જન્મભૂમિ ભવન, ફોર્ટ, મુંબઈ" : "Janmabhoomi Bhavan, Fort, Mumbai"}
          </span>
          <Link
            href={`/${isGu ? "gu" : "en"}/contact`}
            className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1"
          >
            <span>{isGu ? "સંપર્ક કરો" : "Contact Us"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
