<script setup>
const stack = [
  "Vue.js per l'interfaccia",
  "Vue Router per le pagine",
  "Vite per sviluppo e build",
];
</script>

<template>
  <main class="page">
    <section class="hero">
      <p class="eyebrow">Architettura frontend</p>
      <h1>Stack della demo</h1>
      <p class="subtitle">
        Una base piccola ma ordinata: routing lato client, componenti Vue e build
        veloce con Vite.
      </p>

      <ul class="stack-list">
        <li v-for="item in stack" :key="item">{{ item }}</li>
      </ul>
    </section>
  </main>
</template>
