import express from 'express';
import { prisma } from "../src/lib/prisma";

const app = express();
const PORT = 3000;

app.use(express.json());

app.


app.listen(PORT, () => {
    console.log("Server rodando na porta 3000")
})  