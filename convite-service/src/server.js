
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/convite/email', async (req,res)=>{
  const {to} = req.body;
  res.json({msg:"Simulado: email enviado para "+to});
});

app.listen(3003,()=>console.log("convite ok"));
