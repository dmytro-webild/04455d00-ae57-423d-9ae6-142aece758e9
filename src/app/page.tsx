"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ContactText from '@/components/sections/contact/ContactText';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Heart, Users, Utensils, Wine, Trees, Smile } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="mediumLarge"
      background="floatingGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="C.R.E.P."
          navItems={[
            { name: "Il Locale", id: "about" },
            { name: "Specialità", id: "features" },
            { name: "Birre & Vini", id: "beverages" },
            { name: "Cortile", id: "courtyard" },
            { name: "Recensioni", id: "testimonials" }
          ]}
          button={{
            text: "Prenota Tavolo",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="C.R.E.P."
          description="Il sapore delle serate vere. Bar, cucina rustica e birre selezionate in un ambiente familiare dove tutti si sentono a casa."
          tag="Benvenuti"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            { text: "Prenota un tavolo", href: "#contact" },
            { text: "Scopri il menu", href: "#features" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          leftCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=otfaff",              imageAlt: "Cortile C.R.E.P. sotto gli alberi"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=0k16m9&_wi=1",              imageAlt: "Cazzuela piatto tradizionale"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=mea3by&_wi=1",              imageAlt: "Selezione di birre artigianali"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=yoo20b&_wi=1",              imageAlt: "Atmosfera serale al C.R.E.P."
            }
          ]}
          rightCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=682i4o&_wi=1",              imageAlt: "Tavoli all'aperto nel cortile"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=p4kpfx&_wi=1",              imageAlt: "Griglia rustica con carni"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fvvwam&_wi=1",              imageAlt: "Piadine e panini freschi"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=noyjhe&_wi=1",              imageAlt: "Spazio per bambini"
            }
          ]}
          carouselPosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Chi Siamo"
          tagIcon={Users}
          title="Il Locale"
          description="C.R.E.P. è molto più di un bar. È un punto di ritrovo dove amici, famiglie e gente del paese si incontrano per mangiare bene e stare insieme. Tra tavoli all'aperto sotto gli alberi, ottima birra e piatti della tradizione, qui il tempo sembra rallentare. Ogni serata è un'occasione per condividere momenti autentici in un ambiente genuino e accogliente."
          metrics={[
            { value: "200+", title: "Clienti Soddisfatti" },
            { value: "4.5★", title: "Rating Google" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=682i4o&_wi=2"
          imageAlt="Cortile tranquillo del C.R.E.P."
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNineteen
          features={[
            {
              id: 1,
              tag: "Piatto Forte",              title: "Cazzueula",              subtitle: "La regina della tavola",              description: "Il piatto più amato dai nostri clienti. Una combinazione perfetta di carni tenere, brodo ricco e sapori che si intrecciano. Un capolavoro della cucina rustica lombarda che scalda il cuore.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=0k16m9&_wi=2",              imageAlt: "Cazzueula piatto tradizionale"
            },
            {
              id: 2,
              tag: "Alla Griglia",              title: "Griglia Rustica",              subtitle: "Carni e salamelle da leccarsi le dita",              description: "Selezione di carni pregiate e salamelle artigianali grigliate al momento. Ogni boccone esplode di sapore autentico. Perfetto per chi ama il gusto genuino della tradizione.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=p4kpfx&_wi=2",              imageAlt: "Griglia con carni e salamelle"
            },
            {
              id: 3,
              tag: "Veloce & Gustoso",              title: "Piadine e Panini",              subtitle: "Perfetti per pranzo o aperitivo",              description: "Piadine fatte in casa ripiene con ingredienti freschi e panini irresistibili. Ideali per un pranzo veloce senza compromessi sul gusto, o per un aperitivo conviviale.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fvvwam&_wi=2",              imageAlt: "Piadine e panini freschi"
            },
            {
              id: 4,
              tag: "Comfort Food",              title: "Chili",              subtitle: "Molto apprezzato dai clienti",              description: "Un piatto caldo e accogliente che scalda le fredde serate. Preparato secondo la tradizione con spezie scelte e ingredienti di qualità. Perfetto per chi vuole sentirsi a casa.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=yha523",              imageAlt: "Chili caldo e gustoso"
            }
          ]}
          title="Le Nostre Specialità"
          description="Piatti che raccontano la tradizione e la passione per la buona cucina. Ogni ricetta è preparata con ingredienti selezionati e amore."
          tag="Menu"
          tagIcon={Utensils}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="beverages" data-section="beverages">
        <FeatureCardNineteen
          features={[
            {
              id: 1,
              tag: "Artigianali",              title: "Birre Selezionate",              subtitle: "Alla spina e in bottiglia",              description: "Una selezione di birre artigianali provenienti da piccoli birrifici che condividono la nostra passione per la qualità. Dalle chiare leggere alle scure complesse, c'è sempre qualcosa che sorprenderà il vostro palato.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=mea3by&_wi=2",              imageAlt: "Birre artigianali selezionate"
            },
            {
              id: 2,
              tag: "Cantina",              title: "Vini di Qualità",              subtitle: "Scelta con passione",              description: "La nostra cantina propone una collezione curata di vini italiani che accompagnano perfettamente i nostri piatti. Dalle zone vinicole più nobili, selezionati per offrire il miglior abbinamento con la cucina rustica.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=mea3by&_wi=3",              imageAlt: "Selezione di vini italiani"
            },
            {
              id: 3,
              tag: "Happy Hour",              title: "Aperitivo Conviviale",              subtitle: "Il momento perfetto per brindare",              description: "Momenti speciali all'aperitivo con amici e colleghi. I nostri bartender vi sorprenderanno con cocktail classici e creazioni originali, sempre accompagnati da stuzzichini appetitosi.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=yoo20b&_wi=2",              imageAlt: "Aperitivo al tramonto"
            }
          ]}
          title="Birre & Vini"
          description="Una selezione curata di birre alla spina e in bottiglia, accompagnata da una cantina di vini scelta con passione. Ogni sorso racconta una storia di qualità e tradizione."
          tag="Bevande"
          tagIcon={Wine}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="courtyard" data-section="courtyard">
        <MetricSplitMediaAbout
          tag="L'Anima del C.R.E.P."
          tagIcon={Trees}
          title="Il Nostro Cortile"
          description="Il nostro cortile è il cuore del C.R.E.P. Tavoli all'ombra di alberi secolari, aria fresca e l'atmosfera perfetta per una serata tra amici. Qui la natura e la convivialità si incontrano creando momenti indimenticabili. Che sia pranzo al sole o cena sotto le stelle, il cortile è il luogo dove la magia accade."
          metrics={[
            { value: "100+", title: "Coperti all'Aperto" },
            { value: "18°C", title: "Temperature Media" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=682i4o&_wi=3"
          imageAlt="Cortile tranquillo con alberi e tavoli"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="\"Ambiente familiare e ottima cucina. Il cortile sotto gli alberi è semplicemente bellissimo. Birra ottima e personale simpatico. Non vediamo l'ora di tornarci!\""
          rating={5}
          author="I Nostri Clienti"
          avatars={[
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=zax7tb", alt: "Cliente soddisfatto" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nqufk2", alt: "Cliente felice" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=htzwq7", alt: "Gruppo amici" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nicwfn", alt: "Famiglia" }
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="families" data-section="families">
        <MetricSplitMediaAbout
          tag="Bambini Benvenuti"
          tagIcon={Smile}
          title="Famiglie Benvenute"
          description="Da noi anche i più piccoli si divertono. Abbiamo uno spazio giochi dedicato ai bambini per permettere ai genitori di rilassarsi e godersi la serata. Menu speciale per i più piccoli e personale attento alle loro esigenze. Al C.R.E.P., la famiglia è tutto."
          metrics={[
            { value: "∞", title: "Sorrisi" },
            { value: "100%", title: "Genitori Felici" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=noyjhe&_wi=2"
          imageAlt="Spazio giochi bambini"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Pronti per una serata indimenticabile? Prenotate il vostro tavolo e venite a scoprire perché C.R.E.P. è il luogo dove la gente del paese si incontra."
          animationType="background-highlight"
          buttons={[
            { text: "Prenota Ora", href: "tel:+39XXXXXXXXX" },
            { text: "Manda un Messaggio", href: "#" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="C.R.E.P."
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Contatti", href: "#contact" }}
        />
      </div>
    </ThemeProvider>
  );
}