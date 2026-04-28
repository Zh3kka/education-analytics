import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Платформа анализа районов",
  description: "Количественная оценка районов Москвы для открытия нового корпуса"
};

type RootLayoutProps = {
  readonly children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps): React.ReactNode {
  return (
    <html lang="ru">
      <body>
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
