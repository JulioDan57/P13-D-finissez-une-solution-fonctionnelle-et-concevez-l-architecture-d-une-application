# 🚗 Your Car Your Way — Architecture & Chat PoC

![Project](https://img.shields.io/badge/Projet-YourCarYourWay-blue)
![Status](https://img.shields.io/badge/Statut-Terminé-success)
![Role](https://img.shields.io/badge/Rôle-Senior%20FullStack%20Developer-informational)

![Frontend](https://img.shields.io/badge/Frontend-Angular-red)
![Backend](https://img.shields.io/badge/Backend-Spring%20Boot-green)
![Database](https://img.shields.io/badge/Database-MySQL-blue)
![Realtime](https://img.shields.io/badge/WebSocket-STOMP-orange)
![Security](https://img.shields.io/badge/Security-JWT%20%2B%20SpringSecurity-blueviolet)
![Cloud](https://img.shields.io/badge/Cloud-AWS-orange)
![Container](https://img.shields.io/badge/Container-Docker-blue)
![Orchestration](https://img.shields.io/badge/Orchestration-Kubernetes-326ce5)
![Architecture](https://img.shields.io/badge/Architecture-API--First-success)
![PoC](https://img.shields.io/badge/PoC-Chat%20Temps%20Réel-important)


<p align="center">
  <img src="assets/images/yourcaryourway_logo.jpg" alt="MAISONENPLACE Logo" width="350"/>
</p>

---




## 🎯 Contexte

L’entreprise **Your Car Your Way**, spécialisée dans la location de voitures, possède aujourd’hui plusieurs applications web différentes selon les pays (Europe, Royaume-Uni, États-Unis).

Avec l’internationalisation de l’entreprise, cette architecture historique est devenue difficile à maintenir :
- applications séparées selon les pays ;
- duplication des fonctionnalités ;
- manque de centralisation ;
- difficultés d’évolution ;
- absence de communication moderne avec le support client.

👉 Objectif du projet : concevoir une nouvelle plateforme web centralisée, utilisée par tous les clients à l’international.

---

## 🎯 Problématique

L’entreprise souhaite disposer :

- d’une application unique pour tous les marchés ;
- d’une architecture moderne et scalable ;
- d’une API exploitable par les applications internes existantes ;
- d’un système de réservation sécurisé ;
- d’une communication temps réel entre clients et support.

Un point critique identifié par la direction concerne la qualité du support client.

L’application doit donc intégrer :
- une communication asynchrone (messagerie) ;
- une communication synchrone (chat temps réel / visioconférence).

---

## 👨‍💻 Ma mission

En tant que Développeur Full-Stack Senior, ma mission était de :

- compléter et améliorer les besoins fonctionnels ;
- concevoir l’architecture technique globale ;
- modéliser la base de données ;
- définir les exigences de sécurité et de conformité ;
-produire les documents d’architecture ;
- développer une preuve de concept (PoC) validant la faisabilité du chat temps réel sécurisé.

---

## 📦 Livrables attendus

Le projet comprend :

- un Business Requirements Document : [Voir le document](docs/business-requirements.pdf)
- un Architecture Definition Document : [Voir le document](docs/architecture-document.pdf)
- un Compliance Assessment : [Voir le document](docs/compliance-assessment.pdf)
- un support de présentation : [Voir le document](docs/presentation.pdf)
- un PoC de communication temps réel
- le script de création de la base de données : [Voir le document](ressources/sql/script.sql)

---

## 📌 Présentation du PoC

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

## 🔐 Auteur

Julio Daniel GIL CANO
