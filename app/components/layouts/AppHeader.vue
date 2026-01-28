<template>
  <header class="app-header">
    <div class="container">
      <nav>
        <NuxtLink to="/quests" class="logo">
          <h1>Quests Backoffice</h1>
        </NuxtLink>

        <div class="nav-links">
          <NuxtLink to="/quests" class="nav-link">Quêtes</NuxtLink>
          <NuxtLink to="/players" class="nav-link">Joueurs</NuxtLink>
        </div>


      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 2rem;

  nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;
  }

  .logo {
    text-decoration: none;

    h1 {
      font-size: 1.5rem;
      color: #4f46e5;
      margin: 0;
    }
  }

  .nav-links {
    display: flex;
    gap: 1.5rem;
  }

  .nav-link {
    color: #6b7280;
    font-weight: 500;
    text-decoration: none;

    &:hover {
      color: #4f46e5;
    }

    &.router-link-active {
      color: #4f46e5;
      font-weight: 600;
    }
  }
}
</style>
