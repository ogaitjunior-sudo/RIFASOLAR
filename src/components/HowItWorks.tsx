import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CreditCard,
  Gift,
  Megaphone,
  ShieldCheck,
  Smartphone,
  Ticket,
  Trophy,
  Zap,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";

type HowStep = {
  icon: LucideIcon;
  title: string;
  text: ReactNode;
};

const howSteps: HowStep[] = [
  {
    icon: Ticket,
    title: "Escolha sua dezena",
    text: (
      <>
        Selecione uma ou mais dezenas disponiveis entre <span>00 e 99</span> e garanta sua
        participacao.
      </>
    ),
  },
  {
    icon: CreditCard,
    title: "Realize o pagamento",
    text: "Apos escolher suas dezenas, conclua o pagamento de forma rapida e segura pela plataforma.",
  },
  {
    icon: Smartphone,
    title: "Acompanhe sua participacao",
    text: "Suas dezenas ficam registradas automaticamente e podem ser acompanhadas em sua conta.",
  },
  {
    icon: Trophy,
    title: "Sorteio pela Loteria Federal",
    text: (
      <>
        O resultado e definido com base na extracao oficial da <span>Loteria Federal</span>,
        garantindo total transparencia.
      </>
    ),
  },
  {
    icon: Megaphone,
    title: "Divulgacao do ganhador",
    text: "O vencedor e anunciado na plataforma e em nossos canais oficiais.",
  },
  {
    icon: Gift,
    title: "Entrega do premio",
    text: "Apos a confirmacao dos dados, o premio e entregue conforme o regulamento da campanha.",
  },
];

const trustItems = [
  { icon: ShieldCheck, title: "100% seguro", text: "Seus dados protegidos" },
  { icon: BadgeCheck, title: "Transparencia total", text: "Sorteio pela Loteria Federal" },
  { icon: Zap, title: "Energia limpa", text: "E renovavel" },
  { icon: ThumbsUp, title: "Confianca", text: "Do inicio ao fim" },
];

export function HowItWorks() {
  return (
    <section
      className="how-solar-section"
      id="como-funciona-rifa-solar"
      aria-labelledby="como-funciona-rifa-solar-title"
    >
      <div className="how-solar-left">
        <img
          className="how-solar-logo"
          src="/assets/rifa-solar/logo-rifa-solar-wide-white.png?v=20260603-2248"
          alt="Rifa Solar"
          loading="lazy"
        />

        <div className="how-solar-copy-card">
          <CalendarCheck aria-hidden="true" />
          <p>
            Participe da <span>Rifa Solar</span> em poucos passos. Escolha sua dezena, finalize
            sua compra e acompanhe o sorteio realizado pela <span>Loteria Federal</span>. Uma
            experiencia simples, segura e transparente para todos os participantes.
          </p>
        </div>

        <div className="how-solar-visual" aria-hidden="true">
          <img className="how-solar-house" src="/download/todos.png?v=20260603-how" alt="" />
          <img
            className="how-solar-kit"
            src="/download/banner-loja-rifa-solar.png?v=20260603-how"
            alt=""
          />
          <div className="how-solar-number-ticket">
            <span>Numeracao</span>
            <strong>00 A 99</strong>
          </div>
        </div>
      </div>

      <div className="how-solar-right">
        <div className="how-solar-heading">
          <h2 id="como-funciona-rifa-solar-title">
            Como funciona <span>a Rifa Solar</span>
          </h2>
          <p>
            <span />
            Em <strong>6 etapas simples!</strong>
            <span />
          </p>
        </div>

        <div className="how-solar-steps">
          {howSteps.map(({ icon: Icon, title, text }, index) => (
            <article className="how-solar-step-card" key={title}>
              <span className="how-solar-step-number">{index + 1}</span>
              <Icon className="how-solar-step-icon" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
              {index !== 2 && index !== 5 ? (
                <ArrowRight className="how-solar-step-arrow" aria-hidden="true" />
              ) : null}
            </article>
          ))}
        </div>
      </div>

      <div className="how-solar-bottom">
        <div className="how-solar-trust-strip">
          {trustItems.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon aria-hidden="true" />
              <span>
                <strong>{title}</strong>
                <small>{text}</small>
              </span>
            </div>
          ))}
        </div>

        <Link to="/rifas" className="how-solar-cta">
          <Ticket aria-hidden="true" />
          <span>
            Escolha sua dezena, <strong>participe e concorra!</strong>
          </span>
        </Link>
      </div>
    </section>
  );
}
