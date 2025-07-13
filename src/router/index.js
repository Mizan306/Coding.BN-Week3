import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import PersonalHome from '@/views/PersonalHome.vue';
import PersonalAbout from '@/views/PersonalAbout.vue';
import PersonalProjects from '../views/PersonalProjects.vue';
import PersonalSkills from '../views/PersonalSkills.vue';
import PersonalContactMe from '../views/PersonalContactMe.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'PersonalHome',
      component: PersonalHome,
    },

    {
      path: '/about',
      name: 'PersonalAbout',
      component: () => import('../views/PersonalAbout.vue'),
    },

    {
      path: '/projects',
      name: 'PersonalProjects',
      component: () => import('../views/PersonalProjects.vue'),
    },

        {
      path: '/skills',
      name: 'PersonalSkills',
      component: () => import('../views/PersonalSkills.vue'),
    },

        {
      path: '/contact',
      name: 'PersonalContacts',
      component: () => import('../views/PersonalContactMe.vue'),
    },
  ],
});

export default router;
