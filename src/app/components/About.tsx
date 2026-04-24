import { Award, Truck, CreditCard, HeadphonesIcon } from 'lucide-react';
import bolsa2 from '../../imports/20260424_185347.jpg';

export function About() {
  const features = [
    {
      icon: Award,
      title: 'Qualidade Premium',
      description: 'Produtos selecionados com os mais altos padrões de qualidade',
    },
    {
      icon: Truck,
      title: 'Entrega Rápida',
      description: 'Enviamos para toda Campo Alegre com segurança e agilidade',
    },
    {
      icon: CreditCard,
      title: 'Pagamento Seguro',
      description: 'Diversas formas de pagamento e parcelamento facilitado',
    },
    {
      icon: HeadphonesIcon,
      title: 'Atendimento VIP',
      description: 'Suporte especializado para auxiliar em suas escolhas',
    },
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl text-neutral-900 mb-6">
              Sobre a Mali Paraíso
            </h2>
            <p className="text-lg text-neutral-600 mb-6">
              Há mais de uma década, a Mali Paraíso se dedica a trazer elegância e sofisticação
              para pessoas que valorizam qualidade e exclusividade.
            </p>
            <p className="text-lg text-neutral-600 mb-6">
              Nossa curadoria cuidadosa seleciona apenas as melhores peças, garantindo que cada
              item reflita o luxo e a atenção aos detalhes que nossos clientes merecem.
            </p>
            <p className="text-lg text-neutral-600">
              Seja para uma ocasião especial ou para o dia a dia, nossos produtos são pensados
              para complementar seu estilo único e elevar sua confiança.
            </p>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-[#E31E24]/10 to-red-100 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
              <img
                src={bolsa2}
                alt="Produtos Mali Paraíso"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="text-center"
              >
                <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-[#E31E24]" />
                </div>
                <h3 className="text-xl text-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
