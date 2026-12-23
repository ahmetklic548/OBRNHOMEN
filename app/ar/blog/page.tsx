import type { Metadata } from "next";
import { IntlBlogIndex } from "@/app/components/IntlBlog";
import { INTL_UI } from "@/lib/intlBlog";

const ui = INTL_UI["ar"];
export const metadata: Metadata = {
  title: { absolute: ui.blogTitle },
  description: ui.blogDesc,
  alternates: { canonical: "https://www.obrnhomen.com/ar/blog" },
  openGraph: { title: ui.blogTitle, description: ui.blogDesc, url: "https://www.obrnhomen.com/ar/blog", type: "website", locale: "ar_AR" },
};

export default function Page() {
  return <IntlBlogIndex lang="ar" />;
}
