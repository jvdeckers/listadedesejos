
import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
app.use(express.json());

let data = {};

app.post('/wishlist/items', (req,res)=>{
  const {participantId, description} = req.body;
  if(!data[participantId]) data[participantId]=[];
  data[participantId].push({id:Date.now(), description});
  res.json({ok:true});
});

app.get('/wishlist/items/:participantId',(req,res)=>{
  res.json(data[req.params.participantId]||[]);
});

app.delete('/wishlist/items/:participantId/:itemId',(req,res)=>{
  data[req.params.participantId] =
    (data[req.params.participantId]||[]).filter(i=>i.id!=req.params.itemId);
  res.json({ok:true});
});

app.listen(3002,()=>console.log("wishlist ok"));
