import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gift,
  LockKeyhole,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWinners } from "@/lib/api";
import type { Winner } from "@/lib/types";

export const Route = createFileRoute("/vencedores")({
  loader: async () => {
    try {
      return await getWinners();
    } catch (error) {
      console.error("Não foi possível carregar os vencedores.", error);
      return [];
    }
  },
  component: VencedoresPage,
  head: () => ({ meta: [{ title: "Ganhadores - Rifa Solar" }] }),
});

const stats = [
  { icon: Users, value: "+1.2k", label: "Participantes", text: "na plataforma" },
  { icon: Gift, value: "+50", label: "Entregas realizadas", text: "com sucesso" },
  { icon: ShieldCheck, value: "100%", label: "Rifas registradas", text: "com transparência" },
  { icon: ThumbsUp, value: "Online", label: "Acompanhamento", text: "para pedidos e cotas" },
];

function formatWinnerDate(date: string) {
  const parsedDate = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return date;
  return parsedDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).replace(".", "");
}

function VencedoresPage() {
  const winners = Route.useLoaderData() as Winner[];
  const winnerCards = winners.slice(0, 6);
  const testimonials = winnerCards.slice(0, 3);

  return (
    <main className="winners-page">
      <div className="winners-page-glow" />

      <section className="winners-reference-hero" aria-labelledby="winners-reference-title">
        <h1 id="winners-reference-title" className="sr-only">
          Ganhadores Rifa Solar
        </h1>
        <div className="winners-reference-frame">
          <img
            src="/assets/winners/ganhadores-rifa-solar.png"
            alt="Ganhadores Rifa Solar com prêmios, energia solar, transparência total e entrega garantida"
          />
          <Link
            to="/rifas"
            className="winners-reference-cta"
            aria-label="Participar e escolher suas dezenas"
          >
            <span className="sr-only">Participar e escolher suas dezenas</span>
          </Link>
        </div>
      </section>

      <section className="winners-gallery">
        <div className="winners-section-heading">
          <p>
            <Sparkles className="h-4 w-4" />
            Ultimos
          </p>
          <h2>Ganhadores</h2>
          <Button asChild variant="outline" className="winners-view-all">
            <Link to="/rifas">
              Ver rifas disponiveis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="winners-grid">
          {winnerCards.map((winner) => (
            <article key={winner.id} className="winner-card">
              <figure>
                <img src={winner.image} alt={winner.title} loading="lazy" />
                <span className="winner-confirmed">Entrega confirmada</span>
                <span className="winner-check">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
              </figure>
              <div>
                <small className="winner-date">
                  <CalendarDays className="h-4 w-4" />
                  {formatWinnerDate(winner.date)}
                </small>
                <h3>{winner.title}</h3>
                <p>{winner.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="winners-testimonials">
        <button type="button" className="winners-slider-button" aria-label="Depoimento anterior">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="winners-testimonial-panel">
          <div className="winners-mini-heading">
            <span />
            Historias reais
            <span />
          </div>
          <div className="winners-testimonial-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.id} className="winners-testimonial">
                <div className="winners-stars" aria-label="5 estrelas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4" />
                  ))}
                </div>
                <p>
                  <Quote className="h-4 w-4" />
                  Entrega confirmada com transparência. O prêmio chegou e ficou registrado na galeria Rifa Solar.
                </p>
                <div>
                  <img src={testimonial.image} alt={testimonial.winnerName} loading="lazy" />
                  <span>
                    <strong>{testimonial.winnerName}</strong>
                    <small>{testimonial.city || "Brasil"}</small>
                  </span>
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </article>
            ))}
          </div>
        </div>
        <button type="button" className="winners-slider-button" aria-label="Proximo depoimento">
          <ChevronRight className="h-5 w-5" />
        </button>
      </section>

      <section className="winners-stats">
        {stats.map(({ icon: Icon, value, label, text }) => (
          <article key={label}>
            <span>
              <Icon className="h-7 w-7" />
            </span>
            <div>
              <strong>{value}</strong>
              <h2>{label}</h2>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="winners-safe">
        <span />
        <p>
          <LockKeyhole className="h-5 w-5" />
          Compra segura e ambiente protegido
        </p>
        <span />
        <small>Seus dados protegidos e pedidos registrados com segurança.</small>
      </section>
    </main>
  );
}
