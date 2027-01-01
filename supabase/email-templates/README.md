# Les e-mails du site

Supabase envoie deux e-mails. Ses modèles sont en anglais : ceux-ci les remplacent. La langue est celle choisie à l'inscription, le français sinon.

Dans Supabase, *Authentication > Emails > Templates*, copier l'objet (*Subject*) et le fichier (*Body*, côté *Source*) :

| Modèle dans Supabase | Objet | Fichier |
| --- | --- | --- |
| *Confirm sign up* | `{{ if eq .Data.lang "en" }}Confirm your account{{ else }}Confirmez votre compte{{ end }}` | `confirm.html` |
| *Reset password* | `{{ if eq .Data.lang "en" }}Choose a new password{{ else }}Choisissez un nouveau mot de passe{{ end }}` | `password.html` |

Le nom de la personne n'y est pas, exprès : sinon, n'importe qui pourrait écrire un message de son choix à un inconnu en créant un compte avec son adresse.
