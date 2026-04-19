import { ExternalLink } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const resources = [
  {
    category: "Official FIRST Resources",
    items: [
      {
        title: "FIRST Tech Challenge Documentation",
        description: "Official FTC documentation including game manuals, SDK docs, and competition rules.",
        url: "https://ftc-docs.firstinspires.org/",
        tags: ["Official"],
      },
      {
        title: "FTC SDK GitHub Repository",
        description: "The official FTC Robot Controller SDK source code and examples.",
        url: "https://github.com/FIRST-Tech-Challenge/FtcRobotController",
        tags: ["Official", "SDK"],
      },
      {
        title: "Game Manual 0 (GM0)",
        description: "Community-maintained guide covering mechanical, electrical, and software aspects of FTC.",
        url: "https://gm0.org/",
        tags: ["Community", "Essential"],
      },
    ],
  },
  {
    category: "Libraries & Frameworks",
    items: [
      {
        title: "FTCLib",
        description: "A comprehensive library with command-based OpModes, PID controllers, geometry, and more.",
        url: "https://ftclib.org/",
        tags: ["Library"],
      },
      {
        title: "Road Runner",
        description: "Advanced motion planning library for FTC with trajectory generation and path following.",
        url: "https://learnroadrunner.com/",
        tags: ["Library", "Pathing"],
      },
      {
        title: "Pedro Pathing",
        description: "Alternative path-following library built for ease of use and reliability.",
        url: "https://pedropathing.com/",
        tags: ["Library", "Pathing"],
      },
      {
        title: "EasyOpenCV",
        description: "Simplified OpenCV integration for FTC, enabling camera-based vision processing.",
        url: "https://github.com/OpenFTC/EasyOpenCV",
        tags: ["Library", "Vision"],
      },
    ],
  },
  {
    category: "Learning & Tutorials",
    items: [
      {
        title: "FTC Programming Tutorial (YouTube)",
        description: "Video series covering Java programming fundamentals for FTC teams.",
        url: "https://www.youtube.com/results?search_query=ftc+programming+tutorial",
        tags: ["Video"],
      },
      {
        title: "CTRL ALT FTC",
        description: "Community guides and resources on various FTC programming topics.",
        url: "https://www.ctrlaltftc.com/",
        tags: ["Community"],
      },
    ],
  },
  {
    category: "Tools",
    items: [
      {
        title: "Android Studio",
        description: "The recommended IDE for FTC Java development. Full IntelliSense and debugging support.",
        url: "https://developer.android.com/studio",
        tags: ["Tool"],
      },
      {
        title: "REV Hardware Client",
        description: "Firmware management and diagnostics tool for REV Control Hubs and Expansion Hubs.",
        url: "https://docs.revrobotics.com/rev-hardware-client",
        tags: ["Tool", "Hardware"],
      },
      {
        title: "MeepMeep",
        description: "Road Runner trajectory visualization tool — plan paths without deploying to the robot.",
        url: "https://github.com/NoahBres/MeepMeep",
        tags: ["Tool", "Pathing"],
      },
    ],
  },
];

const tagColor: Record<string, string> = {
  Official: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  Community: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  Essential: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300",
  Library: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
  SDK: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  Pathing: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300",
  Vision: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300",
  Video: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  Tool: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
  Hardware: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Resources</h1>
      <p className="text-muted-foreground mb-8">
        Essential links, libraries, and tools for FTC programming.
      </p>

      {resources.map((section) => (
        <div key={section.category} className="mb-10">
          <h2 className="text-xl font-semibold mb-4">{section.category}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Card className="h-full transition-all hover:shadow-md hover:border-indigo-500/50 group">
                  <CardHeader>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className={tagColor[tag] || ""}>
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="text-base flex items-center gap-2">
                      {item.title}
                      <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
