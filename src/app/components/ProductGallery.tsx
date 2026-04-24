import { useState } from 'react';

import bolsa1 from '../../imports/20260424_185352.jpg';
import bolsa2 from '../../imports/20260424_185347.jpg';
import relogio1 from '../../imports/20260424_185404.jpg';
import relogio2 from '../../imports/20260424_185415.jpg';
import joias1 from '../../imports/20260424_185424.jpg.adding.jpg';
import joias2 from '../../imports/0.jpg';
import oculos1 from '../../imports/0-1.jpg';
import oculos2 from '../../imports/0-2.jpg';

type Category = 'todos' | 'joias' | 'bolsas' | 'oculos' | 'acessorios';

export function ProductGallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('todos');

  const products = [
    {
      id: 1,
      name: 'Bolsa Preta Elegante',
      category: 'bolsas' as Category,
      image: bolsa1,
    },
    {
      id: 2,
      name: 'Bolsa Marrom Transversal',
      category: 'bolsas' as Category,
      image: bolsa2,
    },
    {
      id: 3,
      name: 'Pulseiras em Prata',
      category: 'joias' as Category,
      image: joias1,
    },
    {
      id: 4,
      name: 'Colar Delicado em Prata',
      category: 'joias' as Category,
      image: joias2,
    },
    {
      id: 5,
      name: 'Óculos de Sol Premium',
      category: 'oculos' as Category,
      image: oculos1,
    },
    {
      id: 6,
      name: 'Óculos de Sol Diversos Estilos',
      category: 'oculos' as Category,
      image: oculos2,
    },
    {
      id: 7,
      name: 'Relógio Champion Dourado',
      category: 'acessorios' as Category,
      image: relogio1,
    },
    {
      id: 8,
      name: 'Relógio Champion Azul',
      category: 'acessorios' as Category,
      image: relogio2,
    },
  ];

  const categories = [
    { id: 'todos' as Category, label: 'Todos' },
    { id: 'joias' as Category, label: 'Joias' },
    { id: 'bolsas' as Category, label: 'Bolsas' },
    { id: 'oculos' as Category, label: 'Óculos' },
    { id: 'acessorios' as Category, label: 'Acessórios' },
  ];

  const filteredProducts = activeCategory === 'todos'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="produtos" className="py-20 bg-gradient-to-b from-white to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-neutral-900 mb-4">
            Nossa Coleção
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
            Conheça nossos produtos exclusivos
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                data-category={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#E31E24] text-white shadow-lg'
                    : 'bg-white text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden bg-neutral-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <p className="text-sm text-[#E31E24] mb-1 capitalize">{product.category}</p>
                <h3 className="text-lg text-neutral-900">
                  {product.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-neutral-500">Nenhum produto encontrado nesta categoria.</p>
          </div>
        )}
      </div>

      <div id="joias" className="h-0" />
      <div id="bolsas" className="h-0" />
      <div id="oculos" className="h-0" />
      <div id="acessorios" className="h-0" />
    </section>
  );
}
