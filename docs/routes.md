# Public routes

Baseline recorded against `http://localhost:3000`.

- `/` 200
- `/en` 200
- `/services` 200
- `/services/birth-certificate` 200
- `/services/death-certificate` 200
- `/services/marriage-registration` 200
- `/services/local-certificates` 200
- `/services/schemes` 200
- `/notices` 200
- `/notices/archive` 200
- `/works` 200
- `/documents` 200
- `/documents?category=form` 200
- `/contact` 200
- `/search?q=birth` 200
- `/village` 200
- `/village/story` 200
- `/tourism` 200
- `/this-page-does-not-exist` 404

Dynamic detail routes exist for notices, works, documents, and services. A missing slug should return 404.
