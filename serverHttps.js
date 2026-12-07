import express from "express"
import https from "https"
import fs from "fs"
import path from "path"

const app = express()
const port = process.env.PORT || 443

const httpsOptions = {
  key: fs.readFileSync(process.env.HTTPS_KEY || path.join(process.cwd(), "cert/key.pem")),
  cert: fs.readFileSync(process.env.HTTPS_CERT || path.join(process.cwd(), "cert/cert.pem"))
}

const server = https.createServer(httpsOptions, app)

app.use(express.static(path.join(process.cwd(), "public")))

app.get("/", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public/src/index.html"))
})

server.listen(port, () => {
  console.log(`Listening securely on port ${port}`)
})



