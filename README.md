# Mira d'Or — site web

Site statique (HTML/CSS/JS), sans build. Hébergé sur Cloudflare Pages.

## Modifier le site
- Tarifs, e-mail, WhatsApp : `assets/js/config.js`
- Logo : `assets/logo.svg` · Photos : `assets/img/`
- Textes FR : `index.html` · Textes EN : objet `EN` dans `assets/js/app.js`

## Déploiement automatique (Cloudflare Pages + GitHub)
1. Cloudflare > Workers & Pages > Create > Pages > **Connect to Git** > choisir ce dépôt
2. Framework preset : **None** · Build command : *(vide)* · Build output directory : **/**
3. Chaque `git push` sur `main` republie le site en ~1 minute.
