# 🧮 Calculadora estilo iPhone — Angular

Uma calculadora desenvolvida em **Angular**, inspirada na interface e no design da calculadora do iPhone.

O projeto foi desenvolvido com o objetivo de praticar conceitos de **Angular, TypeScript, HTML e CSS**, trabalhando com componentes, eventos e manipulação dos valores exibidos na calculadora.

## 🚀 Tecnologias utilizadas

* Angular
* TypeScript
* HTML5
* CSS3
* Node.js
* npm

## 📱 Sobre o projeto

A aplicação possui uma interface inspirada na calculadora do iPhone, com botões para:

* Números de 0 a 9
* Operações matemáticas
* Adição (`+`)
* Subtração (`-`)
* Multiplicação (`×`)
* Divisão (`÷`)
* Porcentagem (`%`)
* Limpar o display
* Apagar o último valor
* Calcular o resultado (`=`)

## 📂 Estrutura principal

O código da calculadora está organizado dentro do componente **Interface Geral**.

### Interface Geral

O componente **Interface Geral** é responsável pela lógica e pela interface principal da calculadora.

Nele estão as funções responsáveis por:

* Inserir números e operadores no display;
* Limpar todos os valores da calculadora;
* Apagar o último valor inserido;
* Realizar os cálculos;
* Atualizar o resultado exibido na tela.

A estrutura do componente utiliza os arquivos do Angular para separar a aplicação:

```text
interface-geral/
├── interface-geral.ts
├── interface-geral.html
└── interface-geral.css
```

### `interface-geral.ts`

Responsável pela **lógica da calculadora**, contendo as funções utilizadas pelos botões e pelo cálculo das operações.

### `interface-geral.html`

Responsável pela **estrutura da interface**, contendo o display e os botões da calculadora.

### `interface-geral.css`

Responsável pela **estilização da calculadora**, incluindo:

* Cores;
* Tamanho dos elementos;
* Formato dos botões;
* Espaçamentos;
* Display;
* Layout geral da calculadora.

## ▶️ Como executar o projeto

### 1. Abra o projeto no VS Code

Abra a pasta do projeto Angular no **Visual Studio Code**.

### 2. Abra o terminal

No VS Code, abra o terminal utilizando:

```text
Ctrl + `
```

Você também pode acessar pelo menu:

**Terminal → New Terminal**

### 3. Utilize o Bash

No terminal, selecione o **Git Bash** como terminal, caso ele ainda não esteja selecionado.

### 4. Execute o projeto

No terminal, digite:

```bash
npm run start
```

Aguarde o Angular iniciar o servidor de desenvolvimento.

### 5. Acesse no navegador

Depois que o projeto iniciar, o terminal irá mostrar o endereço **localhost**.

Normalmente será algo parecido com:

```text
http://localhost:4200/
```

Copie o endereço apresentado no terminal e cole no navegador.

> **Observação:** a porta pode ser diferente dependendo da configuração do projeto. Sempre utilize o endereço que aparecer no seu terminal.

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido como uma prática de desenvolvimento utilizando **Angular e TypeScript**, colocando em prática conceitos de componentes, eventos, funções, estilização e organização de um projeto frontend.

## 👨‍💻 Autor

**Guilherme da Silva Costa**

Projeto desenvolvido para estudos e prática de desenvolvimento web com Angular.
