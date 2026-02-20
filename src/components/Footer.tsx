import { Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer id="contato" className="py-16 px-6 bg-brand-cream border-t border-brand-olive/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Link to="/" className="text-3xl font-serif font-bold tracking-tight text-brand-olive mb-6 block">
              POUSADA <span className="italic">Monte Belo</span>
            </Link>
            <p className="text-brand-ink/60 max-w-md leading-relaxed">
              Sua casa longe de casa em Angra dos Reis. Conforto, tranquilidade e a melhor vista da região.
            </p>
          </div>
          <div>
            <h4 className="font-bold tracking-widest text-xs uppercase mb-6">Navegação</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/#sobre" className="hover:text-brand-olive transition-colors">Sobre</Link></li>
              <li><Link to="/quartos" className="hover:text-brand-olive transition-colors">Quartos</Link></li>
              <li><Link to="/#rota" className="hover:text-brand-olive transition-colors">Localização</Link></li>
              <li><a href="https://www.booking.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-olive transition-colors">Reservas</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold tracking-widest text-xs uppercase mb-6">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-olive/20 flex items-center justify-center hover:bg-brand-olive hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-olive/20 flex items-center justify-center hover:bg-brand-olive hover:text-white transition-all">
                <Facebook size={18} />
              </a>
            </div>
            <div className="mt-8">
              <a 
                href="https://www.booking.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-brand-olive underline underline-offset-4"
              >
                Reserve pelo Booking.com
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-brand-olive/10 flex flex-col md:flex-row justify-between items-center text-xs text-brand-ink/40 tracking-widest uppercase">
          <p>© {new Date().getFullYear()} Pousada Monte Belo. Todos os direitos reservados.</p>
          <p className="mt-4 md:mt-0"><a href="https://www.pixelperformance.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-brand-olive transition-colors">Desenvolvido com carinho por Pixel & Performance</a></p>
        </div>
      </div>
    </footer>
  );
};
