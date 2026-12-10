<p align="right">
  <a href="README.md">🇺🇸 English</a> · <a href="README.pt-BR.md"><strong>🇧🇷 Português</strong></a>
</p>

# Next.js Workout Tracker

**Rastreador de treinos local-first com rotinas estruturadas, histórico em calendário e exportação JSON/Markdown, construído com Next.js 16, React 19, TypeScript, Tailwind CSS e Zustand.**

<p>
  <a href="https://github.com/GabrielPVCau/nextjs-workout-tracker/actions/workflows/ci.yml"><img src="https://github.com/GabrielPVCau/nextjs-workout-tracker/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Next.js-16.1-000000?style=flat&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Zustand-5.0-443E38?style=flat" alt="Zustand" />
</p>

---

## Arquitetura

```mermaid
flowchart LR
    UI["Páginas App Router<br/>app/page.tsx · app/calendar · app/workout/[id]"] --> Components["Componentes de Treino<br/>ExerciseCard · WorkoutDayReport · DataManagement"]
    Components --> Store["Zustand Store<br/>store/useWorkoutStore.ts"]
    Store --> Seed["Programas Iniciais<br/>constants/initial-data.ts"]
    Components --> Export["Importação / Exportação<br/>lib/data-export.ts (JSON & Markdown)"]
    Store --> Local["LocalStorage do Navegador<br/>Persistência local-first"]
```

---

## Funcionalidades

- **Rotinas Estruturadas:** Programas pré-carregados e acompanhamento por exercício (`app/workout/[id]/page.tsx`, `components/workout/ExerciseCard.tsx`).
- **Calendário & Relatórios Diários:** Calendário visual de treinos e resumo diário (`app/calendar/page.tsx`, `components/workout/WorkoutDayReport.tsx`).
- **Estado Local-First:** Persistência no cliente com **Zustand** (`store/useWorkoutStore.ts`) sem dependência de backend.
- **Portabilidade de Dados:** Importação/exportação em **JSON** e relatórios em **Markdown** (`components/workout/DataManagement.tsx`, `lib/data-export.ts`).
- **Interface Acessível:** Construída com primitivos **Radix UI** (`Dialog`, `DropdownMenu`, `ScrollArea`), **Tailwind CSS** e ícones **Lucide**.

---

## Como Executar

```bash
git clone https://github.com/GabrielPVCau/nextjs-workout-tracker.git
cd nextjs-workout-tracker
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Scripts Úteis

- `npm run dev` — Inicia o servidor de desenvolvimento
- `npm run build` — Gera o build de produção
- `npm run start` — Inicia o servidor de produção
- `npm run lint` — Executa o ESLint
