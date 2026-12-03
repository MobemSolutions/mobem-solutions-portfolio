import { Container, Section, SectionHeading } from "@/components/home/primitives"
import { TimeCalculator } from "@/components/calculator/time-calculator"

/** Section « Combien de temps y passez-vous ? » : le calculateur, réglé sur le métier de la page. */
export function CalculatorSection({ trade, tone = "sand" }: { trade?: string; tone?: "sand" | "cream" | "paper" }) {
  return (
    <Section id="calculateur" tone={tone} aria-labelledby="calculateur-heading">
      <Container>
        <SectionHeading
          id="calculateur-heading"
          eyebrow="Calculateur"
          title="Combien de temps y passez-vous vraiment ?"
          text="Choisissez une tâche, ajustez la fréquence et la durée : vous voyez ce qu'elle vous coûte chaque année."
          className="max-sm:[&>p:last-child]:hidden"
        />
        <TimeCalculator trade={trade} className="mt-6 md:mt-12" />
      </Container>
    </Section>
  )
}
