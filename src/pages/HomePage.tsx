import { motion } from "motion/react";
import { 
  Waves, 
  Wifi, 
  Car, 
  Clock, 
  Utensils,
  BedDouble,
  Users,
  User,
  ExternalLink,
  MapPin,
  Phone
} from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/img/BKHero.jpg"
          alt="Angra dos Reis"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 text-center text-white px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-serif mb-4"
        >
          Pousada Monte Belo
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl font-light tracking-widest uppercase"
        >
          A Pousada reservada em Angra dos Reis
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12"
        >
          <Link 
            to="/quartos"
            className="inline-block border border-white px-10 py-4 rounded-full hover:bg-white hover:text-brand-ink transition-all duration-300 tracking-widest text-sm font-medium"
          >
            CONHEÇA NOSSAS ACOMODAÇÕES
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const features = [
    { icon: <Car className="w-6 h-6" />, title: "A Pousada", desc: "Estacionamento privativo gratuito, piscina ao ar livre e bar." },
    { icon: <BedDouble className="w-6 h-6" />, title: "Nossos Quartos", desc: "TVs a cabo, cozinha compacta, área de refeições, ar-condicionado e guarda-roupa." },
    { icon: <Utensils className="w-6 h-6" />, title: "Alimentação", desc: "Café da manhã continental ou buffet. Restaurantes 24h." },
    { icon: <Clock className="w-6 h-6" />, title: "Recepção", desc: "Nossa recepção fica aberta 24 horas para melhor atendê-lo." },
  ];

  return (
    <section id="sobre" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-16 items-center">
          <div>
            <span className="text-brand-olive font-medium tracking-widest text-sm uppercase mb-4 block">Bem-vindo(a)</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
              Relaxe em nossas <br />
              <span className="italic">acomodações exclusivas</span>
            </h2>
            <p className="text-brand-ink/70 leading-relaxed mb-8 text-lg">
              A Pousada Monte Belo é o refúgio perfeito em Angra dos Reis. Combinamos o conforto moderno com a hospitalidade calorosa para garantir que sua estadia seja inesquecível.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-olive">
                  <Wifi size={20} />
                </div>
                <span className="text-sm font-medium">Wi-Fi Grátis</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-olive">
                  <Waves size={20} />
                </div>
                <span className="text-sm font-medium">Piscina</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-brand-cream border border-brand-olive/5"
              >
                <div className="text-brand-olive mb-4">{f.icon}</div>
                <h3 className="text-xl font-serif font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-brand-ink/60 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const RoomsPreview = () => {
  const rooms = [
    {
      id: "quarto-solteiro",
      title: "Quarto de Solteiro",
      price: "R$ 150/noite",
      image: "/img/quarto-solteiro1.jpg",
      icon: <User className="w-5 h-5" />,
      capacity: "1 Pessoa"
    },
    {
      id: "quarto-casal",
      title: "Quarto de Casal",
      price: "R$ 250/noite",
      image: "/img/quarto-casal1.jpg",
      icon: <BedDouble className="w-5 h-5" />,
      capacity: "2 Pessoas"
    },
    {
      id: "quarto-familia",
      title: "Quarto Família",
      price: "R$ 400/noite",
      image: "/img/quarto-familia1.jpg",
      icon: <Users className="w-5 h-5" />,
      capacity: "Até 4 Pessoas"
    }
  ];

  return (
    <section id="quartos" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif mb-4">Nossas Acomodações</h2>
          <p className="text-brand-ink/60 max-w-2xl mx-auto">
            Escolha o quarto que melhor se adapta às suas necessidades e desfrute do melhor de Angra.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link to={`/quartos#${room.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6">
                  <img 
                    src={room.image} 
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase">
                    {room.price}
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-1">{room.title}</h3>
                    <div className="flex items-center text-brand-ink/50 text-sm space-x-2">
                      {room.icon}
                      <span>{room.capacity}</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-brand-olive/20 flex items-center justify-center group-hover:bg-brand-olive group-hover:text-white transition-all duration-300">
                    <ExternalLink size={18} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="rota" className="py-24 px-6 bg-brand-olive text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-serif mb-8">Como Chegar</h2>
            <p className="text-white/70 leading-relaxed mb-8 text-lg">
              Estamos localizados em uma área privilegiada de Angra dos Reis, com fácil acesso às principais praias e pontos turísticos da região.
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Endereço</h4>
                  <p className="text-white/60">Av. 123, 222 - Angra dos Reis, RJ</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Telefone / WhatsApp</h4>
                  <p className="text-white/60">+55 (21) 0000-0000</p>
                </div>
              </div>
            </div>
            <div className="mt-12">
              <a 
                href="https://goo.gl/maps/wPAS58QxiTopxK6w7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-white text-brand-olive px-8 py-4 rounded-full font-bold tracking-widest text-sm hover:bg-brand-cream transition-colors"
              >
                <span>VER NO GOOGLE MAPS</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
          <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.206311660248!2d-43.1728965!3d-22.9068467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f58a6a00a9d%3A0x3f251d279caefcc0!2sRio%20de%20Janeiro%2C%20RJ!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <RoomsPreview />
      <Location />
    </>
  );
};
