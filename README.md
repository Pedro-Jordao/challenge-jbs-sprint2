# Programa de Incentivos (Front-end Acadêmico)

Projeto acadêmico desenvolvido para obtenção de nota no Curso de Análise e Desenvolvimento de Sistemas da FIAP - Fase 6 (Sprint 2) para o desafio da JBS. O objetivo desta etapa foi materializar o front-end da solução proposta na Sprint 1, focando em experiência do usuário e apresentação das funcionalidades principais do programa de incentivos (gamificação para engajamento de vendedores/colaboradores).

## 🎯 Objetivo da Sprint

Após a definição do problema e proposta na Sprint 1, esta sprint concentrou-se em:

- Construção do front-end (sem back-end) utilizando HTML, CSS, JavaScript e Bootstrap.
- Organização do layout em múltiplas páginas navegáveis.
- Aplicação de componentes visuais consistentes e responsivos.
- Inserção de interatividade básica via JavaScript com dados mockados.
- Ênfase em usabilidade, clareza e escalabilidade para futura integração com APIs.

## 🧩 Funcionalidades Implementadas

| Área                    | Descrição                                                               |
| ----------------------- | ----------------------------------------------------------------------- |
| Tela Inicial            | Hub de navegação para todas as seções do sistema.                       |
| Progresso (Visão Geral) | Exibe progresso semanal, mini-ranking, missões e ofertas.               |
| Progresso Semanal       | Lista conquistas semanais e status (concluído / faltante).              |
| Ranking                 | Lista principal de participantes e pontuações, com medalhas para top 3. |
| Medalhas                | Cards de progresso por categoria (ex: suínos, aves, bovinos, pescados). |
| Recompensas             | Níveis de vendedor e benefícios disponíveis para resgate.               |

## 🖥️ Tecnologias Utilizadas

- HTML5 semântico
- CSS3 (custom properties / responsividade)
- Bootstrap 5.3 (grid, utilitários e componentes)
- JavaScript Vanilla (injeção dinâmica de conteúdo mockado)

## 📁 Estrutura de Pastas

```
Challenge/
  index.html
  ranking.html
  progresso.html
  progresso-semanal.html
  medalhas.html
  recompensas.html
  assets/
    css/
      style.css
    js/
      main.js
      ranking.js
      progresso.js
      progressoSemanal.js
      medalhas.js
      recompensas.js
    img/
      logo.png
  sample-imgs/ (imagens de referência de layout criadas via FIGMA)
```

## 🔗 Navegação

Navbar fixa com dropdown "Progresso" → subpágina "Progresso Semanal". Todas as páginas possuem link de retorno e identidade visual consistente.

## 🧪 Dados Mockados

Os arquivos JS inserem conteúdo dinâmico (listas, cards e barras de progresso) simulando resposta futura de uma API. Isso facilita a futura integração substituindo arrays estáticos por `fetch()`.

## 📱 Responsividade

- Uso de grid e utilitários do Bootstrap.
- Tamanhos escalonados para o logotipo.
- Cartões adaptáveis em múltiplas colunas (desktop) → empilhados (mobile).

## 🚀 Como Executar

Não há dependências de build. Basta abrir `index.html` no navegador.

## 🔮 Possíveis Evoluções

- Integração com API real (pontos, ranking, missões, autenticação).
- Mecanismo de login/registro.
- Dashboard administrativo (gestão de recompensas e metas).
- Armazenamento local (localStorage) para simular progresso individual.
- Dark mode e acessibilidade (melhor contraste, ARIA roles, foco visível).

## 👥 Autores

| Nome                                        | E-mail                      |
| ------------------------------------------- | --------------------------- |
| Pedro Henrique Lima de Sousa Pacheco Jordão | phjordao2522@gmail.com      |
| Raphael Henrique Soares Semede              | raphasemede@gmail.com       |
| Crystian Lopes do Carmo                     | crystianlopes8@outlook.com  |
| Jefferson Nery Martins                      | jefferson.nery.me@gmail.com |
| Gabriel Rodrigues de Lima Furquim de Moraes | gabrifurquim@gmail.com      |

## 📄 Licença

Uso acadêmico / educacional. Caso reutilize, cite os autores.

## ✅ Checklist da Sprint

- [x] Estrutura HTML das páginas
- [x] Navegação e subpáginas
- [x] Estilização com CSS + Bootstrap
- [x] Componentes dinâmicos em JS (dados mock)
- [x] Responsividade básica
- [x] Documentação inicial (README)

---
