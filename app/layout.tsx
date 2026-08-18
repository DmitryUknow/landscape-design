import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codex для ландшафтного дизайна",
  description: "Практический гид: сценарии применения, скиллы, субагенты и первый рабочий процесс.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
