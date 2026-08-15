export const metadata = {
  title: "Sobre | Arthur Saltori Stante",
  description:
    "Conheça a trajetória de Arthur Saltori Stante, desenvolvedor front-end, e as tecnologias com as quais trabalha.",
};

export default function Sobre() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold font-heading mb-8 text-gray-900 dark:text-white">
          Sobre mim
        </h1>

        <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            Sou desenvolvedor front-end com experiência em React e no
            ecossistema JavaScript moderno. Comecei minha jornada na programação
            [ANO], e ao longo do caminho passei por um período de pausa — que
            hoje enxergo como parte natural da trajetória de quem constrói uma
            carreira com consistência, não só velocidade.
          </p>

          <p>
            Atualmente estou focado em revisar e aprofundar meus conhecimentos,
            construindo projetos práticos que envolvem desde interfaces com
            React até APIs completas com Node.js e autenticação. Gosto de
            entender o "porquê" por trás de cada ferramenta que uso, não só o
            "como".
          </p>

          <p>
            Fora do código, [CONTE ALGO PESSOAL AQUI — hobby, interesse, algo
            que mostre personalidade].
          </p>
        </div>

        <h2 className="text-xl font-semibold font-heading mt-10 mb-4 text-gray-900 dark:text-white">
          Tecnologias
        </h2>
        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "JavaScript",
            "Node.js",
            "Express",
            "MongoDB",
            "Tailwind CSS",
            "Next.js",
            "Git",
          ].map((tech) => (
            <span
              key={tech}
              className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
