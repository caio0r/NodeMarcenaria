export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  categoryId: string;
  imageUrl: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Cozinha Minimalista',
    shortDescription: 'MDF amadeirado e iluminação embutida.',
    categoryId: 'cozinhas',
    imageUrl:
      'https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?q=80&w=1200&auto=format&fit=crop',
    tags: ['MDF', 'Iluminação', 'Planejado']
  },
  {
    id: 'p2',
    title: 'Closet Compacto',
    shortDescription: 'Aproveitamento de espaço com portas de correr.',
    categoryId: 'closets',
    imageUrl: '/images/closet.jpg',
    tags: ['Closet', 'Portas de correr']
  },
  {
    id: 'p3',
    title: 'Lavanderia Funcional',
    shortDescription: 'Bancada, aéreos e nichos.',
    categoryId: 'lavanderias',
    imageUrl: '/images/lavanderia.jpg',
    tags: ['Lavanderia', 'Nichos']
  },
  {
    id: 'p4',
    title: 'Banheiro Clean',
    shortDescription: 'Armário suspenso com gavetões.',
    categoryId: 'banheiros',
    imageUrl: '/images/banheiro.jpg',
    tags: ['Banheiro', 'Gavetões']
  },
  {
    id: 'p5',
    title: 'Home Office',
    shortDescription: 'Mesa em L e prateleiras.',
    categoryId: 'escritorios',
    imageUrl:
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1200&auto=format&fit=crop',
    tags: ['Escritório', 'Mesa em L']
  },
  {
    id: 'p6',
    title: 'Apartamento Inteiro',
    shortDescription: 'Projeto misto com marcenaria completa.',
    categoryId: 'projetos-mistos',
    imageUrl:
      'https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop',
    tags: ['Misto', 'Apartamento']
  }
];
