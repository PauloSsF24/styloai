# 👕 VesteView — Closet Inteligente

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/Status-Em_desenvolvimento-yellow?style=for-the-badge)

> Seu closet. Seu estilo. A combinação certa para cada dia.

## 📖 Sobre o projeto

O **VesteView** é uma aplicação web responsiva de gerenciamento de closet virtual e recomendação personalizada de looks. O objetivo é facilitar a escolha de roupas no dia a dia, considerando as peças disponíveis no guarda-roupa, as condições climáticas, a ocasião e as preferências do usuário.

O motor de recomendação inicialmente utilizará regras de compatibilidade e pontuação, sem depender de inteligência artificial generativa.

## ✨ Funcionalidades planejadas

- Splash Screen com identidade visual própria.
- Autenticação e gerenciamento de conta.
- Dashboard com informações climáticas e sugestões de looks.
- Cadastro, edição, exclusão e consulta de roupas e acessórios.
- Upload de fotografias e classificação por categoria, cor, tecido, ocasião e conforto térmico.
- Integração com OpenWeather para temperatura, sensação térmica, chuva, vento e umidade.
- Recomendações de combinações com base nas peças cadastradas.
- Histórico de looks utilizados, favoritos e filtros personalizados.
- Menu lateral recolhível e interface responsiva.

## 🛠️ Tecnologias

| Tecnologia | Finalidade |
| --- | --- |
| Next.js | Framework fullstack com App Router |
| React | Interface de usuário |
| TypeScript | Tipagem estática |
| Tailwind CSS | Estilização responsiva |
| shadcn/ui (Nova) | Componentes de interface |
| Supabase Auth | Autenticação (planejada) |
| PostgreSQL | Banco de dados (modelagem pendente) |
| Supabase Storage | Armazenamento de imagens (planejado) |
| OpenWeather API | Dados climáticos (integração planejada) |
| Framer Motion | Animações |
| Lucide React | Ícones |
| React Hook Form e Zod | Formulários e validação |
| Sonner | Notificações |
| date-fns | Manipulação de datas |
| Vercel | Hospedagem planejada |

## 🚀 Executando localmente

### Pré-requisitos

- Node.js (recomendado: 24 LTS)
- npm
- Git
- Conta no Supabase para as funcionalidades de backend
- Chave OpenWeather para a futura integração climática

### Instalação

Clone o repositório, substituindo `SEU-USUARIO` pelo proprietário do repositório:

```bash
git clone https://github.com/SEU-USUARIO/styloai.git
cd styloai
npm ci
```

Crie um arquivo `.env.local` a partir do `.env.example`. No Git Bash, utilize:

```bash
cp .env.example .env.local
```

Preencha as variáveis com as credenciais do seu projeto:

```env
NEXT_PUBLIC_APP_NAME=VesteView
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
OPENWEATHER_API_KEY=
```

A chave OpenWeather será necessária quando a integração climática for implementada. Não versione o `.env.local` nem exponha chaves privadas do Supabase no frontend.

Inicie o servidor:

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Verificações

```bash
npx eslint .
npm run build
```

## 📂 Arquitetura planejada

```text
VesteView/
├── public/
├── src/
│   ├── app/             # Rotas, layouts e endpoints
│   ├── components/      # Componentes reutilizáveis
│   │   └── ui/          # Componentes shadcn/ui
│   ├── config/          # Configurações
│   ├── constants/       # Constantes
│   ├── hooks/           # Hooks personalizados
│   ├── lib/             # Clientes e bibliotecas
│   ├── services/        # Serviços e regras de negócio
│   ├── schemas/         # Validações
│   ├── types/           # Tipos TypeScript
│   └── utils/           # Funções utilitárias
├── supabase/
│   └── migrations/      # Migrações SQL planejadas
├── .env.example
├── components.json
├── next.config.ts
└── package.json
```

A estrutura será expandida conforme o desenvolvimento. Diretórios vazios podem não aparecer no Git.

## 🗺️ Roadmap

- [x] Inicialização do projeto Next.js e configuração das dependências
- [x] Configuração do shadcn/ui com preset Nova
- [x] Criação do projeto Supabase e configuração das credenciais locais
- [ ] Modelagem do banco de dados, migrations, RLS e Storage
- [ ] Identidade visual
- [ ] Splash Screen
- [ ] Autenticação de usuários
- [ ] Layout principal e Squish Sidebar
- [ ] Dashboard
- [ ] CRUD de roupas e acessórios
- [ ] Integração com OpenWeather API
- [ ] Motor de recomendação de looks
- [ ] Histórico e favoritos
- [ ] Testes, documentação e deploy

## 🔒 Segurança planejada

O projeto utilizará Row Level Security (RLS) para isolar os dados dos usuários, armazenamento privado para fotografias e validação de dados no servidor. As chaves privadas de serviços externos permanecerão no backend.

## 📝 Convenções de desenvolvimento

O projeto adota Conventional Commits. Exemplos:

```text
feat: add clothing registration
fix: resolve authentication redirect
chore: configure project dependencies
docs: update project documentation
refactor: improve recommendation service
test: add clothing validation tests
```

## 📌 Status

Projeto em desenvolvimento. A configuração inicial está concluída; as funcionalidades de negócio e a modelagem do banco de dados ainda serão implementadas.

---

**VesteView** — Tecnologia e estilo para simplificar suas escolhas diárias.

## Identidade visual

![VesteView](public/brand/logo-light.svg)

Seu estilo, de forma inteligente. O componente `Logo` em `src/components/brand/logo.tsx` aceita as variantes `full` e `symbol`. A versão completa acompanha o tema da interface.

### Tipografia

O VesteView utiliza a família tipográfica Geist,
integrada através do next/font/google.

- Geist Sans: interface, títulos, botões e formulários.
- Geist Mono: informações técnicas e conteúdos monoespaçados.
- Idioma padrão: Português brasileiro (pt-BR).
- Suporte aos temas claro, escuro e sistema.

## Aparência

O VesteView acompanha o tema do sistema por padrão. O seletor permite escolher Claro, Escuro ou Sistema e salva a preferência no navegador em `vesteview-theme`. As cores ficam em `src/app/vesteview.css`. A rota `/design-system` demonstra o seletor, a marca e os controles sem gravar dados no Supabase.

## Splash do VesteView

A rota / exibe a marca por cerca de 1,5 s e consulta a sessão do Supabase. Uma sessão confirmada leva a /dashboard. Sem confirmação a tempo, a aplicação abre /login. A animação respeita o tema e a preferência por movimento reduzido. A proteção de dados e rotas deve ser validada no servidor.
