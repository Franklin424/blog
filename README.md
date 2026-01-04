# 📝 **DevBlog - Plateforme de Rédaction Collaborative**

[![Version](https://img.shields.io/badge/version-v1.0.0-blue.svg)](https://github.com/votre-org/devblog)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Backend](https://img.shields.io/badge/ASP.NET_Core-8.0-purple.svg)](https://dotnet.microsoft.com/)
[![Frontend](https://img.shields.io/badge/Next.js-14-black.svg)](https://nextjs.org/)
[![Database](https://img.shields.io/badge/SQL_Server-2022-red.svg)]()

> **Système de gestion de contenu (CMS) moderne** - Une solution full-stack permettant la création, la gestion et la publication d'articles avec une architecture découplée entre ASP.NET Core et Next.js.

---

## 🎯 **À Propos**

**DevBlog** est une application web conçue pour fluidifier le partage de connaissances au sein d'une communauté. Le projet vise à offrir une expérience d'écriture intuitive pour les auteurs tout en garantissant une performance maximale et un SEO optimisé pour les lecteurs grâce aux technologies de rendu moderne.

### **🎯 Objectifs du Projet**
- Offrir une interface de rédaction intuitive et performante.
- Garantir un référencement naturel (SEO) optimal grâce au rendu côté serveur (SSR).
- Assurer une sécurité robuste des données et des accès via une API REST sécurisée.
- Faciliter la modération des contenus par un système de rôles hiérarchisés.
- Permettre une interaction dynamique via un système de commentaires en temps réel.

---

## 🚀 **Fonctionnalités Clés**

### **✍️ Gestion des Articles et Contenus**
- Création, édition et suppression d'articles (CRUD complet).
- Organisation par catégories thématiques pour une navigation facilitée.
- Système de gestion d'état des articles (Brouillon / Publié).

### **💬 Interactions et Engagement**
- Système de commentaires sous les articles.
- Gestion des profils auteurs avec biographie et liste de publications.
- Partage social et fil de lecture personnalisé.

### **⚙️ Fonctionnalités Administratives (Back-office)**
- Tableau de bord statistique (nombre de vues, nouveaux articles).
- Modération des commentaires et gestion des utilisateurs signalés.
- Configuration des catégories et des paramètres globaux du blog.

---

## 🏗️ **Architecture Technique**

Le projet est piloté selon une architecture découplée pour garantir scalabilité et maintenabilité.

### **Back-end (ASP.NET Core)**
- API RESTful documentée avec Swagger.
- Utilisation de **DTO (Data Transfer Objects)** pour l'exposition des données.
- Persistance des données via **Entity Framework Core**.

### **Front-end (Next.js)**
- Utilisation de l'**App Router** pour une gestion fluide des routes.
- Rendu hybride (Static Generation pour les articles, Server-side pour les données privées).
- Stylisation moderne avec **Tailwind CSS**.

---

## 🔒 **Contraintes & Qualité**

Le projet respecte des standards élevés pour garantir une application de niveau production.

### **Sécurité & Performance**
- Protection des données sensibles et hachage des mots de passe.
- Authentification basée sur des jetons **JWT**.
- Mise en cache des données pour des temps de réponse ultra-rapides.
- Utilisation d'**AutoMapper** pour une transformation propre des modèles.

### **Techniques & Ergonomiques**
- **Responsive Design** : interface adaptée aux mobiles, tablettes et ordinateurs.
- Validation rigoureuse des formulaires côté client et serveur.
- Architecture modulaire permettant l'ajout facile de nouvelles fonctionnalités.
- Code documenté et respectant les principes SOLID.

---

## 👨‍💻 **Équipe du Projet**

* **FEUZE Franklin** - Rédacteur, Développeur Full-stack.

---

<div align="center">
<strong> 📝 DevBlog - La puissance du contenu collaboratif </strong>

Projet en développement actif
<p align="center">
    <img src="https://skillicons.dev/icons?i=dotnet,nextjs,cs,ts,mysql,tailwind" />
</p>
⭐ Si ce projet vous intéresse, n'hésitez pas à lui donner une étoile ! ⭐

Made with ❤️ par l'équipe DevBlog

</div>
