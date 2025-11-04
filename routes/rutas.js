import {Router} from "express"
import {borrarContacto, buscarContactoPorID, buscarContactoPorNombre, editarContacto, mostrarContactos, nuevoContacto} from "../bd/contactosBD.js"

const router = Router()

var artistas = ["Van Gog", "Bethoven", "Mozart", "DaVinci"];

router.get("/", (req, res)=>{
    res.render("home", {artistas})
})

router.get("/info/:c/:texto", (req, res)=>{
    var c = req.params.c;
    var texto = req.params.texto;
    console.log(c);
    res.render("info", {c, texto})
})

router.get("/contacto", (req, res)=>{
    res.render("contacto");
})

router.post("/contacto", async (req, res)=>{
    var nombre = req.body.nombre,
        edad = req.body.edad
    
    console.log("Nombre: " + nombre + " Edad: " + edad)

    const respuestaMongo = await nuevoContacto(req.body)
    console.log(respuestaMongo)
    
    res.render("recivirDatos", {nombre, edad});
})

router.get("/mostrarContactos", async (req, res)=>{
    const contactosBD = await mostrarContactos()

    res.render("mostrarContactos", {contactosBD})
})


router.get("/editarContacto/:id", async (req, res) =>{
    const id = req.params.id
    const contactoBD = await buscarContactoPorID(id)

    res.render("editarContacto", {contactoBD})
})

router.post("/editarContacto", async (req, res) =>{
    const respuestaMongo = await editarContacto(req.body)

    res.redirect("/mostrarContactos")
})

router.post("/buscarContacto", async (req, res)=>{
    const contactosBD = await buscarContactoPorNombre(req.body.buscar)

    console.log(contactosBD)

    res.render("mostrarContactos", {contactosBD})
})

router.get("/borrarContacto/:id", async (req, res)=>{
    const id = req.params.id
    const respuestaMongo = await borrarContacto(id)

    res.redirect("/mostrarContactos")
})

export default router