import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { AICodeGenerator } from "@/components/ai-code-generator";

const fullHardwareMapCode = `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.DcMotorSimple;
import com.qualcomm.robotcore.hardware.Servo;
import com.qualcomm.robotcore.hardware.ColorSensor;
import com.qualcomm.robotcore.hardware.DistanceSensor;
import com.qualcomm.robotcore.hardware.TouchSensor;
import com.qualcomm.hardware.rev.RevHubOrientationOnRobot;
import com.qualcomm.robotcore.hardware.IMU;
import org.firstinspires.ftc.robotcore.external.navigation.DistanceUnit;
import org.firstinspires.ftc.robotcore.external.navigation.AngleUnit;

@TeleOp(name = "Hardware Map Demo", group = "Tutorial")
public class HardwareMapDemo extends LinearOpMode {

    // Drive motors
    private DcMotor frontLeft;
    private DcMotor frontRight;
    private DcMotor backLeft;
    private DcMotor backRight;

    // Mechanism motors
    private DcMotor liftMotor;

    // Servos
    private Servo clawServo;
    private Servo wristServo;

    // Sensors
    private ColorSensor colorSensor;
    private DistanceSensor distanceSensor;
    private TouchSensor touchSensor;
    private IMU imu;

    @Override
    public void runOpMode() {
        // ---- DRIVE MOTORS ----
        // Names must match EXACTLY what you typed in the Robot Controller config
        frontLeft  = hardwareMap.get(DcMotor.class, "front_left");
        frontRight = hardwareMap.get(DcMotor.class, "front_right");
        backLeft   = hardwareMap.get(DcMotor.class, "back_left");
        backRight  = hardwareMap.get(DcMotor.class, "back_right");

        // Reverse motors on one side so all four drive forward together
        frontLeft.setDirection(DcMotorSimple.Direction.REVERSE);
        backLeft.setDirection(DcMotorSimple.Direction.REVERSE);

        // Set all motors to brake when power is zero
        frontLeft.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
        frontRight.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
        backLeft.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
        backRight.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        // ---- MECHANISM MOTOR ----
        liftMotor = hardwareMap.get(DcMotor.class, "lift_motor");
        liftMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        liftMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
        liftMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        // ---- SERVOS ----
        clawServo  = hardwareMap.get(Servo.class, "claw");
        wristServo = hardwareMap.get(Servo.class, "wrist");
        clawServo.setPosition(0.5);
        wristServo.setPosition(0.0);

        // ---- SENSORS ----
        colorSensor    = hardwareMap.get(ColorSensor.class, "color_sensor");
        distanceSensor = hardwareMap.get(DistanceSensor.class, "distance_sensor");
        touchSensor    = hardwareMap.get(TouchSensor.class, "touch_sensor");

        // ---- IMU ----
        imu = hardwareMap.get(IMU.class, "imu");
        IMU.Parameters imuParams = new IMU.Parameters(
            new RevHubOrientationOnRobot(
                RevHubOrientationOnRobot.LogoFacingDirection.UP,
                RevHubOrientationOnRobot.UsbFacingDirection.FORWARD
            )
        );
        imu.initialize(imuParams);

        telemetry.addData("Status", "All hardware initialized");
        telemetry.update();

        waitForStart();

        while (opModeIsActive()) {
            // Mecanum drive
            double y  = -gamepad1.left_stick_y;
            double x  =  gamepad1.left_stick_x * 1.1;
            double rx =  gamepad1.right_stick_x;

            double denominator = Math.max(Math.abs(y) + Math.abs(x) + Math.abs(rx), 1);
            frontLeft.setPower((y + x + rx) / denominator);
            backLeft.setPower((y - x + rx) / denominator);
            frontRight.setPower((y - x - rx) / denominator);
            backRight.setPower((y + x - rx) / denominator);

            // Lift control
            liftMotor.setPower(-gamepad2.left_stick_y * 0.8);

            // Claw control
            if (gamepad2.a) clawServo.setPosition(1.0);
            if (gamepad2.b) clawServo.setPosition(0.0);

            // Wrist control
            wristServo.setPosition(wristServo.getPosition() + (-gamepad2.right_stick_y * 0.005));

            // Sensor telemetry
            telemetry.addData("--- Drive ---", "");
            telemetry.addData("FL/FR", "%.2f / %.2f", frontLeft.getPower(), frontRight.getPower());
            telemetry.addData("BL/BR", "%.2f / %.2f", backLeft.getPower(), backRight.getPower());
            telemetry.addData("--- Lift ---", "");
            telemetry.addData("Position", liftMotor.getCurrentPosition());
            telemetry.addData("--- Sensors ---", "");
            telemetry.addData("Color R/G/B", "%d / %d / %d", colorSensor.red(), colorSensor.green(), colorSensor.blue());
            telemetry.addData("Distance", "%.1f cm", distanceSensor.getDistance(DistanceUnit.CM));
            telemetry.addData("Touch", touchSensor.isPressed() ? "PRESSED" : "not pressed");
            telemetry.addData("Heading", "%.1f deg", imu.getRobotYawPitchRollAngles().getYaw(AngleUnit.DEGREES));
            telemetry.update();
        }
    }
}`;

const configStepsCode = `// Step 1: Connect to Robot Controller phone/Control Hub
// Step 2: Open the menu → Configure Robot
// Step 3: Scan for devices
// Step 4: For each motor/servo/sensor, assign a name:
//
//   Control Hub Portal
//   └── Control Hub
//       ├── Motors
//       │   ├── Port 0 → "front_left"     (GoBILDA 5203)
//       │   ├── Port 1 → "front_right"    (GoBILDA 5203)
//       │   ├── Port 2 → "back_left"      (GoBILDA 5203)
//       │   └── Port 3 → "back_right"     (GoBILDA 5203)
//       ├── Servos
//       │   ├── Port 0 → "claw"           (Servo)
//       │   └── Port 1 → "wrist"          (Servo)
//       ├── I2C Bus 0
//       │   └── "imu"                     (REV Internal IMU)
//       ├── I2C Bus 1
//       │   └── "color_sensor"            (REV Color Sensor V3)
//       ├── Digital Devices
//       │   └── Port 0 → "touch_sensor"   (REV Touch Sensor)
//       └── Expansion Hub
//           └── Motors
//               └── Port 0 → "lift_motor" (GoBILDA 5203)
//
// Step 5: Save the configuration with a name like "CompBot"
// Step 6: The names you typed here are what you use in hardwareMap.get()`;

export default function HardwareMappingPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300">
          Beginner
        </Badge>
        <span className="text-sm text-muted-foreground">~20 min read</span>
      </div>

      <h1 className="text-3xl font-bold mb-4">Hardware Mapping</h1>
      <p className="text-muted-foreground mb-6 text-lg">
        The hardware map is the bridge between your code and the physical robot. Every motor,
        servo, and sensor needs to be configured with a name that your code uses to communicate with it.
      </p>

      <YouTubeEmbed videoId="MuLOo-kHkOE" title="FTC Hardware Configuration - How to Map Your Robot" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">How the Hardware Map Works</h2>
      <p className="mb-4">
        When you call <code className="text-sm bg-muted px-1.5 py-0.5 rounded">hardwareMap.get()</code>, the
        FTC SDK looks up the string name you provide and returns the hardware object connected to that port.
        The name in your code <strong>must match exactly</strong> with the name in your Robot Controller configuration.
      </p>
      <div className="not-prose my-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border-2 border-indigo-500/30 p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Physical Port</p>
          <p className="font-mono font-semibold">Motor Port 0</p>
        </div>
        <div className="flex items-center justify-center text-2xl text-indigo-500">→</div>
        <div className="rounded-lg border-2 border-indigo-500/30 p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Config Name</p>
          <p className="font-mono font-semibold">&quot;front_left&quot;</p>
        </div>
      </div>
      <div className="not-prose my-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border-2 border-indigo-500/30 p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Config Name</p>
          <p className="font-mono font-semibold">&quot;front_left&quot;</p>
        </div>
        <div className="flex items-center justify-center text-2xl text-indigo-500">→</div>
        <div className="rounded-lg border-2 border-indigo-500/30 p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">Java Code</p>
          <p className="font-mono text-sm font-semibold">hardwareMap.get(&quot;front_left&quot;)</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Configuring on the Robot Controller</h2>
      <p className="mb-4">
        Before writing code, you need to create a hardware configuration on the Robot Controller app
        or the Driver Station. Here is what a typical configuration looks like:
      </p>

      <CodeBlock code={configStepsCode} language="text" filename="Robot Configuration Layout" />

      <YouTubeEmbed videoId="GJ1Lmyhr7rc" title="How to Configure Hardware on FTC Control Hub" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Common Hardware Types</h2>
      <div className="not-prose my-4 overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 px-3 font-semibold">Hardware</th>
              <th className="text-left py-2 px-3 font-semibold">Java Class</th>
              <th className="text-left py-2 px-3 font-semibold">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-2 px-3">DC Motor</td>
              <td className="py-2 px-3 font-mono text-xs">DcMotor.class</td>
              <td className="py-2 px-3 font-mono text-xs">hardwareMap.get(DcMotor.class, &quot;motor&quot;)</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-3">Servo</td>
              <td className="py-2 px-3 font-mono text-xs">Servo.class</td>
              <td className="py-2 px-3 font-mono text-xs">hardwareMap.get(Servo.class, &quot;claw&quot;)</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-3">Color Sensor</td>
              <td className="py-2 px-3 font-mono text-xs">ColorSensor.class</td>
              <td className="py-2 px-3 font-mono text-xs">hardwareMap.get(ColorSensor.class, &quot;color&quot;)</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-3">Distance Sensor</td>
              <td className="py-2 px-3 font-mono text-xs">DistanceSensor.class</td>
              <td className="py-2 px-3 font-mono text-xs">hardwareMap.get(DistanceSensor.class, &quot;dist&quot;)</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-3">Touch Sensor</td>
              <td className="py-2 px-3 font-mono text-xs">TouchSensor.class</td>
              <td className="py-2 px-3 font-mono text-xs">hardwareMap.get(TouchSensor.class, &quot;touch&quot;)</td>
            </tr>
            <tr className="border-b">
              <td className="py-2 px-3">IMU</td>
              <td className="py-2 px-3 font-mono text-xs">IMU.class</td>
              <td className="py-2 px-3 font-mono text-xs">hardwareMap.get(IMU.class, &quot;imu&quot;)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Full Sample Code</h2>
      <p className="mb-4">
        This complete OpMode shows how to initialize every common hardware type and use them
        in a TeleOp loop. Copy this as a starting template and remove what you don&apos;t need.
      </p>

      <CodeBlock code={fullHardwareMapCode} language="java" filename="HardwareMapDemo.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Common Mistakes</h2>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Name mismatch</strong> — &quot;Left_Motor&quot; in config but &quot;left_motor&quot; in code. Names are case-sensitive.</li>
        <li><strong>Wrong class type</strong> — Using <code className="text-sm bg-muted px-1.5 py-0.5 rounded">DcMotor.class</code> for a servo will crash on init.</li>
        <li><strong>Forgetting to save config</strong> — Always tap Save after making changes in the Robot Controller.</li>
        <li><strong>Wrong hub</strong> — If using an Expansion Hub, make sure the device is listed under the correct hub in your config.</li>
      </ul>

      <AICodeGenerator />
    </div>
  );
}
