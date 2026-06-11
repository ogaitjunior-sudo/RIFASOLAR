export type Raffle = {
  id: string;
  title: string;
  description: string;
  pricePerNumber: number;
  totalNumbers: number;
  soldNumbers: number;
  status: "ativa" | "encerrada" | "sorteada";
  drawDate: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  category: "Elétrica" | "Iluminação" | "Bombas" | "Energia Solar" | "Serviços";
  price: number;
  stock: number;
  description: string;
  image: string;
};

export const raffles: Raffle[] = [
  {
    id: "r1",
    title: "Rifa Solar Kit Energia",
    description: "Concorra a um kit de energia e produtos selecionados pela Rifa Solar.",
    pricePerNumber: 25,
    totalNumbers: 300,
    soldNumbers: 217,
    status: "ativa",
    drawDate: "2026-06-30",
    image: "/assets/rifa-solar/solar-raffle.svg",
  },
  {
    id: "r2",
    title: "Rifa Solar Casa Eficiente",
    description: "Premio especial para deixar sua rotina mais pratica e economica.",
    pricePerNumber: 15,
    totalNumbers: 500,
    soldNumbers: 384,
    status: "ativa",
    drawDate: "2026-06-15",
    image: "/assets/rifa-solar/solar-gallery-03.svg",
  },
  {
    id: "r3",
    title: "Rifa Solar Tecnologia",
    description: "Sorteio encerrado com entrega registrada na galeria de ganhadores.",
    pricePerNumber: 10,
    totalNumbers: 200,
    soldNumbers: 200,
    status: "sorteada",
    drawDate: "2026-04-20",
    image: "/assets/rifa-solar/solar-gallery-04.svg",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Kit Energia Solar",
    category: "Energia Solar",
    price: 2890,
    stock: 4,
    description: "Kit cadastrado para loja com foco em energia e economia.",
    image: "/assets/rifa-solar/solar-store.svg",
  },
  {
    id: "p2",
    name: "Painel LED Solar",
    category: "Iluminação",
    price: 890,
    stock: 12,
    description: "Produto de exemplo para iluminacao residencial e comercial.",
    image: "/assets/rifa-solar/solar-gallery-03.svg",
  },
  {
    id: "p3",
    name: "Quadro de Comando",
    category: "Elétrica",
    price: 420,
    stock: 30,
    description: "Item eletrico para demonstracao da loja.",
    image: "/assets/rifa-solar/solar-store.svg",
  },
  {
    id: "p4",
    name: "Bomba Pressurizadora",
    category: "Bombas",
    price: 149,
    stock: 18,
    description: "Produto de apoio para sistemas hidraulicos e energia.",
    image: "/assets/rifa-solar/solar-gallery-01.svg",
  },
  {
    id: "p5",
    name: "Consultoria Solar",
    category: "Serviços",
    price: 99,
    stock: 50,
    description: "Servico cadastrado para atendimento e orientacao.",
    image: "/assets/rifa-solar/solar-gallery-02.svg",
  },
  {
    id: "p6",
    name: "Cabo Solar",
    category: "Elétrica",
    price: 119,
    stock: 22,
    description: "Acessorio eletrico para a loja Rifa Solar.",
    image: "/assets/rifa-solar/solar-store.svg",
  },
];

export function imageGradient(kind: string) {
  switch (kind) {
    case "wood":
      return "bg-gradient-wood";
    case "gold":
      return "bg-gradient-gold";
    default:
      return "bg-gradient-to-br from-secondary via-muted to-background";
  }
}
