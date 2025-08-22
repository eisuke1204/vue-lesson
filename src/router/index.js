import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TaskDetailView from '@/views/TaskDetailView.vue'
import CreateTaskView from '@/views/CreateTaskView.vue'
import TaskListView from '@/views/TaskListView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: HomeView,
    },
    {
      path: '/task-detail',
      component: TaskDetailView,
    },
    {
      path: '/create-task',
      component: CreateTaskView,
    },
    {
      path: '/task-list',
      component: TaskListView,
    },
  ],
})
export default router
