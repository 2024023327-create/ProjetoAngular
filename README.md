# ☣ The Biohazard Archive (TBA) — Angular

Aplicação web Single Page Application (SPA) desenvolvida em **Angular** e **Tailwind CSS**, dedicada à catalogação enciclopédica de eventos cronológicos, mídias canônicas e dossiês técnicos do universo *Resident Evil*.

O projeto funciona 100% no front-end, consumindo dados estruturados a partir de um arquivo JSON local e gerenciando o estado reativo da aplicação com **Angular Signals** e persistência via `localStorage`.

---

## 🚀 Tecnologias Utilizadas

* **Angular** (Standalone Components, Angular Router, Angular Signals, `FormsModule`)
* **TypeScript**
* **Tailwind CSS**
* **JSON & Web Storage (`localStorage`)** para base de dados inicial e persistência no navegador

---

## 🧭 Rotas da Aplicação

A navegação entre páginas ocorre sem recarregamento do navegador através do `RouterOutlet` e do menu persistente (`NavbarComponent`):

| Rota | Componente | Descrição |
| :--- | :--- | :--- |
| `/lore` | `HomeLoreComponent` | Página inicial com apresentação do sistema e marcos históricos da cronologia carregados via JSON. |
| `/midias` | `MidiasComponent` | Catálogo com 4 obras selecionadas (jogos principais e filme CGI), exibindo ano, protagonistas e sinopse. |
| `/arquivos` | `CrudArquivosComponent` | Painel interativo de gerenciamento de dossiês confidenciais com operações completas de CRUD. |
| `/relatorio` | `RelatorioComponent` | Relatório técnico integrado detalhando o viés da aplicação, arquitetura dos componentes e interface. |

---

## ⚙️ Implementação do CRUD e Mudança de Estado

O controle de dados é centralizado no serviço `TbaService` (`src/app/services/tba.service.ts`), utilizando `signal`, `update` e `set` para refletir mudanças imediatamente na interface:

* **Create (Cadastrar):** Formulário validado com campos para título, categoria (`B.O.W.`, `Vírus/Patógeno`, `Organização`, `Incidente`), nível de ameaça e descrição.
* **Read (Consultar):** Listagem reativa dos registros armazenados no estado, exibindo contador total e badges visuais de nível de ameaça.
* **Update (Editar):** Carregamento dos dados de um registro existente no formulário para alteração em tempo real.
* **Delete (Excluir):** Remoção imediata de registros da listagem, acompanhada da opção de restaurar os dados originais do arquivo `tba-dados.json`.

---

## 📁 Estrutura do Projeto

```text
src/app/
├── components/
│   └── navbar/                 # Menu de navegação principal (SPA)
├── data/
│   └── tba-dados.json          # Base estática (Lore, 4 Mídias e registros iniciais)
├── models/
│   └── tba.model.ts            # Interfaces TypeScript (LoreItem, MidiaItem, ArquivoRegistro)
├── pages/
│   ├── crud-arquivos/          # Tela de cadastro, listagem, edição e exclusão (CRUD)
│   ├── home-lore/              # Tela inicial e linha do tempo da lore
│   ├── midias/                 # Catálogo das 4 mídias selecionadas
│   └── relatorio/              # Documentação técnica integrada
├── services/
│   └── tba.service.ts          # Gerenciamento de estado reativo (Signals + localStorage)
├── app.routes.ts               # Configuração das rotas
├── app.ts                      # Componente raiz
└── app.html                    # Layout base da aplicação
```

---

## 💻 Como Executar Localmente

### Pré-requisitos
* [Node.js](https://nodejs.org/) (versão 18 ou superior)
* [Angular CLI](https://angular.dev/) (`npm install -g @angular/cli`)

### Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/2024023327-create/ProjetoAngular.git](https://github.com/2024023327-create/ProjetoAngular.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd ProjetoAngular
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   ng serve
   ```

5. Abra o navegador e acesse **`http://localhost:4200/`**.

---

## 👨‍💻 Autor

Desenvolvido por **Augusto Irschlinger Engers** — Curso de Tecnologia em Análise e Desenvolvimento de Sistemas, Instituto Federal do Rio Grande do Sul (IFRS) – Campus Sertão.
