# 🚀 Déploiement Backend — Render

## Étape 1 — Base de données MySQL gratuite

| Service | Gratuit | Lien |
|---|---|---|
| **PlanetScale** | ✅ Hobby plan | https://planetscale.com |
| **Railway** | ✅ Limité | https://railway.app |

**Sur PlanetScale :**
1. Créez une database : `muduguduconnect`
2. Cliquez **"Connect"** → **"Node.js"**
3. Copiez la connection string : `mysql://user:pass@host/db?ssl=...`

---

## Étape 2 — Backend sur Render

1. Push ce dossier `backend/` sur GitHub

2. Render.com → **New Web Service** → connectez le repo

3. Paramètres :
   - **Root Directory** : `backend` (si le repo contient backend + frontend)
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`

4. **Variables d'environnement** à ajouter dans Render :

| Variable | Valeur |
|---|---|
| `DATABASE_URL` | Connection string MySQL |
| `NODE_ENV` | `production` |
| `FRONTEND_URL` | URL Vercel de votre frontend (ex: `https://muduguduconnect.vercel.app`) |
| `JWT_SECRET` | String aléatoire 64 caractères |
| `EMAIL_HOST` | `smtp.gmail.com` |
| `EMAIL_PORT` | `587` |
| `EMAIL_USER` | votre Gmail |
| `EMAIL_PASS` | mot de passe d'application Gmail |
| `EMAIL_FROM` | `MuduguduConnect <no-reply@muduguduconnect.rw>` |

5. Cliquez **"Create Web Service"** — l'URL sera : `https://muduguduconnect-api.onrender.com`

---

## Étape 3 — Mettre à jour le frontend

Après déploiement du backend, copiez l'URL Render dans `frontend/config.js` :
```js
const API_BASE_URL = 'https://muduguduconnect-api.onrender.com';
```

---

## ⚠️ Notes importantes

- **Plan gratuit Render** : le service "dort" après 15 min d'inactivité (~30s de délai au réveil)
- **Photos uploadées** : le filesystem Render est éphémère — intégrer Cloudinary pour les images persistantes
- **`sync({ alter: true })`** : met à jour les tables sans détruire les données (contrairement à `force: true`)
