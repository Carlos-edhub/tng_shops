const collections = [
  {
    id: 'best-sellers',
    name: 'Más vendidos',
    description: 'Los favoritos de nuestros clientes',
    filter: (p) => [2, 4, 6].includes(p.id),
  },
]

export default collections