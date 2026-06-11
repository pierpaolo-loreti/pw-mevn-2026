<script setup>
import NotesManager from "../components/NotesManager.vue";
</script>

<template>
  <main class="page">
    <section class="hero notes-hero">
      <p class="eyebrow">Backend CRUD</p>
      <h1>Note JSON</h1>
      <p class="subtitle">
        Questa pagina legge e modifica le note esposte dal backend Node su
        <code>/api/notes</code>.
      </p>

      <NotesManager />
    </section>
  </main>
</template>
