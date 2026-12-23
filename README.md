# Lynda Martyn — Portfólio

Portfólio pessoal de **Lynda Martyn**, Product Project Manager com foco em
automação e IA e histórico em operações jurídicas (Estados Unidos, Reino
Unido e Brasil).

Site bilíngue (English / Português), dark, em página única editorial:
destaques, sobre, experiência internacional, trabalhos selecionados,
expertise, formação e certificações e contato. O inglês é o padrão (`/en/`);
o português fica em `/pt/`, e a raiz redireciona pelo idioma do navegador.

## Como publicar no GitHub Pages (passo a passo)

1. Na conta do GitHub da Lynda, crie um repositório **público** chamado
   exatamente `<usuario>.github.io` (por exemplo, se o usuário for
   `lyndamartyn`, o repositório é `lyndamartyn.github.io`).
2. Extraia o zip e suba **todo o conteúdo extraído** para a raiz do
   repositório — incluindo a pasta oculta `.github` (que contém o workflow
   de deploy) e a pasta `public` (que contém o currículo em PDF). Se usar a
   interface web do GitHub (**Add file → Upload files**), arraste os arquivos
   e pastas extraídos, não o zip. Atenção: a pasta `.github` é oculta — no
   Windows/macOS pode ser necessário mostrar arquivos ocultos para arrastá-la.
3. No repositório, vá em **Settings → Pages** e, em **Source**, selecione
   **GitHub Actions**.
4. O push na branch `main` dispara o workflow
   `.github/workflows/deploy.yml`, que builda o site e publica no GitHub
   Pages. Acompanhe em **Actions** até o deploy terminar.
5. O site fica no ar em `https://<usuario>.github.io/en/` e
   `https://<usuario>.github.io/pt/`.

Para atualizar o site depois, basta editar os arquivos e fazer um novo push
na `main` — o deploy roda de novo automaticamente.

## Stack

- **Next.js** (App Router, export estático) + **React** + **TypeScript** (strict)
- **Tailwind CSS** para estilo e layout responsivo
- **Motion** para animações de entrada (respeita reduced-motion; o conteúdo
  aparece mesmo sem JavaScript)
- Ícones **Lucide React**, fontes Geist via `next/font`
- Conteúdo em `src/data/` — textos em `src/data/i18n.ts`, experiência,
  trabalhos selecionados e expertise por idioma, editáveis sem tocar nos
  componentes. Sem biblioteca de i18n e sem middleware (amigável ao export
  estático)

Sem backend, sem banco de dados, sem analytics.

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000 (redireciona para /en/ ou /pt/)
npm run typecheck  # tsc --noEmit
npm run build      # export estático para ./out
```

## Notas

- `public/lynda-martyn-resume.pdf` é o currículo para download, linkado nas
  duas línguas. Hoje é o export de 9 páginas do LinkedIn; quando houver uma
  versão curta (1–2 páginas), basta substituir esse arquivo mantendo o nome.
- Os painéis dos trabalhos selecionados são iconografia (ícones Lucide) —
  nenhuma foto ou screenshot foi inventado.
- O número de automações publicado é o total conservador do currículo
  (45+), sem a quebra por ferramenta.

## Fontes públicas consultadas

Contexto das empresas (o que fazem, setor, geografia) conferido nas páginas
públicas abaixo; os fatos sobre o trabalho da Lynda vêm do currículo dela.

- **Park Evaluations** — avaliações de diplomas estrangeiros, expert opinion
  letters, publicidade PERM e traduções certificadas:
  <https://parkeval.com/>
- **Emptor** — validação de identidade e background checks na América
  Latina, via dashboard, integrações e API:
  <https://www.emptor.io/brazil> e
  <https://www.emptor.io/staffing-nearshoring>
- **Suassuna Global** — escritório de imigração do Reino Unido regulado pela
  SRA, para indivíduos, famílias e empregadores, com serviços selecionados
  de imigração para Portugal: <https://www.suassunaglobal.com/>
- **Law Offices of Clarissa M. Kalil, PLLC** — escritório boutique dedicado
  exclusivamente ao direito de imigração dos EUA, em Framingham, MA:
  <https://clarissaimmigration.com/> e
  <https://www.linkedin.com/company/clarissalaw>
