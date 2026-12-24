# Currículo Digital Interativo — Marco Antônio da Silva Cruz

Este repositório hospeda o código-fonte do currículo digital interativo e portfólio profissional de **Marco Antônio da Silva Cruz**. O projeto foi concebido para funcionar de forma **autocontida e offline** (diretamente via navegador, sem necessidade de servidores ou build steps), oferecendo tanto uma **versão completa interativa** quanto uma **versão resumida otimizada para impressão em 3 páginas A4**.

---

## 🎯 Objetivo do Projeto

O objetivo principal deste currículo é traduzir um **perfil técnico híbrido** — que conecta infraestrutura corporativa, desenvolvimento de software, ciência de dados, automação (RPA) e gestão ágil de projetos — em uma apresentação moderna, verificável e fácil de consumir por diferentes públicos:

1. **Fonte Única de Verdade (`data.js`):** Centralizar todas as informações de carreira, competências, projetos, formação e certificações em um único arquivo estruturado, evitando divergências entre versões e facilitando atualizações futuras.
2. **Dupla Experiência de Leitura:**
   - **Versão Completa (Padrão):** Ideal para navegação detalhada em tela, com filtros por categoria (Competências, Projetos e Certificações), seções expansíveis (acordeão), links de verificação oficial de credenciais e alternância de tema claro/escuro.
   - **Versão Resumida (3 páginas A4):** Projetada especificamente para envio rápido a recrutadores e impressão/exportação em PDF, priorizando impacto, legibilidade e síntese estratégica sem duplicar os dados.
3. **Transparência e Credibilidade:** Reunir códigos de registro e links oficiais de validação de certificados (FM2S, Google/Coursera, Escola DNC, Fortinet, Udemy/Geek University e UNOPAR), além de diferenciar claramente o nível de domínio em cada competência.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído deliberadamente com **Vanilla Web Technologies** (zero dependências externas de frameworks ou pacotes npm), garantindo máxima leveza, longevidade e funcionamento offline:

* **HTML5 Semântico:** Estrutura acessível (`aria-label`, `aria-expanded`, `skip-link`, `<noscript>`) e preparada para leitores de tela e navegação por teclado.
* **CSS3 Moderno:**
  * Variáveis CSS (Custom Properties) para suporte nativo a **tema claro e escuro**.
  * Layouts responsivos com **CSS Grid** e **Flexbox**.
  * Regras dedicadas de **`@media print`** e página nomeada (`@page cv-summary`) para garantir exportação limpa em formato **A4** tanto na versão completa quanto na versão resumida de 3 páginas.
* **JavaScript (ES6+):**
  * Carregamento via scripts clássicos ordenados (evitando erros de CORS ao abrir o `index.html` diretamente pelo protocolo `file://`).
  * Renderização dinâmica do DOM a partir de objetos estruturados (`RESUME_DATA` e `SUMMARY_CONFIG`).
  * Persistência de tema via `localStorage` com respeito à preferência do sistema operacional (`prefers-color-scheme`).
  * Controle de estado de navegação e destaque de seção ativa via `IntersectionObserver`.
  * Copiador de contatos com `Clipboard API` e fallback compatível.
* **SVG Inline:** Ícones vetoriais leves e nítidos em qualquer resolução, embutidos diretamente sem dependência de bibliotecas de ícones.

---

## 📂 Estrutura de Arquivos

```text
.
├── index.html                 # Estrutura principal e carregamento ordenado dos módulos
├── README.md                  # Documentação geral do projeto
├── fotos/
│   └── Marco-Profile.jpg      # Fotografia profissional exibida no cabeçalho
├── certificados/              # Acervo local de diplomas e certificados em PDF/XML
└── statics/
    ├── theme-init.js          # Inicialização imediata do tema (evita flash visual ao carregar)
    ├── data.js                # Dados do currículo (RESUME_DATA) e regras do resumo (SUMMARY_CONFIG)
    ├── style.css              # Estilos principais, tema claro/escuro e impressão da versão completa
    ├── app.js                 # Lógica de renderização, filtros, acordeões, menu e cópia de contatos
    ├── summary.css            # Estilos da prévia A4 e regras @media print da versão resumida
    └── summary.js             # Renderização e alternância para a versão resumida (3 páginas)
```

---

## 🚀 Como Usar e Imprimir

### Visualizar no navegador
1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Google Chrome, Microsoft Edge ou Firefox).
3. Para abrir diretamente na versão resumida, adicione `?versao=resumida` à URL.

### Exportar para PDF
1. No topo da página, escolha entre **Completa** ou **Resumida (3 págs.)**.
2. Clique em **PDF / Imprimir** (ou pressione `Ctrl + P` / `Cmd + P`).
3. Nas configurações de impressão:
   - **Destino:** Salvar como PDF
   - **Tamanho do papel:** A4
   - **Opções:** marque **Gráficos de fundo** (*Background graphics*) e desmarque **Cabeçalhos e rodapés**.

---

## ✏️ Como Atualizar as Informações

Para atualizar textos, adicionar novas experiências, projetos ou certificações, edite apenas o arquivo `statics/data.js`:

* **`RESUME_DATA`**: contém todos os dados exibidos na versão completa e reaproveitados na versão resumida.
* **`SUMMARY_CONFIG`**: define quais competências e quais certificações em destaque aparecem na versão resumida de 3 páginas.

---

## 📄 Licença & Contato

* **Autor:** Marco Antônio da Silva Cruz
* **E-mail:** [marco_cruz@hotmail.com.br](mailto:marco_cruz@hotmail.com.br)
* **LinkedIn:** [linkedin.com/in/cruz-marco-rj](https://www.linkedin.com/in/cruz-marco-rj)
* **GitHub:** [github.com/cruz-marco](https://github.com/cruz-marco)