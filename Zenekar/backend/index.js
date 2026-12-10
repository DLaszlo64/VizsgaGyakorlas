import express from "express"
import mysql from "mysql2/promise"
import "dotenv/config"
import cors from "cors"

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
    
})

app.get("/", (req, res) =>{
    res.send("müködik a server")
})

app.get("/zenekar", async (req, res) =>{
    const sql = "SELECT id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url from zenekarok"
    try{
        const [rows] = await pool.query(sql)
        res.status(200).json(rows)
    }catch(err){
        res.status(500).json(err)
    }
})

app.post("/ujzenekar", async (req, res) =>{
    const {id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url} = req.body
    const sql = "INSERT INTO zenekarok(id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url) VALUES(?,?,?,?,?,?,?,?,?)"
    const sqlID = "SELECT MAX(id) FROM zenekarok"
    if (!id||!nev || !stilus_id || !orszag || !varos || !aktiv_evek || !tagok || !legsikeresebb_album || !kep_url) {
        res.status(400).json("Hiányos adatok")
    }else{
        try{
            const [rows] = await pool.query(sql, [id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url])
            const [IDRows] = await pool.query(sqlID)
            res.status(201).json({message: IDRows}, rows)
        }catch(err){
            res.status(500).json(err)
        }
    }


})


app.listen(port, ()=>{
    console.log(`Server fut ezen a http://localhost:${port}`)
})