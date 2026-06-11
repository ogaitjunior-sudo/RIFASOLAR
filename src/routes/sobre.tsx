import { createFileRoute } from "@tanstack/react-router";
import { HowItWorks } from "@/components/HowItWorks";

export const Route = createFileRoute("/sobre")({
  component: ComoFuncionaPage,
  head: () => ({ meta: [{ title: "Como Funciona - Rifa Solar" }] }),
});

function ComoFuncionaPage() {
  return (
    <main className="about-page how-solar-page">
      <HowItWorks />
    </main>
  );
}
