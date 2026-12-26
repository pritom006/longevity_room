import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

export function Breadcrumbs({ items, light = false }: { items: { name: string; path: string }[]; light?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className={`meta ${light ? "!text-cream/60" : ""}`}>
        <ol className="flex flex-wrap items-center gap-x-2">
          {all.map((item, i) => (
            <li key={item.path} className="flex items-center gap-x-2">
              {i < all.length - 1 ? (
                <>
                  <Link href={item.path} className={`transition-colors duration-150 ${light ? "hover:text-cream" : "hover:text-forest"}`}>
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className={light ? "text-cream/30" : "text-forest/35"}>
                    /
                  </span>
                </>
              ) : (
                <span aria-current="page" className={light ? "text-cream" : "text-forest"}>
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
