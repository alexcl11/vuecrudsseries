<template>
    <div class="container">
        <h1>Crear Personaje</h1>
        <hr style="color:blue">
        <div v-if="series" class="container">
            <form @submit.prevent="createPersonaje" class="text-start">
                <label>Nombre</label>
                <input class="form-control" type="text" v-model="personaje.nombre"/>
                
                <label>Imagen</label>
                <input class="form-control" type="text" v-model="personaje.imagen"/>

                <label>Serie</label>
                <select class="form-select" v-model="personaje.serie">
                    <option v-for="serie in series" :key="serie" :value="serie.idSerie">{{serie.nombre}}</option>                    
                </select>
                <button type="submit" class="btn btn-success my-3">Crear Personaje</button>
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
        name: "CreatePersonaje" ,
        data(){
            return{
                series: null, 
                personaje: {}
            }
        },
        mounted(){  
            this.getSerie()
        }, 
        methods:{
            getSerie(){
                service.getSeries().then(response => {
                this.series = response
            })
            },
            createPersonaje(){
                let personaje = {
                    idPersonaje: 1,
                    nombre: this.personaje.nombre,
                    imagen: this.personaje.imagen,
                    idSerie: parseInt(this.personaje.serie)
                }
                service.crearPersonaje(personaje).then(response => {
                    console.log(response)
                    Swal.fire({
                        title: "Personaje creado correctamente!",
                        icon: "success"
                    });
                    this.$router.push(`/personajes/${personaje.idSerie}`)
                })
            }
        }

    }
</script>