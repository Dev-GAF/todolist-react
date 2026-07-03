# 📝 To-Do List React

Uma aplicação de lista de tarefas desenvolvida com **React + Vite**, com funcionalidades de criação, filtragem, busca e persistência de dados no navegador.

---

## 🚀 Demonstração

👉 Acesse o projeto: https://Dev-GAF.github.io/todolist-react/

---

## ✨ Funcionalidades

- ➕ Criar tarefas com título e categoria
- ✔️ Marcar tarefas como concluídas
- 🗑️ Remover tarefas
- 🔎 Busca por texto
- 🎯 Filtro por status (Todas / Completas / Incompletas)
- 🔤 Ordenação alfabética (A-Z / Z-A)
- 💾 Persistência no `localStorage`

---

## 🧠 Conceitos praticados

Este projeto foi desenvolvido para praticar:

- React Hooks (`useState`, `useEffect`)
- Manipulação de estado complexo (listas)
- Filtragem e ordenação de dados
- Componentização

---

## 🛠️ Tecnologias utilizadas

- ⚛️ React
- ⚡ Vite
- 🎨 CSS3
- 💾 localStorage
- 📦 JavaScript (ES6+)

---

## ⚙️ Como rodar o projeto localmente

### 1. Clone o repositório

```bash
git clone https://github.com/Dev-GAF/todolist-react.git
```

### 2. Acesse a pasta

```bash
cd todo-app
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Rode o projeto
```bash
npm run dev
```

---

## 🏗 Build para produção

```bash
npm run build
```

---

## 🌐 Deploy

O projeto está publicado no GitHub Pages, utilizando gh-pages.

```bash
npm run deploy
```
---

## 📌 Destaques do projeto

- Estado centralizado da aplicação com React Hooks
- Atualização em tempo real da lista de tarefas
- Filtros combinados (busca + status + ordenação)
- Interface simples e funcional
- Persistência automática dos dados no navegador

## 🔎 O que poderia ser melhorado (Evolução do Projeto)

O projeto já está bem completo para o nível atual, mas pensando em evolução e escalabilidade, algumas melhorias podem deixar a organização do código ainda mais limpa e fácil de manter.

## 🧩 Organização do projeto

Atualmente, boa parte da lógica está concentrada no `App.jsx`:

```text
App
├── Estados
├── Filtros
├── Pesquisa
├── Ordenação
├── LocalStorage
├── Renderização
└── Formulário
```

Em projetos maiores, o ideal seria separar melhor as responsabilidades, deixando o `App.jsx` apenas como responsável por orquestrar a aplicação.

Uma possível estrutura seria:

```text
src/
├── hooks/
│   └── useLocalStorage.js
│
├── components/
│   ├── Search.jsx
│   ├── Filter.jsx
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   └── TaskCard.jsx
```

Com essa organização, cada componente passaria a ter uma única responsabilidade, facilitando a manutenção e futuras implementações.

---

### 🧠 Organização da lógica

As funções atuais estão cumprindo muito bem seu papel:

* `handleSubmit`
* `handleDelete`
* `handleComplete`
* `handleOrderClick`

Entretanto, em aplicações maiores, seria interessante mover parte dessa lógica para **hooks personalizados** ou **funções auxiliares**, tornando o código mais reutilizável e desacoplado da interface.

---

### 🎨 Organização do CSS

Para projetos maiores, recomenda-se evitar seletores por **ID (`#`)** e priorizar:

* className (`.classe`)
* CSS Modules
* Styled Components (quando fizer sentido)

Essa abordagem reduziria conflitos de estilos e melhoraria a escalabilidade da aplicação.
