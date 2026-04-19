import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";

const pidCode = `public class PIDController {
    private double kP, kI, kD;
    private double integral = 0;
    private double previousError = 0;
    private long previousTime = System.nanoTime();

    public PIDController(double kP, double kI, double kD) {
        this.kP = kP;
        this.kI = kI;
        this.kD = kD;
    }

    public double calculate(double target, double current) {
        double error = target - current;

        long currentTime = System.nanoTime();
        double dt = (currentTime - previousTime) / 1e9;

        integral += error * dt;
        double derivative = (error - previousError) / dt;

        previousError = error;
        previousTime = currentTime;

        return (kP * error) + (kI * integral) + (kD * derivative);
    }

    public void reset() {
        integral = 0;
        previousError = 0;
        previousTime = System.nanoTime();
    }
}`;

const pidUsageCode = `// Usage in an OpMode
PIDController liftPID = new PIDController(0.005, 0.0, 0.001);
int targetPosition = 1000; // encoder ticks

while (opModeIsActive()) {
    int current = liftMotor.getCurrentPosition();
    double power = liftPID.calculate(targetPosition, current);

    // Clamp power to [-1, 1]
    power = Math.max(-1, Math.min(1, power));
    liftMotor.setPower(power);

    telemetry.addData("Target", targetPosition);
    telemetry.addData("Current", current);
    telemetry.addData("Error", targetPosition - current);
    telemetry.update();
}`;

export default function AdvancedControlPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300">
          Advanced
        </Badge>
      </div>

      <h1 className="text-3xl font-bold mb-4">PID Controllers</h1>
      <p className="text-muted-foreground mb-6 text-lg">
        Learn how PID (Proportional-Integral-Derivative) controllers enable precise, consistent motor control.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">What is PID?</h2>
      <p className="mb-4">
        A PID controller continuously calculates an error value (difference between desired
        and actual position) and applies a correction based on three terms:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li><strong>P (Proportional)</strong> — Correction proportional to the error. Larger error = stronger correction.</li>
        <li><strong>I (Integral)</strong> — Accumulates past errors. Helps eliminate steady-state error.</li>
        <li><strong>D (Derivative)</strong> — Predicts future error based on rate of change. Dampens oscillation.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Implementation</h2>
      <CodeBlock code={pidCode} language="java" filename="PIDController.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Using the PID Controller</h2>
      <CodeBlock code={pidUsageCode} language="java" filename="LiftPIDExample.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Tuning Tips</h2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Start with only P. Increase until the mechanism reaches the target but oscillates.</li>
        <li>Add D to dampen the oscillations.</li>
        <li>Add I only if there&apos;s a persistent steady-state error (the mechanism stops short of the target).</li>
        <li>Keep I small — too much causes overshoot and instability.</li>
      </ol>
    </div>
  );
}
