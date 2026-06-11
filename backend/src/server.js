import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataFile = join(__dirname, "data", "notes.json");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);

async function readNotes() {
  const content = await readFile(dataFile, "utf8");
  return JSON.parse(content);
}

async function writeNotes(notes) {
  await writeFile(dataFile, `${JSON.stringify(notes, null, 2)}\n`);
}

async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  });
  response.end(JSON.stringify(data));
}

function sendNoContent(response) {
  response.writeHead(204, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  response.end();
}

function parseNotePayload(payload) {
  const title = String(payload.title || "").trim();
  const content = String(payload.content || "").trim();

  if (!title || !content) {
    return null;
  }

  return { title, content };
}

async function handleNotes(request, response, id) {
  if (request.method === "GET" && !id) {
    const notes = await readNotes();
    sendJson(response, 200, notes);
    return;
  }

  if (request.method === "POST" && !id) {
    const payload = parseNotePayload(await readJsonBody(request));

    if (!payload) {
      sendJson(response, 400, { message: "Titolo e contenuto sono obbligatori." });
      return;
    }

    const notes = await readNotes();
    const now = new Date().toISOString();
    const note = {
      id: randomUUID(),
      ...payload,
      createdAt: now,
      updatedAt: now,
    };

    notes.unshift(note);
    await writeNotes(notes);
    sendJson(response, 201, note);
    return;
  }

  if (request.method === "PUT" && id) {
    const payload = parseNotePayload(await readJsonBody(request));

    if (!payload) {
      sendJson(response, 400, { message: "Titolo e contenuto sono obbligatori." });
      return;
    }

    const notes = await readNotes();
    const index = notes.findIndex((note) => note.id === id);

    if (index === -1) {
      sendJson(response, 404, { message: "Nota non trovata." });
      return;
    }

    notes[index] = {
      ...notes[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    await writeNotes(notes);
    sendJson(response, 200, notes[index]);
    return;
  }

  if (request.method === "DELETE" && id) {
    const notes = await readNotes();
    const nextNotes = notes.filter((note) => note.id !== id);

    if (nextNotes.length === notes.length) {
      sendJson(response, 404, { message: "Nota non trovata." });
      return;
    }

    await writeNotes(nextNotes);
    sendNoContent(response);
    return;
  }

  sendJson(response, 405, { message: "Metodo non supportato." });
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);
    const match = url.pathname.match(/^\/api\/notes(?:\/([^/]+))?$/);

    if (request.method === "OPTIONS") {
      sendNoContent(response);
      return;
    }

    if (url.pathname === "/api/health") {
      sendJson(response, 200, { status: "ok" });
      return;
    }

    if (match) {
      await handleNotes(request, response, match[1]);
      return;
    }

    sendJson(response, 404, { message: "Endpoint non trovato." });
  } catch (error) {
    sendJson(response, 500, {
      message: "Errore interno del server.",
      detail: error.message,
    });
  }
});

server.listen(port, host, () => {
  console.log(`Backend note in ascolto su http://${host}:${port}`);
});
