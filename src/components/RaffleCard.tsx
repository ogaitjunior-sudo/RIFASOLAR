import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Bolt,
  Gift,
  Headphones,
  Home,
  Leaf,
  Lock,
  MapPin,
  ShieldCheck,
  Star,
  Sun,
  Ticket,
  TrendingUp,
  Truck,
  Zap,
} from "lucide-react";
import { imageFor } from "@/lib/gallery";
import type { Raffle } from "@/lib/types";

type RaffleCardProps = {
  raffle: Raffle;
  featured?: boolean;
  index?: number;
};

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function daysUntil(date: string) {
  const target = new Date(`${date}T23:59:59`);
  const now = new Date();
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86_400_000));
}

function badgeFor(raffle: Raffle, featured?: boolean) {
  if (raffle.status !== "ativa") return { icon: ShieldCheck, text: "Confiável" };
  if (featured) return { icon: Bolt, text: "Ativa" };
  return { icon: Star, text: "Popular" };
}

function isKitSolarRaffle(raffle: Raffle) {
  const value = `${raffle.id} ${raffle.title}`.toLowerCase();
  return value.includes("kit solar") || value.includes("r-kit-solar");
}

function ticketRange(totalNumbers: number) {
  const lastNumber = Math.max(0, Math.floor(totalNumbers) - 1);
  const digits = Math.max(2, String(lastNumber).length);
  return `00 a ${String(lastNumber).padStart(digits, "0")}`;
}

function SolarOriginalRaffleCard({
  raffle,
  available,
  progress,
  remainingDays,
  soldOut,
}: {
  raffle: Raffle;
  available: number;
  progress: number;
  remainingDays: number;
  soldOut: boolean;
}) {
  const coverImage = imageFor(raffle.images?.[0] ?? raffle.image, "/download/energia-solar.png");
  const price = formatCurrency(raffle.pricePerNumber);
  const benefits = [
    { icon: Leaf, text: "Energia limpa e renovável" },
    { icon: Zap, text: "Redução na conta de luz" },
    { icon: Home, text: "Mais valorização para seu imóvel" },
    { icon: TrendingUp, text: "Investimento inteligente" },
  ];
  const trustItems = [
    { icon: ShieldCheck, title: "100% Seguro", text: "Seus dados protegidos com segurança" },
    { icon: BadgeCheck, title: "Transparente", text: "Sorteio realizado pela Loteria Federal" },
    { icon: Headphones, title: "Suporte Dedicado", text: "Atendimento rápido e humanizado" },
    { icon: Gift, title: "Prêmio Incrível", text: "Kit solar completo para você" },
  ];

  return (
    <article className="raffle-card raffle-solar-original-card group lg:col-span-3">
      <div className="solar-original-shell">
        <section className="solar-original-prize-card" aria-label={`Rifa ${raffle.title}`}>
          <div className="solar-original-cover">
            <img src={coverImage} alt={raffle.title} loading="lazy" />
            <span className="solar-original-availability">
              <strong>{available}</strong>
              <span>Dezenas disponíveis</span>
            </span>
            <span className="solar-original-lottery">
              <BadgeCheck className="h-5 w-5" />
              Sorteio pela Loteria Federal
            </span>
          </div>

          <div className="solar-original-body">
            <div className="solar-original-heading">
              <Sun className="h-10 w-10" />
              <div>
                <h2>
                  Kit Solar <span>Completo</span>
                </h2>
                <p>Economia, sustentabilidade e valorização para o seu imóvel!</p>
              </div>
            </div>

            <p className="solar-original-description">
              Concorra a um Kit Solar dimensionado para uma conta média de aproximadamente R$ 200,00, ideal para começar a economizar e investir em energia limpa.
            </p>

            <div className="solar-original-benefits">
              {benefits.map(({ icon: Icon, text }) => (
                <div key={text}>
                  <Icon className="h-6 w-6" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div className="solar-original-stats">
              <div>
                <span>Dezenas</span>
                <strong>{ticketRange(raffle.totalNumbers)}</strong>
              </div>
              <div>
                <span>Por apenas</span>
                <strong>R$ {price}</strong>
              </div>
              <div>
                <span>Total de dezenas</span>
                <strong>{raffle.totalNumbers}</strong>
              </div>
            </div>

            <div>
              <div className="raffle-progress">
                <span style={{ width: `${progress}%` }} />
              </div>
              <div className="raffle-progress-meta">
                <span>{progress}% vendida</span>
                <span>{soldOut ? "Sorteio encerrado" : `Termina em ${remainingDays} dias`}</span>
              </div>
            </div>

            <div className="raffle-card-actions solar-original-actions">
              {soldOut ? (
                <button type="button" disabled className="raffle-primary-action raffle-primary-action-disabled">
                  <Lock className="h-4 w-4" />
                  Esgotada
                </button>
              ) : (
                <Link
                  to="/rifas/$id"
                  params={{ id: raffle.id }}
                  className="raffle-primary-action"
                  aria-label={`Participar da rifa ${raffle.title}`}
                >
                  <Ticket className="h-4 w-4" />
                  Participar
                </Link>
              )}
              <Link
                to="/rifas/$id"
                params={{ id: raffle.id }}
                className="raffle-secondary-action"
                aria-label={`Ver detalhes da rifa ${raffle.title}`}
              >
                Detalhes
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="solar-original-hero" aria-label="Chamada da Rifa Kit Solar">
          <div className="solar-original-hero-art" aria-hidden="true">
            <img src={coverImage} alt="" loading="lazy" />
          </div>
          <p className="solar-original-kicker">
            <Star className="h-4 w-4" />
            Sua chance de ganhar
          </p>
          <h2>
            Participe das <span>Rifas</span>
          </h2>
          <p className="solar-original-hero-text">
            Garanta sua dezena e concorra a um Kit Solar completo. Transparência, segurança e sorteio pela Loteria Federal.
          </p>

          <div className="solar-original-trust-grid">
            {trustItems.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-8 w-8" />
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="solar-original-footer-strip">
        <div>
          <MapPin className="h-8 w-8" />
          <span>Instalação inclusa em</span>
          <strong>Ribeira do Pombal</strong>
        </div>
        <div>
          <Truck className="h-8 w-8" />
          <span>Fora da cidade: acréscimo de</span>
          <strong>R$3,00 por km rodado</strong>
        </div>
        <div>
          <ShieldCheck className="h-8 w-8" />
          <span>Sorteio pela</span>
          <strong>Loteria Federal</strong>
        </div>
      </div>
    </article>
  );
}

export function RaffleCard({ raffle, featured = false, index = 0 }: RaffleCardProps) {
  const progress = Math.min(100, Math.round((raffle.soldNumbers / raffle.totalNumbers) * 100));
  const available = Math.max(0, raffle.totalNumbers - raffle.soldNumbers);
  const soldOut = raffle.status !== "ativa" || available === 0;
  const remainingDays = daysUntil(raffle.drawDate);
  const BadgeIcon = badgeFor(raffle, featured).icon;
  const badgeText = badgeFor(raffle, featured).text;

  if (isKitSolarRaffle(raffle)) {
    return (
      <SolarOriginalRaffleCard
        raffle={raffle}
        available={available}
        progress={progress}
        remainingDays={remainingDays}
        soldOut={soldOut}
      />
    );
  }

  return (
    <article className="raffle-card group">
      <div className={`raffle-card-media raffle-card-media-${index % 3}`}>
        <div className="raffle-media-light" />
        <img className="raffle-card-instrument" src={imageFor(raffle.image)} alt={raffle.title} loading="lazy" />
        <span className="raffle-status-badge">
          <BadgeIcon className="h-3.5 w-3.5" />
          {badgeText}
        </span>
        {featured && (
          <span className="raffle-feature-badge">
            <Star className="h-3.5 w-3.5" />
            Em destaque
          </span>
        )}
      </div>

      <div className="raffle-card-body">
        <h2>{raffle.title}</h2>
        <p>{raffle.description}</p>

        <div className="raffle-card-numbers">
          <div>
            <span>Por apenas</span>
            <strong>R$ {formatCurrency(raffle.pricePerNumber)}</strong>
          </div>
          <div>
            <span>Disponíveis</span>
            <strong>{available} / {raffle.totalNumbers}</strong>
          </div>
        </div>

        <div>
          <div className="raffle-progress">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="raffle-progress-meta">
            <span>{progress}% vendido</span>
            <span>{soldOut ? "Sorteio encerrado" : `Termina em ${remainingDays} dias`}</span>
          </div>
        </div>

        <div className="raffle-card-actions">
          {soldOut ? (
            <button type="button" disabled className="raffle-primary-action raffle-primary-action-disabled">
              <Lock className="h-4 w-4" />
              Esgotada
            </button>
          ) : (
            <Link
              to="/rifas/$id"
              params={{ id: raffle.id }}
              className="raffle-primary-action"
              aria-label={`Participar da rifa ${raffle.title}`}
            >
              <Ticket className="h-4 w-4" />
              Participar
            </Link>
          )}
          <Link
            to="/rifas/$id"
            params={{ id: raffle.id }}
            className="raffle-secondary-action"
            aria-label={`Ver detalhes da rifa ${raffle.title}`}
          >
            Detalhes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
