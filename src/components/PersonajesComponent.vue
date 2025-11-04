<template>
    <div class="container">
        <h1>Personajes de {{this.$route.params.id}}</h1>
        <hr style="color:blue">
        <router-link class="btn btn-danger" :to="`/serie/${this.$route.params.id}`">Volver a serie</router-link>
        <table v-if="personajes" class="table">
            <thead>
                <tr>
                    <th>Personaje</th>
                    <th>Imagen</th>
                </tr>
            </thead>
            <tbody v-for="personaje in personajes" :key="personaje">
                <tr>
                    <td>{{personaje.nombre}}</td>
                    <td><img :src="personaje.imagen" style="width:150px"/></td>
                    <td><button @click="deletePersonaje(personaje.idPersonaje)" class="btn btn-danger">Borrar</button></td>
                </tr>
            </tbody>
        </table>
        <div v-else class="container">
            <img src="./../assets/loading.gif"/>
        </div>
    </div>
</template>

<script>
import ServiciosSerie from '@/services/ServiciosSerie'
import Swal from 'sweetalert2'
const service = new ServiciosSerie()
    export default{
        name: "PersonajesComponent",
        data(){
            return{
                personajes: null
            }
        },
        watch:{
            "$route.params.id"(oldVal, newVal){
                if (oldVal!=newVal) {
                    this.getPersonajes()
                }
            }
        },
        mounted(){
            this.getPersonajes()
        }, 
        methods:{
            getPersonajes(){
                service.getPersonajesSerie(this.$route.params.id).then(response=>{
                    this.personajes = response
                })
            },
            deletePersonaje(id){
                service.deletePersonaje(id).then(response => {
                    console.log(response)
                    Swal.fire({
                        title: "Estás seguro",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#3085d6",
                        cancelButtonColor: "#d33",
                        confirmButtonText: "Sí, eliminar!",
                        cancelButtonText: "Cancelar",
                    }).then((result) => {
                        if (result.isConfirmed) {
                            Swal.fire({
                            title: "Eliminado!",
                            icon: "success"
                            });
                        }
                    });
                    this.getPersonajes()
                })
            }
        }
    }
</script>