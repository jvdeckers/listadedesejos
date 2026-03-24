
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
const app = express();

app.use('/wishlist', createProxyMiddleware({target:'http://localhost:3002',changeOrigin:true}));
app.use('/convite', createProxyMiddleware({target:'http://localhost:3003',changeOrigin:true}));

app.listen(3000,()=>console.log("gateway ok"));
