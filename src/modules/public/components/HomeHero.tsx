import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_HREF } from "@/modules/shared/constants/networks.const.";
import { trustItems } from "../constants/home";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-[linear-gradient(100deg,#fff_0%,#fff_48%,#f4f4f4_48%,#f7f7f7_100%)]">
      <div className="absolute right-[12%] top-0 hidden h-full w-36 -skew-x-12 bg-red-600 lg:block" />
      <div className="mx-auto grid min-h-140 max-w-370 items-center gap-8 px-5 py-12 sm:gap-10 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
        <div className="relative z-10">
          <p className="text-sm font-black uppercase tracking-widest text-red-600">
            Karbin Motors
          </p>
          <h1 className="mt-5 max-w-2xl wrap-break-word font-display text-4xl font-black uppercase leading-[0.98] tracking-tight text-neutral-950 sm:text-6xl sm:leading-[0.92] lg:text-7xl">
            Repuestos para motocargueros{" "}
            <span className="text-red-600">en Ate, Lima</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-semibold leading-7 text-neutral-600">
            Repuestos eléctricos y mecánicos para motocargueros, mototaxis y
            furgonetas en Lima. Consulta disponibilidad y cotiza por WhatsApp
            desde Ate.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/productos"
              className="inline-flex h-14 w-full items-center justify-center rounded bg-red-600 px-6 text-center text-sm font-black uppercase text-white shadow-xl shadow-red-600/20 transition hover:bg-red-700 sm:w-auto sm:min-w-44 sm:px-8"
            >
              Ver catálogo
            </Link>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 w-full items-center justify-center rounded border border-neutral-300 bg-white px-6 text-center text-sm font-black uppercase text-neutral-950 transition hover:border-red-600 hover:text-red-600 sm:w-auto sm:min-w-56 sm:px-8"
            >
              Cotizar por WhatsApp
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {trustItems.map(({ Icon, title, text, href }) => (
              <div key={title} className="flex min-w-0 items-center gap-3">
                <Icon className="h-7 w-7 shrink-0 text-red-600" />
                <div className="min-w-0">
                  <p className="wrap-break-word text-xs font-black uppercase text-neutral-900">
                    <Link href={href} className="focus-visible:underline">
                      {title}
                    </Link>
                  </p>
                  <p className="wrap-break-word text-[0.72rem] font-semibold text-neutral-500">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 grid min-h-80 overflow-hidden place-items-center sm:min-h-115 lg:min-h-130">
          <Image
            src="/karbin/hero-karbin.webp"
            alt="Kit de repuestos Karbin Motors"
            width={1536}
            height={1024}
            preload
            quality={60}
            sizes="(min-width: 1280px) 760px, (min-width: 1024px) 52vw, (min-width: 640px) 620px, 92vw"
            className="relative z-20 w-full max-w-105 -rotate-6 object-contain drop-shadow-2xl sm:max-w-155 lg:max-w-190"
          />
        </div>
      </div>
    </section>
  );
}
