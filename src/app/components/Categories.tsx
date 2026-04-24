import { Gem, ShoppingBag, Glasses, Sparkles } from 'lucide-react';

export function Categories() {
  const categories = [
    {
      icon: Gem,
      title: 'Joias',
      description: 'Colares, anéis, brincos e pulseiras exclusivas',
      color: 'from-amber-50 to-yellow-50',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-700',
      id: 'joias',
    },
    {
      icon: ShoppingBag,
      title: 'Bolsas',
      description: 'Bolsas de couro e designs sofisticados',
      color: 'from-rose-50 to-red-50',
      iconBg: 'bg-rose-100',
      iconColor: 'text-rose-700',
      id: 'bolsas',
    },
    {
      icon: Glasses,
      title: 'Óculos',
      description: 'Óculos de sol e armações elegantes',
      color: 'from-purple-50 to-pink-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-700',
      id: 'oculos',
    },
    {
      icon: Sparkles,
      title: 'Acessórios',
      description: 'Relógios e outros itens especiais',
      color: 'from-blue-50 to-cyan-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-700',
      id: 'acessorios',
    },
  ];

  const handleCategoryClick = (categoryId: string) => {
    const productsSection = document.getElementById('produtos');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const categoryButton = document.querySelector(`[data-category="${categoryId}"]`) as HTMLButtonElement;
        if (categoryButton) {
          categoryButton.click();
        }
      }, 500);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-neutral-900 mb-4">
            Nossas Categorias
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Explore nossa seleção cuidadosamente curada de produtos premium
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="group cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 h-full transition-all hover:scale-105 hover:shadow-xl`}>
                  <div className={`${category.iconBg} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 ${category.iconColor}`} />
                  </div>
                  <h3 className="text-2xl text-neutral-900 mb-2">
                    {category.title}
                  </h3>
                  <p className="text-neutral-600">
                    {category.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
