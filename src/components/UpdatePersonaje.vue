<template>
    <div class="container">
        <h1>Modificar Personaje</h1>
        <hr style="color:blue">
        <div v-if="series && personajes" class="container">
            <form @submit.prevent="updatePersonaje" class="text-start">                
                <label>Serie</label>
                <select class="form-select" v-model="serie">
                    <option v-for="serie in series" :key="serie" :value="serie.idSerie">{{serie.nombre}}</option>                    
                </select>
                <label>Personajes</label>
                <select class="form-select" v-model="personaje">
                    <option v-for="personaje in personajes" :key="personaje" :value="personaje.idPersonaje">{{personaje.nombre}}</option>                    
                </select>
                <button type="submit" class="btn btn-success my-3">Modificar Personaje</button>
            </form>
        </div>
        
        <div v-else>
            <img src="./../assets/loading.gif"/>
        </div>
    </div>
</template>

<script>
import ServiciosSerie from '@/services/ServiciosSerie'
import Swal from 'sweetalert2'
const service = new ServiciosSerie()
    export default{
        name:"UpdatePersonaje",
        data(){
            return{
                personajes: null,
                series: null,
                serie: null,
                personaje: null
            }
        },
        mounted(){
            this.getPersonajes()
            this.getSeries()
        },
        methods:{
            getPersonajes(){
                service.getPersonajes().then(response => {
                    this.personajes = response
                })
            },
            getSeries(){
                service.getSeries().then(response => {
                    this.series = response
                })
            },
            updatePersonaje(){
                service.updatePersonajes(this.personaje, this.serie).then(response => {
                    console.log(response)
                    Swal.fire({
                        title: "Personaje modificado correctamente!",
                        icon: "success"
                    });
                    this.$router.push(`/personajes/${this.serie}`)
                })
            }

        }
    }
</script>