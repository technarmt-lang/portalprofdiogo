import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-14 flex items-center bg-background sticky top-0 z-50 border-b">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <GraduationCap className="h-6 w-6 text-primary" />
        <span className="sr-only">Portal Prof Diogo</span>
        <span className="ml-2 font-bold text-lg">Portal Prof Diogo</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Button asChild>
          <Link href="/login" prefetch={false}>
            Login
          </Link>
        </Button>
      </nav>
    </header>
  );
}
