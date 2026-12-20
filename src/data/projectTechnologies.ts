export type TechnologyIcon =
  | { type: 'image'; src: string }
  | { type: 'devicon'; className: string }

const customTechnologyIcons: Record<string, string> = {
  'CI/CD': '/images/ci_cd.png',
  Hostinger: '/images/hostinger.webp',
  'OpenAI API': '/images/openai-light.webp',
  OpenAI: '/images/openai-light.webp',
  Postman: '/images/postman.webp',
  'Swagger / OpenAPI': '/images/swagger.webp',
  Swagger: '/images/swagger.webp',
  Webhooks: '/images/webhook.webp',
}

// Class names confirmed in the Devicon CSS installed in this project.
const deviconTechnologyIcons: Record<string, string> = {
  Bootstrap: 'bootstrap-plain',
  Laravel: 'laravel-plain',
  MySQL: 'mysql-plain',
  GitHub: 'github-original',
  WooCommerce: 'woocommerce-plain',
  'Node.js': 'nodejs-plain',
  'Express.js': 'express-original',
  PostgreSQL: 'postgresql-plain',
  'Prisma ORM': 'prisma-original',
  Redis: 'redis-plain',
  Docker: 'docker-plain',
  Python: 'python-plain',
  NumPy: 'numpy-plain',
  TensorFlow: 'tensorflow-original',
  Keras: 'keras-plain',
  Pandas: 'pandas-plain',
  SQLLite: 'sqlite-plain',
  OpenCV: 'opencv-plain',
  'Fast API': 'fastapi-plain',
  TypeScript: 'typescript-plain',
  React: 'react-original',
  'Next.js': 'nextjs-original',
  'Tailwind CSS': 'tailwindcss-plain',
  'React Native': 'reactnative-original',
  WordPress: 'wordpress-plain',
  PHP: 'php-plain',
  HTML: 'html5-plain',
  CSS: 'css3-plain',
  JavaScript: 'javascript-plain',
}

export function getTechnologyIcon(technology: string): TechnologyIcon | null {
  const image = customTechnologyIcons[technology]
  if (image) return { type: 'image', src: image }

  const className = deviconTechnologyIcons[technology]
  if (className) return { type: 'devicon', className }
  return null
}

export function getSortedTechnologies(technologies: readonly string[]): string[] {
  return technologies
    .map((name, index) => ({ name, index, hasIcon: getTechnologyIcon(name) !== null }))
    .sort((a, b) => Number(b.hasIcon) - Number(a.hasIcon) || a.index - b.index)
    .map(({ name }) => name)
}
