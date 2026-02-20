import { motion } from "motion/react";
import { 
  BedDouble, 
  Users, 
  User, 
  Wifi, 
  Tv, 
  Wind, 
  Coffee,
  CheckCircle2
} from "lucide-react";

const RoomCard = ({ id, title, price, image, capacity, description, amenities, icon }: any) => {
  return (
    <div id={id} className="py-24 border-b border-brand-olive/10 last:border-0">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-2xl"
        >
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 text-brand-olive mb-4">
            {icon}
            <span className="text-sm font-bold tracking-widest uppercase">{capacity}</span>
          </div>
          <h2 className="text-5xl font-serif mb-6">{title}</h2>
          <p className="text-brand-ink/70 leading-relaxed mb-8 text-lg">
            {description}
          </p>
          
          <div className="grid grid-cols-2 gap-y-4 mb-10">
            {amenities.map((amenity: string, i: number) => (
              <div key={i} className="flex items-center space-x-3 text-sm text-brand-ink/60">
                <CheckCircle2 size={18} className="text-brand-olive" />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between pt-8 border-t border-brand-olive/10">
            <div>
              <span className="text-xs text-brand-ink/40 uppercase tracking-widest block mb-1">A partir de</span>
              <span className="text-3xl font-serif font-bold text-brand-olive">{price}</span>
            </div>
            <a 
              href="https://www.booking.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-brand-olive text-white px-10 py-4 rounded-full font-bold tracking-widest text-sm hover:bg-brand-olive/90 transition-all shadow-lg"
            >
              RESERVAR AGORA
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const RoomsPage = () => {
  const rooms = [
    {
      id: "quarto-solteiro",
      title: "Quarto de Solteiro",
      price: "R$ 150/noite",
      image: "/img/quarto-solteiro1.jpg",
      capacity: "1 Pessoa",
      icon: <User className="w-6 h-6" />,
      description: "Perfeito para viajantes solo ou a trabalho. Nossos quartos de solteiro oferecem um ambiente tranquilo e funcional, com todo o conforto necessário para uma boa noite de descanso após explorar Angra.",
      amenities: ["Cama de Solteiro Premium", "Wi-Fi de Alta Velocidade", "Ar-condicionado", "TV a Cabo", "Frigobar", "Escrivaninha"]
    },
    {
      id: "quarto-casal",
      title: "Quarto de Casal",
      price: "R$ 250/noite",
      image: "/img/quarto-casal1.jpg",
      capacity: "2 Pessoas",
      icon: <BedDouble className="w-6 h-6" />,
      description: "Ideal para casais em busca de romance e conforto. Com decoração aconchegante e vista privilegiada, este quarto proporciona o cenário ideal para momentos inesquecíveis a dois.",
      amenities: ["Cama Queen Size", "Vista para o Mar/Jardim", "Wi-Fi de Alta Velocidade", "Ar-condicionado", "Smart TV", "Frigobar", "Cofre Digital"]
    },
    {
      id: "quarto-familia",
      title: "Quarto Família",
      price: "R$ 400/noite",
      image: "/img/quarto-familia1.jpg",
      capacity: "Até 4 Pessoas",
      icon: <Users className="w-6 h-6" />,
      description: "Espaço amplo e planejado para acomodar toda a família com conforto e privacidade. Equipado com cozinha compacta, é a escolha perfeita para estadias mais longas e momentos em grupo.",
      amenities: ["1 Cama de Casal + 2 Solteiro", "Cozinha Compacta", "Área de Refeições", "Ar-condicionado", "Smart TV 50\"", "Wi-Fi de Alta Velocidade", "Varanda Privativa"]
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-brand-olive font-medium tracking-widest text-sm uppercase mb-4 block">Acomodações</span>
          <h1 className="text-6xl md:text-7xl font-serif mb-6">Nossos Quartos</h1>
          <p className="text-brand-ink/60 max-w-2xl mx-auto text-lg">
            Cada detalhe foi pensado para proporcionar o máximo de conforto e tranquilidade durante sua estadia em Angra dos Reis.
          </p>
        </motion.div>

        <div className="space-y-12">
          {rooms.map((room) => (
            <RoomCard key={room.id} {...room} />
          ))}
        </div>
        
        <div className="mt-24 p-12 rounded-[3rem] bg-brand-olive text-white text-center">
          <h3 className="text-4xl font-serif mb-6">Pronto para sua estadia?</h3>
          <p className="text-white/70 mb-10 max-w-xl mx-auto">
            Garanta sua reserva hoje mesmo e venha desfrutar do paraíso em Angra dos Reis com a Pousada Monte Belo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="https://www.booking.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-brand-olive px-10 py-4 rounded-full font-bold tracking-widest text-sm hover:bg-brand-cream transition-all"
            >
              RESERVAR PELO BOOKING
            </a>
            <a 
              href="#contato" 
              className="border border-white/30 text-white px-10 py-4 rounded-full font-bold tracking-widest text-sm hover:bg-white/10 transition-all"
            >
              FALAR CONOSCO
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
