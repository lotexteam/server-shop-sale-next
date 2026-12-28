"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusPage } from "./StatusPage";

export function NotFoundPage({ status = 404 }: { status?: 404 | 410 }) {
  const router = useRouter();

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = String(new FormData(e.currentTarget).get("q") || "").trim();
    router.push(query ? `/catalog?q=${encodeURIComponent(query)}` : "/catalog");
  };

  return (
    <StatusPage
      code={String(status)}
      title={status === 410 ? "Страница удалена" : "Страница не найдена"}
      description={status === 410
        ? "Эта страница больше недоступна. Найдите оборудование в каталоге по названию или артикулу."
        : "Проверьте адрес страницы или найдите оборудование в каталоге по названию или артикулу."}
    >
      <form
        onSubmit={submit}
        role="search"
        method="get"
        action="/catalog"
        aria-label="Поиск по каталогу"
        className="flex max-w-lg items-center gap-2"
      >
        <label htmlFor="notfound-search" className="sr-only">Поиск по каталогу</label>
        <Input
          id="notfound-search"
          name="q"
          type="search"
          placeholder="Модель, артикул"
          autoComplete="off"
          className="text-body focus-visible:ring-white/60"
        />
        <Button type="submit" variant="accent" className="shrink-0 px-4 focus-visible:ring-white">
          <Search aria-hidden /> Найти
        </Button>
      </form>
    </StatusPage>
  );
}
