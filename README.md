# Kalvi — Quiz Diagnostic Agentique

Quiz funnel de génération de leads pour Kalvi AI. Une seule application (HTML/CSS/JS, page unique) qui sert **3 angles de campagne** via un paramètre d'URL, écrit les leads dans Airtable via une fonction serverless Vercel, et propose un RDV via Calendly.

## Les 3 angles (split-test)

Même quiz, même page de résultat, seul l'habillage (hero + visuel + cadrage de quelques questions) change selon `?v=` :

| Angle | URL | Positionnement |
|-------|-----|----------------|
| Employés IA *(défaut)* | `/` | Sortir de l'opérationnel grâce à une équipe d'employés IA |
| AI Act | `/?v=aiact` | Conformité / exposition réglementaire → « reprends le contrôle » |
| AGI | `/?v=agi` | Urgence / anticipation (rapport « AI 2027 ») |

Le tag de variante (`employes` / `aiact` / `agi`) est enregistré dans Airtable pour mesurer quelle copy convertit.

## Structure

```
index.html        → toute l'app (design dans <style>, logique dans <script>, 100% séparés)
api/lead.js       → fonction serverless Vercel : POST { action, fields } → Airtable (table Leads)
```

- **Conception (CSS) et logique (JS/serverless) sont totalement séparées** : modifier le design ne casse jamais le quiz / Airtable / Calendly.
- Quiz = 12 questions tap-tap, 1 teaser + 2 checkpoints, opt-in en fin de parcours (nom / email / téléphone avec indicatif / société + consentement RGPD), puis page résultat (verdict + radar, coût/exposition, plan 3 étapes, schéma manuel vs IA, 3 employés IA, CTA audit).

## Variables d'environnement (Vercel)

À définir dans les **Environment Variables** du projet Vercel — **jamais dans le code** :

| Variable | Description |
|----------|-------------|
| `AIRTABLE_PAT` | Personal Access Token Airtable (scope sur la base CRM) |
| `AIRTABLE_BASE` | ID de la base Airtable (`app...`) |

La table cible est `Leads`. La fonction crée un enregistrement avec : Nom, Email, Téléphone, Statut, Canal d'acquisition, Campagne, et un dump complet des réponses.

## Déploiement

Hébergé en statique + fonction serverless sur **Vercel**.

```bash
vercel deploy --prod
```

Le quiz est servi à la racine, la fonction sur `/api/lead`.

## Mode aperçu

`?preview=result` pré-remplit un profil type et affiche directement la page résultat (utile pour relire le rendu sans dérouler le quiz). Ex. `/?v=aiact&preview=result`. **À ne pas utiliser dans les liens d'ads.**

## Intégrations à brancher (plus tard)

- Pixel Meta / CAPI (événement LeadQualifié)
- Analytics de drop-off (PostHog)
- Webhook Slack sur nouveau lead

---
Kalvi AI — usage interne.
