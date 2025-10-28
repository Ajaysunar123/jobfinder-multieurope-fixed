const express = require('express')
const fetch = require('node-fetch')
const path = require('path')
require('dotenv').config()
const app = express()
app.use(express.json())
app.get('/api/jobs', (req,res)=>{
  const {query='unskilled', country='Germany'}=req.query
  res.json({jobs:[
    {title:'Hotel Housekeeper', company_name:'Demo Hotel', location:country+' — City', description:'Part time housekeeping', company_website:'', apply_url:''},
    {title:'Kitchen Porter', company_name:'Demo Restaurant', location:country+' — City', description:'Dishwashing & prep', company_website:'', apply_url:''}
  ]})
})
app.post('/api/ai', async (req,res)=>{res.json({reply:'Demo AI: replace with real OPENAI_API_KEY for live responses'})})
app.use(express.static(path.join(__dirname,'..','dist')))
const port = process.env.PORT||3000
app.listen(port, ()=>console.log('Server listening on',port))
