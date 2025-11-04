import Global from "@/Global";
import axios from "axios";
export default class ServiciosSerie {
    
    
    getSeries(){
        return new Promise(function(resolve){
                let urlSeries = Global.urlSeries;
                fetch(urlSeries)
                .then(response => response.json())
                .then(data => {
                    resolve(data)
                })
            
        }) 
    }

    getPersonajes(){
        return new Promise(function(resolve){
                let urlPersonajes = Global.urlPersonajes;
                fetch(urlPersonajes)
                .then(response => response.json())
                .then(data => {
                    resolve(data)
                })
            
        }) 
    }

    getSerie(id){
        return new Promise(function(resolve){            
            let request = `/${id}`
            let urlSeries = Global.urlSeries;
            fetch(urlSeries+request)
            .then(response => response.json())
            .then(data => {
                resolve(data)
            })
        })
    }

    getPersonajesSerie(idSerie){
        return new Promise(function(resolve){
            let request = `/personajesserie/${idSerie}`;
            let urlSeries = Global.urlSeries;
            fetch(urlSeries+request)
            .then(response => response.json())
            .then(data => {
                resolve(data)
            })
        })
    }

    crearPersonaje(personaje){
        return new Promise(function(resolve){
            let urlPersonajes = Global.urlPersonajes
            axios.post(urlPersonajes, personaje).then(response => {
                resolve(response)
            })
        })
    }

    updatePersonajes(idPersonaje, idSerie) {
        return new Promise(function(resolve){
            let request = `/${idPersonaje}/${idSerie}`;
            let urlPersonajes = Global.urlPersonajes;
            axios.put(urlPersonajes+request).then(response => {
                resolve(response)
            })
        })
    }

    deletePersonaje(id) {
        return new Promise(function(resolve){
            let request = `/${id}`
            let urlPersonajes = Global.urlPersonajes;
            axios.delete(urlPersonajes+request).then(response => {
                resolve(response)
            })
        })
    }

}
