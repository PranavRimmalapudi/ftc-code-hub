import Link from "next/link";
import { ArrowRight, Code2, Route, Cpu, BookOpen, Zap, Users } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: Code2,
    title: "Java & OnBot Java",
    description:
      "Learn the fundamentals of FTC programming with Java and OnBot Java. From OpModes to hardware mapping.",
    href: "/tutorials/getting-started",
  },
  {
    icon: Route,
    title: "RoadRunner & Pathing",
    description:
      "Master autonomous path planning with RoadRunner, spline paths, and trajectory sequencing.",
    href: "/tutorials/autonomous-logic",
  },
  {
    icon: Cpu,
    title: "Sensor Integration",
    description:
      "Color sensors, distance sensors, encoders, and IMU — learn to read and use them effectively.",
    href: "/library",
  },
];

const highlights = [
  {
    icon: BookOpen,
    title: "Step-by-Step Tutorials",
    description: "Guided lessons from beginner to advanced, covering TeleOp, Autonomous, and control theory.",
  },
  {
    icon: Zap,
    title: "Copy-Paste Recipes",
    description: "Ready-to-use code snippets for common FTC tasks like linear slides, drivetrains, and servos.",
  },
  {
    icon: Users,
    title: "Built by FTC Teams",
    description: "Created by experienced FTC programmers who understand the challenges teams face.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_60%,var(--tw-gradient-from)_0%,transparent_100%)] from-indigo-500/10 dark:from-indigo-500/5" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
              FIRST Tech Challenge Programming
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Level Up Your{" "}
              <span className="text-indigo-600 dark:text-indigo-400">FTC Robot Code</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              A comprehensive resource hub for FTC teams. Learn Java programming,
              autonomous pathing, sensor integration, and advanced control theory
              — all in one place.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/tutorials"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Start Learning
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/library"
                className="inline-flex h-10 items-center justify-center rounded-lg border px-6 text-sm font-medium transition-colors hover:bg-accent"
              >
                Browse Code Library
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold">Core Topics</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href} className="group">
                <Card className="h-full transition-all hover:shadow-lg hover:border-indigo-500/50 hover:-translate-y-1 cursor-pointer">
                  <CardHeader>
                    <feature.icon className="mb-2 h-8 w-8 text-indigo-500" />
                    <CardTitle className="text-lg group-hover:text-indigo-500 transition-colors">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                    <div className="flex items-center gap-1 text-sm font-medium text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold">Why FTC Code Hub?</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950">
                  <item.icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
