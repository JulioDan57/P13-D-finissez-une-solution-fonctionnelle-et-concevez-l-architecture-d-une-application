# Backend - Chat PoC (Spring Boot)

## 📌 Description

Backend du PoC de chat temps réel pour l’application Your Car Your Way.

Il gère :
- authentification JWT
- WebSocket STOMP
- messagerie support + privée
- persistance des messages

## 🧱 Technologies

- Spring Boot
- Spring Security
- WebSocket (STOMP)
- JWT (JJWT)
- JPA / Hibernate
- MySQL (doit être installé)

La base de données **ycwy_db** doit exister. 
Le script SQL permettant de créer la base de données et de remplir les tables est disponible dans : `ressources/sql/script.sql`


## 🧠 Architecture globale du backend

Le backend suit une architecture classique :

- Controller → gère les endpoints REST et les messages WebSocket
- Service → logique métier
- Repository → accès base de données
- DTO → objets d’échange
- Security → JWT + protection API + sécurisation WebSocket
- Entity → modèle base de données


## 📁 Architecture du projet
```bash
src/
├── main/
│   ├── java/
│   │   └── com/ycwy/ycwyapi/
│   │
│   │   ├── YcwyApiApplication.java
│   │   │   # Classe principale Spring Boot (point d’entrée de l’application)
│   │
│   │   ├── config/
│   │   │   └── WebSocketConfig.java
│   │   │       # Configuration WebSocket STOMP (endpoint, broker, prefixes)
│   │
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   │   # API REST d’authentification (login / register)
│   │   │   └── ChatController.java
│   │   │       # Gestion des messages WebSocket (support + privé)
│   │
│   │   ├── dto/
│   │   │   ├── AuthResponse.java
│   │   │   │   # Réponse contenant le JWT
│   │   │   ├── ChatMessage.java
│   │   │   │   # Objet message échangé via WebSocket
│   │   │   ├── LoginRequest.java
│   │   │   │   # Requête de login utilisateur
│   │   │   ├── RegisterRequest.java
│   │   │   │   # Requête d’inscription utilisateur
│   │   │   └── RegisterResponse.java
│   │   │       # Réponse après création utilisateur
│   │
│   │   ├── entity/
│   │   │   ├── UserEntity.java
│   │   │   │   # Entité utilisateur (email, password, rôles)
│   │   │   ├── RoleEntity.java
│   │   │   │   # Entité rôle (ROLE_USER, ROLE_SUPPORT)
│   │   │   └── MessageEntity.java
│   │   │       # Entité message (persisté en base de données)
│   │
│   │   ├── repository/
│   │   │   ├── UserRepository.java
│   │   │   │   # Accès base de données utilisateurs
│   │   │   ├── RoleRepository.java
│   │   │   │   # Accès base de données rôles
│   │   │   └── MessageRepository.java
│   │   │       # Accès base de données messages
│   │
│   │   ├── security/
│   │   │   ├── SecurityConfig.java
│   │   │   │   # Configuration Spring Security (JWT + CORS)
│   │   │   ├── JwtAuthFilter.java
│   │   │   │   # Filtre HTTP de validation JWT
│   │   │   ├── JwtChannelInterceptor.java
│   │   │   │   # Intercepteur STOMP pour sécuriser WebSocket
│   │   │   ├── JwtUtils.java
│   │   │   │   # Génération et validation des JWT
│   │   │   └── CustomUserDetailsService.java
│   │   │       # Chargement utilisateur pour Spring Security
│   │
│   │   ├── service/
│   │   │   ├── AuthService.java
│   │   │   │   # Logique métier authentification (login/register)
│   │   │   └── ChatService.java
│   │   │       # Logique métier chat (envoi, enrichissement, persistance)
│   │
│   │   └── exception/
│   │       # Gestion des exceptions (si utilisée pour validation métier)
│   │
│   ├── resources/
│   │   ├── application.properties
│   │   │   # Configuration globale (DB, JWT, Stripe, etc.)
│   │   ├── static/
│   │   │   # Ressources statiques (non utilisées ici)
│   │   └── templates/
│   │       # Templates Thymeleaf (non utilisés ici)
│
├── test/
│   └── java/com/ycwy/ycwyapi/
│       └── BackApplicationTests.java
│           # Tests unitaires Spring Boot (contexte application)
 ```


## 🧱 Configuration base de données
fichier **src/main/resources/application.properties**   
```
  spring.datasource.url=jdbc:mysql://localhost:3306/ycwy_db  
  spring.datasource.username={DB_USER}  
  spring.datasource.password={DB_PASSWORD}
```

## 🔐 Authentification

Le système utilise JWT contenant :
- email (subject)
- role (claim)

Exemple :
```json
{
  "sub": "user@email.com",
  "role": "ROLE_USER"
}
```
👉 Le rôle est également extrait depuis la base de données pour Spring Security.


## 🔒 Sécurité
- SecurityConfig : configuration Spring Security globale
- JwtAuthFilter : filtre HTTP JWT
- JwtChannelInterceptor : sécurisation WebSocket STOMP
- endpoints publics : 
  - /api/auth/** (authentification REST : login / register)
  - /chat/** (connexion WebSocket handshake SockJS + STOMP)
- WebSocket sécurisé via JwtChannelInterceptor (validation JWT et association de l’utilisateur à la session STOMP)

## 📡 WebSocket
- endpoint : /chat (SockJS + STOMP)

broker :
-   /topic
-   /queue
-   /app

👉 Le token JWT est envoyé dans les headers STOMP :
```
Authorization: Bearer <token>
```

## 💬 ChatController
Expose les endpoints WebSocket :
  /chat.support
  /chat.private/{email}

👉 La logique métier est déléguée à ChatService.

## 💬 ChatService
Responsabilités :
- récupération utilisateur depuis la base
- enrichissement du message (role, timestamp, sender)
- persistance en base de données
- diffusion via WebSocket

## 🗄️ Modèle de données
- UserEntity : utilisateur + rôles
- RoleEntity : rôles (ROLE_USER, ROLE_SUPPORT)
- MessageEntity :
  - senderUserId
  - receiverUserId (nullable pour support)
  - content
  - createdAt
  - isRead


## 📌 Points clés du PoC
- ✔ temps réel fonctionnel via WebSocket
- ✔ architecture propre Controller / Service / Repository
- ✔ authentification JWT complète (HTTP + WebSocket)
- ✔ messages persistés en base MySQL
- ✔ chat support + messages privés
- ✔ architecture simple et modulaire

## 🔐 Author

Julio Daniel GIL CANO