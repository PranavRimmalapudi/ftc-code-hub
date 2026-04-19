import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { AICodeGenerator } from "@/components/ai-code-generator";

const driveConstantsCode = `package org.firstinspires.ftc.teamcode.drive;

import com.acmerobotics.dashboard.config.Config;
import com.acmerobotics.roadrunner.control.PIDCoefficients;
import com.acmerobotics.roadrunner.trajectory.constraints.AngularVelocityConstraint;
import com.acmerobotics.roadrunner.trajectory.constraints.MecanumVelocityConstraint;
import com.acmerobotics.roadrunner.trajectory.constraints.MinVelocityConstraint;
import com.acmerobotics.roadrunner.trajectory.constraints.ProfileAccelerationConstraint;
import com.acmerobotics.roadrunner.trajectory.constraints.TrajectoryAccelerationConstraint;
import com.acmerobotics.roadrunner.trajectory.constraints.TrajectoryVelocityConstraint;
import com.qualcomm.robotcore.hardware.DcMotorSimple;
import java.util.Arrays;

@Config
public class DriveConstants {

    // Motor configuration
    public static final double TICKS_PER_REV = 537.7;      // GoBILDA 5203 312 RPM
    public static final double MAX_RPM = 312;

    // Set to true if using the built-in hub velocity PID
    public static final boolean RUN_USING_ENCODER = false;
    public static PIDCoefficients MOTOR_VELO_PID = new PIDCoefficients(0, 0, 0);

    // Physical dimensions
    public static double WHEEL_RADIUS = 1.8898;  // inches (96mm GoBILDA wheels)
    public static double GEAR_RATIO = 1.0;       // output (wheel) speed / input (motor) speed
    public static double TRACK_WIDTH = 14.0;     // inches between left and right wheels

    // Feedforward parameters (from FeedforwardTuner)
    public static double kV = 1.0 / rpmToVelocity(MAX_RPM);
    public static double kA = 0;
    public static double kStatic = 0;

    // Velocity and acceleration constraints
    public static double MAX_VEL = 50;
    public static double MAX_ACCEL = 50;
    public static double MAX_ANG_VEL = Math.toRadians(180);
    public static double MAX_ANG_ACCEL = Math.toRadians(180);

    public static double encoderTicksToInches(double ticks) {
        return WHEEL_RADIUS * 2 * Math.PI * GEAR_RATIO * ticks / TICKS_PER_REV;
    }

    public static double rpmToVelocity(double rpm) {
        return rpm * GEAR_RATIO * 2 * Math.PI * WHEEL_RADIUS / 60.0;
    }

    public static double getMotorVelocityF(double ticksPerSecond) {
        return 32767 / ticksPerSecond;
    }

    public static TrajectoryVelocityConstraint getVelocityConstraint(
            double maxVel, double maxAngularVel, double trackWidth) {
        return new MinVelocityConstraint(Arrays.asList(
            new AngularVelocityConstraint(maxAngularVel),
            new MecanumVelocityConstraint(maxVel, trackWidth)
        ));
    }

    public static TrajectoryAccelerationConstraint getAccelerationConstraint(double maxAccel) {
        return new ProfileAccelerationConstraint(maxAccel);
    }
}`;

const trajectoryAutoCode = `package org.firstinspires.ftc.teamcode;

import com.acmerobotics.roadrunner.geometry.Pose2d;
import com.acmerobotics.roadrunner.geometry.Vector2d;
import com.acmerobotics.roadrunner.trajectory.Trajectory;
import com.qualcomm.robotcore.eventloop.opmode.Autonomous;
import com.qualcomm.robotcore.eventloop.opmode.LinearOpMode;
import org.firstinspires.ftc.teamcode.drive.SampleMecanumDrive;
import org.firstinspires.ftc.teamcode.trajectorysequence.TrajectorySequence;

@Autonomous(name = "RoadRunner Full Auto", group = "Tutorial")
public class RoadRunnerFullAuto extends LinearOpMode {

    @Override
    public void runOpMode() {
        SampleMecanumDrive drive = new SampleMecanumDrive(hardwareMap);

        // Starting position on the field (x, y, heading in radians)
        Pose2d startPose = new Pose2d(-36, -60, Math.toRadians(90));
        drive.setPoseEstimate(startPose);

        // Simple trajectory: drive to a point with a spline path
        Trajectory moveToScoring = drive.trajectoryBuilder(startPose)
            .splineTo(new Vector2d(-36, -24), Math.toRadians(90))
            .build();

        // Strafe to align with the scoring area
        Trajectory alignToScore = drive.trajectoryBuilder(moveToScoring.end())
            .strafeRight(12)
            .build();

        // Drive forward to score
        Trajectory driveToScore = drive.trajectoryBuilder(alignToScore.end())
            .forward(6)
            .build();

        // Back up after scoring
        Trajectory backUp = drive.trajectoryBuilder(driveToScore.end())
            .back(6)
            .build();

        // Park in the designated area
        Trajectory park = drive.trajectoryBuilder(backUp.end())
            .lineToLinearHeading(new Pose2d(-60, -36, Math.toRadians(180)))
            .build();

        // You can also use TrajectorySequences for complex paths with turns
        TrajectorySequence fullSequence = drive.trajectorySequenceBuilder(startPose)
            .splineTo(new Vector2d(-36, -24), Math.toRadians(90))
            .waitSeconds(0.5)
            .turn(Math.toRadians(90))
            .forward(12)
            .waitSeconds(1.0)
            .back(12)
            .lineToLinearHeading(new Pose2d(-60, -36, Math.toRadians(180)))
            .build();

        telemetry.addData("Status", "Ready to run");
        telemetry.update();

        waitForStart();

        if (isStopRequested()) return;

        // Option 1: Run individual trajectories
        drive.followTrajectory(moveToScoring);
        drive.followTrajectory(alignToScore);
        drive.followTrajectory(driveToScore);
        // Score your game element here
        drive.followTrajectory(backUp);
        drive.followTrajectory(park);

        // Option 2: Run the full sequence instead
        // drive.followTrajectorySequence(fullSequence);

        // Print final position
        Pose2d finalPose = drive.getPoseEstimate();
        telemetry.addData("Final X", finalPose.getX());
        telemetry.addData("Final Y", finalPose.getY());
        telemetry.addData("Final Heading", Math.toDegrees(finalPose.getHeading()));
        telemetry.update();

        sleep(2000);
    }
}`;

const tuningCode = `// STEP-BY-STEP TUNING ORDER FOR ROADRUNNER
//
// 1. DriveConstants.java
//    - Set TICKS_PER_REV for your motors
//    - Set MAX_RPM for your motors
//    - Set WHEEL_RADIUS (measure carefully!)
//    - Set GEAR_RATIO (1.0 if direct drive)
//    - Set TRACK_WIDTH (measure center-to-center of wheels)
//
// 2. Run ForwardRampLogger (or ManualFeedforwardTuner)
//    - This determines kV, kA, and kStatic
//    - kV: how much voltage per unit velocity
//    - kA: how much voltage per unit acceleration
//    - kStatic: minimum voltage to move the robot
//
// 3. Run LateralRampLogger (for mecanum only)
//    - Determines the LATERAL_MULTIPLIER
//    - Accounts for mecanum strafing being slower than forward
//
// 4. Run TrackWidthTuner
//    - Fine-tunes TRACK_WIDTH for accurate turning
//    - The robot will spin in place multiple times
//
// 5. Run SplineTest
//    - Verifies everything works together
//    - The robot should follow a smooth S-curve path
//
// 6. If using dead wheel odometry, also run:
//    - ForwardPushTest → FORWARD_TICKS_PER_INCH
//    - LateralPushTest → LATERAL_TICKS_PER_INCH
//    - TurnTest → TRACK_WIDTH for odometry`;

export default function RoadRunnerPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300">
          Intermediate
        </Badge>
        <span className="text-sm text-muted-foreground">~30 min read</span>
      </div>

      <h1 className="text-3xl font-bold mb-4">RoadRunner Setup</h1>
      <p className="text-muted-foreground mb-6 text-lg">
        RoadRunner is a motion planning library that lets your robot follow smooth, accurate
        paths during autonomous. It handles acceleration profiles, spline paths, and heading interpolation.
      </p>

      <YouTubeEmbed videoId="3l7e1yegMbw" title="RoadRunner for FTC - Complete Setup Guide" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">What is RoadRunner?</h2>
      <p className="mb-4">
        Instead of telling your robot &quot;drive forward for 2 seconds&quot;, RoadRunner lets you say
        &quot;drive to coordinate (24, 36) following a smooth curve&quot;. It uses:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li><strong>Motion profiling</strong> — smooth acceleration and deceleration instead of sudden starts/stops</li>
        <li><strong>Spline paths</strong> — curved paths between waypoints instead of straight lines with turns</li>
        <li><strong>Heading interpolation</strong> — the robot can rotate smoothly while following a path</li>
        <li><strong>Odometry</strong> — tracks the robot&apos;s real position on the field using encoders</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Installation</h2>
      <p className="mb-4">
        RoadRunner is added to your FTC project as a dependency. The quickstart repo is the easiest way to get started:
      </p>
      <div className="not-prose my-4 space-y-3">
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">Step 1: Download the Quickstart</p>
          <p className="text-sm text-muted-foreground">
            Clone or download the RoadRunner quickstart from the official GitHub repository.
            It comes pre-configured with all necessary dependencies and sample OpModes.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">Step 2: Copy into your project</p>
          <p className="text-sm text-muted-foreground">
            Copy the <code className="bg-muted px-1 py-0.5 rounded text-xs">drive</code> and <code className="bg-muted px-1 py-0.5 rounded text-xs">trajectorysequence</code> packages
            into your TeamCode folder.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">Step 3: Configure DriveConstants</p>
          <p className="text-sm text-muted-foreground">
            Update <code className="bg-muted px-1 py-0.5 rounded text-xs">DriveConstants.java</code> with your robot&apos;s specific motor, wheel, and dimension values.
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-semibold mb-1">Step 4: Tune</p>
          <p className="text-sm text-muted-foreground">
            Run the built-in tuning OpModes in order to calibrate feedforward, tracking, and turning.
          </p>
        </div>
      </div>

      <YouTubeEmbed videoId="RW7aGywSKF8" title="RoadRunner Quickstart Installation - Step by Step" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">DriveConstants Configuration</h2>
      <p className="mb-4">
        This is the most important file in your RoadRunner setup. Every value must match your physical robot.
      </p>

      <CodeBlock code={driveConstantsCode} language="java" filename="DriveConstants.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Tuning Process</h2>
      <p className="mb-4">
        Tuning must be done in order. Each step builds on the previous one.
      </p>

      <CodeBlock code={tuningCode} language="text" filename="Tuning Steps" />

      <YouTubeEmbed videoId="kbkbxRmXeJo" title="RoadRunner Tuning Guide - FTC" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Full Sample: Autonomous with RoadRunner</h2>
      <p className="mb-4">
        Here is a complete autonomous OpMode that uses RoadRunner trajectories to navigate the field.
        It demonstrates spline paths, strafing, linear heading changes, and trajectory sequences.
      </p>

      <CodeBlock code={trajectoryAutoCode} language="java" filename="RoadRunnerFullAuto.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Key Methods</h2>
      <div className="not-prose my-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border p-4">
          <p className="font-mono text-sm font-semibold mb-1">splineTo()</p>
          <p className="text-sm text-muted-foreground">Follow a smooth curve to a target position and tangent angle.</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-mono text-sm font-semibold mb-1">lineToLinearHeading()</p>
          <p className="text-sm text-muted-foreground">Drive in a straight line while linearly rotating to a target heading.</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-mono text-sm font-semibold mb-1">strafeLeft() / strafeRight()</p>
          <p className="text-sm text-muted-foreground">Move sideways by a set distance (mecanum only).</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-mono text-sm font-semibold mb-1">forward() / back()</p>
          <p className="text-sm text-muted-foreground">Drive straight forward or backward by a set distance in inches.</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-mono text-sm font-semibold mb-1">turn()</p>
          <p className="text-sm text-muted-foreground">Rotate in place by a given angle in radians.</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="font-mono text-sm font-semibold mb-1">waitSeconds()</p>
          <p className="text-sm text-muted-foreground">Pause the trajectory sequence for actions like scoring.</p>
        </div>
      </div>

      <AICodeGenerator />
    </div>
  );
}
