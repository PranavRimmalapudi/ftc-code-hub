import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { AICodeGenerator } from "@/components/ai-code-generator";

const threeWheelCode = `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.HardwareMap;

public class ThreeWheelOdometry {

    // Dead wheel encoders plugged into motor encoder ports
    private DcMotor leftEncoder;
    private DcMotor rightEncoder;
    private DcMotor centerEncoder;

    // Robot position on the field
    private double x = 0;
    private double y = 0;
    private double heading = 0;

    // Previous encoder readings
    private int prevLeft = 0;
    private int prevRight = 0;
    private int prevCenter = 0;

    // Constants - MUST be tuned for your robot
    static final double TICKS_PER_REV = 8192;              // REV through-bore encoder
    static final double WHEEL_DIAMETER = 1.378;             // 35mm dead wheels in inches
    static final double INCHES_PER_TICK = (WHEEL_DIAMETER * Math.PI) / TICKS_PER_REV;

    // Distance between left and right wheels (center-to-center, in inches)
    static final double TRACK_WIDTH = 12.0;

    // Distance from the center of rotation to the center (strafe) wheel
    static final double CENTER_WHEEL_OFFSET = 6.0;

    public ThreeWheelOdometry(HardwareMap hardwareMap) {
        // These use motor encoder ports but are NOT connected to motors
        // They are connected to dead wheel encoders
        leftEncoder   = hardwareMap.get(DcMotor.class, "left_encoder");
        rightEncoder  = hardwareMap.get(DcMotor.class, "right_encoder");
        centerEncoder = hardwareMap.get(DcMotor.class, "center_encoder");

        // Reset encoders
        leftEncoder.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        rightEncoder.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        centerEncoder.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);

        leftEncoder.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
        rightEncoder.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
        centerEncoder.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
    }

    // Call this method every loop iteration to update the robot's position
    public void update() {
        // Read current encoder positions
        int currLeft   = leftEncoder.getCurrentPosition();
        int currRight  = rightEncoder.getCurrentPosition();
        int currCenter = centerEncoder.getCurrentPosition();

        // Calculate change since last update
        int deltaLeft   = currLeft - prevLeft;
        int deltaRight  = currRight - prevRight;
        int deltaCenter = currCenter - prevCenter;

        // Save current values for next iteration
        prevLeft   = currLeft;
        prevRight  = currRight;
        prevCenter = currCenter;

        // Convert ticks to inches
        double leftDist   = deltaLeft * INCHES_PER_TICK;
        double rightDist  = deltaRight * INCHES_PER_TICK;
        double centerDist = deltaCenter * INCHES_PER_TICK;

        // Calculate heading change from the difference between left and right wheels
        double deltaHeading = (rightDist - leftDist) / TRACK_WIDTH;

        // Calculate forward distance (average of left and right)
        double forwardDist = (leftDist + rightDist) / 2.0;

        // Calculate strafe distance
        // Subtract the arc component caused by turning
        double strafeDist = centerDist - (CENTER_WHEEL_OFFSET * deltaHeading);

        // Use the average heading for more accurate position update
        double avgHeading = heading + deltaHeading / 2.0;

        // Update global position using rotation matrix
        x += forwardDist * Math.cos(avgHeading) - strafeDist * Math.sin(avgHeading);
        y += forwardDist * Math.sin(avgHeading) + strafeDist * Math.cos(avgHeading);
        heading += deltaHeading;
    }

    public double getX() { return x; }
    public double getY() { return y; }
    public double getHeading() { return heading; }
    public double getHeadingDegrees() { return Math.toDegrees(heading); }

    public void reset() {
        x = 0;
        y = 0;
        heading = 0;
        prevLeft = leftEncoder.getCurrentPosition();
        prevRight = rightEncoder.getCurrentPosition();
        prevCenter = centerEncoder.getCurrentPosition();
    }

    public void setPosition(double x, double y, double headingRadians) {
        this.x = x;
        this.y = y;
        this.heading = headingRadians;
    }
}`;

const twoWheelIMUCode = `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.HardwareMap;
import com.qualcomm.robotcore.hardware.IMU;
import com.qualcomm.hardware.rev.RevHubOrientationOnRobot;
import org.firstinspires.ftc.robotcore.external.navigation.AngleUnit;

public class TwoWheelOdometry {

    private DcMotor parallelEncoder;   // Parallel to driving direction
    private DcMotor perpendicularEncoder; // Perpendicular (strafe) direction
    private IMU imu;

    private double x = 0;
    private double y = 0;
    private double heading = 0;

    private int prevParallel = 0;
    private int prevPerpendicular = 0;
    private double prevHeading = 0;

    static final double TICKS_PER_REV = 8192;
    static final double WHEEL_DIAMETER = 1.378;
    static final double INCHES_PER_TICK = (WHEEL_DIAMETER * Math.PI) / TICKS_PER_REV;
    static final double PERPENDICULAR_OFFSET = 6.0;

    public TwoWheelOdometry(HardwareMap hardwareMap) {
        parallelEncoder = hardwareMap.get(DcMotor.class, "parallel_encoder");
        perpendicularEncoder = hardwareMap.get(DcMotor.class, "perpendicular_encoder");

        imu = hardwareMap.get(IMU.class, "imu");
        IMU.Parameters params = new IMU.Parameters(
            new RevHubOrientationOnRobot(
                RevHubOrientationOnRobot.LogoFacingDirection.UP,
                RevHubOrientationOnRobot.UsbFacingDirection.FORWARD
            )
        );
        imu.initialize(params);

        parallelEncoder.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        perpendicularEncoder.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        parallelEncoder.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
        perpendicularEncoder.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
    }

    public void update() {
        int currParallel = parallelEncoder.getCurrentPosition();
        int currPerpendicular = perpendicularEncoder.getCurrentPosition();
        double currHeading = imu.getRobotYawPitchRollAngles().getYaw(AngleUnit.RADIANS);

        int deltaParallel = currParallel - prevParallel;
        int deltaPerpendicular = currPerpendicular - prevPerpendicular;
        double deltaHeading = currHeading - prevHeading;

        prevParallel = currParallel;
        prevPerpendicular = currPerpendicular;
        prevHeading = currHeading;

        double forwardDist = deltaParallel * INCHES_PER_TICK;
        double strafeDist = (deltaPerpendicular * INCHES_PER_TICK)
                          - (PERPENDICULAR_OFFSET * deltaHeading);

        double avgHeading = heading + deltaHeading / 2.0;

        x += forwardDist * Math.cos(avgHeading) - strafeDist * Math.sin(avgHeading);
        y += forwardDist * Math.sin(avgHeading) + strafeDist * Math.cos(avgHeading);
        heading = currHeading;
    }

    public double getX() { return x; }
    public double getY() { return y; }
    public double getHeadingDegrees() { return Math.toDegrees(heading); }

    public void reset() {
        x = 0;
        y = 0;
        heading = 0;
        imu.resetYaw();
        prevParallel = parallelEncoder.getCurrentPosition();
        prevPerpendicular = perpendicularEncoder.getCurrentPosition();
        prevHeading = 0;
    }
}`;

const usageCode = `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.DcMotorSimple;

@TeleOp(name = "Odometry Test", group = "Tutorial")
public class OdometryTest extends LinearOpMode {

    private DcMotor frontLeft, frontRight, backLeft, backRight;
    private ThreeWheelOdometry odometry;

    @Override
    public void runOpMode() {
        frontLeft  = hardwareMap.get(DcMotor.class, "front_left");
        frontRight = hardwareMap.get(DcMotor.class, "front_right");
        backLeft   = hardwareMap.get(DcMotor.class, "back_left");
        backRight  = hardwareMap.get(DcMotor.class, "back_right");

        frontLeft.setDirection(DcMotorSimple.Direction.REVERSE);
        backLeft.setDirection(DcMotorSimple.Direction.REVERSE);

        odometry = new ThreeWheelOdometry(hardwareMap);

        telemetry.addData("Status", "Ready - drive the robot around!");
        telemetry.update();

        waitForStart();

        while (opModeIsActive()) {
            // Update position every loop
            odometry.update();

            // Standard mecanum drive
            double y  = -gamepad1.left_stick_y;
            double x  =  gamepad1.left_stick_x * 1.1;
            double rx =  gamepad1.right_stick_x;

            double denominator = Math.max(Math.abs(y) + Math.abs(x) + Math.abs(rx), 1);
            frontLeft.setPower((y + x + rx) / denominator);
            backLeft.setPower((y - x + rx) / denominator);
            frontRight.setPower((y - x - rx) / denominator);
            backRight.setPower((y + x - rx) / denominator);

            // Reset position with back button
            if (gamepad1.back) {
                odometry.reset();
            }

            // Display position data
            telemetry.addData("X (inches)", "%.2f", odometry.getX());
            telemetry.addData("Y (inches)", "%.2f", odometry.getY());
            telemetry.addData("Heading (deg)", "%.2f", odometry.getHeadingDegrees());
            telemetry.addLine();
            telemetry.addData("Tip", "Press BACK to reset position");
            telemetry.update();
        }
    }
}`;

export default function OdometryPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300">
          Advanced
        </Badge>
        <span className="text-sm text-muted-foreground">~25 min read</span>
      </div>

      <h1 className="text-3xl font-bold mb-4">Odometry</h1>
      <p className="text-muted-foreground mb-6 text-lg">
        Odometry uses encoder wheels to track your robot&apos;s exact position on the field.
        This enables precise autonomous routines that don&apos;t drift between matches.
      </p>

      <YouTubeEmbed videoId="vkQ1YmkKVuY" title="FTC Odometry Explained - Dead Wheels and Position Tracking" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">What is Odometry?</h2>
      <p className="mb-4">
        Odometry is the process of estimating your robot&apos;s position (X, Y, and heading) by
        measuring how far each wheel has rolled. Unlike motor encoders, odometry uses
        <strong> dead wheels</strong> (unpowered wheels with encoders) that roll freely on the ground
        for more accurate measurements.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Dead Wheel Configurations</h2>
      <div className="not-prose my-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border-2 border-indigo-500/30 p-5">
          <p className="font-semibold text-lg mb-2">Three-Wheel</p>
          <p className="text-sm text-muted-foreground mb-3">
            Two parallel wheels (left + right) measure forward movement and heading.
            One perpendicular wheel measures strafing. No IMU needed.
          </p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>+ Most accurate heading</li>
            <li>+ No sensor drift over time</li>
            <li>- Requires 3 encoder ports</li>
          </ul>
        </div>
        <div className="rounded-lg border-2 border-indigo-500/30 p-5">
          <p className="font-semibold text-lg mb-2">Two-Wheel + IMU</p>
          <p className="text-sm text-muted-foreground mb-3">
            One parallel wheel measures forward distance. One perpendicular wheel measures strafing.
            The IMU provides heading.
          </p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>+ Only 2 encoder ports needed</li>
            <li>+ Simpler hardware setup</li>
            <li>- IMU can drift over long matches</li>
          </ul>
        </div>
      </div>

      <YouTubeEmbed videoId="ixBMIimu4wY" title="How to Build and Mount Dead Wheels for FTC" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">The Math Behind It</h2>
      <p className="mb-4">
        Every loop iteration, the odometry system:
      </p>
      <ol className="list-decimal pl-6 space-y-2 mb-6">
        <li><strong>Reads encoder changes</strong> — how many ticks each wheel moved since the last update</li>
        <li><strong>Converts to distances</strong> — ticks to inches using wheel diameter and ticks-per-revolution</li>
        <li><strong>Calculates heading change</strong> — from the difference between left and right wheel distances divided by the track width</li>
        <li><strong>Calculates forward and strafe distances</strong> — forward is the average of left/right, strafe accounts for turning arc</li>
        <li><strong>Rotates into global coordinates</strong> — uses a rotation matrix with the average heading to convert robot-relative movement into field-relative X/Y changes</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Three-Wheel Odometry Implementation</h2>
      <p className="mb-4">
        This is the full three-wheel odometry class. It reads three encoders and maintains
        the robot&apos;s X, Y, and heading on the field.
      </p>

      <CodeBlock code={threeWheelCode} language="java" filename="ThreeWheelOdometry.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Two-Wheel + IMU Implementation</h2>
      <p className="mb-4">
        If you only have two dead wheels, you can use the Control Hub&apos;s built-in IMU for heading.
      </p>

      <CodeBlock code={twoWheelIMUCode} language="java" filename="TwoWheelOdometry.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Full Sample: Using Odometry in TeleOp</h2>
      <p className="mb-4">
        This OpMode initializes the odometry system, drives a mecanum robot,
        and displays the live position on the Driver Station. Great for testing your setup.
      </p>

      <CodeBlock code={usageCode} language="java" filename="OdometryTest.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Tuning Your Dead Wheels</h2>
      <div className="not-prose my-4 space-y-3">
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">1. Measure TRACK_WIDTH</p>
          <p className="text-sm text-muted-foreground">
            Measure the distance between your left and right dead wheels, center-to-center, in inches.
            This is the most critical measurement.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">2. Measure CENTER_WHEEL_OFFSET</p>
          <p className="text-sm text-muted-foreground">
            Measure the distance from the center of rotation (midpoint between left/right wheels)
            to the center (strafe) wheel.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">3. Verify TICKS_PER_REV</p>
          <p className="text-sm text-muted-foreground">
            REV through-bore encoders are 8192 ticks/rev. Other encoders vary. Check the datasheet.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">4. Straight Line Test</p>
          <p className="text-sm text-muted-foreground">
            Push the robot forward exactly 48 inches (use a tape measure). The Y value on telemetry
            should read close to 48. Adjust WHEEL_DIAMETER if not.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">5. Spin Test</p>
          <p className="text-sm text-muted-foreground">
            Spin the robot exactly 10 full rotations (3600 degrees). The heading should read
            close to 3600. Adjust TRACK_WIDTH if not.
          </p>
        </div>
      </div>

      <YouTubeEmbed videoId="F1SPa2cEQ8o" title="FTC Dead Wheel Odometry Tuning and Testing" />

      <AICodeGenerator />
    </div>
  );
}
