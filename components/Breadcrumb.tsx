"use client"; 
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Breadcrumb() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  const crumbs = segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const label = segment.charAt(0).toUpperCase() + segment.slice(1);
    return { href, label };
  });

  return (
    <nav aria-label="breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 py-3">
      <Link href="/" className="hover:text-blue-600 transition">
        Home
      </Link>
      {crumbs.map(({ href, label }) => (
        <span key={href} className="flex items-center gap-2">
          <span>/</span>
          <Link href={href} className="hover:text-blue-600 transition capitalize">
            {label}
          </Link>
        </span>
      ))}
    </nav>
  );
}