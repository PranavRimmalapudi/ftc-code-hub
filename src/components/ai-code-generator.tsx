"use client";

import { useState } from "react";
import { Sparkles, Loader2, Copy, Check } from "lucide-react";
import { CodeBlock } from "@/components/code-block";

const templates: Record<string, { description: string; code: string; filename: string }> = {
  mecanum: {
    description: "Mecanum drivetrain TeleOp with field-centric control",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.DcMotorSimple;
import com.qualcomm.hardware.rev.RevHubOrientationOnRobot;
import com.qualcomm.robotcore.hardware.IMU;
import org.firstinspires.ftc.robotcore.external.navigation.AngleUnit;

@TeleOp(name = "Mecanum Field Centric", group = "Generated")
public class MecanumFieldCentric extends LinearOpMode {

    private DcMotor frontLeft, frontRight, backLeft, backRight;
    private IMU imu;

    @Override
    public void runOpMode() {
        frontLeft = hardwareMap.get(DcMotor.class, "front_left");
        frontRight = hardwareMap.get(DcMotor.class, "front_right");
        backLeft = hardwareMap.get(DcMotor.class, "back_left");
        backRight = hardwareMap.get(DcMotor.class, "back_right");

        frontLeft.setDirection(DcMotorSimple.Direction.REVERSE);
        backLeft.setDirection(DcMotorSimple.Direction.REVERSE);

        imu = hardwareMap.get(IMU.class, "imu");
        IMU.Parameters parameters = new IMU.Parameters(
            new RevHubOrientationOnRobot(
                RevHubOrientationOnRobot.LogoFacingDirection.UP,
                RevHubOrientationOnRobot.UsbFacingDirection.FORWARD
            )
        );
        imu.initialize(parameters);

        waitForStart();

        while (opModeIsActive()) {
            double y = -gamepad1.left_stick_y;
            double x = gamepad1.left_stick_x;
            double rx = gamepad1.right_stick_x;

            if (gamepad1.options) {
                imu.resetYaw();
            }

            double botHeading = imu.getRobotYawPitchRollAngles().getYaw(AngleUnit.RADIANS);

            double rotX = x * Math.cos(-botHeading) - y * Math.sin(-botHeading);
            double rotY = x * Math.sin(-botHeading) + y * Math.cos(-botHeading);

            rotX = rotX * 1.1;

            double denominator = Math.max(Math.abs(rotY) + Math.abs(rotX) + Math.abs(rx), 1);
            double frontLeftPower = (rotY + rotX + rx) / denominator;
            double backLeftPower = (rotY - rotX + rx) / denominator;
            double frontRightPower = (rotY - rotX - rx) / denominator;
            double backRightPower = (rotY + rotX - rx) / denominator;

            frontLeft.setPower(frontLeftPower);
            backLeft.setPower(backLeftPower);
            frontRight.setPower(frontRightPower);
            backRight.setPower(backRightPower);

            telemetry.addData("Heading", Math.toDegrees(botHeading));
            telemetry.update();
        }
    }
}`,
    filename: "MecanumFieldCentric.java",
  },
  tank: {
    description: "Tank drive TeleOp with speed scaling",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;

@TeleOp(name = "Tank Drive", group = "Generated")
public class TankDrive extends LinearOpMode {

    private DcMotor leftMotor, rightMotor;
    private double speedMultiplier = 1.0;

    @Override
    public void runOpMode() {
        leftMotor = hardwareMap.get(DcMotor.class, "left_motor");
        rightMotor = hardwareMap.get(DcMotor.class, "right_motor");
        rightMotor.setDirection(DcMotor.Direction.REVERSE);

        leftMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);
        rightMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        waitForStart();

        while (opModeIsActive()) {
            if (gamepad1.left_bumper) speedMultiplier = 0.5;
            if (gamepad1.right_bumper) speedMultiplier = 1.0;

            double drive = -gamepad1.left_stick_y * speedMultiplier;
            double turn = gamepad1.right_stick_x * speedMultiplier;

            leftMotor.setPower(drive + turn);
            rightMotor.setPower(drive - turn);

            telemetry.addData("Speed", speedMultiplier == 1.0 ? "Full" : "Half");
            telemetry.addData("Left Power", drive + turn);
            telemetry.addData("Right Power", drive - turn);
            telemetry.update();
        }
    }
}`,
    filename: "TankDrive.java",
  },
  servo: {
    description: "Servo control with gamepad buttons",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.Servo;

@TeleOp(name = "Servo Control", group = "Generated")
public class ServoControl extends LinearOpMode {

    private Servo clawServo, armServo;
    private double clawPosition = 0.5;
    private double armPosition = 0.0;

    @Override
    public void runOpMode() {
        clawServo = hardwareMap.get(Servo.class, "claw");
        armServo = hardwareMap.get(Servo.class, "arm");

        clawServo.setPosition(clawPosition);
        armServo.setPosition(armPosition);

        waitForStart();

        while (opModeIsActive()) {
            if (gamepad1.a) clawPosition = 1.0;
            if (gamepad1.b) clawPosition = 0.0;

            armPosition += -gamepad1.right_stick_y * 0.005;
            armPosition = Math.max(0.0, Math.min(1.0, armPosition));

            clawServo.setPosition(clawPosition);
            armServo.setPosition(armPosition);

            telemetry.addData("Claw", clawPosition);
            telemetry.addData("Arm", armPosition);
            telemetry.update();
        }
    }
}`,
    filename: "ServoControl.java",
  },
  autonomous: {
    description: "Encoder-based autonomous with helper methods",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.Autonomous;
import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.hardware.DcMotor;

@Autonomous(name = "Encoder Auto", group = "Generated")
public class EncoderAuto extends LinearOpMode {

    private DcMotor leftMotor, rightMotor;

    static final double COUNTS_PER_REV = 537.7;
    static final double WHEEL_DIAMETER_INCHES = 3.78;
    static final double COUNTS_PER_INCH = COUNTS_PER_REV / (WHEEL_DIAMETER_INCHES * Math.PI);

    @Override
    public void runOpMode() {
        leftMotor = hardwareMap.get(DcMotor.class, "left_motor");
        rightMotor = hardwareMap.get(DcMotor.class, "right_motor");
        rightMotor.setDirection(DcMotor.Direction.REVERSE);

        leftMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        rightMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);

        waitForStart();

        driveForward(24, 0.5);
        turnRight(90, 0.3);
        driveForward(12, 0.5);
    }

    private void driveForward(double inches, double power) {
        int target = (int)(inches * COUNTS_PER_INCH);

        leftMotor.setTargetPosition(leftMotor.getCurrentPosition() + target);
        rightMotor.setTargetPosition(rightMotor.getCurrentPosition() + target);

        leftMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
        rightMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);

        leftMotor.setPower(power);
        rightMotor.setPower(power);

        while (opModeIsActive() && leftMotor.isBusy() && rightMotor.isBusy()) {
            telemetry.addData("Target", target);
            telemetry.addData("Left Pos", leftMotor.getCurrentPosition());
            telemetry.addData("Right Pos", rightMotor.getCurrentPosition());
            telemetry.update();
        }

        leftMotor.setPower(0);
        rightMotor.setPower(0);
        leftMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
        rightMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
    }

    private void turnRight(double degrees, double power) {
        double turnInches = (degrees / 360.0) * Math.PI * 14.0;
        int target = (int)(turnInches * COUNTS_PER_INCH);

        leftMotor.setTargetPosition(leftMotor.getCurrentPosition() + target);
        rightMotor.setTargetPosition(rightMotor.getCurrentPosition() - target);

        leftMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
        rightMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);

        leftMotor.setPower(power);
        rightMotor.setPower(power);

        while (opModeIsActive() && leftMotor.isBusy() && rightMotor.isBusy()) {
            telemetry.addData("Turning", degrees);
            telemetry.update();
        }

        leftMotor.setPower(0);
        rightMotor.setPower(0);
        leftMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
        rightMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
    }
}`,
    filename: "EncoderAuto.java",
  },
  sensor: {
    description: "Color and distance sensor usage",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.ColorSensor;
import com.qualcomm.robotcore.hardware.DistanceSensor;
import org.firstinspires.ftc.robotcore.external.navigation.DistanceUnit;

@TeleOp(name = "Sensor Demo", group = "Generated")
public class SensorDemo extends LinearOpMode {

    private ColorSensor colorSensor;
    private DistanceSensor distanceSensor;

    @Override
    public void runOpMode() {
        colorSensor = hardwareMap.get(ColorSensor.class, "color_sensor");
        distanceSensor = hardwareMap.get(DistanceSensor.class, "distance_sensor");

        waitForStart();

        while (opModeIsActive()) {
            int red = colorSensor.red();
            int green = colorSensor.green();
            int blue = colorSensor.blue();
            double distance = distanceSensor.getDistance(DistanceUnit.CM);

            String detectedColor = "Unknown";
            if (red > green && red > blue) detectedColor = "Red";
            else if (blue > red && blue > green) detectedColor = "Blue";
            else if (green > red && green > blue) detectedColor = "Green";

            telemetry.addData("Color", detectedColor);
            telemetry.addData("R/G/B", "%d / %d / %d", red, green, blue);
            telemetry.addData("Distance", "%.1f cm", distance);
            telemetry.addData("Object Close?", distance < 10 ? "YES" : "NO");
            telemetry.update();
        }
    }
}`,
    filename: "SensorDemo.java",
  },
  pid: {
    description: "PID controller for a lift motor",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;

@TeleOp(name = "PID Lift", group = "Generated")
public class PIDLift extends LinearOpMode {

    private DcMotor liftMotor;

    private double kP = 0.005;
    private double kI = 0.0001;
    private double kD = 0.001;
    private double integral = 0;
    private double previousError = 0;
    private long previousTime;

    private int[] presets = {0, 500, 1000, 1500};
    private int targetIndex = 0;

    @Override
    public void runOpMode() {
        liftMotor = hardwareMap.get(DcMotor.class, "lift_motor");
        liftMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        liftMotor.setMode(DcMotor.RunMode.RUN_WITHOUT_ENCODER);
        liftMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        previousTime = System.nanoTime();

        waitForStart();

        while (opModeIsActive()) {
            if (gamepad1.dpad_up && targetIndex < presets.length - 1) {
                targetIndex++;
                integral = 0;
                sleep(200);
            }
            if (gamepad1.dpad_down && targetIndex > 0) {
                targetIndex--;
                integral = 0;
                sleep(200);
            }

            int target = presets[targetIndex];
            int current = liftMotor.getCurrentPosition();
            double power = calculatePID(target, current);
            power = Math.max(-0.8, Math.min(0.8, power));
            liftMotor.setPower(power);

            telemetry.addData("Target", target);
            telemetry.addData("Position", current);
            telemetry.addData("Error", target - current);
            telemetry.addData("Power", power);
            telemetry.update();
        }
    }

    private double calculatePID(double target, double current) {
        double error = target - current;
        long currentTime = System.nanoTime();
        double dt = (currentTime - previousTime) / 1e9;

        integral += error * dt;
        double derivative = (error - previousError) / dt;

        previousError = error;
        previousTime = currentTime;

        return (kP * error) + (kI * integral) + (kD * derivative);
    }
}`,
    filename: "PIDLift.java",
  },
  linearslide: {
    description: "Linear slide with encoder limits and presets",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.robotcore.hardware.DcMotor;
import com.qualcomm.robotcore.hardware.Servo;

@TeleOp(name = "Linear Slide", group = "Generated")
public class LinearSlide extends LinearOpMode {

    private DcMotor slideMotor;
    private Servo grabberServo;

    static final int SLIDE_MIN = 0;
    static final int SLIDE_LOW = 800;
    static final int SLIDE_MID = 1600;
    static final int SLIDE_HIGH = 2400;
    static final int SLIDE_MAX = 2500;

    @Override
    public void runOpMode() {
        slideMotor = hardwareMap.get(DcMotor.class, "slide_motor");
        grabberServo = hardwareMap.get(Servo.class, "grabber");

        slideMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);
        slideMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
        slideMotor.setZeroPowerBehavior(DcMotor.ZeroPowerBehavior.BRAKE);

        waitForStart();

        while (opModeIsActive()) {
            if (gamepad1.dpad_down) goToPosition(SLIDE_MIN);
            if (gamepad1.dpad_left) goToPosition(SLIDE_LOW);
            if (gamepad1.dpad_right) goToPosition(SLIDE_MID);
            if (gamepad1.dpad_up) goToPosition(SLIDE_HIGH);

            double manualPower = -gamepad1.left_stick_y;
            int currentPos = slideMotor.getCurrentPosition();

            if (manualPower > 0 && currentPos >= SLIDE_MAX) manualPower = 0;
            if (manualPower < 0 && currentPos <= SLIDE_MIN) manualPower = 0;

            if (Math.abs(manualPower) > 0.1) {
                slideMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
                slideMotor.setPower(manualPower * 0.8);
            }

            if (gamepad1.a) grabberServo.setPosition(1.0);
            if (gamepad1.b) grabberServo.setPosition(0.0);

            telemetry.addData("Slide Pos", currentPos);
            telemetry.addData("Grabber", grabberServo.getPosition());
            telemetry.update();
        }
    }

    private void goToPosition(int target) {
        slideMotor.setTargetPosition(target);
        slideMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);
        slideMotor.setPower(0.8);
    }
}`,
    filename: "LinearSlide.java",
  },
  roadrunner: {
    description: "RoadRunner trajectory autonomous",
    code: `package org.firstinspires.ftc.teamcode;

import com.acmerobotics.roadrunner.geometry.Pose2d;
import com.acmerobotics.roadrunner.geometry.Vector2d;
import com.acmerobotics.roadrunner.trajectory.Trajectory;
import com.qualcomm.robotcore.eventloop.opmode.Autonomous;
import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import org.firstinspires.ftc.teamcode.drive.SampleMecanumDrive;

@Autonomous(name = "RoadRunner Auto", group = "Generated")
public class RoadRunnerAuto extends LinearOpMode {

    @Override
    public void runOpMode() {
        SampleMecanumDrive drive = new SampleMecanumDrive(hardwareMap);

        Pose2d startPose = new Pose2d(-36, -60, Math.toRadians(90));
        drive.setPoseEstimate(startPose);

        Trajectory traj1 = drive.trajectoryBuilder(startPose)
            .splineTo(new Vector2d(-36, -36), Math.toRadians(90))
            .build();

        Trajectory traj2 = drive.trajectoryBuilder(traj1.end())
            .splineTo(new Vector2d(-12, -12), Math.toRadians(45))
            .build();

        Trajectory traj3 = drive.trajectoryBuilder(traj2.end())
            .lineToLinearHeading(new Pose2d(-36, -36, Math.toRadians(180)))
            .build();

        Trajectory traj4 = drive.trajectoryBuilder(traj3.end())
            .strafeLeft(24)
            .build();

        waitForStart();

        if (isStopRequested()) return;

        drive.followTrajectory(traj1);
        drive.followTrajectory(traj2);
        drive.followTrajectory(traj3);
        drive.followTrajectory(traj4);

        Pose2d finalPose = drive.getPoseEstimate();
        telemetry.addData("Final X", finalPose.getX());
        telemetry.addData("Final Y", finalPose.getY());
        telemetry.addData("Final Heading", Math.toDegrees(finalPose.getHeading()));
        telemetry.update();
    }
}`,
    filename: "RoadRunnerAuto.java",
  },
  odometry: {
    description: "Three-wheel odometry position tracker",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.hardware.DcMotor;

public class OdometryTracker {

    private DcMotor leftEncoder, rightEncoder, centerEncoder;

    private double x = 0, y = 0, heading = 0;
    private int prevLeft = 0, prevRight = 0, prevCenter = 0;

    static final double TICKS_PER_REV = 8192;
    static final double WHEEL_DIAMETER = 1.378;
    static final double INCHES_PER_TICK = (WHEEL_DIAMETER * Math.PI) / TICKS_PER_REV;
    static final double TRACK_WIDTH = 12.0;
    static final double CENTER_WHEEL_OFFSET = 6.0;

    public OdometryTracker(DcMotor left, DcMotor right, DcMotor center) {
        this.leftEncoder = left;
        this.rightEncoder = right;
        this.centerEncoder = center;
    }

    public void update() {
        int currLeft = leftEncoder.getCurrentPosition();
        int currRight = rightEncoder.getCurrentPosition();
        int currCenter = centerEncoder.getCurrentPosition();

        int deltaLeft = currLeft - prevLeft;
        int deltaRight = currRight - prevRight;
        int deltaCenter = currCenter - prevCenter;

        prevLeft = currLeft;
        prevRight = currRight;
        prevCenter = currCenter;

        double leftDist = deltaLeft * INCHES_PER_TICK;
        double rightDist = deltaRight * INCHES_PER_TICK;
        double centerDist = deltaCenter * INCHES_PER_TICK;

        double deltaHeading = (rightDist - leftDist) / TRACK_WIDTH;
        double forwardDist = (leftDist + rightDist) / 2.0;
        double strafeDist = centerDist - (CENTER_WHEEL_OFFSET * deltaHeading);

        double avgHeading = heading + deltaHeading / 2.0;

        x += forwardDist * Math.cos(avgHeading) - strafeDist * Math.sin(avgHeading);
        y += forwardDist * Math.sin(avgHeading) + strafeDist * Math.cos(avgHeading);
        heading += deltaHeading;
    }

    public double getX() { return x; }
    public double getY() { return y; }
    public double getHeadingDegrees() { return Math.toDegrees(heading); }

    public void reset() {
        x = 0;
        y = 0;
        heading = 0;
        prevLeft = leftEncoder.getCurrentPosition();
        prevRight = rightEncoder.getCurrentPosition();
        prevCenter = centerEncoder.getCurrentPosition();
    }
}`,
    filename: "OdometryTracker.java",
  },
  imu: {
    description: "IMU heading and orientation reading",
    code: `package org.firstinspires.ftc.teamcode;

import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import com.qualcomm.robotcore.eventloop.opmode.TeleOp;
import com.qualcomm.hardware.rev.RevHubOrientationOnRobot;
import com.qualcomm.robotcore.hardware.IMU;
import org.firstinspires.ftc.robotcore.external.navigation.AngleUnit;
import org.firstinspires.ftc.robotcore.external.navigation.YawPitchRollAngles;

@TeleOp(name = "IMU Demo", group = "Generated")
public class IMUDemo extends LinearOpMode {

    private IMU imu;

    @Override
    public void runOpMode() {
        imu = hardwareMap.get(IMU.class, "imu");

        IMU.Parameters parameters = new IMU.Parameters(
            new RevHubOrientationOnRobot(
                RevHubOrientationOnRobot.LogoFacingDirection.UP,
                RevHubOrientationOnRobot.UsbFacingDirection.FORWARD
            )
        );
        imu.initialize(parameters);

        waitForStart();

        while (opModeIsActive()) {
            if (gamepad1.options) {
                imu.resetYaw();
            }

            YawPitchRollAngles angles = imu.getRobotYawPitchRollAngles();

            telemetry.addData("Yaw (Z)", "%.2f Deg", angles.getYaw(AngleUnit.DEGREES));
            telemetry.addData("Pitch (X)", "%.2f Deg", angles.getPitch(AngleUnit.DEGREES));
            telemetry.addData("Roll (Y)", "%.2f Deg", angles.getRoll(AngleUnit.DEGREES));
            telemetry.addLine("Press OPTIONS to reset yaw");
            telemetry.update();
        }
    }
}`,
    filename: "IMUDemo.java",
  },
};

const keywords: Record<string, string[]> = {
  mecanum: ["mecanum", "field centric", "field-centric", "holonomic", "strafe"],
  tank: ["tank", "arcade", "two motor", "2 motor", "simple drive", "basic drive"],
  servo: ["servo", "claw", "gripper", "grabber", "intake"],
  autonomous: ["autonomous", "auto", "encoder drive", "drive forward"],
  sensor: ["sensor", "color", "distance", "detect"],
  pid: ["pid", "proportional", "derivative", "integral", "precise control"],
  linearslide: ["linear slide", "slide", "lift", "elevator", "preset"],
  roadrunner: ["roadrunner", "road runner", "trajectory", "spline", "path"],
  odometry: ["odometry", "dead wheel", "deadwheel", "position tracking", "localization"],
  imu: ["imu", "gyro", "heading", "yaw", "orientation"],
};

function findBestTemplate(input: string): string {
  const lower = input.toLowerCase();
  let bestMatch = "";
  let bestScore = 0;

  for (const [key, words] of Object.entries(keywords)) {
    let score = 0;
    for (const word of words) {
      if (lower.includes(word)) score += word.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = key;
    }
  }

  return bestMatch || "mecanum";
}

export function AICodeGenerator() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ code: string; filename: string; description: string } | null>(null);

  function handleGenerate() {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const key = findBestTemplate(prompt);
      const template = templates[key];
      setResult(template);
      setLoading(false);
    }, 1500);
  }

  return (
    <div className="not-prose my-8 rounded-lg border-2 border-indigo-500/30 bg-indigo-950/10 dark:bg-indigo-950/20 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-indigo-500" />
        <h3 className="text-lg font-semibold">AI Code Generator</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Describe what you want your robot to do and get starter code instantly. Try things like
        &quot;mecanum field centric drive&quot;, &quot;PID lift control&quot;, &quot;color sensor detection&quot;, or &quot;RoadRunner trajectory&quot;.
      </p>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleGenerate(); }}
          placeholder="e.g. mecanum drive with field centric control"
          className="flex-1 rounded-lg border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          Generate
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {["Mecanum Drive", "Tank Drive", "Servo Control", "Autonomous", "Sensors", "PID Lift", "Linear Slide", "RoadRunner", "Odometry", "IMU"].map((tag) => (
          <button
            key={tag}
            onClick={() => { setPrompt(tag); }}
            className="rounded-full border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-indigo-500/10 hover:text-indigo-500 hover:border-indigo-500/50"
          >
            {tag}
          </button>
        ))}
      </div>
      {result && (
        <div>
          <p className="text-sm font-medium text-indigo-500 mb-2">{result.description}</p>
          <CodeBlock code={result.code} language="java" filename={result.filename} />
        </div>
      )}
    </div>
  );
}
