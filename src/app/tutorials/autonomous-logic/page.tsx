import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";

const autoCode = `@Autonomous(name = "Simple Auto", group = "Tutorial")
public class SimpleAuto extends LinearOpMode {

    private DcMotor leftMotor, rightMotor;

    @Override
    public void runOpMode() {
        leftMotor  = hardwareMap.get(DcMotor.class, "left_motor");
        rightMotor = hardwareMap.get(DcMotor.class, "right_motor");
        rightMotor.setDirection(DcMotor.Direction.REVERSE);

        // Use encoders for consistent distance
        leftMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);
        rightMotor.setMode(DcMotor.RunMode.RUN_USING_ENCODER);

        waitForStart();

        // Drive forward for 2 seconds
        drive(0.5, 2000);

        // Turn right for 1 second
        turn(0.3, 1000);

        // Drive forward again
        drive(0.5, 1500);
    }

    private void drive(double power, long ms) {
        leftMotor.setPower(power);
        rightMotor.setPower(power);
        sleep(ms);
        leftMotor.setPower(0);
        rightMotor.setPower(0);
    }

    private void turn(double power, long ms) {
        leftMotor.setPower(power);
        rightMotor.setPower(-power);
        sleep(ms);
        leftMotor.setPower(0);
        rightMotor.setPower(0);
    }
}`;

export default function AutonomousLogicPage() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300">
          Intermediate
        </Badge>
      </div>

      <h1 className="text-3xl font-bold mb-4">Autonomous Programming</h1>
      <p className="text-muted-foreground mb-6 text-lg">
        Write autonomous routines that run during the 30-second autonomous period.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Time-Based Autonomous</h2>
      <p className="mb-4">
        The simplest approach uses <code className="text-sm bg-muted px-1.5 py-0.5 rounded">sleep()</code> to
        drive for set durations. It&apos;s not precise but great for learning.
      </p>

      <CodeBlock code={autoCode} language="java" filename="SimpleAuto.java" />

      <h2 className="text-2xl font-semibold mt-8 mb-4">Why Time-Based is Limited</h2>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li>Battery voltage affects motor speed — the robot drives different distances at different charge levels.</li>
        <li>No feedback — if the robot gets stuck, it has no way to know.</li>
        <li>Hard to reproduce exact movements between matches.</li>
      </ul>

      <p>
        For more precise control, see the <strong>Advanced Control Theory</strong> section
        on PID controllers and encoder-based movement.
      </p>
    </div>
  );
}
