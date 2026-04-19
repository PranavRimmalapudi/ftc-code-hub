import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";

const firstOpModeCode = `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;

@TeleOp(name = "My First OpMode", group = "Tutorial")
public class MyFirstOpMode extends LinearOpMode {

    // Declare hardware
    private DcMotor leftMotor;
    private DcMotor rightMotor;

    @Override
    public void runOpMode() {
        // Initialize hardware from the hardware map
        leftMotor  = hardwareMap.get(DcMotor.class, "left_motor");
        rightMotor = hardwareMap.get(DcMotor.class, "right_motor");

        // Reverse one motor so both sides drive forward
        rightMotor.setDirection(DcMotor.Direction.REVERSE);

        telemetry.addData("Status", "Initialized");
        telemetry.update();

        // Wait for the driver to press START
        waitForStart();

        // Main loop
        while (opModeIsActive()) {
            double drive = -gamepad1.left_stick_y;
            double turn  =  gamepad1.right_stick_x;

            leftMotor.setPower(drive + turn);
            rightMotor.setPower(drive - turn);

            telemetry.addData("Drive", drive);
            telemetry.addData("Turn", turn);
            telemetry.update();
        }
    }
}`;

const hardwareMapCode = `// The hardware map connects code names to physical ports.
// Configure these in the Robot Controller app under "Configure Robot".
//
// Example configuration:
//   left_motor  → Control Hub Port 0
//   right_motor → Control Hub Port 1

DcMotor motor = hardwareMap.get(DcMotor.class, "left_motor");
Servo claw    = hardwareMap.get(Servo.class, "claw");
ColorSensor color = hardwareMap.get(ColorSensor.class, "color_sensor");`;

export default function GettingStartedPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300">
          Beginner
        </Badge>
        <span className="text-sm text-muted-foreground">~15 min read</span>
      </div>

      <h1 className="text-3xl font-bold mb-4">Your First OpMode</h1>

      <p className="text-muted-foreground mb-6 text-lg">
        In this tutorial, you&apos;ll learn how to create a basic TeleOp OpMode that
        reads gamepad input and drives a two-motor robot. This is the foundation
        for all FTC programming.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">What is an OpMode?</h2>
      <p className="mb-4">
        An <strong>OpMode</strong> (Operational Mode) is the entry point for your robot code.
        FTC provides two base classes:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li><code className="text-sm bg-muted px-1.5 py-0.5 rounded">LinearOpMode</code> — runs sequentially, best for beginners</li>
        <li><code className="text-sm bg-muted px-1.5 py-0.5 rounded">OpMode</code> — event-driven with init/loop callbacks</li>
      </ul>
      <p className="mb-4">
        We recommend starting with <code className="text-sm bg-muted px-1.5 py-0.5 rounded">LinearOpMode</code> as
        it&apos;s easier to follow the control flow.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Full Example: Tank Drive TeleOp</h2>
      <p className="mb-4">
        Here&apos;s a complete OpMode that creates a simple tank drive controlled by the gamepad:
      </p>

      <CodeBlock
        code={firstOpModeCode}
        language="java"
        filename="MyFirstOpMode.java"
      />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Understanding the Hardware Map</h2>
      <p className="mb-4">
        The <strong>hardware map</strong> is how your code talks to physical hardware.
        Each device gets a string name that must match the configuration on your Robot Controller.
      </p>

      <CodeBlock
        code={hardwareMapCode}
        language="java"
        filename="HardwareMapExamples.java"
      />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Key Concepts</h2>
      <div className="grid gap-4 sm:grid-cols-2 not-prose mb-8">
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-1">waitForStart()</h3>
          <p className="text-sm text-muted-foreground">
            Pauses execution until the driver presses the START button on the Driver Station.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-1">opModeIsActive()</h3>
          <p className="text-sm text-muted-foreground">
            Returns true while the OpMode is running. Use this in your while loop condition.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-1">telemetry</h3>
          <p className="text-sm text-muted-foreground">
            Sends data to the Driver Station screen for debugging. Call update() to push data.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold mb-1">gamepad1 / gamepad2</h3>
          <p className="text-sm text-muted-foreground">
            Objects representing the two gamepads. Access sticks, buttons, and triggers directly.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Next Steps</h2>
      <p>
        Now that you have a working OpMode, try modifying the drive code to use
        arcade drive (one stick for drive + turn) or experiment with the
        hardware map by adding a servo.
      </p>
    </div>
  );
}
