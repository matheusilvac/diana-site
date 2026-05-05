import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DIANA - Agendamento Inteligente para Barbearias e Salões de Beleza",
  description: "A DIANA responde, agenda e organiza tudo pra você — automaticamente. Tenha sua agenda cheia sem precisar ficar respondendo mensagem o dia inteiro.",
  keywords: ["agendamento", "barbearia", "salão de beleza", "IA", "WhatsApp", "gestão de negócios"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
