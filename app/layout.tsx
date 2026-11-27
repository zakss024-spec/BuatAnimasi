import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuatAnimasi — AI 3D Cartoon Studio",
  description: "Ubah ide dan prompt menjadi dunia animasi 3D bergaya blocky cartoon.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
