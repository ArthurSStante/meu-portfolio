export const projects = [
  {
    id: 1,
    title: "Mini Rede Social",
    description:
      "Rede social fullstack com autenticação JWT, posts, curtidas, comentários, perfis de usuário e dark mode.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    repoFront: "https://github.com/ArthurSStante/mini-rede-social-front",
    repoApi: "https://github.com/ArthurSStante/mini-rede-social-api",
    demo: "https://mini-rede-social-front.vercel.app",
    image: "/projeto-rede-social.png",
  },
  {
    id: 2,
    title: "Barbearia Navalha – Landing page conceito",
    description:
      "Landing page para barbearia, feita para converter visitantes em agendamentos pelo WhatsApp. Responsiva, acessível e otimizada para desempenho",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    repoFront: "https://github.com/ArthurSStante/barbearia-landing",
    repoApi: "",
    demo: "https://barbearia-landing-seven.vercel.app/",
    image: "/barbearia-desktop-inicio.png",
  },
  {
    id: 3,
    title: "Barbearia Navalha – Sistema de agendamento",
    description:
      "Sistema completo de agendamento online: o cliente escolhe serviço, barbeiro e horário em menos de um minuto, e o dono gerencia a agenda num painel protegido por login. Horários livres calculados conforme a duração de cada serviço, bloqueio contra agendamentos duplicados direto no banco e dados dos clientes protegidos.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase (PostgreSQL e Auth)",
      "Vercel",
    ],
    repoFront: "https://github.com/ArthurSStante/barbearia-agendamento",
    repoApi: "",
    demo: "https://barbearia-agendamento-topaz.vercel.app",
    image: "/agendamento-desktop-servicos.png",
  },
];
