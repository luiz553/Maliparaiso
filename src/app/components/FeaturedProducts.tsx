export function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: 'Colar de Ouro Delicado',
      category: 'Joias',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop',
    },
    {
      id: 2,
      name: 'Bolsa de Couro Premium',
      category: 'Bolsas',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop',
    },
    {
      id: 3,
      name: 'Óculos de Sol Clássico',
      category: 'Óculos',
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop',
    },
    {
      id: 4,
      name: 'Conjunto de Brincos Elegantes',
      category: 'Joias',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop',
    },
    {
      id: 5,
      name: 'Bolsa Transversal Chic',
      category: 'Bolsas',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop',
    },
    {
      id: 6,
      name: 'Óculos Aviador Fashion',
      category: 'Óculos',
      image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500&h=500&fit=crop',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-neutral-900 mb-4">
            Produtos em Destaque
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Conheça algumas das nossas peças mais especiais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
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
              <div className="p-6">
                <p className="text-sm text-[#E31E24] mb-2">{product.category}</p>
                <h3 className="text-xl text-neutral-900">
                  {product.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
