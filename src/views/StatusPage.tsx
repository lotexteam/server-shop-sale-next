"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type StatusPageProps = {
  title: string;
  description: string;
  code?: string;
  children: ReactNode;
};

export function StatusPage({ title, description, code, children }: StatusPageProps) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--chrome-h))] items-center bg-primary-700 pb-20 pt-10 text-white lg:py-16">
      <img
        src="/video/1.jpg"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-primary-700/80 md:bg-transparent md:bg-gradient-to-r md:from-transparent md:via-primary-700/85 md:to-primary-700/95"
      />
      <div className="container-page max-w-[1300px]">
        <div className="mx-auto max-w-xl md:ml-[45%]">
          {code && <p className="mb-2 text-[clamp(5rem,11vw,9rem)] font-bold leading-none tracking-tight">{code}</p>}
          <h1 className="text-h3 font-bold uppercase sm:text-h2 lg:text-[2.625rem]">{title}</h1>
          <div className="mt-4 h-[3px] w-20 bg-[#e63a48]" aria-hidden />
          <p className="mt-5 max-w-lg text-body text-white/90 sm:text-body-lg">{description}</p>
          <div className="mt-6">{children}</div>
          <nav aria-label="Навигация" className="mt-5 flex flex-wrap gap-x-6 text-body-sm font-medium">
            <Link className="py-3 underline-offset-4 hover:underline focus-visible:ring-white" href="/">На главную</Link>
            <Link className="py-3 underline-offset-4 hover:underline focus-visible:ring-white" href="/catalog">В каталог</Link>
            <Link className="py-3 underline-offset-4 hover:underline focus-visible:ring-white" href="/contacts">Контакты</Link>
          </nav>
        </div>
      </div>
    </section>
  );
}

export function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <StatusPage
      title="Не удалось открыть страницу"
      description="Попробуйте загрузить страницу ещё раз. Если ошибка повторится, свяжитесь с нами."
    >
      <Button type="button" variant="accent" onClick={reset} className="focus-visible:ring-white">
        <RefreshCw aria-hidden /> Попробовать снова
      </Button>
    </StatusPage>
  );
}
