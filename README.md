# Your Car Your Way - Chat PoC

## 📌 Présentation

Ce repository contient une preuve de concept (PoC) de la fonctionnalité de communication client/support pour l’application **Your Car Your Way**.

L’objectif de ce PoC est de valider la faisabilité technique d’un système de chat en temps réel basé sur :
- Spring Boot
- WebSocket / STOMP
- JWT pour l’authentification
- Angular côté client

## 🎯 Objectif du PoC

Démontrer :
- l’authentification utilisateur via JWT
- la communication temps réel (chat support et messages privés)
- la diffusion de messages via WebSocket
- la sécurisation des échanges

## 🧱 Architecture globale

- Frontend : Angular (interface de chat, gestion JWT, client WebSocket STOMP)
- Backend : Spring Boot (API REST + WebSocket STOMP)
- Auth : JWT
- Communication : WebSocket sécurisé via STOMP, avec authentification JWT et association utilisateur via Principal


## 🧱 Choix techniques

- WebSocket sécurisé via interceptor STOMP (et non handshake HTTP Spring Security classique)
- JWT transmis via headers STOMP
- Le handshake WebSocket (/chat/**) est public, la sécurité est appliquée au niveau STOMP via JwtChannelInterceptor
- Identification utilisateur via Principal (email)


## 🧪 Flux d’authentification WebSocket
1. L’utilisateur s’authentifie via REST (/api/auth/login)
2. Il récupère un JWT
3. Il se connecte au WebSocket via SockJS + STOMP (/chat endpoint)
4. Le JWT est envoyé dans les headers STOMP
5. Le JwtChannelInterceptor valide le token
6. Un Principal est associé à la session WebSocket

## 📡 Fonctionnalités principales

- Authentification utilisateur (JWT)
- Chat temps réel support client
- Messages privés entre utilisateurs
- Séparation des rôles USER / SUPPORT

## 📂 Documentation

- [Frontend](./front/README.md)
- [Backend](./back/README.md)

## 🚀 Lancer le projet

### Backend
```bash
cd back
./mvnw spring-boot:run
```

### Frontend
```bash
cd front
npm install
ng serve
```


## 🔐 Sécurité
- Authentification via JWT (HTTP + WebSocket)
- Protection des endpoints via Spring Security
- Sécurisation des messages WebSocket via interceptor STOMP

## 🔐 Author

Julio Daniel GIL CANO