import StoreHydration from "@/components/StoreHydration";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import BottomNav from "@/components/BottomNav";
import CartDrawer from "@/components/CartDrawer";
import Toast from "@/components/Toast";
import type { Locale } from "@/lib/i18n";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "ar" }, { locale: "en" }];
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = (["fr", "ar", "en"].includes(locale) ? locale : "fr") as Locale;
  const dir = loc === "ar" ? "rtl" : "ltr";
  return (
    <div dir={dir} lang={loc} className="min-h-screen flex flex-col">
      <StoreHydration /><Header locale={loc} /><div className="bg-[#EAE3D8] dark:bg-night2 text-center px-4 py-2 text-[10px] tracking-wide">Version de présentation · Photos d’ambiance · Prix et disponibilités à confirmer · Aucun paiement réel</div>
      <main id="main-content" className="flex-1 pb-20 md:pb-0">{children}</main>
      <Footer locale={loc} />
      <Chatbot />
      <BottomNav locale={loc} />
      <Toast /><CartDrawer locale={loc} />
    </div>
  );
}
