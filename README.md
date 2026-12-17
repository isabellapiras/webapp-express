# Ex Libris – Backend

API REST per **Ex Libris**, un catalogo online di libri ispirato a siti come Feltrinelli.
Progetto finale del bootcamp Full Stack Developer di Boolean.

Il frontend React è nella repository `webapp-react`.

## Cosa fa

- i **visitatori** possono leggere il catalogo e la scheda di ogni libro
- la **proprietaria**, dopo il login, può aggiungere, modificare e cancellare i libri e caricare la copertina

## Tecnologie

- **Node.js** + **Express 5** (ES Modules)
- **MySQL** + **Prisma 7** (ORM, con adapter MariaDB)
- **multer** per l'upload delle copertine
- **Auth0** (`express-oauth2-jwt-bearer`) per proteggere le rotte
- **cors**, **dotenv**, **Faker** (solo nel seed)

## Struttura

```
app.js            → avvio del server, middleware globali e router
routers/          → rotte dei libri e delle categorie
controllers/      → logica di ogni rotta (pattern MVC)
middlewares/      → 404, gestione errori, upload, autenticazione
lib/              → client Prisma e funzioni di utilità (sendError, isStringValid, createSlug)
prisma/           → schema, migrazioni e seed
public/uploads/   → copertine caricate
```

## Database

Due entità con una relazione **uno a molti**: una `Category` ha molti `Book`, ogni `Book` ha una sola `Category` (`categoryId`).
ISBN e slug sono unici. Descrizione, numero di pagine e copertina sono facoltativi.
Nel database la copertina è salvata come percorso (es. `uploads/1734...-copertina.jpg`), il file sta in `public/uploads`.

## API

| Metodo | Rotta         | Descrizione                                      | Protetta |
| ------ | ------------- | ------------------------------------------------ | -------- |
| GET    | `/books`      | lista dei libri                                  | no       |
| GET    | `/books/:id`  | dettaglio di un libro, con la categoria          | no       |
| POST   | `/books`      | crea un libro (form-data, copertina facoltativa) | sì       |
| PATCH  | `/books/:id`  | modifica i campi inviati                         | sì       |
| DELETE | `/books/:id`  | cancella il libro e il file della copertina      | sì       |
| GET    | `/categories` | lista delle categorie                            | no       |

Le rotte protette richiedono l'header `Authorization: Bearer <token>` di Auth0.

Risposte di errore: `400` dati non validi, `401` non autorizzato, `404` risorsa non trovata, `500` errore del server (messaggio generico).

## Come avviarlo

1. installa le dipendenze: `pnpm install`
2. crea un file `.env` (vedi sotto)
3. crea le tabelle: `pnpm prisma migrate dev`
4. genera il client: `pnpm prisma generate`
5. popola il database: `pnpm prisma db seed`
6. avvia il server: `pnpm watch` → `http://localhost:3000`

## Variabili d'ambiente

```
DATABASE_URL=mysql://utente:password@localhost:3306/nome_database
AUTH_DOMAIN=il-tuo-tenant.auth0.com
AUTH_AUDIENCE=https://identifier-della-tua-api
AUTH_OWNER_ID=auth0|id-della-proprietaria
```

Il file `.env` non è su GitHub.
