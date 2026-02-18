export type Category = 'languages' | 'frameworks' | 'databases' | 'tools' | 'cloud';

export interface TechItem {
  id: string;
  name: string;
  category: Category;
  color: string;
  icon: string; // Simple Devicon class or emoji
}

export const categories: { id: Category; name: string; emoji: string }[] = [
  { id: 'languages', name: 'Languages', emoji: '💻' },
  { id: 'frameworks', name: 'Frameworks', emoji: '🏗️' },
  { id: 'databases', name: 'Databases', emoji: '🗄️' },
  { id: 'tools', name: 'Tools', emoji: '🔧' },
  { id: 'cloud', name: 'Cloud', emoji: '☁️' },
];

export const techItems: TechItem[] = [
  // Languages
  { id: 'javascript', name: 'JavaScript', category: 'languages', color: '#f7df1e', icon: 'devicon-javascript-plain' },
  { id: 'typescript', name: 'TypeScript', category: 'languages', color: '#3178c6', icon: 'devicon-typescript-plain' },
  { id: 'python', name: 'Python', category: 'languages', color: '#3776ab', icon: 'devicon-python-plain' },
  { id: 'rust', name: 'Rust', category: 'languages', color: '#ce422b', icon: 'devicon-rust-original' },
  { id: 'go', name: 'Go', category: 'languages', color: '#00add8', icon: 'devicon-go-original-wordmark' },
  { id: 'java', name: 'Java', category: 'languages', color: '#ed8b00', icon: 'devicon-java-plain' },
  { id: 'csharp', name: 'C#', category: 'languages', color: '#68217a', icon: 'devicon-csharp-plain' },
  { id: 'cpp', name: 'C++', category: 'languages', color: '#00599c', icon: 'devicon-cplusplus-plain' },
  { id: 'ruby', name: 'Ruby', category: 'languages', color: '#cc342d', icon: 'devicon-ruby-plain' },
  { id: 'php', name: 'PHP', category: 'languages', color: '#777bb4', icon: 'devicon-php-plain' },
  { id: 'swift', name: 'Swift', category: 'languages', color: '#fa7343', icon: 'devicon-swift-plain' },
  { id: 'kotlin', name: 'Kotlin', category: 'languages', color: '#7f52ff', icon: 'devicon-kotlin-plain' },
  { id: 'scala', name: 'Scala', category: 'languages', color: '#dc322f', icon: 'devicon-scala-plain' },
  { id: 'elixir', name: 'Elixir', category: 'languages', color: '#6e4a7e', icon: 'devicon-elixir-plain' },
  { id: 'haskell', name: 'Haskell', category: 'languages', color: '#5d4f85', icon: 'devicon-haskell-plain' },
  { id: 'zig', name: 'Zig', category: 'languages', color: '#f7a41d', icon: 'devicon-zig-original' },
  
  // Frameworks
  { id: 'react', name: 'React', category: 'frameworks', color: '#61dafb', icon: 'devicon-react-original' },
  { id: 'nextjs', name: 'Next.js', category: 'frameworks', color: '#000000', icon: 'devicon-nextjs-plain' },
  { id: 'vue', name: 'Vue.js', category: 'frameworks', color: '#4fc08d', icon: 'devicon-vuejs-plain' },
  { id: 'nuxt', name: 'Nuxt', category: 'frameworks', color: '#00dc82', icon: 'devicon-nuxtjs-plain' },
  { id: 'angular', name: 'Angular', category: 'frameworks', color: '#dd0031', icon: 'devicon-angularjs-plain' },
  { id: 'svelte', name: 'Svelte', category: 'frameworks', color: '#ff3e00', icon: 'devicon-svelte-plain' },
  { id: 'express', name: 'Express', category: 'frameworks', color: '#000000', icon: 'devicon-express-original' },
  { id: 'nestjs', name: 'NestJS', category: 'frameworks', color: '#e0234e', icon: 'devicon-nestjs-original' },
  { id: 'django', name: 'Django', category: 'frameworks', color: '#092e20', icon: 'devicon-django-plain' },
  { id: 'flask', name: 'Flask', category: 'frameworks', color: '#000000', icon: 'devicon-flask-original' },
  { id: 'fastapi', name: 'FastAPI', category: 'frameworks', color: '#009688', icon: 'devicon-fastapi-plain' },
  { id: 'rails', name: 'Rails', category: 'frameworks', color: '#cc0000', icon: 'devicon-rails-plain' },
  { id: 'laravel', name: 'Laravel', category: 'frameworks', color: '#ff2d20', icon: 'devicon-laravel-original' },
  { id: 'spring', name: 'Spring', category: 'frameworks', color: '#6db33f', icon: 'devicon-spring-plain' },
  { id: 'astro', name: 'Astro', category: 'frameworks', color: '#ff5d01', icon: 'devicon-astro-plain' },
  { id: 'remix', name: 'Remix', category: 'frameworks', color: '#000000', icon: 'devicon-remix-original' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frameworks', color: '#06b6d4', icon: 'devicon-tailwindcss-original' },
  
  // Databases
  { id: 'postgresql', name: 'PostgreSQL', category: 'databases', color: '#4169e1', icon: 'devicon-postgresql-plain' },
  { id: 'mysql', name: 'MySQL', category: 'databases', color: '#4479a1', icon: 'devicon-mysql-plain' },
  { id: 'mongodb', name: 'MongoDB', category: 'databases', color: '#47a248', icon: 'devicon-mongodb-plain' },
  { id: 'redis', name: 'Redis', category: 'databases', color: '#dc382d', icon: 'devicon-redis-plain' },
  { id: 'sqlite', name: 'SQLite', category: 'databases', color: '#003b57', icon: 'devicon-sqlite-plain' },
  { id: 'supabase', name: 'Supabase', category: 'databases', color: '#3ecf8e', icon: 'devicon-supabase-plain' },
  { id: 'firebase', name: 'Firebase', category: 'databases', color: '#ffca28', icon: 'devicon-firebase-plain' },
  { id: 'dynamodb', name: 'DynamoDB', category: 'databases', color: '#4053d6', icon: 'devicon-dynamodb-plain' },
  { id: 'cassandra', name: 'Cassandra', category: 'databases', color: '#1287b1', icon: 'devicon-cassandra-plain' },
  { id: 'elasticsearch', name: 'Elasticsearch', category: 'databases', color: '#005571', icon: 'devicon-elasticsearch-plain' },
  { id: 'neo4j', name: 'Neo4j', category: 'databases', color: '#008cc1', icon: 'devicon-neo4j-plain' },
  { id: 'planetscale', name: 'PlanetScale', category: 'databases', color: '#000000', icon: 'devicon-planetscale-plain' },
  
  // Tools
  { id: 'git', name: 'Git', category: 'tools', color: '#f05032', icon: 'devicon-git-plain' },
  { id: 'github', name: 'GitHub', category: 'tools', color: '#181717', icon: 'devicon-github-original' },
  { id: 'gitlab', name: 'GitLab', category: 'tools', color: '#fc6d26', icon: 'devicon-gitlab-plain' },
  { id: 'docker', name: 'Docker', category: 'tools', color: '#2496ed', icon: 'devicon-docker-plain' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'tools', color: '#326ce5', icon: 'devicon-kubernetes-plain' },
  { id: 'terraform', name: 'Terraform', category: 'tools', color: '#7b42bc', icon: 'devicon-terraform-plain' },
  { id: 'nginx', name: 'NGINX', category: 'tools', color: '#009639', icon: 'devicon-nginx-original' },
  { id: 'vscode', name: 'VS Code', category: 'tools', color: '#007acc', icon: 'devicon-vscode-plain' },
  { id: 'vim', name: 'Vim', category: 'tools', color: '#019733', icon: 'devicon-vim-plain' },
  { id: 'neovim', name: 'Neovim', category: 'tools', color: '#57a143', icon: 'devicon-neovim-plain' },
  { id: 'figma', name: 'Figma', category: 'tools', color: '#f24e1e', icon: 'devicon-figma-plain' },
  { id: 'postman', name: 'Postman', category: 'tools', color: '#ff6c37', icon: 'devicon-postman-plain' },
  { id: 'grafana', name: 'Grafana', category: 'tools', color: '#f46800', icon: 'devicon-grafana-plain' },
  { id: 'prometheus', name: 'Prometheus', category: 'tools', color: '#e6522c', icon: 'devicon-prometheus-original' },
  { id: 'ansible', name: 'Ansible', category: 'tools', color: '#ee0000', icon: 'devicon-ansible-plain' },
  { id: 'jenkins', name: 'Jenkins', category: 'tools', color: '#d24939', icon: 'devicon-jenkins-plain' },
  
  // Cloud
  { id: 'aws', name: 'AWS', category: 'cloud', color: '#ff9900', icon: 'devicon-amazonwebservices-plain-wordmark' },
  { id: 'gcp', name: 'Google Cloud', category: 'cloud', color: '#4285f4', icon: 'devicon-googlecloud-plain' },
  { id: 'azure', name: 'Azure', category: 'cloud', color: '#0078d4', icon: 'devicon-azure-plain' },
  { id: 'vercel', name: 'Vercel', category: 'cloud', color: '#000000', icon: 'devicon-vercel-plain' },
  { id: 'netlify', name: 'Netlify', category: 'cloud', color: '#00c7b7', icon: 'devicon-netlify-plain' },
  { id: 'cloudflare', name: 'Cloudflare', category: 'cloud', color: '#f38020', icon: 'devicon-cloudflare-plain' },
  { id: 'digitalocean', name: 'DigitalOcean', category: 'cloud', color: '#0080ff', icon: 'devicon-digitalocean-plain' },
  { id: 'heroku', name: 'Heroku', category: 'cloud', color: '#430098', icon: 'devicon-heroku-plain' },
  { id: 'railway', name: 'Railway', category: 'cloud', color: '#0b0d0e', icon: 'devicon-railway-plain' },
  { id: 'fly', name: 'Fly.io', category: 'cloud', color: '#8B5CF6', icon: '✈️' },
  { id: 'render', name: 'Render', category: 'cloud', color: '#46e3b7', icon: 'devicon-render-plain' },
];

export function getTechByCategory(category: Category): TechItem[] {
  return techItems.filter(item => item.category === category);
}

export function searchTech(query: string): TechItem[] {
  const lower = query.toLowerCase();
  return techItems.filter(item => 
    item.name.toLowerCase().includes(lower) ||
    item.id.toLowerCase().includes(lower)
  );
}
