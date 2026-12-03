# Alura React

Repositório de estudos e exemplos práticos do curso **React: desenvolvendo com JavaScript**, da Alura. O projeto principal é o Organo, uma aplicação para cadastrar colaboradores e organizá-los em times.

## Propósito

Este repositório registra o aprendizado sobre React por meio da construção de uma aplicação com componentes reutilizáveis, formulários e gerenciamento de estado.

## Aprendizados

- criação de componentes com JSX;
- reutilização de componentes por meio de propriedades (*props*);
- tratamento de eventos com `onSubmit` e `onChange`;
- gerenciamento de estado com o hook `useState`;
- atualização imutável de arrays com o *spread operator* (`...`);
- renderização de listas com `map` e filtragem com `filter`;
- depuração da aplicação com `debugger`;
- organização de estilos CSS por componente.

## Organização dos exemplos

| Arquivo ou diretório | Conceito principal |
| --- | --- |
| `organo/src/App.js` | composição da aplicação e gerenciamento da lista de colaboradores |
| `organo/src/components/Banner/Banner.js` | componente de banner |
| `organo/src/components/Formulario/Formulario.js` | formulário, eventos e estados dos campos |
| `organo/src/components/Formulario/InputComponent/InputComponent.js` | campo de entrada reutilizável |
| `organo/src/components/Formulario/SelectComponent/SelectComponent.js` | seleção de um time por meio de componente reutilizável |
| `organo/src/components/Botao/Botao.js` | botão reutilizável |
| `organo/src/components/Times/Time.js` | filtragem e renderização dos colaboradores por time |
| `organo/src/components/Times/CardColaborador/CardColaborador.js` | cartão de colaborador |
| `organo/src/components/**/*.css` | estilos dos componentes |

## Como executar

Com o Node.js instalado, entre no diretório da aplicação e instale as dependências:

```bash
cd organo
npm install
```

Para iniciar o servidor de desenvolvimento:

```bash
npm start
```

A aplicação ficará disponível em `http://localhost:3000`.
