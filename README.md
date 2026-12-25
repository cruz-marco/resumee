# Currículo Digital Interativo — Marco Antônio da Silva Cruz

> **Idioma / Language:** **Português** · [English](./README.en.md)

Este repositório hospeda o código-fonte do currículo digital interativo e portfólio profissional de **Marco Antônio da Silva Cruz**. O projeto foi concebido para funcionar de forma **autocontida e offline** (diretamente via navegador, sem necessidade de servidores ou build steps), oferecendo suporte **bilíngue (Português / Inglês)** tanto na **versão completa interativa** quanto na **versão resumida otimizada para impressão em 3 páginas A4**.

---

## 🎯 Objetivo do Projeto

O objetivo principal deste currículo é traduzir um **perfil técnico híbrido** — que conecta infraestrutura corporativa, desenvolvimento de software, ciência de dados, automação (RPA) e gestão ágil de projetos — em uma apresentação moderna, verificável e fácil de consumir por diferentes públicos:

1. **Fonte Única de Verdade por Idioma (`data.js` e `data-en.js`):** Centralizar todas as informações de carreira, competências, projetos, formação e certificações em arquivos estruturados, evitando divergências entre versões e facilitando atualizações futuras.
2. **Experiência Bilíngue Contextual (PT / EN):** Alternância instantânea entre **Português** e **Inglês** diretamente na barra superior (ou no menu móvel), atualizando todos os textos, filtros, rótulos, metadados, prévia A4 e **exportação/impressão em PDF** no idioma selecionado — com persistência em `localStorage` e suporte a query string (`?lang=en` / `?lang=pt`).
3. **Dupla Experiência de Leitura:**
   - **Versão Completa (Padrão):** Ideal para navegação detalhada em tela, com filtros por categoria (Competências, Projetos e Certificações), seções expansíveis (acordeão), links de verificação oficial de credenciais e alternância de tema claro/escuro.
   - **Versão Resumida (3 páginas A4):** Projetada especificamente para envio rápido a recrutadores e impressão/exportação em PDF, priorizando impacto, legibilidade e síntese estratégica sem duplicar os dados.
4. **Transparência e Credibilidade:** Reunir códigos de registro e links oficiais de validação de certificados (FM2S, Google/Coursera, Escola DNC, Fortinet, Udemy/Geek University e UNOPAR), além de diferenciar claramente o nível de domínio em cada competência.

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
  * Módulo leve de internacionalização (`statics/i18n.js`) com eventos customizados (`cv:langchange`) para re-renderização dinâmica sem recarregar a página.
  * Persistência de tema e idioma via `localStorage` com respeito à preferência do sistema operacional (`prefers-color-scheme`) e suporte a parâmetros de URL.
  * Controle de estado de navegação e destaque de seção ativa via `IntersectionObserver`.
  * Copiador de contatos com `Clipboard API` e fallback compatível.
* **SVG Inline:** Ícones vetoriais leves e nítidos em qualquer resolução, embutidos diretamente sem dependência de bibliotecas de ícones.

---

## 📂 Estrutura de Arquivos

```text
.
├── index.html                 # Estrutura principal e carregamento ordenado dos módulos
├── README.md                  # Documentação em Português
├── README.en.md               # Documentação em Inglês
├── fotos/
│   └── Marco-Profile.jpg      # Fotografia profissional exibida no cabeçalho
├── certificados/              # Acervo local de diplomas e certificados em PDF/XML
└── statics/
    ├── theme-init.js          # Inicialização imediata do tema e idioma (evita flash visual)
    ├── data.js                # Dados em Português (RESUME_DATA / SUMMARY_CONFIG)
    ├── data-en.js             # Dados em Inglês (RESUME_DATA_EN / SUMMARY_CONFIG_EN)
    ├── i18n.js                # Dicionário de interface PT/EN e helpers de idioma (CV_I18N)
    ├── style.css              # Estilos principais, tema claro/escuro e impressão completa
    ├── app.js                 # Lógica de renderização, filtros, acordeões, idioma e cópia
    ├── summary.css            # Estilos da prévia A4 e regras @media print do resumo
    └── summary.js             # Renderização e alternância da versão resumida (3 páginas)
```

---

## 🚀 Como Usar e Imprimir

### Visualizar no navegador
1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Google Chrome, Microsoft Edge ou Firefox).
3. Use os botões **PT | EN** no topo para alternar instantaneamente o idioma.
4. Parâmetros de URL opcionais:
   - `?lang=en` ou `?lang=pt` para abrir já no idioma desejado.
   - `?versao=resumida` ou `?view=summary` para abrir diretamente na versão resumida.
   - Podem ser combinados: `index.html?lang=en&view=summary`.

### Exportar para PDF (contextual por idioma e versão)
1. No topo da página, escolha o idioma (**PT** ou **EN**) e a versão (**Completa/Full** ou **Resumida/Summary (3 págs.)**).
2. Clique em **PDF / Imprimir** (**PDF / Print**) ou pressione `Ctrl + P` / `Cmd + P`.
3. O nome sugerido do arquivo PDF acompanha automaticamente a seleção:
   - PT: `Marco_Antonio_da_Silva_Cruz_Curriculo_Completo.pdf` / `..._Resumido.pdf`
   - EN: `Marco_Antonio_da_Silva_Cruz_Resume_Full.pdf` / `..._Summary.pdf`
4. Nas configurações de impressão:
   - **Destino:** Salvar como PDF
   - **Tamanho do papel:** A4
   - **Opções:** marque **Gráficos de fundo** (*Background graphics*) e desmarque **Cabeçalhos e rodapés**.

---

## ✏️ Como Atualizar as Informações

* **`statics/data.js`**: dados em Português (`RESUME_DATA` e `SUMMARY_CONFIG`).
* **`statics/data-en.js`**: dados em Inglês (`RESUME_DATA_EN` e `SUMMARY_CONFIG_EN`).
* **`statics/i18n.js`**: rótulos fixos de interface, títulos de seções e textos da versão resumida.

---

## 📄 Licença & Contato

* **Autor:** Marco Antônio da Silva Cruz
* **E-mail:** [marco_cruz@hotmail.com.br](mailto:marco_cruz@hotmail.com.br)
* **LinkedIn:** [linkedin.com/in/cruz-marco-rj](https://www.linkedin.com/in/cruz-marco-rj)
* **GitHub:** [github.com/cruz-marco](https://github.com/cruz-marco)
