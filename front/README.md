
# Frontend - Chat PoC (Angular)

![Home](docs/screenshots/chat-in-execution.png) 

## 📌 Description

Cette application Angular constitue une preuve de concept (PoC) d’un système de chat temps réel entre un utilisateur et un service support. 

L’application permet :
- l’authentification via JWT
- la communication temps réel via WebSocket
- l’envoi et la réception de messages
- la gestion des rôles USER et SUPPORT
- l’échange de messages privés entre support et utilisateur

## 🧱 Technologies

- Angular
- TypeScript
- STOMP.js
- SockJS
- JWT decode

## 📁 Architecture du projet

```bash
src/
├── index.html                     # Point d’entrée HTML principal de l’application
├── main.ts                        # Bootstrap Angular de l’application
├── polyfills.ts                   # Compatibilité navigateurs
├── styles.css                     # Styles globaux partagés
│
└── app/
    ├── app-module.ts              # Module principal Angular (imports, composants, providers)
    ├── app-routing-module.ts      # Configuration des routes et protection via guards
    ├── app.ts                     # Composant racine de l’application
    ├── app.html                   # Template HTML principal
    ├── app.css                    # Styles du composant principal
    ├── app.spec.ts                # Tests unitaires du composant principal
    │
    ├── guards/
    │   ├── auth.guard.ts          # Vérifie la présence du JWT avant accès aux routes protégées
    │   └── role.guard.ts          # Vérifie les rôles utilisateurs (ROLE_USER / ROLE_SUPPORT)
    │
    ├── models/
    │   └── chat-message.ts        # Interface TypeScript représentant un message du chat
    │
    ├── services/
    │   ├── auth.service.ts        # Gestion du JWT, authentification, rôles et déconnexion
    │   ├── chat.service.ts        # Gestion WebSocket STOMP/SockJS et échanges temps réel
    │   └── chat.service.spec.ts   # Tests unitaires du service de chat
    │
    └── pages/
        ├── login/                 # Module de connexion utilisateur
        │   ├── login.component.ts         # Logique d’authentification
        │   ├── login.component.html       # Interface de connexion
        │   ├── login.component.css        # Styles de la page login
        │   └── login.component.spec.ts   # Tests unitaires du composant login
        │
        ├── chat-user/             # Chat côté utilisateur standard
        │   ├── chat-user.component.ts         # Gestion du chat utilisateur
        │   ├── chat-user.component.html       # Interface utilisateur du chat
        │   ├── chat-user.component.css        # Styles du chat utilisateur
        │   └── chat-user.component.spec.ts   # Tests unitaires du composant utilisateur
        │
        └── chat-support/          # Chat côté support client
            ├── chat-support.component.ts         # Gestion du chat support et sélection des utilisateurs
            ├── chat-support.component.html       # Interface du support client
            ├── chat-support.component.css        # Styles du chat support
            └── chat-support.component.spec.ts   # Tests unitaires du composant support
```


## 🔐 Authentification
- Le JWT est stocké dans localStorage
- Le rôle et l’email sont extraits du token
- Le token JWT est utilisé pour :
  - sécuriser les routes Angular
  - identifier l’utilisateur
  - authentifier la connexion WebSocket

**Rôles**
- ROLE_USER
  - accès au chat utilisateur
- ROLE_SUPPORT
  - accès au chat support


## 🔌 Connexion WebSocket

Connexion WebSocket via SockJS + STOMP :
```bash
http://localhost:8080/chat 
```
Le token JWT est envoyé dans les headers STOMP :
- Authorization: Bearer <token> (envoyé via connectHeaders STOMP)

## 💬 Fonctionnalités chat
- 📤 Envoyer un message au support
   destination STOMP : /app/chat.support
- 📤 Envoyer un message privé
   destination STOMP : /app/chat.private/{email}
- 📥 S’abonner aux messages support
   /topic/support
- 📥 S’abonner aux messages utilisateur
  /topic/user/{email}


## 🖥️ Fonctionnalités frontend
- affichage des messages en temps réel via WebSocket
- sélection manuelle d’un utilisateur côté support
- mise en évidence de l’utilisateur sélectionné
- déconnexion utilisateur
- fermeture propre de la connexion WebSocket
- redirection automatique selon rôle après login
- protection des routes via AuthGuard et RoleGuard


## 📌 Points clés
- Communication temps réel via WebSocket
- Architecture Angular basée sur :
  - services (communication backend / WebSocket)
  - guards (sécurité des routes)
  - composants pages (UI chat + login)
- Décodage du JWT côté client pour identification utilisateur
- Séparation USER / SUPPORT
- PoC volontairement minimaliste


## 🔐 Author

Julio Daniel GIL CANO