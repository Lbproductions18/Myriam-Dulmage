
import React, { useState } from 'react';
import { Button } from './components/Button';
import { Modal } from './components/Modal';
import { YouTubeEmbed } from './components/YouTubeEmbed';
import { ChevronDownIcon } from './components/Icons';

const Header = ({ onCtaClick }: { onCtaClick: () => void }) => (
    <header className="py-4 px-4 md:px-8 bg-cream/80 backdrop-blur-sm sticky top-0 z-40 border-b border-camel/20">
        <div className="container mx-auto flex justify-between items-center">
            <div className="text-left">
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-aubergine">Myriam Dulmage</h1>
                <p className="text-camel text-sm md:text-base">Styliste Personnelle</p>
            </div>
            <div>
                <Button 
                  onClick={onCtaClick} 
                  size="md" 
                  className="!py-2 !px-4 !text-xs sm:!py-3 sm:!px-8 sm:!text-sm" 
                  children="Réservez votre consultation" 
                />
            </div>
        </div>
    </header>
);

const HeroSection = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="bg-cream">
    <div className="container mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <div className="relative z-10 text-center md:text-left">
        <h2 className="text-4xl md:text-6xl font-serif font-semibold text-aubergine leading-tight">Vous n’avez pas le temps de bien vous habiller, mais votre image parle pour vous.</h2>
        <p className="mt-6 text-xl md:text-2xl text-aubergine/80">Retrouvez confiance, élégance et leadership grâce à un style qui vous ressemble — sans perdre de temps.</p>
        <div className="mt-10">
          <Button onClick={onCtaClick} size="lg" children="Réservez votre consultation" />
        </div>
      </div>
       <div className="aspect-video w-full rounded-lg overflow-hidden shadow-2xl shadow-camel/20">
        <YouTubeEmbed srcOrId="FUEhWc7DGp4" autoplay />
       </div>
  </section>
);

const TestimonialsSection = () => {
  const videoIds = ['FUEhWc7DGp4', 'rokGy0huYEA','3-3Yok5j3I0','z_m4-k2n9aU', '6stlCkUDG_s'];
  const testimonialVideos = [...videoIds, ...videoIds]; 

  return (
    <section className="py-16 md:py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-4xl md:text-5xl font-serif text-aubergine mb-12">Ils ont transformé leur image.</h3>
      </div>
      <div 
        className="w-full group"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)' }}
      >
        <div className="flex w-max animate-scroll group-hover:[animation-play-state:paused] space-x-8 py-4">
          {testimonialVideos.map((src, index) => (
            <div key={index} className="aspect-video rounded-lg overflow-hidden shadow-xl shadow-camel/20 w-[90vw] sm:w-[45vw] lg:w-[30vw] flex-shrink-0 transform hover:scale-105 transition-transform duration-300">
               <YouTubeEmbed srcOrId={src} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => (
    <section className="bg-cream text-aubergine">
      <div className="container mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="md:order-2">
          <p className="text-camel font-bold tracking-widest uppercase mb-2">Mon histoire</p>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 text-aubergine">Plus qu'une styliste, une alliée.</h3>
          <p className="text-lg leading-relaxed text-aubergine/80">Passionnée par l'humain et la puissance de l'image, j'ai fondé mon service avec une conviction : le style n'est pas une question de mode, mais d'identité. Mon approche est simple : je vous écoute, je comprends votre vision et je la traduis en une garde-robe qui devient votre armure au quotidien. Mon but est de vous redonner le contrôle de votre image, et avec lui, le temps et la confiance pour vous concentrer sur ce que vous faites de mieux.</p>
        </div>
        <div className="md:order-1">
          <img src="https://i.goopics.net/fz4fdv.png" alt="Myriam Dulmage" className="rounded-lg shadow-2xl shadow-camel/20 w-full h-auto object-cover aspect-[4/3]" />
        </div>
      </div>
    </section>
  );

const ServiceStepsSection = () => {
    const steps = [
        {
            imageUrl: "https://i.goopics.net/5vpgst.png",
            title: "Audit et Étude de Couleur",
            description: "Nous commençons par une conversation pour définir une palette et des coupes qui vous magnifient et renforcent votre message."
        },
        {
            imageUrl: "https://i.goopics.net/gfxgz0.png",
            title: "Magasinage Personnalisé",
            description: "Je deviens votre chasseur de style. Je sélectionne chaque pièce pour bâtir une garde-robe stratégique, cohérente et polyvalente."
        },
        {
            imageUrl: "https://i.goopics.net/gdtq77.png",
            title: "Livraison et Essayage",
            description: "Votre nouvelle garde-robe vous est livrée. Nous organisons un essayage privé et je vous guide pour composer des tenues percutantes."
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-aubergine text-cream">
            <div className="container mx-auto px-4 text-center">
                <p className="text-camel font-bold tracking-widest uppercase mb-2">La méthode</p>
                <h3 className="text-4xl md:text-5xl font-serif text-cream mb-16">Notre Approche en 3 Étapes Simples</h3>
                <div className="grid md:grid-cols-3 gap-12">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <img 
                                src={step.imageUrl} 
                                alt={step.title} 
                                className="w-full h-auto object-cover rounded-lg shadow-lg shadow-black/20 mb-8 aspect-[4/3]"
                            />
                            <h4 className="text-2xl font-serif text-cream mb-3">Étape {index + 1}: {step.title}</h4>
                            <p className="text-cream/80 leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const MiddleCTASection = ({ onCtaClick }: { onCtaClick: () => void }) => (
    <section className="py-16 md:py-20 bg-camel">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold leading-tight text-cream">Prête à définir un style qui vous propulse ?</h2>
            <p className="mt-4 text-lg md:text-xl text-cream/80 max-w-2xl mx-auto">Une consultation est la première étape pour aligner votre image avec vos ambitions.</p>
            <div className="mt-8">
                <Button onClick={onCtaClick} size="lg" variant="secondary" children="Réservez votre consultation" />
            </div>
        </div>
    </section>
);


const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData = [
    {
      question: "Combien de temps dure le processus complet ?",
      answer: "Le processus, de l'audit initial à la livraison de votre garde-robe, s'étend généralement sur 2 à 3 semaines. Nous nous adaptons à votre emploi du temps pour une expérience fluide et sans stress."
    },
    {
      question: "Quel est le budget à prévoir pour une garde-robe ?",
      answer: "Le budget pour les vêtements est entièrement personnalisé selon vos besoins, vos objectifs et les marques que nous ciblons. Nous établissons cette enveloppe ensemble lors de notre première consultation pour une transparence totale."
    },
    {
      question: "Dois-je être présent(e) pour le magasinage ?",
      answer: "Absolument pas ! Le but est de vous libérer du temps. Je m'occupe de tout le processus de magasinage. Votre seule implication est lors de l'essayage final, confortablement installé(e) chez vous."
    },
    {
      question: "Que se passe-t-il si je n'aime pas les vêtements sélectionnés ?",
      answer: "Votre satisfaction est ma priorité. Grâce à notre audit approfondi, il est rare que les sélections ne plaisent pas. Cependant, si une pièce ne vous convient pas, je m'occupe des retours et des échanges sans frais supplémentaires."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
            <p className="text-camel font-bold tracking-widest uppercase mb-2">Besoin de réponses ?</p>
            <h3 className="text-4xl md:text-5xl font-serif text-aubergine">Questions Fréquentes</h3>
        </div>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-camel/20 last:border-b-0">
              <button
                onClick={() => handleToggle(index)}
                className="w-full flex justify-between items-center text-left py-6"
              >
                <h4 className="text-xl md:text-2xl font-serif text-aubergine">{item.question}</h4>
                <span className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  <ChevronDownIcon />
                </span>
              </button>
              <div
                className={`grid transition-all duration-500 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                   <p className="pb-6 text-aubergine/80 text-base md:text-lg leading-relaxed">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


const FinalCTASection = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="py-20 md:py-32 bg-cream text-aubergine">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-4xl md:text-6xl font-serif font-semibold leading-tight">Prêt à investir dans l'atout le plus important : vous-même ?</h2>
      <p className="mt-6 text-xl md:text-2xl text-aubergine/80 max-w-3xl mx-auto">Votre style est la première impression que vous laissez. Assurez-vous qu'elle soit mémorable.</p>
      <div className="mt-10">
        <Button onClick={onCtaClick} size="lg" variant="primary" children="Réservez votre consultation" />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-8 bg-cream text-center">
    <div className="container mx-auto px-4 text-aubergine/70">
      <p>&copy; {new Date().getFullYear()} Myriam Dulmage. Tous droits réservés.</p>
    </div>
  </footer>
);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="bg-cream">
      <Header onCtaClick={openModal} />
      <main>
        <HeroSection onCtaClick={openModal} />
        <TestimonialsSection />
        <AboutSection />
        <ServiceStepsSection />
        <MiddleCTASection onCtaClick={openModal} />
        <FAQSection />
        <FinalCTASection onCtaClick={openModal} />
      </main>
      <Footer />
      <Modal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
