<script setup>
import { computed, ref } from "vue";

const count = ref(0);
const name = ref("Pierpaolo");
const tasks = ref(["Aprire il frontend", "Provare la reattivita"]);
const newTask = ref("");

const greeting = computed(() => `Ciao ${name.value || "mondo"}!`);
const completedLabel = computed(() => `${tasks.value.length} esempi pronti`);

function addTask() {
  const task = newTask.value.trim();

  if (!task) {
    return;
  }

  tasks.value.push(task);
  newTask.value = "";
}
</script>

<template>
  <main class="page">
    <section class="hero">
      <p class="eyebrow">Vue reattivo</p>
      <h1>Esempi live</h1>
      <p class="subtitle">
        Tre mini esempi per far vedere come Vue aggiorna la pagina quando cambia
        lo stato.
      </p>

      <div class="examples">
        <article class="example">
          <p class="example-label">ref() + eventi</p>
          <h2>Contatore: {{ count }}</h2>
          <div class="actions">
            <button type="button" @click="count--">-</button>
            <button type="button" @click="count++">+</button>
          </div>
        </article>

        <article class="example">
          <p class="example-label">v-model + computed()</p>
          <label for="name">Nome</label>
          <input id="name" v-model="name" type="text" />
          <strong>{{ greeting }}</strong>
        </article>

        <article class="example">
          <p class="example-label">array reattivo + v-for</p>
          <form class="task-form" @submit.prevent="addTask">
            <input v-model="newTask" type="text" placeholder="Nuovo esempio" />
            <button type="submit">Aggiungi</button>
          </form>
          <p class="task-count">{{ completedLabel }}</p>
          <ul class="task-list">
            <li v-for="task in tasks" :key="task">{{ task }}</li>
          </ul>
        </article>
      </div>
    </section>
  </main>
</template>
