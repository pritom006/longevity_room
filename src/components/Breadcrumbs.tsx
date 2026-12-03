import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className="text-[13px] leading-5 tracking-[0.04em] text-sage">
        <ol className="flex flex-wrap gap-x-1.5">
          {all.map((item, i) => (
            <li key={item.path} className="flex gap-x-1.5">
              {i < all.length - 1 ? (
                <>
                  <Link href={item.path} className="transition-colors duration-150 hover:text-cream">
                    {item.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              ) : (
                <span aria-current="page" className="font-normal text-cream">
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
