import { ArrowRight } from 'lucide-react';
import joias1 from '../../imports/20260424_185424.jpg.adding.jpg';
import bolsa1 from '../../imports/20260424_185352.jpg';
import oculos1 from '../../imports/0-1.jpg';
import relogio1 from '../../imports/20260424_185404.jpg';

export function Hero() {
  const handleExplorarClick = () => {
    const productsSection = document.getElementById('produtos');
    productsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNovidadesClick = () => {
    const whatsappNumber = '5582996280560';
    const message = 'Olá! Gostaria de conhecer as novidades da Mali Paraíso.';
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="home" className="relative pt-20 min-h-screen flex items-center">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-white to-red-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl">
              <span className="block text-neutral-900">Elegância e</span>
              <span className="block text-[#E31E24]">Sofisticação</span>
            </h1>
            <p className="text-xl text-neutral-600 max-w-lg">
              Descubra uma coleção exclusiva de joias, bolsas e óculos que refletem seu estilo único e personalidade.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleExplorarClick}
                className="bg-[#E31E24] text-white px-8 py-4 rounded-full hover:bg-[#C11A1F] transition-colors flex items-center gap-2"
              >
                Explorar Coleção
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={handleNovidadesClick}
                className="border-2 border-neutral-900 text-neutral-900 px-8 py-4 rounded-full hover:bg-neutral-900 hover:text-white transition-colors"
              >
                Ver Novidades
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-neutral-100 rounded-2xl aspect-[3/4] flex items-center justify-center overflow-hidden">
                  <img
                    src={joias1}
                    alt="Joias elegantes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-neutral-100 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
                  <img
                    src={bolsa1}
                    alt="Bolsas de luxo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="bg-neutral-100 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
                  <img
                    src={oculos1}
                    alt="Óculos de sol"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-neutral-100 rounded-2xl aspect-[3/4] flex items-center justify-center overflow-hidden">
                  <img
                    src={relogio1}
                    alt="Acessórios premium"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#E31E24] rounded-full opacity-10 blur-3xl -z-10" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[#E31E24] rounded-full opacity-10 blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
