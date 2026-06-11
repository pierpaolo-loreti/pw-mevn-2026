<template>
  <div class="app-shell">
    <header class="topbar">
      <RouterLink class="brand" to="/">Hello Vue</RouterLink>

      <nav class="nav" aria-label="Navigazione principale">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/note">Note</RouterLink>
        <RouterLink to="/reattivita">Reattivita</RouterLink>
        <RouterLink to="/stack">Stack</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>
