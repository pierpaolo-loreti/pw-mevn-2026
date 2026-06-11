import { createRouter, createWebHistory } from "vue-router";
import HomeView from "./views/HomeView.vue";
import NotesView from "./views/NotesView.vue";
import ReactiveView from "./views/ReactiveView.vue";
import StackView from "./views/StackView.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/reattivita",
      name: "reactive",
      component: ReactiveView,
    },
    {
      path: "/note",
      name: "notes",
      component: NotesView,
    },
    {
      path: "/stack",
      name: "stack",
      component: StackView,
    },
  ],
});
