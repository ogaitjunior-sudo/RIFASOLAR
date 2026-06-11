import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bolt, Gift, Rocket, ShieldCheck, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RaffleCard } from "@/components/RaffleCard";
import { ProductCard } from "@/components/ProductCard";
import { PhotoGallery } from "@/components/PhotoGallery";
import { getHomeData } from "@/lib/api";
import { featuredImages } from "@/lib/gallery";

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      return await getHomeData();
    } catch (error) {
      console.error("Não foi possível carregar a página inicial.", error);
      return { activeRaffles: [], featuredProducts: [] };
    }
  },
  component: Index,
});

function Index() {
  const { activeRaffles, featuredProducts } = Route.useLoaderData();

  return (
    <div>
      <section className="home-hero-banner" aria-label="Rifa Solar">
        <img
          className="home-hero-banner-img"
          src={featuredImages.hero}
          alt="Sua sorte pode vir com energia solar. Rifas online com prêmios, segurança e atendimento em todo o Brasil."
        />
        <div className="home-hero-actions" aria-label="Acoes principais">
          <Link to="/rifas" className="home-hero-action home-hero-action-primary">
            <span className="home-hero-action-icon">
              <Rocket className="h-full w-full" />
            </span>
            <span>Ver Rifas Disponiveis</span>
            <ArrowRight className="home-hero-action-arrow" />
          </Link>

          <Link to="/loja" className="home-hero-action home-hero-action-secondary">
            <span className="home-hero-action-icon">
              <ShoppingCart className="h-full w-full" />
            </span>
            <span>Conhecer a Loja</span>
          </Link>
        </div>
      </section>

      <PhotoGallery />

      <section className="container mx-auto px-4 lg:px-8 py-20 grid md:grid-cols-3 gap-6">
        {[
          {
            i: Bolt,
            t: "Energia na participação",
            d: "Fluxo simples para escolher números, reservar cotas e acompanhar seus pedidos.",
          },
          {
            i: ShieldCheck,
            t: "Rifas seguras",
            d: "Sistema de validação por código único e histórico de pedidos no painel.",
          },
          {
            i: Gift,
            t: "Premios e loja",
            d: "Rifas disponiveis e produtos cadastrados no mesmo ambiente.",
          },
        ].map(({ i: Icon, t, d }) => (
          <div
            key={t}
            className="p-8 rounded-2xl bg-card border border-border/60 hover:border-gold/40 transition-colors"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 shadow-gold">
              <Icon className="h-5 w-5 text-background" />
            </div>
            <h3 className="font-display text-xl mb-2">{t}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
          </div>
        ))}
      </section>

      <section className="container mx-auto px-4 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">
              Sua sorte com energia
            </p>
            <h2 className="font-display text-4xl lg:text-5xl">
              Rifas <span className="text-gradient-gold">Ativas</span>
            </h2>
          </div>
          <Button asChild variant="ghost" className="text-primary hidden md:flex">
            <Link to="/rifas">
              Ver todas <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeRaffles.map((r) => (
            <RaffleCard key={r.id} raffle={r} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">
              Produtos selecionados
            </p>
            <h2 className="font-display text-4xl lg:text-5xl">
              Loja <span className="text-gradient-gold">Rifa Solar</span>
            </h2>
          </div>
          <Button asChild variant="ghost" className="text-primary hidden md:flex">
            <Link to="/loja">
              Explorar loja <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 lg:px-8 py-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-wood texture-noise p-12 lg:p-20 text-center border border-gold/30 shadow-elegant">
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
          <div className="relative space-y-6 max-w-2xl mx-auto">
            <h2 className="font-display text-4xl lg:text-5xl text-cream">
              Sua cota, sua <span className="text-gradient-gold">chance</span>, sua energia.
            </h2>
            <p className="text-cream/80">
              Crie sua conta e participe das rifas oficiais da Rifa Solar.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button
                asChild
                size="lg"
                className="bg-gradient-gold text-background font-semibold shadow-gold gold-shine"
              >
                <Link to="/cadastro">Criar Conta Gratis</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-gold/60 text-cream hover:bg-gold/10"
              >
                <Link to="/validar">Validar minha rifa</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
