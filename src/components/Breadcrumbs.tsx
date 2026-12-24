import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className="meta">
        <ol className="flex flex-wrap items-center gap-x-2">
          {all.map((item, i) => (
            <li key={item.path} className="flex items-center gap-x-2">
              {i < all.length - 1 ? (
                <>
                  <Link href={item.path} className="transition-colors duration-150 hover:text-forest">
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className="text-forest/35">
                    /
                  </span>
                </>
              ) : (
                <span aria-current="page" className="text-forest">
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
