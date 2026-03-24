# Projeto Amigo Secreto - Microsserviços

Este projeto foi desenvolvido como atividade prática utilizando arquitetura de microsserviços.

## Funcionalidades

### API de Lista de Desejos
- Inserir item na lista
- Remover item da lista
- Listar itens da lista

### API de Convite
- Método `conviteEmail()` responsável por enviar e-mails de convite

## Tecnologias
- Node.js
- Express
- Nodemailer

## Como executar

Abra 3 terminais:

### Wishlist
cd wishlist-service
npm install
npm start

### Convite
cd convite-service
npm install
npm start

### Gateway
cd api-gateway
npm install
npm start

## Endpoints

### Wishlist
- POST /wishlist/items
- GET /wishlist/items/:participantId
- DELETE /wishlist/items/:participantId/:itemId

### Convite
- POST /convite/email
