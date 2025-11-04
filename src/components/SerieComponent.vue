<template>
    <div class="container">
        <hr style="color:blue">
        <div v-if="serie" class="card" style="width: 18rem;">
            <img :src="this.serie.imagen" class="card-img-top" />
            <div class="card-body">
                <h5 class="card-title">{{serie.nombre}}</h5>
                <p class="card-text">IMDB: {{serie.puntuacion}}</p>
                <router-link :to="`/personajes/${serie.idSerie}`" class="btn btn-primary">Personajes</router-link>
            </div>
        </div>
        <div v-else>
            <img src="./../assets/loading.gif"/>
        </div>
    </div>
</template>

<script>
import ServiciosSerie from '@/services/ServiciosSerie'
const service = new ServiciosSerie()
    export default{
        name: "SerieComponent",
        data(){
            return{
                serie:null
            }
        }, 
        mounted(){
            this.getSerie()
        },
        watch:{
            "route.params.id"(oldVal, newVal){
                if(oldVal != newVal){
                    this.getSerie()
                }
            }        
        },
        methods: {
            getSerie(){
                service.getSerie(this.$route.params.id).then(response => {
                    this.serie = response
                })
            }
        }   
    }
</script>