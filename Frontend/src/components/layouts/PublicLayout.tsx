import { ReactNode } from "react";
import { Navigation } from "../Navigation";
import { useLanguage } from "../../i18n/LanguageContext";

interface PublicLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  user?: any;
  onLogout?: () => void;
}

export function PublicLayout({
  children,
  currentPage,
  onNavigate,
  user,
  onLogout,
}: PublicLayoutProps) {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navigation
        currentPage={currentPage}
        onNavigate={onNavigate}
        user={user}
        onLogout={onLogout}
      />

      <main className="flex-1">{children}</main>

      <footer className="bg-slate-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="mb-4">{t("brand.fullName")}</h3>
              <p className="text-slate-400 text-lg leading-relaxed italic">
                {t("footer.quote")}
              </p>
            </div>

            <div className="md:text-start px-10">
              <h3 className="mb-4">{t("footer.contact")}</h3>
              <div className="text-sm text-slate-400 space-y-4">
                <p>{t("footer.contactHelp")}</p>
                <p>01211890115</p>
                <p>01222291476</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>{t("footer.rights")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
