import { createFileRoute } from "@tanstack/react-router";
import { LockKeyhole, Mail, MessageCircle, MessageSquareText, Rocket, User } from "lucide-react";
import type { FormEvent, ReactNode } from "react";

export const Route = createFileRoute("/contato")({
  component: ContatoPage,
  head: () => ({ meta: [{ title: "Contato - Rifa Solar" }] }),
});

const whatsappNumber = "557192929927";

function ContatoPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const whatsapp = String(form.get("whatsapp") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const text = [
      "Olá, equipe da Rifa Solar!",
      "",
      name ? `Nome: ${name}` : "",
      email ? `E-mail: ${email}` : "",
      whatsapp ? `WhatsApp: ${whatsapp}` : "",
      "",
      message || "Quero falar com a equipe.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noreferrer");
  }

  return (
    <main className="contact-reference-page" aria-label="Central de atendimento Rifa Solar">
      <section className="contact-reference-stage">
        <img
          className="contact-reference-art"
          src="/assets/contact/central-atendimento-rifa-solar-sem-logo.png?v=20260603-2241"
          alt="Fale com a equipe da Rifa Solar"
        />

        <a className="contact-reference-brand" href="/" aria-label="Rifa Solar">
          <img
            src="/assets/rifa-solar/logo-rifa-solar-header.png?v=20260603-2035"
            alt="Rifa Solar"
          />
        </a>

        <form className="contact-reference-real-form" onSubmit={handleSubmit}>
          <ContactField icon={<User />} label="Nome">
            <input name="name" type="text" placeholder="Seu nome completo" autoComplete="name" required />
          </ContactField>

          <ContactField icon={<Mail />} label="E-mail">
            <input name="email" type="email" placeholder="Seu melhor e-mail" autoComplete="email" required />
          </ContactField>

          <ContactField icon={<MessageCircle />} label="WhatsApp">
            <input name="whatsapp" type="tel" placeholder="(00) 00000-0000" autoComplete="tel" required />
          </ContactField>

          <ContactField icon={<MessageSquareText />} label="Mensagem" multiline>
            <textarea name="message" placeholder="Como podemos te ajudar?" rows={3} required />
          </ContactField>

          <button className="contact-reference-submit" type="submit">
            <Rocket />
            <span>Falar com a equipe</span>
          </button>

          <p className="contact-reference-secure">
            <LockKeyhole />
            Seus dados estão protegidos e não serão compartilhados.
          </p>
        </form>
      </section>
    </main>
  );
}

function ContactField({
  children,
  icon,
  label,
  multiline = false,
}: {
  children: ReactNode;
  icon: ReactNode;
  label: string;
  multiline?: boolean;
}) {
  return (
    <label className={`contact-reference-field${multiline ? " contact-reference-field-message" : ""}`}>
      <span className="contact-reference-field-icon">{icon}</span>
      <span className="contact-reference-field-body">
        <strong>{label}</strong>
        {children}
      </span>
    </label>
  );
}
