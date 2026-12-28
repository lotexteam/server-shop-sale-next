import { NotFoundPage } from "@/views/NotFoundPage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { absolute: "Страница не найдена — Sale Server" },
  alternates: null,
};

export default function NotFound() {
  return <NotFoundPage />;
}
