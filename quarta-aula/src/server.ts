import express from "express"
import helmet from "helmet"
import path from "path"

//variavel para receber servidor

//instancia do express
const server =  express()


server.use(helmet())  //protege o backend http
server.use(express.json()) //habilita o servidor de json
server.use(express.urlencoded({extended:true})) //suporte a formularios

//acesso a formularios estaticos
server.use(express.static(path.join(__dirname,"../public")))    

//rotas  rota raiz ("/")
server.get("/", (req, res) => {
    let nome = "john"
    let idade = 25
    res.json({nome, idade})
    
      
})

//iniciar sevidor
server.listen(3000, () => {
    console.log("Servidor rodando na porta http://localhost:3000/")
})
