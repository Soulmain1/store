import type { Metadata } from "next";
import Link from "next/link";

import api from "~/store/api";
import CartProvider from "~/cart/context";
import ThemeProvider from "~/theme/context";
import ThemeToggle from "~/theme/components/ThemeToggle";

import InstagramIcon from "@/components/icons/instagram";
import WhatsappIcon from "@/components/icons/whatsapp";

import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const store = await api.fetch();

  return {
    title: {
      template: `${store.title} - %s`,
      default: store.title,
    },
    description: store.subtitle,
    icons: {
      icon: [
        { url: "/favicon.ico?v=2" },
        { url: "/favicon.png?v=2", type: "image/png" },
      ],
      shortcut: "/favicon.ico?v=2",
      apple: "/favicon.png?v=2",
    },
  };
}

async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = await api.fetch();

  return (
    <html suppressHydrationWarning lang="es">
      <head />
      <body className="font-sans antialiased">
        <ThemeProvider>
          {/* Contenedor principal con ancho normal de PC */}
          <div className="m-auto max-w-7xl rounded-sm">
            {/* Header diferenciado con acento #87C87A */}
            <header className="relative flex flex-col gap-6 rounded-b-3xl border-b-2 border-[#87C87A]/50 bg-gradient-to-b from-[#87C87A]/30 via-[#87C87A]/12 to-transparent p-4 pb-8 shadow-sm dark:border-[#87C87A]/30 dark:from-[#87C87A]/15 dark:via-[#87C87A]/6 dark:to-transparent">
              {/* Banner superior */}
              <img
                alt={store.title}
                className="h-32 w-full rounded-2xl object-cover shadow-sm sm:h-64"
                fetchPriority="high"
                height={256}
                src={store.banner}
                width={1248}
              />

              {/* Sección del perfil centrada */}
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="-mt-20 rounded-full border-4 border-background bg-background p-1 shadow-md sm:-mt-16">
                  <Link href="/">
                    <img
                      alt={store.title}
                      className="h-32 w-32 min-w-32 rounded-full bg-white object-cover"
                      height={128}
                      src="/assets/avatar.png"
                      width={128}
                    />
                  </Link>
                </div>

                <div className="flex flex-col gap-1">
                  <Link href="/">
                    <p className="text-3xl font-bold tracking-tight sm:text-4xl">{store.title}</p>
                  </Link>
                  <p className="font-medium text-muted-foreground">{store.subtitle}</p>
                </div>

                {/* Botones de redes y Sobre Nosotros centrados */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {Boolean(store.instagram) && (
                    <a
                      aria-label="Instagram"
                      href={store.instagram}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white shadow-xs transition hover:-translate-y-0.5 hover:opacity-90">
                        <InstagramIcon />
                      </div>
                    </a>
                  )}
                  {Boolean(store.whatsapp) && (
                    <a
                      aria-label="Whatsapp"
                      href={store.whatsapp}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white shadow-xs transition hover:-translate-y-0.5 hover:opacity-90">
                        <WhatsappIcon />
                      </div>
                    </a>
                  )}

                  <Link
                    href="/nosotros"
                    className="flex h-10 items-center rounded-full border border-[#87C87A]/50 bg-background/95 px-4 text-sm font-medium shadow-2xs transition hover:bg-[#87C87A]/15 dark:border-[#87C87A]/35 dark:hover:bg-[#87C87A]/10"
                  >
                    Sobre Nosotros
                  </Link>
                </div>
              </div>
            </header>

            <main className="px-4 pt-3">
              <CartProvider>{children}</CartProvider>
            </main>

            {/* Footer diferenciado con borde superior y acentos en #87C87A */}
            <footer className="mt-14 rounded-t-3xl border-t-4 border-[#87C87A] bg-[#87C87A]/[0.07] px-4 pt-8 pb-8 shadow-sm dark:border-[#87C87A]/70 dark:bg-[#87C87A]/[0.04]">
              {/* Sección de Preguntas Frecuentes desplegables (acordeón exclusivo) */}
              <div className="pb-8">
                <div className="mb-5 flex flex-col items-center gap-1 sm:items-start">
                
                  <h2 className="text-center text-xl font-semibold sm:text-left">
                    Preguntas Frecuentes
                  </h2>
                </div>

                <div className="grid items-start gap-3 sm:grid-cols-2">
                  <details
                    name="faq"
                    className="group rounded-2xl border border-border bg-card p-4 text-sm shadow-xs transition hover:border-[#87C87A] dark:hover:border-[#9cd690]/70"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                      <span>¿Cómo hago mi pedido?</span>
                      <span className="text-muted-foreground transition duration-200 group-open:rotate-180">
                        ▾
                      </span>
                    </summary>
                    <p className="mt-2.5 leading-relaxed text-muted-foreground">
                      Agregá los platos que quieras al catálogo y tocá finalizar pedido. Se abrirá nuestro WhatsApp automáticamente con el detalle listo para confirmar.
                    </p>
                  </details>

                  <details
                    name="faq"
                    className="group rounded-2xl border border-border bg-card p-4 text-sm shadow-xs transition hover:border-[#87C87A] dark:hover:border-[#9cd690]/70"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                      <span>¿Qué medios de pago aceptan?</span>
                      <span className="text-muted-foreground transition duration-200 group-open:rotate-180">
                        ▾
                      </span>
                    </summary>
                    <p className="mt-2.5 leading-relaxed text-muted-foreground">
                      Aceptamos transferencia bancaria, Mercado Pago y efectivo al recibir tu pedido.
                    </p>
                  </details>

                  <details
                    name="faq"
                    className="group rounded-2xl border border-border bg-card p-4 text-sm shadow-xs transition hover:border-[#87C87A] dark:hover:border-[#9cd690]/70"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                      <span>¿Hacen envíos a domicilio?</span>
                      <span className="text-muted-foreground transition duration-200 group-open:rotate-180">
                        ▾
                      </span>
                    </summary>
                    <p className="mt-2.5 leading-relaxed text-muted-foreground">
                      Sí, realizamos envíos en San Miguel de Tucumán. Coordinamos la franja horaria de entrega apenas confirmás por WhatsApp.
                    </p>
                  </details>

                  <details
                    name="faq"
                    className="group rounded-2xl border border-border bg-card p-4 text-sm shadow-xs transition hover:border-[#87C87A] dark:hover:border-[#9cd690]/70"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                      <span>¿Cómo se conservan los platos?</span>
                      <span className="text-muted-foreground transition duration-200 group-open:rotate-180">
                        ▾
                      </span>
                    </summary>
                    <p className="mt-2.5 leading-relaxed text-muted-foreground">
                      Nuestros productos son 100% naturales y de elaboración propia. Duran hasta 3-4 días en heladera y hasta 3 meses en el freezer.
                    </p>
                  </details>
                </div>
              </div>

              {/* Barra inferior del Footer */}
              <div className="flex flex-col items-center justify-between gap-4 border-t border-[#87C87A]/30 pt-6 text-sm text-muted-foreground sm:flex-row dark:border-[#87C87A]/20">
                <p>© 2026 CAUSAY - Comida Saludable. Todos los derechos reservados.</p>

                <div className="flex items-center gap-2 rounded-full border border-[#87C87A]/40 bg-card px-3 py-1 shadow-2xs dark:border-[#87C87A]/25">
                  <span className="text-xs font-medium">Tema:</span>
                  <ThemeToggle />
                </div>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

export default RootLayout;