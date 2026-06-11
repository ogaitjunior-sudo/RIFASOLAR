import { homeGalleryImages } from "@/lib/gallery";
import {
  Award,
  BadgeCheck,
  Gift,
  LockKeyhole,
  Monitor,
  ShieldCheck,
  Sun,
  Ticket,
  Zap,
} from "lucide-react";

type PhotoGalleryProps = {
  title?: string;
  subtitle?: string;
  images?: string[];
};

const assetVersion = "20260603-gallery";
const kitImage = `/download/banner-loja-rifa-solar.png?v=${assetVersion}`;
const houseImage = `/download/todos.png?v=${assetVersion}`;
const solarImage = `/download/energia-solar.png?v=${assetVersion}`;

function GalleryTitle({ title }: { title: string }) {
  const normalizedTitle = title.trim();
  const match = normalizedTitle.match(/rifa solar/i);

  if (!match || match.index === undefined) {
    return <>{normalizedTitle}</>;
  }

  const before = normalizedTitle.slice(0, match.index).trim();
  const highlighted = normalizedTitle.slice(match.index, match.index + match[0].length);
  const after = normalizedTitle.slice(match.index + match[0].length).trim();

  return (
    <>
      {before ? `${before} ` : null}
      <span>{highlighted}</span>
      {after ? ` ${after}` : null}
    </>
  );
}

export function PhotoGallery({
  title = "Galeria Rifa Solar",
  subtitle = "Imagens oficiais da plataforma, premios, cotas e energia para sua participacao.",
  images = homeGalleryImages,
}: PhotoGalleryProps) {
  const prizeImage = images.find((src) => src.includes("banner-loja-rifa-solar")) ?? kitImage;

  return (
    <section className="photo-gallery-section" id="galeria-rifa-solar" aria-labelledby="galeria-rifa-solar-title">
      <div className="photo-gallery-header">
        <p>
          <span />
          Galeria <Sun aria-hidden="true" /> oficial
          <span />
        </p>
        <h2 id="galeria-rifa-solar-title">
          <GalleryTitle title={title} />
        </h2>
        <span>{subtitle}</span>
      </div>

      <div className="photo-gallery-showcase" aria-label="Galeria oficial da Rifa Solar">
        <article className="photo-gallery-panel photo-gallery-panel-prize">
          <img
            className="photo-gallery-main-image"
            src={prizeImage}
            alt="Kit solar completo como premio principal da rifa"
            loading="lazy"
          />
          <img
            className="photo-gallery-product-image"
            src={solarImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <div className="photo-gallery-badge photo-gallery-badge-top">
            <Sun aria-hidden="true" />
            <strong>Premio principal</strong>
          </div>
          <div className="photo-gallery-prize-caption">
            <Award aria-hidden="true" />
            <div>
              <strong>
                Kit Solar <span>Completo</span>
              </strong>
              <p>Economia, sustentabilidade e valorizacao para o seu imovel!</p>
            </div>
          </div>
        </article>

        <article className="photo-gallery-panel photo-gallery-panel-ticket">
          <div className="photo-gallery-ticket-art" aria-hidden="true">
            <Ticket />
            <div className="photo-gallery-ticket-paper">
              <span />
              <span />
              <span />
              <strong>Rifa Solar</strong>
              <em>Numeros online</em>
            </div>
          </div>
          <div className="photo-gallery-number-box">
            <Monitor aria-hidden="true" />
            <div>
              <strong>Escolha seus numeros</strong>
              <p>100 dezenas disponiveis</p>
              <p>
                Numeracao de <span>00 a 99</span>
              </p>
            </div>
          </div>
        </article>

        <article className="photo-gallery-panel photo-gallery-panel-energy">
          <img
            className="photo-gallery-main-image"
            src={houseImage}
            alt="Casa com energia solar instalada"
            loading="lazy"
          />
          <div className="photo-gallery-energy-mark" aria-hidden="true">
            <Sun />
          </div>
          <div className="photo-gallery-energy-caption">
            <ShieldCheck aria-hidden="true" />
            <div>
              <strong>Energia Solar</strong>
              <p>
                Investimento inteligente que dura <span>decadas!</span>
              </p>
            </div>
          </div>
        </article>
      </div>

      <div className="photo-gallery-info-strip" aria-label="Informacoes da rifa solar">
        <div className="photo-gallery-delivery">
          <Gift aria-hidden="true" />
          <strong>
            Premio <span>Entregue</span>
          </strong>
        </div>
        <p>
          O ganhador leva um Kit Solar completo e comeca a <span>economizar</span> na conta de
          energia desde o primeiro dia!
        </p>
        <div className="photo-gallery-trust-items">
          <div>
            <BadgeCheck aria-hidden="true" />
            <strong>Sorteio transparente e seguro</strong>
          </div>
          <div>
            <LockKeyhole aria-hidden="true" />
            <strong>Sua participacao 100% protegida</strong>
          </div>
          <div>
            <Zap aria-hidden="true" />
            <strong>Energia limpa e renovavel</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
