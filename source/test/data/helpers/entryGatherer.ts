const blogs = import.meta.glob('/src/repositories/blogs/*.json', { eager: true });
const education = import.meta.glob('/src/repositories/education/*.json', { eager: true });
const organizations = import.meta.glob('/src/repositories/organizations/*.json', { eager: true });
const portfolio = import.meta.glob('/src/repositories/portfolio/**/*.json', { eager: true });
const work_experience = import.meta.glob('/src/repositories/work_experience/*.json', { eager: true });

export function getEntriesInFolder<T>(type: string): T[] {
  switch (type){
    case "blogs":
      return Object.values(blogs) as T[];
    case "education":
      return Object.values(education) as T[];
    case "organizations":
      return Object.values(organizations) as T[];
    case "portfolio":
      return Object.values(portfolio) as T[];
    case "work_experience":
      return Object.values(work_experience) as T[];
    default:
      console.error(`Unknown repository type: ${type}`);
      return [];
  }
}