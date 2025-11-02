import { PlaceHolderImages } from '@/lib/placeholder-images';

export const allProjects = [
  {
    title: "Project Alpha",
    category: "Poster Work",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-1'),
  },
  {
    title: "Project Beta",
    category: "Poster Work",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
  },
  {
    title: "Project Gamma",
    category: "UI/UX Design",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
  },
  {
    title: "Project Delta",
    category: "UI/UX Design",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
  },
    {
    title: "Project Delta II",
    category: "UI/UX Design",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-1'),
  },
  {
    title: "Project Epsilon",
    category: "Websites",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
  },
  {
    title: "Project Zeta",
    category: "Websites",
    image: PlaceHolderImages.find(p => p.id === 'blog-1'),
  },
    {
    title: "Project Zeta II",
    category: "Websites",
    image: PlaceHolderImages.find(p => p.id === 'blog-2'),
  },
  {
    title: "Project Eta",
    category: "Video Work",
    image: PlaceHolderImages.find(p => p.id === 'blog-2'),
  },
  {
    title: "Project Theta",
    category: "Video Work",
    image: PlaceHolderImages.find(p => p.id === 'blog-3'),
  },
];
