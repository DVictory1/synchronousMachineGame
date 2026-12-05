import express from "express"
import http from "http"
import path from "path"

const app = express()
const port = 80

let server = http.createServer(app);


app.use(express.static(path.join(process.cwd(),'public')))

app.get("/",(req,res)=>{
  res.sendFile(path.join(process.cwd(),'public/src/index.html'))
})

server.listen(port, () => {
  console.log(`Listening on port ${port}`)
})



