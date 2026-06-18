import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const SHOWCASE = [
  { id: "1", image: "https://i.imgur.com/DKgelC1.jpeg" },
  { id: "2", image: "https://i.imgur.com/2tgHGp7.jpeg" },
  { id: "3", image: "https://i.imgur.com/d0woISj.jpeg" },
  { id: "4", image: "https://i.imgur.com/JTmry8Y.jpeg" },
];

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="font-sans antialiased text-brand-text bg-brand-bg min-h-screen selection:bg-brand-primary selection:text-white relative">
      {/* MINIMALIST STICKY HEADER */}
      <header className="sticky top-0 left-0 w-full z-50 bg-brand-bg/95 backdrop-blur-md border-b border-white/5 py-3 md:py-4 px-6 md:px-12 flex justify-between items-center text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-brand-text relative">
        {/* MENU DESKTOP ESQUERDA */}
        <nav className="hidden lg:flex gap-8 flex-1 items-center">
          <a href="#vitrine" className="hover:text-white transition-colors">
            Coleção Completa
          </a>
          <a href="#sobre" className="hover:text-white transition-colors">
            A Marca
          </a>
        </nav>

        {/* ESPAÇO RESERVADO ESQUERDA MOBILE (PARA CENTRALIZAR A LOGO) */}
        <div className="lg:hidden w-8" />

        {/* LOGO CENTRO */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-white">
          <a href="#" className="flex flex-col items-center group">
            <span className="text-lg md:text-xl tracking-[0.2em] md:tracking-[0.25em] leading-none font-normal uppercase pb-0 font-title group-hover:opacity-80 transition-opacity">
              NEIKA
            </span>
            <span className="text-[7px] md:text-[8px] tracking-[0.4em] md:tracking-[0.5em] font-sans font-medium uppercase mt-[3px] opacity-70">
              BOUTIQUE
            </span>
          </a>
        </div>

        {/* MENU DESKTOP DIREITA */}
        <nav className="hidden lg:flex gap-8 justify-end flex-1 items-center">
          <a
            href="https://wa.me/5575999314590"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors text-white border-b border-white/30 pb-1"
          >
            Fale Conosco
          </a>
          <a
            href="https://instagram.com/neikaboutique"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
        </nav>

        {/* BOTAO MENU MOBILE (DIREITA) */}
        <button
          className="lg:hidden text-white flex items-center justify-center p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X size={24} strokeWidth={1} />
          ) : (
            <Menu size={24} strokeWidth={1} />
          )}
        </button>
      </header>

      {/* MENU ABERTO DE CELULAR */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] z-40 bg-brand-bg/98 backdrop-blur-xl lg:hidden flex flex-col items-center pt-16 gap-10 text-[11px] md:text-[12px] uppercase tracking-[0.2em] text-brand-text border-t border-white/5">
          <a
            href="#vitrine"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-white transition-colors text-lg"
          >
            Coleção Completa
          </a>
          <a
            href="#sobre"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-white transition-colors text-lg"
          >
            A Marca
          </a>
          <a
            href="https://instagram.com/neikaboutique"
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-white transition-colors text-lg"
          >
            Nosso Instagram
          </a>

          <a
            href="https://wa.me/5575999314590"
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-8 border border-brand-primary text-white py-4 px-12 tracking-widest bg-brand-primary/10 hover:bg-brand-primary/30 transition-colors"
          >
            Fale Conosco
          </a>
        </div>
      )}

      {/* EDITORIAL HERO SECTION */}
      <section className="relative h-[85vh] md:h-screen w-full overflow-hidden flex items-end pb-12 md:pb-24 px-6 md:px-12 border-b border-white/5">
        
        {/* Fundo Desfocado no Desktop (Discreta a baixa resolução) e Normal no Mobile */}
        <img
          src="https://i.imgur.com/6TaWAjH.jpeg"
          alt="Background Coleção Neika"
          className="absolute inset-0 w-full h-full object-cover object-[center_30%] z-0 opacity-50 md:opacity-20 md:blur-[40px] md:scale-110"
        />
        
        {/* Imagem Emoldurada no Desktop (Mantém a resolução original sem esticar) */}
        <div className="hidden md:flex absolute inset-0 z-0 items-center justify-center pointer-events-none pb-20">
          <div className="relative h-[75vh] aspect-[3/4] overflow-hidden border border-white/10 shadow-2xl skew-y-0 rotate-0">
            <img
              src="https://i.imgur.com/6TaWAjH.jpeg"
              alt="Coleção Neika"
              className="absolute inset-0 w-full h-full object-cover object-[center_30%] opacity-90"
            />
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/30 md:via-brand-bg/10 to-transparent z-10"></div>

        <div className="relative z-20 w-full flex flex-col md:flex-row justify-between items-center md:items-end gap-8 md:gap-10">
          <div className="w-full flex justify-center md:justify-start">
            <h1 className="text-white flex flex-col items-center md:items-start max-w-4xl opacity-95 pb-2 md:pb-0">
              <span className="text-5xl md:text-[5rem] lg:text-[5.5rem] tracking-[0.15em] md:tracking-[0.2em] leading-none font-normal uppercase font-title">
                NEIKA
              </span>
              <span className="text-[10px] md:text-[11px] tracking-[0.5em] md:tracking-[0.6em] font-sans font-medium uppercase mt-2 opacity-80 text-center md:text-left">
                BOUTIQUE
              </span>
            </h1>
          </div>

          <div className="text-brand-text w-full max-w-sm text-xs md:text-sm font-light leading-relaxed text-center md:text-right mt-auto mb-2 md:mb-6 bg-brand-bg/60 backdrop-blur-md md:bg-brand-bg/40 p-5 md:p-4 border border-white/10 md:border-white/5 rounded-sm md:rounded-none">
            Sua loja de moda feminina com peças que valorizam sua beleza real.
            Do básico ao sofisticado.
          </div>
        </div>
      </section>

      {/* LOGO & SLOGAN BANNER */}
      <section className="py-24 md:py-40 flex items-center justify-center border-b border-white/5 bg-[#5e7736] overflow-hidden relative">
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
          <div className="flex flex-col items-center mb-16">
            <span className="text-4xl md:text-[5rem] lg:text-[5.5rem] tracking-[0.15em] md:tracking-[0.2em] text-white leading-none inline-block font-normal uppercase font-title">
              NEIKA
            </span>
            <span className="text-[9px] md:text-[11px] tracking-[0.5em] md:tracking-[0.6em] text-white/90 uppercase mt-3 block font-sans font-medium">
              BOUTIQUE
            </span>
          </div>

          <p className="text-xl md:text-4xl text-[#f5f2eb] font-title max-w-md mx-auto leading-tight">
            Você é o seu projeto mais importante.
          </p>
          <p className="text-[10px] md:text-sm text-[#f5f2eb] font-sans tracking-[0.4em] uppercase mt-6 opacity-80 mx-auto max-w-lg">
            INVISTA NISSO.
          </p>
        </div>
      </section>

      {/* ASYMMETRIC GRID 1 */}
      <section
        id="sobre"
        className="grid grid-cols-1 lg:grid-cols-2 bg-brand-bg-sec border-b border-white/5"
      >
        <div className="relative h-[600px] lg:h-[700px] border-r border-b border-white/5 lg:border-b-0 overflow-hidden group">
          <img
            src="https://i.imgur.com/Hak2Xbx.jpeg"
            alt="Vestidos"
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 object-top"
          />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute top-1/2 left-8 md:left-12 -translate-y-1/2 z-10">
            <h2 className="text-white text-5xl md:text-6xl font-title uppercase tracking-tighter leading-[0.9]">
              Vestidos
              <br />
              Elegantes
            </h2>
            <p className="text-white/90 mt-6 text-sm max-w-xs font-light leading-relaxed">
              Autenticidade em cada movimento. Peças desenvolvidas para
              valorizar as curvas do PP ao Plus Size.
            </p>
            <a
              href="https://wa.me/5575999314590"
              target="_blank"
              rel="noreferrer"
              className="text-white uppercase tracking-[0.2em] text-[11px] border-b border-white pb-1 mt-8 inline-block hover:text-brand-primary hover:border-brand-primary transition-colors"
            >
              Falar com Consultora
            </a>
          </div>
        </div>

        <div className="grid grid-rows-2 h-[600px] lg:h-[700px]">
          <div className="border-b border-white/5 overflow-hidden group relative flex items-center justify-center p-12 cursor-pointer">
            <img
              src="https://i.imgur.com/HbzaMU1.jpeg"
              alt="Couro e Animal Print"
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700 object-[center_20%]"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors"></div>
            <div className="relative z-10 text-center">
              <span className="text-white font-title text-3xl md:text-4xl uppercase tracking-widest block font-light">
                Animal Print
                <br />
                <span className="text-xl tracking-[0.3em] font-sans">
                  & Couro
                </span>
              </span>
              <a
                href="https://wa.me/5575999314590"
                target="_blank"
                rel="noreferrer"
                className="text-white uppercase tracking-[0.2em] text-[10px] border-b border-white pb-1 mt-4 inline-block hover:text-brand-primary hover:border-brand-primary transition-colors"
              >
                Gostei Desse Look
              </a>
            </div>
          </div>
          <div className="overflow-hidden group relative flex items-center justify-center p-12 cursor-pointer">
            <img
              src="https://i.imgur.com/KrH26fJ.jpeg"
              alt="Tons Terrosos"
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700 object-[center_20%]"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
            <div className="relative z-10 text-center">
              <span className="text-white font-title text-3xl uppercase tracking-widest block">
                Tons Terrosos
              </span>
              <a
                href="https://wa.me/5575999314590"
                target="_blank"
                rel="noreferrer"
                className="text-white uppercase tracking-[0.2em] text-[10px] border-b border-white pb-1 mt-4 inline-block hover:text-brand-primary hover:border-brand-primary transition-colors"
              >
                Gostei Desse Look
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC GRID 2 */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-brand-bg-sec border-b border-white/5">
        <div className="grid grid-rows-2 h-[600px] lg:h-[700px] order-2 lg:order-1 border-r border-white/5">
          <div className="border-b border-white/5 overflow-hidden group relative flex items-center justify-center p-12 cursor-pointer">
            <img
              src="https://i.imgur.com/3QiE7pl.jpeg"
              alt="Camisas"
              className="absolute inset-0 w-full h-full object-cover opacity-70 transition-opacity duration-700 object-[top_center]"
            />
            <div className="absolute inset-0 bg-brand-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-[2px]">
              <a
                href="https://wa.me/5575999314590"
                target="_blank"
                rel="noreferrer"
                className="bg-transparent border border-white text-center text-white py-4 px-8 text-[11px] uppercase tracking-widest font-medium hover:bg-white hover:text-brand-bg transition-colors duration-300"
              >
                Gostei Desse Look
              </a>
            </div>
          </div>
          <div className="overflow-hidden group relative flex items-center justify-center p-12 cursor-pointer">
            <img
              src="https://i.imgur.com/d0woISj.jpeg"
              alt="Conjuntos Elegantes"
              className="absolute inset-0 w-full h-full object-cover opacity-70 transition-opacity duration-700 object-[top_center]"
            />
            <div className="absolute inset-0 bg-brand-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-[2px]">
              <a
                href="https://wa.me/5575999314590"
                target="_blank"
                rel="noreferrer"
                className="bg-transparent border border-white text-center text-white py-4 px-8 text-[11px] uppercase tracking-widest font-medium hover:bg-white hover:text-brand-bg transition-colors duration-300"
              >
                Gostei Desse Look
              </a>
            </div>
          </div>
        </div>

        <div className="relative h-[600px] lg:h-[700px] order-1 lg:order-2 overflow-hidden group">
          <img
            src="https://i.imgur.com/JTmry8Y.jpeg"
            alt="Sobre a loja"
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 object-[center_top]"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors"></div>
          <div className="absolute top-1/2 right-8 md:right-12 -translate-y-1/2 z-10 text-right">
            <h2 className="text-white text-5xl md:text-6xl font-title uppercase tracking-tighter leading-[0.9]">
              A Essência
              <br />
              Neika
            </h2>
            <p className="text-white/90 mt-6 text-sm max-w-xs ml-auto font-light leading-relaxed">
              A Neika Boutique nasceu do desejo das sócias de transformar a moda
              feminina.
            </p>
            <a
              href="https://instagram.com/neikaboutique"
              target="_blank"
              rel="noreferrer"
              className="text-white uppercase tracking-[0.2em] text-[11px] border-b border-white pb-1 mt-8 inline-block hover:text-brand-primary hover:border-brand-primary transition-colors"
            >
              Visite o Instagram
            </a>
          </div>
        </div>
      </section>

      {/* VITRINE LOOKBOOK ROW */}
      <section
        id="vitrine"
        className="py-24 px-6 md:px-12 bg-brand-bg border-b border-white/5 overflow-hidden"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <div>
            <h2 className="text-white text-3xl font-title uppercase tracking-widest font-light mb-2">
              Lookbook
            </h2>
            <p className="text-brand-text max-w-md text-sm font-light leading-relaxed">
              Algumas de nossas criações escolhidas a dedo. Clique em qualquer
              peça para verificar disponibilidade com uma de nossas consultoras.
            </p>
          </div>
          <a
            href="https://instagram.com/neikaboutique"
            target="_blank"
            rel="noreferrer"
            className="text-white uppercase tracking-[0.2em] text-[10px] border-b border-white pb-1 hover:text-brand-primary hover:border-brand-primary transition-colors whitespace-nowrap"
          >
            Mais Looks no Insta
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHOWCASE.map((item, index) => (
            <div key={item.id} className="group cursor-pointer flex flex-col">
              <div className="bg-brand-bg-sec aspect-[3/4] flex items-center justify-center relative overflow-hidden border border-brand-border/30">
                <img
                  src={item.image}
                  alt="Vitrine Look"
                  className="w-full h-full object-cover transition-opacity duration-700 opacity-90 group-hover:opacity-100 object-top"
                />
                <div className="absolute inset-0 bg-brand-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 backdrop-blur-[2px]">
                  <a
                    href="https://wa.me/5575999314590"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-transparent border border-white text-center text-white w-full py-4 text-[11px] uppercase tracking-widest font-medium hover:bg-white hover:text-brand-bg transition-colors duration-300"
                  >
                    Gostei Desse Look
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUEM SOMOS NOS SECTION */}
      <section className="bg-brand-bg-sec border-b border-white/5 py-24 md:py-32 px-6 md:px-12 flex items-center justify-center relative overflow-hidden">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center relative z-10">
          <div className="relative aspect-[4/5] md:aspect-square w-full overflow-hidden">
            <img
              src="https://i.imgur.com/zKiwA3x.png"
              alt="Sócias Neia e Dauane"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col">
            <h2 className="text-brand-primary uppercase tracking-[0.3em] text-[10px] md:text-[12px] font-medium mb-4">
              Quem somos nós?
            </h2>
            <h3 className="text-white text-3xl md:text-4xl lg:text-5xl font-title font-normal uppercase tracking-wide leading-tight mb-8">
              Moda com Propósito para Mulheres Reais
            </h3>

            <div className="space-y-6 text-brand-text font-light text-sm md:text-base leading-relaxed max-w-lg">
              <p>
                A Neika Boutique nasceu do desejo das sócias, Neia e Dauane, de
                transformar a moda feminina em uma experiência de autoestima,
                elegância e inclusão.
              </p>
              <p>
                Nossa missão sempre foi clara: vestir com propósito, sem rótulos
                e com muito charme. Valorizamos cada curva, cada detalhe e
                acreditamos que toda mulher merece se sentir linda com peças que
                abraçam sua essência.
              </p>
              <p className="text-white font-normal pt-4">
                Aqui, você se sente em casa — e sai pronta para brilhar.
              </p>
            </div>

            <a
              href="https://wa.me/5575999314590"
              target="_blank"
              rel="noreferrer"
              className="text-white uppercase tracking-[0.2em] text-[11px] border-b border-white pb-1 mt-10 w-fit hover:text-brand-primary hover:border-brand-primary transition-all duration-300"
            >
              Conheça Nossa Coleção
            </a>
          </div>
        </div>
      </section>

      {/* MINIMALIST EDITORIAL FOOTER */}
      <footer className="bg-brand-bg pt-20 pb-10 px-6 md:px-12 border-t border-brand-bg-sec">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1.5fr] gap-16 md:gap-24 mb-24">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-title text-[10px] uppercase tracking-[0.2em] text-white/50 mb-6">
                Neika Boutique
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#"
                    className="text-[12px] font-light text-brand-text hover:text-white transition-colors"
                  >
                    Do PP ao Plus Size
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[12px] font-light text-brand-text hover:text-white transition-colors leading-relaxed block max-w-[250px] mt-2"
                  >
                    Rua Marechal Castelo Branco, 732, Capuchinhos, Feira de
                    Santana, BA
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-title text-[10px] uppercase tracking-[0.2em] text-white/50 mb-6">
                Conexão
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="https://wa.me/5575999314590"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] font-light text-brand-text hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/neikaboutique"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] font-light text-brand-text hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://keepo.io/neikaboutique"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] font-light text-brand-primary hover:text-white transition-colors"
                  >
                    Todos os Links
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:max-w-md ml-auto w-full lg:w-3/4 border-t md:border-t-0 md:border-l border-white/10 pt-10 md:pt-0 md:pl-16">
            <h4 className="font-title text-[10px] uppercase tracking-[0.2em] text-white/50 mb-4">
              Descubra as Novidades
            </h4>
            <p className="text-[12px] text-brand-text font-light mb-6 leading-relaxed">
              Receba nossas novidades e ofertas diretamente no WhatsApp.
            </p>
            <a
              href="https://wa.me/5575999314590"
              target="_blank"
              rel="noreferrer"
              className="inline-block border border-white/30 px-6 py-3 text-[10px] uppercase tracking-widest text-white hover:bg-white hover:text-brand-bg transition-colors"
            >
              Falar Via WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-white/30 gap-4 uppercase tracking-widest font-light">
          <p>Copyright &copy; 2026 Neika Boutique</p>
          <div className="flex gap-6">
            <a
              href="https://keepo.io/neikaboutique"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Links Uteis
            </a>
            <span>Créditos: Agência</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
