import express from "express"
import mysql from "mysql2/promise"
import "dotenv/config"
import cors from "cors"

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())


const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    port: process.env.DB_PORT
})

app.get("/", (req, res) =>{
    res.send("Müködik a backend")
})

app.delete("/torles", async (req, res)=>{
    const {id} = req.body
    

    if (!id) {
        res.status(400).json("Hiánzo id")
    }else{
        try{
            const sql = "DELETE FROM bolygok WHERE bolygo_id = ?"
            const [rows] = await pool.query(sql, [id])
            if (rows.affectedRows ===0) {
                return res.status(404).json("Nincs ilyen id")
            }
            res.status(200).json(rows)
        }catch(err){
            res.status(500).json(err)
        }
    }
    
})

app.post("/ujbolygo", async (req, res) =>{
    const {neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url} = req.body
    const sql = "INSERT INTO bolygok(neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)"
    const [rows] = await pool.query(sql, [neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url])

    if (!neve) {
        res.status(400).json("Név megadása kötelezö")
    }else{
        try{
            res.status(201).json(rows)
        }catch(err){
            res.status(500).json(err)
        }
    }
})

app.get("/tipus", async (req, res) =>{
    const sql = `SELECT bolygo_id, neve, egyenlitori_sugar,tipus_id, AVG(nap_tavolsag) AS "napTavolsag", holdak_szama, fold_tavolsag, leiras, url FROM bolygok GROUP BY bolygo_id;`
    const [rows] = await pool.query(sql)

    try {
        res.status(200).json(rows)
    } catch (error) {
        res.status(500).json({hiba: error})
    }
})

app.get("/tipus")



app.listen(PORT, () =>{
    console.log(`Fut a server http://localhost:${PORT}`)
})