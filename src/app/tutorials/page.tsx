import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const tutorials = [
  {
    title: "Your First OpMode",
    description: "Learn the basics of creating an OpMode, configuring hardware, and running code on your robot.",
    href: "/tutorials/getting-started",
    level: "Beginner",
  },
  {
    title: "Gamepad Input & TeleOp",
    description: "Handle gamepad buttons, joysticks, and triggers to control your robot during the driver-controlled period.",
    href: "/tutorials/teleop-basics",
    level: "Beginner",
  },
  {
    title: "Autonomous Programming",
    description: "Write time-based and encoder-based autonomous routines. Introduction to state machines.",
    href: "/tutorials/autonomous-logic",
    level: "Intermediate",
  },
  {
    title: "PID Control & Odometry",
    description: "Implement PID controllers for precise motor control and use odometry for field-relative positioning.",
    href: "/tutorials/advanced-control",
    level: "Advanced",
  },
];

const levelColor: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  Intermediate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
  Advanced: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
};

export default function TutorialsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Tutorials</h1>
      <p className="text-muted-foreground mb-8">
        Start from the basics and work your way up to advanced control theory.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {tutorials.map((t) => (
          <Link key={t.href} href={t.href} className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:border-indigo-500/50 hover:-translate-y-0.5 cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between mb-1">
                  <CardTitle className="text-base group-hover:text-indigo-500 transition-colors">{t.title}</CardTitle>
                  <Badge variant="secondary" className={levelColor[t.level]}>{t.level}</Badge>
                </div>
                <CardDescription>{t.description}</CardDescription>
                <div className="flex items-center gap-1 text-sm font-medium text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                  Start tutorial <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
