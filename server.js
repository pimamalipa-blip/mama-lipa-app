const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req,res)=> res.send('Mama Lipa serveur OK'));
app.get('/health', (req,res)=> res.json({ok:true}));

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log('Serveur sur '+PORT));
