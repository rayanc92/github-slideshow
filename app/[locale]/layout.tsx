import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import BottomNav from "@/components/BottomNav";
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
      <Header locale={loc} />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <Footer locale={loc} />
      <Chatbot />
      <BottomNav locale={loc} />
      <Toast />
    </div>
  );
}
