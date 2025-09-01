import express from 'express';
import dotenv from 'dotenv';
import itemRoutes from './routes/items.js'

const app = express();

dotenv.config();

app.use(express.json());

const PORT = process.env.PORT || 500;

app.use('/v1', itemRoutes);

app.listen(PORT , ()=>{
    console.log("server is listening on " ,{PORT})
})