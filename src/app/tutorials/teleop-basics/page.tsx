import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";

const gamepadCode = `// Joystick values range from -1.0 to 1.0
double drive = -gamepad1.left_stick_y;   // Forward/backward
double strafe = gamepad1.left_stick_x;   // Left/right
double turn = gamepad1.right_stick_x;    // Rotation

// Button examples
if (gamepad1.a) {
    clawServo.setPosition(CLAW_OPEN);
}
if (gamepad1.b) {
    clawServo.setPosition(CLAW_CLOSED);
}

// Trigger (analog 0.0 - 1.0)
double liftPower = gamepad1.right_trigger - gamepad1.left_trigger;
liftMotor.setPower(liftPower);`;

export default function TeleopBasicsPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300">
          Beginner
        </Badge>
      </div>

      <h1 className="text-3xl font-bold mb-4">Gamepad Input & TeleOp</h1>
      <p className="text-muted-foreground mb-6 text-lg">
        Learn how to read gamepad inputs and translate them into robot actions.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Reading the Gamepad</h2>
      <p className="mb-4">
        FTC provides <code className="text-sm bg-muted px-1.5 py-0.5 rounded">gamepad1</code> and <code className="text-sm bg-muted px-1.5 py-0.5 rounded">gamepad2</code> objects
        with properties for every button, stick, and trigger.
      </p>

      <CodeBlock code={gamepadCode} language="java" filename="GamepadExamples.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Tips</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Always negate <code className="text-sm bg-muted px-1.5 py-0.5 rounded">left_stick_y</code> — pushing the stick forward gives a negative value.</li>
        <li>Use triggers for analog control (variable speed) and buttons for binary actions (open/close).</li>
        <li>Split controls between gamepad1 (driver) and gamepad2 (operator) for complex robots.</li>
      </ul>
    </div>
  );
}
