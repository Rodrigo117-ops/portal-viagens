import type { Metadata } from "next";
import "./globals.css";
import { Layout } from "../components/Layout";

export const metadata: Metadata = {
  title: "Portal de Viagens",
  description: "Um pequeno portal de viagens desenvolvido em Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
