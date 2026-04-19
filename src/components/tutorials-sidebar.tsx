"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useState } from "react";

const categories = [
  {
    title: "Getting Started",
    items: [
      { title: "Your First OpMode", href: "/tutorials/getting-started" },
      { title: "Hardware Mapping", href: "/tutorials/getting-started/hardware-mapping" },
    ],
  },
  {
    title: "TeleOp Basics",
    items: [
      { title: "Gamepad Input", href: "/tutorials/teleop-basics" },
      { title: "Drivetrain Control", href: "/tutorials/teleop-basics/drivetrain" },
    ],
  },
  {
    title: "Autonomous Logic",
    items: [
      { title: "Autonomous Basics", href: "/tutorials/autonomous-logic" },
      { title: "RoadRunner Setup", href: "/tutorials/autonomous-logic/roadrunner" },
    ],
  },
  {
    title: "Advanced Control Theory",
    items: [
      { title: "PID Controllers", href: "/tutorials/advanced-control" },
      { title: "Odometry", href: "/tutorials/advanced-control/odometry" },
    ],
  },
];

function SidebarContent() {
  const pathname = usePathname();

  return (
    <nav className="space-y-6">
      {categories.map((category) => (
        <div key={category.title}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {category.title}
          </h3>
          <ul className="space-y-1">
            {category.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group/link flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-all hover:bg-accent hover:pl-4 cursor-pointer",
                    pathname === item.href
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <ChevronRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5" />
                  <span className="group-hover/link:underline underline-offset-2">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function TutorialsSidebar({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8">
        {/* Mobile drawer trigger */}
        <div className="mb-4 lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent">
              <Menu className="h-4 w-4" />
              Tutorials Menu
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetTitle className="sr-only">Tutorials Navigation</SheetTitle>
              <div className="mt-6" onClick={() => setOpen(false)}>
                <SidebarContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <SidebarContent />
          </div>
        </aside>

        {/* Content */}
        <article className="prose prose-slate dark:prose-invert max-w-none">
          {children}
        </article>
      </div>
    </div>
  );
}
