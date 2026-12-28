import { NotFoundPage } from "@/views/NotFoundPage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { absolute: "Страница удалена — Sale Server" },
  alternates: null,
};

export default function GonePage() {
  return <NotFoundPage status={410} />;
}
