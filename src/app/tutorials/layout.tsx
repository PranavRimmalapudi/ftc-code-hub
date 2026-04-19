import { TutorialsSidebar } from "@/components/tutorials-sidebar";

export default function TutorialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <TutorialsSidebar>{children}</TutorialsSidebar>;
}
