import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { ArrowRight, BadgeCheck, Headphones, ShieldCheck, ShoppingBag } from "lucide-react";
import { HowItWorks } from "@/components/HowItWorks";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/api";
import type { ProductCategory } from "@/lib/types";

type CategoryFilter = "Todos" | ProductCategory;

const categoryImages: Record<string, string> = {
  todos: "/download/todos.png?v=20260603-1818",
  eletrica: "/download/eletrica.png?v=20260603-1818",
  iluminacao: "/download/iluminacao.png?v=20260603-1818",
  bombas: "/download/bombas.png?v=20260603-1818",
  "energia-solar": "/download/energia-solar.png?v=20260603-1818",
  servicos: "/download/servicos.png?v=20260603-1818",
};

function categoryImageFor(slug: string) {
  return categoryImages[slug];
}

function imageSourcesFor(slug: string, ..._unusedNames: string[]) {
  return [categoryImageFor(slug)];
}

const categories: Array<{
  value: CategoryFilter;
  label: string;
  description: string;
  slug: string;
  imageSources: string[];
}> = [
  {
    value: "Todos",
    label: "Todos",
    description: "Ver todas as categorias",
    slug: "todos",
    imageSources: imageSourcesFor("todos", "all", "categorias", "categoria-todos"),
  },
  {
    value: "Elétrica",
    label: "Elétrica",
    description: "Materiais elétricos e equipamentos",
    slug: "eletrica",
    imageSources: imageSourcesFor("eletrica", "elétrica", "eletrica-premium", "categoria-eletrica"),
  },
  {
    value: "Iluminação",
    label: "Iluminação",
    description: "Lâmpadas, refletores e muito mais",
    slug: "iluminacao",
    imageSources: imageSourcesFor(
      "iluminacao",
      "iluminação",
      "lampadas",
      "categoria-iluminacao",
    ),
  },
  {
    value: "Bombas",
    label: "Bombas",
    description: "Bombas d'água e acessórios",
    slug: "bombas",
    imageSources: imageSourcesFor("bombas", "bomba", "categoria-bombas"),
  },
  {
    value: "Energia Solar",
    label: "Energia Solar",
    description: "Kits solares, inversores e muito mais",
    slug: "energia-solar",
    imageSources: imageSourcesFor("energia-solar", "energia solar", "solar", "categoria-solar"),
  },
  {
    value: "Serviços",
    label: "Serviços",
    description: "Instalação, manutenção e suporte técnico",
    slug: "servicos",
    imageSources: imageSourcesFor("servicos", "serviços", "servico", "categoria-servicos"),
  },
];

export const Route = createFileRoute("/loja")({
  loader: async () => {
    try {
      return await getProducts();
    } catch (error) {
      console.error("Não foi possível carregar os produtos.", error);
      return [];
    }
  },
  component: LojaPage,
  head: () => ({ meta: [{ title: "Loja - Rifa Solar" }] }),
});

function LojaPage() {
  const products = Route.useLoaderData();
  const [cat, setCat] = useState<CategoryFilter>("Todos");
  const list = cat === "Todos" ? products : products.filter((p) => p.category === cat);

  return (
    <div className="store-page">
      <section className="hero-loja" aria-label="Produtos e Energia - Rifa Solar">
        <img
          src="/download/banner-loja-rifa-solar.png?v=20260603-1308"
          alt="Produtos e Energia - Rifa Solar"
          loading="lazy"
          decoding="async"
        />
        <a className="hero-loja-product-button" href="#produtos" aria-label="Ver produtos da loja">
          <ShoppingBag aria-hidden="true" />
          <span>Ver Produtos</span>
          <ArrowRight aria-hidden="true" />
        </a>
      </section>

      <PhotoGallery />

      <HowItWorks />

      <section id="produtos" className="container mx-auto px-4 lg:px-8 py-8">
        <div className="store-category-shell">
          <div className="store-category-bar" role="tablist" aria-label="Categorias da loja">
            {categories.map((category) => {
              const active = cat === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setCat(category.value)}
                  className={`store-category-card store-category-${category.slug}${
                    active ? " is-active" : ""
                  }`}
                  aria-pressed={active}
                  style={
                    {
                      "--category-fallback": `var(--category-${category.slug})`,
                      "--category-image": `url("${category.imageSources[0]}")`,
                    } as CSSProperties
                  }
                >
                  <span className="store-category-media" aria-hidden="true">
                    <img
                      src={category.imageSources[0]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </span>
                  <span className="store-category-content">
                    <strong>{category.label}</strong>
                    <i aria-hidden="true" />
                    <small>{category.description}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="store-product-grid">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="store-trust-strip">
        {[
          {
            icon: ShieldCheck,
            title: "Compra segura",
            text: "Seus dados protegidos e pedidos registrados na plataforma.",
          },
          {
            icon: BadgeCheck,
            title: "Produtos cadastrados",
            text: "Itens publicados e gerenciados pelo painel administrativo.",
          },
          {
            icon: Headphones,
            title: "Atendimento pelo WhatsApp",
            text: "Fale com a equipe e tire suas dúvidas rapidamente.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <span>
              <Icon className="h-8 w-8" />
            </span>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
