# FTC Code Hub

A comprehensive programming resource hub for **FIRST Tech Challenge (FTC)** teams. Built with Next.js 15, TypeScript, and Tailwind CSS, FTC Code Hub provides step-by-step tutorials, a reusable code library, and an AI-powered code generator to help teams write better robot software.

## Features

- **Tutorials** — Structured lessons from beginner to advanced covering OpModes, TeleOp, Autonomous, PID control, and Odometry.
- **Code Library** — Ready-to-use Java code snippets for common FTC tasks (drivetrains, servos, sensors, linear slides).
- **AI Code Generator** — Claude-powered tool that generates FTC Java code from natural language descriptions.
- **Resources Page** — Curated links to official FTC documentation, tools, and community resources.
- **Dark/Light Mode** — Theme toggle with system preference detection via `next-themes`.
- **Responsive Design** — Mobile-first layout with a collapsible sidebar for tutorial navigation.
- **Syntax Highlighting** — `code-block` component with copy-to-clipboard functionality.
- **YouTube Embeds** — Embedded tutorial videos where relevant.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui (Badge, Button, Card, Input, Sheet) |
| Icons | Lucide React |
| Themes | next-themes |
| AI | Anthropic Claude API (code generation) |

## Project Structure

```
ftc-code-hub/
├── src/
│   ├── app/
│   │   ├── page.tsx                             # Home page (hero, features, highlights)
│   │   ├── layout.tsx                           # Root layout with navbar + footer
│   │   ├── globals.css                          # Global styles + CSS variables
│   │   ├── library/page.tsx                     # Code snippet library
│   │   ├── resources/page.tsx                   # External resource links
│   │   └── tutorials/
│   │       ├── layout.tsx                       # Tutorial layout with sidebar
│   │       ├── page.tsx                         # Tutorial index (all tutorials)
│   │       ├── getting-started/
│   │       │   ├── page.tsx                     # Your First OpMode
│   │       │   └── hardware-mapping/page.tsx    # Hardware mapping guide
│   │       ├── teleop-basics/page.tsx           # Gamepad input & TeleOp
│   │       ├── autonomous-logic/
│   │       │   ├── page.tsx                     # Autonomous programming
│   │       │   └── roadrunner/page.tsx          # RoadRunner path planning
│   │       └── advanced-control/
│   │           ├── page.tsx                     # PID control introduction
│   │           └── odometry/page.tsx            # Odometry & field positioning
│   ├── components/
│   │   ├── navbar.tsx                           # Top navigation bar
│   │   ├── footer.tsx                           # Site footer
│   │   ├── tutorials-sidebar.tsx                # Collapsible tutorial navigation
│   │   ├── code-block.tsx                       # Syntax-highlighted code + copy button
│   │   ├── ai-code-generator.tsx                # Claude AI code generation widget
│   │   ├── youtube-embed.tsx                    # YouTube video embed wrapper
│   │   ├── theme-provider.tsx                   # next-themes provider
│   │   ├── theme-toggle.tsx                     # Dark/light mode toggle button
│   │   └── ui/
│   │       ├── badge.tsx                        # Difficulty level badges
│   │       ├── button.tsx                       # Button component
│   │       ├── card.tsx                         # Tutorial/feature cards
│   │       ├── input.tsx                        # Text input
│   │       ├── separator.tsx                    # Horizontal divider
│   │       └── sheet.tsx                        # Mobile slide-out panel
│   └── lib/
│       └── utils.ts                             # cn() class name utility
├── public/
│   └── *.svg                                    # Static assets
├── components.json                              # shadcn/ui config
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

## Tutorial Coverage

| Tutorial | Level | Topics |
|---|---|---|
| Your First OpMode | Beginner | OpMode structure, hardware configuration, LinearOpMode |
| Hardware Mapping | Beginner | DcMotor, Servo, hardware map configuration |
| Gamepad Input & TeleOp | Beginner | Gamepad buttons, joysticks, triggers, drivetrain control |
| Autonomous Programming | Intermediate | Time-based, encoder-based, state machines |
| RoadRunner | Intermediate | Path planning, spline trajectories, trajectory sequencing |
| PID Control | Advanced | PID theory, motor control, tuning |
| Odometry | Advanced | Dead-wheel odometry, field-relative positioning |

## AI Code Generator

The `ai-code-generator` component allows users to describe what they want in plain English and receive ready-to-use FTC Java code:

- Enter a description (e.g., *"Write a TeleOp that drives a mecanum drivetrain with the left joystick and controls a linear slide with the right trigger"*).
- Claude generates properly structured Java code following FTC SDK conventions.
- Copy the output directly into OnBot Java or Android Studio.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment (for AI code generator)

Create `.env.local`:

```env
ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # Start development server (Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Who Is This For?

- FTC teams learning Java programming for the first time.
- Experienced programmers looking for ready-made code recipes.
- Coaches and mentors teaching FTC software development.
- Teams wanting to implement advanced control theory (PID, odometry) without starting from scratch.
