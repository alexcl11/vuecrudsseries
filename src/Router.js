import { createRouter, createWebHistory } from 'vue-router'
import HomeComponent from './components/HomeComponent'
import SerieComponent from './components/SerieComponent'
import PersonajesComponent from './components/PersonajesComponent'
import CreatePersonaje from './components/CreatePersonaje'
import UpdatePersonaje from './components/UpdatePersonaje'

const myRoutes = [
    {path:"/", component: HomeComponent},
    {path:"/serie/:id", component: SerieComponent},
    {path:"/personajes/:id", component: PersonajesComponent},
    {path:"/create", component: CreatePersonaje},
    {path:"/update", component: UpdatePersonaje},
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router