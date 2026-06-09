import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dinho Hidráulica | Instalações e Reparos em Sorocaba",
  description:
    "Dinho Hidráulica em Sorocaba: serviços hidráulicos em geral, instalações, manutenção, reparo de vazamentos, torneiras, registros e tubulações. WhatsApp (15) 99663-9569.",
  keywords: [
    "Dinho Hidráulica",
    "encanador em Sorocaba",
    "serviços hidráulicos",
    "instalação hidráulica",
    "reparo de vazamentos",
    "manutenção hidráulica",
    "troca de torneira",
    "troca de registro",
    "instalação de vaso sanitário",
    "desentupimento em Sorocaba",
    "Votorantim",
    "Araçoiaba da Serra",
  ],
  openGraph: {
    title: "Dinho Hidráulica | Soluções profissionais em Sorocaba",
    description:
      "Serviços hidráulicos em geral, instalações, manutenção e reparos para residências, comércios, condomínios e empresas.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
