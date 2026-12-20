MUSCLE TRACKER — V12 STABILISATION

Corrections :
- Appel updateTimer() inexistant retiré.
- Service worker v12 : images référencées depuis la racine, installation tolérante aux fichiers absents.
- Séries identifiées par séance ; annulation isolée à la séance courante.
- Logs agrégés séparés des séries individuelles pour les statistiques de volume.
- Suggestions de charge basées sur la dernière séance de l’exercice.
- Chronomètre fondé sur une échéance réelle, plus fiable après suspension iOS.
- Sortie du mode focus au démarrage et à la fin ; fin de séance protégée contre les doubles clics.
- Validation de plusieurs saisies (rameur, mensurations, poids, profil).
- Export JSON plus fiable et restauration JSON avec confirmation.
- Echappement HTML de noms personnalisés dans l’historique et l’éditeur.

Limites :
- Prototype web/PWA, sans Apple Santé / HealthKit ni synchronisation cloud.
- Contrôles syntaxiques et statiques uniquement ; test tactile réel à effectuer sur iPhone.
- Exporter les données avant mise à jour. La restauration V12 accepte les exports JSON compatibles.
