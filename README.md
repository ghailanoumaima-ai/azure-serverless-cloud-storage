# Azure Cloud Storage — Application Serverless

## Présentation du projet

Ce projet académique consiste à développer une application
de gestion et de partage de fichiers basée sur une architecture
serverless Azure, simulée entièrement en local.

## Technologies utilisées

- Azure Functions
- Azure Blob Storage (émulé avec Azurite)
- Node.js et JavaScript
- HTML et CSS
- Azure Storage SDK
- Docker et Docker Compose
- Git et GitHub

## Architecture

L'application repose sur trois composants :

- Frontend : interface web de gestion des fichiers.
- Backend : API REST développée avec Azure Functions.
- Stockage : Azurite, émulateur local d'Azure Blob Storage.

Docker Compose permet d'exécuter le backend et Azurite
dans deux conteneurs connectés à un réseau commun.
Un volume Docker assure la persistance des données.

## Fonctionnalités

- Création de conteneurs de stockage.
- Importation de fichiers.
- Consultation de la liste des fichiers.
- Téléchargement de fichiers.
- Suppression de fichiers.
- Génération de liens SAS en lecture seule, valables une heure.
- Interface web de gestion des fichiers.

## Prérequis

- Docker
- Docker Compose

## Installation et exécution

Depuis le répertoire racine du projet :

```bash
docker compose up -d --build
```

Vérification des services :

```bash
docker compose ps
```

Accéder à l'interface web :

http://localhost:7071/api/web

## Endpoints de l'API REST

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/container | Créer un conteneur |
| POST | /api/upload | Importer un fichier |
| GET | /api/list | Lister les fichiers |
| GET | /api/download | Télécharger un fichier |
| DELETE | /api/delete | Supprimer un fichier |
| GET | /api/sas | Générer un lien SAS |
| GET | /api/web | Afficher l'interface web |

## Exemple de test

Créer un conteneur :

```bash
curl -X POST "http://localhost:7071/api/container?name=uploads"
```

Lister les fichiers :

```bash
curl "http://localhost:7071/api/list?container=uploads"
```

## Arrêt de l'application

```bash
docker compose down
```

Les données restent conservées dans le volume Docker.

## Sécurité et limites

Les liens SAS accordent un accès temporaire en lecture seule.
L'application est destinée au développement et aux tests locaux.
Un déploiement en production nécessiterait notamment une
authentification, des autorisations adaptées et HTTPS.

## Auteur

Oumaima Ghailan
ENSA de Tanger
Génie des Réseaux et Systèmes
Année universitaire 2026-2027
