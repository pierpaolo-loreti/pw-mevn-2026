<script setup>
import { computed, onMounted, ref } from "vue";

const notes = ref([]);
const loading = ref(false);
const error = ref("");
const editingId = ref(null);
const form = ref({
  title: "",
  content: "",
});

const isEditing = computed(() => Boolean(editingId.value));
const submitLabel = computed(() => (isEditing.value ? "Salva modifiche" : "Aggiungi nota"));

async function requestJson(path, options = {}) {
  const response = await fetch(path, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || "Richiesta non riuscita.");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function loadNotes() {
  loading.value = true;
  error.value = "";

  try {
    notes.value = await requestJson("/api/notes");
  } catch (requestError) {
    error.value = requestError.message;
  } finally {
    loading.value = false;
  }
}

function resetForm() {
  editingId.value = null;
  form.value = {
    title: "",
    content: "",
  };
}

function editNote(note) {
  editingId.value = note.id;
  form.value = {
    title: note.title,
    content: note.content,
  };
}

async function saveNote() {
  const payload = {
    title: form.value.title,
    content: form.value.content,
  };

  error.value = "";

  try {
    if (isEditing.value) {
      const updatedNote = await requestJson(`/api/notes/${editingId.value}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      notes.value = notes.value.map((note) =>
        note.id === updatedNote.id ? updatedNote : note,
      );
    } else {
      const createdNote = await requestJson("/api/notes", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      notes.value = [createdNote, ...notes.value];
    }

    resetForm();
  } catch (requestError) {
    error.value = requestError.message;
  }
}

async function deleteNote(id) {
  error.value = "";

  try {
    await requestJson(`/api/notes/${id}`, {
      method: "DELETE",
    });

    notes.value = notes.value.filter((note) => note.id !== id);

    if (editingId.value === id) {
      resetForm();
    }
  } catch (requestError) {
    error.value = requestError.message;
  }
}

onMounted(loadNotes);
</script>

<template>
  <div class="notes-layout">
    <form class="note-form" @submit.prevent="saveNote">
      <h2>{{ isEditing ? "Modifica nota" : "Nuova nota" }}</h2>

      <label for="note-title">Titolo</label>
      <input id="note-title" v-model="form.title" type="text" required />

      <label for="note-content">Contenuto</label>
      <textarea id="note-content" v-model="form.content" rows="5" required />

      <div class="actions">
        <button type="submit">{{ submitLabel }}</button>
        <button v-if="isEditing" class="secondary-button" type="button" @click="resetForm">
          Annulla
        </button>
      </div>
    </form>

    <section class="notes-panel">
      <div class="notes-header">
        <h2>Note</h2>
        <button class="secondary-button" type="button" @click="loadNotes">Ricarica</button>
      </div>

      <p v-if="loading" class="muted">Caricamento note...</p>
      <p v-else-if="error" class="error-message">{{ error }}</p>
      <p v-else-if="notes.length === 0" class="muted">Nessuna nota presente.</p>

      <ul v-else class="notes-list">
        <li v-for="note in notes" :key="note.id" class="note-card">
          <h3>{{ note.title }}</h3>
          <p>{{ note.content }}</p>
          <div class="actions">
            <button class="secondary-button" type="button" @click="editNote(note)">
              Modifica
            </button>
            <button class="danger-button" type="button" @click="deleteNote(note.id)">
              Elimina
            </button>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
