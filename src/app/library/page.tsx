"use client";

import { useState } from "react";
import { Search, Copy, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Recipe {
  title: string;
  description: string;
  tags: string[];
  code: string;
  filename: string;
}

const recipes: Recipe[] = [
  {
    title: "Color Sensor Reading",
    description: "Read RGB and distance values from a REV Color Sensor V3.",
    tags: ["Sensor", "Beginner"],
    filename: "ColorSensorExample.java",
    code: `ColorSensor colorSensor = hardwareMap.get(ColorSensor.class, "color_sensor");

while (opModeIsActive()) {
    int red   = colorSensor.red();
    int green = colorSensor.green();
    int blue  = colorSensor.blue();

    telemetry.addData("Red", red);
    telemetry.addData("Green", green);
    telemetry.addData("Blue", blue);
    telemetry.update();
}`,
  },
  {
    title: "Linear Slide with Limits",
    description: "Control a linear slide motor with upper and lower limit switches.",
    tags: ["Mechanism", "Intermediate"],
    filename: "LinearSlide.java",
    code: `DcMotor slideMotor = hardwareMap.get(DcMotor.class, "slide");
DigitalChannel upperLimit = hardwareMap.get(DigitalChannel.class, "upper_limit");
DigitalChannel lowerLimit = hardwareMap.get(DigitalChannel.class, "lower_limit");

slideMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

while (opModeIsActive()) {
    double power = -gamepad2.left_stick_y;

    // Prevent moving past limits
    if (power > 0 && !upperLimit.getState()) power = 0;
    if (power < 0 && !lowerLimit.getState()) power = 0;

    slideMotor.setPower(power);
}`,
  },
  {
    title: "Mecanum Drive",
    description: "Field-centric mecanum drivetrain using the IMU for heading correction.",
    tags: ["Drivetrain", "Intermediate"],
    filename: "MecanumDrive.java",
    code: `DcMotor fl = hardwareMap.get(DcMotor.class, "front_left");
DcMotor fr = hardwareMap.get(DcMotor.class, "front_right");
DcMotor bl = hardwareMap.get(DcMotor.class, "back_left");
DcMotor br = hardwareMap.get(DcMotor.class, "back_right");
IMU imu = hardwareMap.get(IMU.class, "imu");

while (opModeIsActive()) {
    double y  = -gamepad1.left_stick_y;
    double x  =  gamepad1.left_stick_x * 1.1; // counteract imperfect strafing
    double rx =  gamepad1.right_stick_x;

    double heading = imu.getRobotYawPitchRollAngles().getYaw(AngleUnit.RADIANS);

    // Rotate input by heading for field-centric
    double rotX = x * Math.cos(-heading) - y * Math.sin(-heading);
    double rotY = x * Math.sin(-heading) + y * Math.cos(-heading);

    double denom = Math.max(Math.abs(rotY) + Math.abs(rotX) + Math.abs(rx), 1);
    fl.setPower((rotY + rotX + rx) / denom);
    bl.setPower((rotY - rotX + rx) / denom);
    fr.setPower((rotY - rotX - rx) / denom);
    br.setPower((rotY + rotX - rx) / denom);
}`,
  },
  {
    title: "Servo Toggle",
    description: "Toggle a servo between two positions with a button press and debounce.",
    tags: ["Mechanism", "Beginner"],
    filename: "ServoToggle.java",
    code: `Servo claw = hardwareMap.get(Servo.class, "claw");
boolean clawOpen = false;
boolean previousA = false;

while (opModeIsActive()) {
    boolean currentA = gamepad1.a;

    // Detect rising edge (button just pressed)
    if (currentA && !previousA) {
        clawOpen = !clawOpen;
        claw.setPosition(clawOpen ? 0.6 : 0.0);
    }

    previousA = currentA;
}`,
  },
  {
    title: "Encoder-Based Driving",
    description: "Drive a specific distance using motor encoders instead of time-based control.",
    tags: ["Drivetrain", "Intermediate"],
    filename: "EncoderDrive.java",
    code: `static final double COUNTS_PER_REV  = 537.7; // GoBILDA 312 RPM
static final double WHEEL_DIAMETER  = 96.0;  // mm
static final double COUNTS_PER_MM   = COUNTS_PER_REV / (WHEEL_DIAMETER * Math.PI);

public void driveDistance(double mm, double power) {
    int target = (int)(mm * COUNTS_PER_MM);

    leftMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
    rightMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);

    leftMotor.setTargetPosition(target);
    rightMotor.setTargetPosition(target);

    leftMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
    rightMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);

    leftMotor.setPower(power);
    rightMotor.setPower(power);

    while (opModeIsActive() && leftMotor.isBusy() && rightMotor.isBusy()) {
        telemetry.addData("Target", target);
        telemetry.addData("Left",  leftMotor.getCurrentPosition());
        telemetry.addData("Right", rightMotor.getCurrentPosition());
        telemetry.update();
    }

    leftMotor.setPower(0);
    rightMotor.setPower(0);
}`,
  },
  {
    title: "Distance Sensor Obstacle Detection",
    description: "Use a REV 2m Distance Sensor to detect and avoid obstacles.",
    tags: ["Sensor", "Beginner"],
    filename: "DistanceSensor.java",
    code: `DistanceSensor frontSensor = hardwareMap.get(DistanceSensor.class, "front_distance");

while (opModeIsActive()) {
    double distance = frontSensor.getDistance(DistanceUnit.CM);

    if (distance < 15) {
        // Too close — stop!
        leftMotor.setPower(0);
        rightMotor.setPower(0);
        telemetry.addData("Status", "OBSTACLE DETECTED");
    } else {
        double drive = -gamepad1.left_stick_y;
        double turn  =  gamepad1.right_stick_x;
        leftMotor.setPower(drive + turn);
        rightMotor.setPower(drive - turn);
    }

    telemetry.addData("Distance (cm)", "%.1f", distance);
    telemetry.update();
}`,
  },
];

const tagColors: Record<string, string> = {
  Sensor: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  Mechanism: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300",
  Drivetrain: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
  Beginner: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  Intermediate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
  Advanced: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
};

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(recipe.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          {recipe.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className={tagColors[tag] || ""}>
              {tag}
            </Badge>
          ))}
        </div>
        <CardTitle className="text-base">{recipe.title}</CardTitle>
        <CardDescription>{recipe.description}</CardDescription>
      </CardHeader>
      {expanded && (
        <CardContent>
          <div className="relative rounded-lg bg-slate-950 text-slate-50 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
              <span>{recipe.filename}</span>
              <button
                onClick={(e) => { e.stopPropagation(); handleCopy(); }}
                className="flex items-center gap-1 rounded px-2 py-1 hover:bg-slate-800"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
              <code>{recipe.code}</code>
            </pre>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default function LibraryPage() {
  const [search, setSearch] = useState("");

  const filtered = recipes.filter(
    (r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Code Library</h1>
      <p className="text-muted-foreground mb-6">
        Ready-to-use code recipes for common FTC tasks. Click a card to expand the code.
      </p>

      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search recipes (e.g. sensor, drivetrain, PID...)"
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.title} recipe={recipe} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12">
          No recipes found matching &quot;{search}&quot;
        </p>
      )}
    </div>
  );
}
