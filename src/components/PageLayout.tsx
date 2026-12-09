import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type PageLayoutProps = {
  children: ReactNode;
};

const PageLayout = ({ children }: PageLayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="relative z-40 bg-[#e5e1d7] px-4 py-4 md:px-6">
        <div className="mx-auto max-w-7xl rounded-[28px] border border-white/55 bg-white/38 p-5 md:p-8">
          <Header />
        </div>
      </div>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
};

export default PageLayout;
