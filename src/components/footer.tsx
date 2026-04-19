import { Bot } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Bot className="h-4 w-4" />
            <span>FTC Code Hub &mdash; Built for FIRST Tech Challenge teams</span>
          </div>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/tutorials" className="hover:text-foreground transition-colors">Tutorials</Link>
            <Link href="/library" className="hover:text-foreground transition-colors">Library</Link>
            <Link href="/resources" className="hover:text-foreground transition-colors">Resources</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
