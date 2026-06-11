# Backend

API JSON per gestire note.

## Avvio

```bash
npm start
```

Server predefinito: `http://localhost:3000`

## Endpoint

- `GET /api/notes` - lista note
- `POST /api/notes` - crea nota con `{ "title": "...", "content": "..." }`
- `PUT /api/notes/:id` - modifica nota
- `DELETE /api/notes/:id` - elimina nota

