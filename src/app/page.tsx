import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import boiasValvulasImage from "../../public/servicos/boias-valvulas.png";
import chuveirosDuchasImage from "../../public/servicos/chuveiros-duchas.png";
import desentupimentoImage from "../../public/servicos/desentupimento.png";
import heroImage from "../../public/hero/dinho-hidraulica-hero.png";
import instalacaoCaixaImage from "../../public/servicos/instalacao-caixa-dagua.png";
import piasCubasSifoesImage from "../../public/servicos/pias-cubas-sifoes.png";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";

const phoneNumber = "5515996639569";
const phoneDisplay = "(15) 99663-9569";
const address = "R. Saldanha da Gama, 30 - Centro, Sorocaba - SP, 18035-040";
const logoUrl = "https://i.ibb.co/cST8NQ3b/ddf7de36-c417-4b67-b92a-ca5d75984dc4.png";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=R.%20Saldanha%20da%20Gama%2C%2030%20-%20Centro%2C%20Sorocaba%20-%20SP%2C%2018035-040";

const mainServices = [
  {
    title: "Instalações hidráulicas",
    imageName: "dinho-instalacoes-hidraulicas.jpg",
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=85",
    alt: "Profissional realizando instalação hidráulica",
    desc: "Instalação de tubulações, pontos de água, torneiras, registros e conexões para obras, reformas e melhorias no imóvel.",
  },
  {
    title: "Reparo de vazamentos",
    imageName: "dinho-reparo-vazamentos.jpg",
    image: "https://i.ibb.co/8gg5dctd/desentupidora-dicas.jpg",
    alt: "Reparo profissional de vazamento em tubulação",
    desc: "Identificação e correção de vazamentos em pias, torneiras, registros, vasos sanitários, tubulações e outros pontos hidráulicos.",
  },
  {
    title: "Manutenção hidráulica",
    imageName: "dinho-manutencao-hidraulica.jpg",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=85",
    alt: "Manutenção em encanamento residencial",
    desc: "Manutenção preventiva e corretiva em redes hidráulicas para restabelecer o funcionamento e evitar danos maiores.",
  },
  {
    title: "Torneiras e registros",
    imageName: "dinho-torneiras-registros.jpg",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
    alt: "Instalação de torneira e acessórios hidráulicos",
    desc: "Instalação, troca e reparo de torneiras, registros, misturadores, sifões, válvulas e conexões com acabamento cuidadoso.",
  },
  {
    title: "Louças e sanitários",
    imageName: "dinho-loucas-sanitarios.jpg",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=85",
    alt: "Banheiro com louças e metais instalados",
    desc: "Instalação e substituição de vasos sanitários, cubas, pias, válvulas, duchas e demais acessórios hidráulicos.",
  },
  {
    title: "Desentupimento",
    imageName: "dinho-desentupimento.jpg",
    image: desentupimentoImage.src,
    alt: "Atendimento para desentupimento hidráulico",
    desc: "Desentupimento de pias, ralos, vasos sanitários e tubulações, com avaliação do problema e solução adequada.",
  },
];

const additionalServices = [
  {
    title: "Instalação de caixa d'água",
    imageName: "dinho-instalacao-caixa-dagua.jpg",
    image: instalacaoCaixaImage.src,
    alt: "Instalação e manutenção de caixa d'água",
    desc: "Instalação e adequação de caixa d'água, boia, registros e conexões para abastecimento seguro.",
  },
  {
    title: "Boias e válvulas",
    imageName: "dinho-boias-valvulas.jpg",
    image: boiasValvulasImage.src,
    alt: "Manutenção de boias e válvulas hidráulicas",
    desc: "Troca e regulagem de boias, válvulas de descarga e mecanismos para corrigir falhas e desperdícios.",
  },
  {
    title: "Pias, cubas e sifões",
    imageName: "dinho-pias-cubas-sifoes.jpg",
    image: piasCubasSifoesImage.src,
    alt: "Pia e torneira instaladas",
    desc: "Instalação e reparo de pias, cubas, sifões e conexões para eliminar vazamentos e mau cheiro.",
  },
  {
    title: "Chuveiros e duchas",
    imageName: "dinho-chuveiros-duchas.jpg",
    image: chuveirosDuchasImage.src,
    alt: "Chuveiro instalado em banheiro",
    desc: "Instalação e manutenção hidráulica de chuveiros, duchas, registros e pontos de alimentação de água.",
  },
];

const hydraulicServices = [
  "Caça e reparo de vazamentos",
  "Instalação de pontos de água",
  "Troca de torneiras e registros",
  "Reparo em vasos sanitários",
  "Manutenção de tubulações",
  "Instalação de louças e metais",
];

const regions = [
  "Sorocaba - SP",
  "Votorantim",
  "Araçoiaba da Serra",
  "Itu",
  "Salto de Pirapora",
  "Alumínio",
  "Mairinque",
  "São Roque",
  "Iperó",
  "Boituva",
  "Porto Feliz",
  "Outras cidades da região",
];

const profiles = ["Residencial", "Comercial", "Condomínios", "Empresas"];

const process = [
  {
    icon: Phone,
    title: "Contato",
    desc: "Chame pelo WhatsApp, informe o serviço e envie fotos ou vídeo do local.",
  },
  {
    icon: Wrench,
    title: "Avaliação",
    desc: "A equipe entende a necessidade, orienta o cliente e combina o atendimento.",
  },
  {
    icon: CheckCircle2,
    title: "Execução",
    desc: "O serviço é realizado com organização, clareza e cuidado no ambiente.",
  },
];

function getWaLink(message: string) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const defaultMessage = "Olá, vim pelo site da Dinho Hidráulica e preciso de atendimento.";

  return (
    <div className="min-h-screen bg-white font-body text-slate-950">
      <Header />

      <main>
        <section className="relative isolate overflow-hidden bg-slate-950 text-white">
          <div
            className="absolute inset-0 -z-20 bg-cover bg-[62%_center] md:bg-center"
            style={{ backgroundImage: `url('${heroImage.src}')` }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/20 md:hidden" />

          <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.08fr_0.72fr] md:px-8 lg:py-24">
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-blue-200">
                <span className="h-px w-9 bg-blue-300" />
                Encanador em Sorocaba e região
              </div>

              <h1 className="max-w-3xl text-[2.65rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.8rem]">
                Instalações e reparos hidráulicos bem executados
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                Atendimento para vazamentos, torneiras, registros, tubulações, louças sanitárias e novas instalações. Avaliação clara, serviço organizado e solução adequada para cada necessidade.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={getWaLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="h-[52px] w-full rounded-md bg-emerald-500 px-7 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:bg-emerald-600 sm:w-auto">
                    <Phone className="mr-2 h-5 w-5" />
                    Solicitar atendimento
                  </Button>
                </a>
                <a href="#servicos" className="w-full sm:w-auto">
                  <Button variant="outline" className="h-[52px] w-full rounded-md border-white/35 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-slate-950 sm:w-auto">
                    Conheça os serviços
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 border-t border-white/20 pt-6 text-sm text-slate-200 sm:grid-cols-3 sm:gap-6">
                {["Orçamento sem compromisso", "Residencial e comercial", "Sorocaba e região"].map((item) => (
                  <span key={item} className="flex items-center gap-2.5 py-1.5 sm:py-0">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="hidden border-t-4 border-accent bg-white p-7 text-slate-950 shadow-2xl md:block">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white ring-1 ring-slate-200">
                  <img src={logoUrl} alt="Logo Dinho Hidráulica" className="h-full w-full object-contain" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Dinho Hidráulica</p>
                  <h2 className="mt-1 text-xl font-bold">Fale com um profissional</h2>
                </div>
              </div>

              <p className="mb-6 text-sm leading-6 text-slate-600">
                Explique o que precisa e, se possível, envie fotos pelo WhatsApp para facilitar a avaliação inicial.
              </p>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                <a href={getWaLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-4 transition hover:text-emerald-700">
                  <Phone className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">WhatsApp</p>
                    <p className="font-bold">{phoneDisplay}</p>
                  </div>
                </a>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 py-4 transition hover:text-primary">
                  <MapPin className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Localização</p>
                    <p className="text-sm font-medium leading-6">{address}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-3 md:px-8">
            {[
              { icon: Clock3, title: "Resposta rápida", desc: "Orçamento e orientação inicial pelo WhatsApp." },
              { icon: MapPin, title: "Atendimento local", desc: "Sorocaba e cidades da região." },
              { icon: Building2, title: "Perfis atendidos", desc: "Residencial, comercial, condomínios e empresas." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-100 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-950">{item.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="servicos" className="py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Serviços principais</p>
              <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                Soluções completas em hidráulica
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Instalações, manutenção e reparos hidráulicos para manter seu imóvel funcionando com segurança e tranquilidade.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {mainServices.map((service) => (
                <article key={service.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <img
                    src={service.image}
                    alt={service.alt}
                    data-image-name={service.imageName}
                    className="h-48 w-full object-cover brightness-[0.96] saturate-[0.92]"
                  />
                  <div className="p-5">
                    <h3 className="text-xl font-semibold text-slate-950">{service.title}</h3>
                    <p className="mt-2 min-h-24 text-sm leading-6 text-slate-600">{service.desc}</p>
                    <a
                      href={getWaLink(`Olá, vim pelo site da Dinho Hidráulica e preciso de orçamento para ${service.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex text-sm font-semibold text-primary transition hover:text-accent"
                    >
                      Pedir orçamento
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {additionalServices.map((service) => (
                <div key={service.title} data-image-name={service.imageName} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                  {"image" in service && service.image && (
                    <img src={service.image} alt={service.alt} className="h-48 w-full object-cover brightness-[0.96] saturate-[0.92]" />
                  )}
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-slate-950">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{service.desc}</p>
                    {"image" in service && service.image && (
                      <a
                        href={getWaLink(`Olá, vim pelo site da Dinho Hidráulica e preciso de orçamento para ${service.title}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex text-sm font-semibold text-primary transition hover:text-accent"
                      >
                        Pedir orçamento
                        <ArrowRight className="ml-1.5 h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.95fr_1.05fr] md:items-center md:px-8">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Hidráulica em geral</p>
              <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                Instalações e reparos com atendimento profissional
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Do reparo mais simples à instalação de novos pontos hidráulicos, cada serviço é avaliado com atenção para entregar uma solução eficiente e duradoura.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {hydraulicServices.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-4">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Atendimento</p>
              <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                Processo simples e transparente
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {process.map((step, index) => (
                <div key={step.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-white">
                      <step.icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-semibold text-slate-400">0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-10 rounded-lg border border-slate-200 bg-slate-950 p-6 text-white shadow-sm md:grid-cols-[0.9fr_1.1fr] md:p-10">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">Área de atendimento</p>
                <h2 className="text-3xl font-semibold tracking-normal sm:text-4xl">
                  Regiões e perfis atendidos
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Atendimento em Sorocaba e cidades próximas, com foco em residências, comércios, condomínios e empresas.
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-white">Regiões atendidas</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {regions.map((region) => (
                      <div key={region} className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-100">
                        {region}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-white">Perfis atendidos</h3>
                  <div className="grid gap-3">
                    {profiles.map((profile) => (
                      <div key={profile} className="rounded-md bg-white px-4 py-3 text-sm font-semibold text-slate-950">
                        {profile}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="overflow-hidden rounded-lg bg-slate-950 text-white shadow-xl shadow-slate-950/10">
              <div className="grid gap-8 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-emerald-300">Atendimento rápido</p>
                  <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
                    Precisa resolver um serviço hoje?
                  </h2>
                  <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                    Fale com a Dinho Hidráulica pelo WhatsApp, envie fotos do local e receba orientação para o próximo atendimento.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-slate-200">
                    {["Orçamento pelo WhatsApp", "Sorocaba e região", "Residencial e comercial"].map((item) => (
                      <span key={item} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <a href={getWaLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
                  <Button className="h-14 w-full rounded-md bg-emerald-500 px-7 text-base font-black text-white shadow-xl shadow-emerald-950/30 hover:bg-emerald-600 md:w-auto">
                    <Phone className="mr-2 h-5 w-5" />
                    Chamar no WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <a
        href={getWaLink(defaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar Dinho Hidráulica no WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-slate-950/20 transition hover:bg-emerald-600 md:w-auto md:px-4"
      >
        <Phone className="h-5 w-5" />
        <span className="ml-2 hidden text-sm font-semibold md:inline">WhatsApp</span>
      </a>

      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500">
        <p className="font-semibold text-slate-950">Dinho Hidráulica</p>
        <p className="mt-2">Hidráulica em geral, instalações, manutenção e reparos.</p>
        <p className="mt-2">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
            {address}
          </a>{" "}
          | {phoneDisplay}
        </p>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Dinho Hidráulica",
            telephone: phoneDisplay,
            address,
            areaServed: regions,
            image: logoUrl,
            makesOffer: mainServices.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.title,
                description: service.desc,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
