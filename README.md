# Restful-Booker – Testes de API

Projeto de automação de Testes de API para [Restful-Booker](https://restful-booker.herokuapp.com/), desenvolvido com **Playwright** e **TypeScript**, utilizando o `request` do próprio **Playwright** para enviar requisições HTTP diretamente ao back-end. Também aplica boas práticas, como a criação e reutilização de **Fixtures** para compartilhar recursos e preparar os cenários de teste, e **Teardown** para limpar os dados criados após a execução dos testes.

> 📌 **Status:** Concluído.

---

## Sumário

1. [Visão geral](#visão-geral)
2. [Pré-requisitos e instalação](#pré-requisitos-e-instalação)
3. [Configuração de ambiente](#configuração-de-ambiente)
4. [Execução dos testes](#execução-dos-testes)

---

## Visão geral

O objetivo deste projeto é validar o contrato da API [Restful-Booker](https://restful-booker.herokuapp.com/), que simula um sistema de reservas de hotel.

Esse projeto contém 21 cenários de teste automatizados, que abrangem sete operações HTTP.
 
| Método | Rota | O que é validado |
|---|---|---|
| `POST` | `/auth` | Geração do token de autenticação |
| `GET` | `/booking` | Listagem de reservas e filtros |
| `GET` | `/booking/:id` | Consulta de uma reserva específica |
| `POST` | `/booking` | Criação de uma reserva |
| `PUT` | `/booking/:id` | Atualização completa de uma reserva (exige autenticação) |
| `PATCH` | `/booking/:id` | Atualização parcial de uma reserva (exige autenticação) |
| `DELETE` | `/booking/:id` | Remoção de uma reserva (exige autenticação) |
 
Para cada rota, os testes verificam o *status code* e o *corpo da resposta*. Também verificam os *cenários de erro*, por exemplo, credenciais inválidas no processo de autenticação.

---

## Pré-requisitos e instalação

[Node.js](https://nodejs.org) (recomenda-se a versão LTS).

```bash
# 1. Clona o repositório
git clone <repository-url>
cd booker-playwright-api

# 2. Instala as dependências
npm install
```

---

## Configuração de ambiente

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
BASE_URL=https://restful-booker.herokuapp.com
```

---

## Execução dos testes

```bash
# Executa todos os testes
npx playwright test

# Executa um arquivo específico
npx playwright test tests/booking-spec.ts

# Executa um teste pelo título
npx playwright test -g "should authenticate the user"

# Abre o relatório da última execução
npx playwright show-report
```