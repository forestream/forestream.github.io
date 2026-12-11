import Link from "next/link";
import { TableOfContentsPopover } from "./table-of-contents-popover";

export function Header() {
  return (
    <header className="sticky top-0 right-0 left-0 flex min-h-6 items-center gap-2 bg-white p-2">
      <Link href="/" className="mr-2 text-lg font-bold">
        forestream
      </Link>
      <TableOfContentsPopover />
    </header>
  );
}
