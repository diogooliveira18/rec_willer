import express, { json } from 'express';
import { prisma } from "./lib/prisma.ts";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(json())

app.post('/equipes', async (req, res) => {
    const { nome, especialidade } = req.body;
    try {
        const novaEquipe = await prisma.equipe.create({
            data: {
                nome,
                especialidade
            }
        });
        res.status(200).json("Equipe criada", novaEquipe)
    } catch (error) {
        res.status(401).json({ error: "Não foi possível criar a equipe" })
    }
})

app.post('/desenvolvedores', async (req, res) => {
    const { nome, nivel, equipeId } = req.body;
    try {
        const novoDev = await prisma.desenvolvedor.create({
            data: {
                nome,
                nivel,
                equipeId
            }
        });
        res.status(200).json("Dev criado com sucesso")
    } catch (erro) {
        res.status(400).json({ error: "Não foi possível criar o Dev" })
    }
})




app.get('/equipes', async (req, res) => {
    try {
        const equipe = await prisma.equipe.findMany();
        res.status(200).json(equipe);
    } catch (error) {
        res.status(400).json({ error: "Não foi achado a Equipe" });
    }
})

app.get('/equipes/:id/desenvolvedores', async (req, res) => {
    const { id } = req.params;
    try {
        const equipe = await prisma.equipe.findUnique({
            where: { id: Number(id) },

            include: {
                desenvolvedores: true,
            },
        });

        if (!equipe) {
            return res.status(404).json({ error: "Equipe não encontrada" });
        }
        res.status(200).json(equipe);
    } catch (error) {
        res.status(400).json({ error: "Não foi possível achar o desenvolvedor" });
    }
});

app.put('/desenvolvedores/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, nivel, equipeId } = req.body;
    try {
        const updateDev = await prisma.desenvolvedor.update({
            where: { id: Number(id) },

            data: {
                nome,
                nivel,
                equipeId
            }
        });
        res.status(201).json("Usuário modificado", updateDev)
    } catch (error) {
        res.status(400).json({error: "Não foi possível modificar o Dev"})
    }
})

app.put('/equipes/:id', async (req, res) => {
    const {id} = req.params;
    const {nome, especialidade} = req.body;
    try {
        const updateTeam = await prisma.equipe.update({
            where: {id: Number(id)},

            data: {
                nome,
                especialidade
            }
        });
        res.status(201).json("Equipe Modificada", updateTeam)
    } catch (error) {
        res.status(400).json({error: "Não foi possível modificar a equipe"})
    }
})

app.delete('/desenvolvedores/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const deleteUser = await prisma.desenvolvedor.delete({
            where: { id: Number(id) }
        });
        res.status(200).json("desenvolvedor excluido", deleteUser)
    } catch (error) {
        res.status(400).json({ error: "Não foi possível excluir" })
    }
}
)


app.delete('/equipes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const deleteUser = await prisma.equipe.delete({
            where: { id: Number(id) }
        });
        res.status(200).json("equipe excluida", deleteUser)
    } catch (error) {
        res.status(400).json({ error: "Não foi possível excluir a equipe" })
    }
}
)







app.listen(PORT, () => {
    console.log("Server rodando na porta 3000")
})  
