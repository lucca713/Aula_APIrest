import express, { response } from "express";

const app = express();

const PORT = 3333;

app.use(express.json());

//myddlware Global
app.use(myMiddleware);


app.listen(PORT, () => console.log("server rodando"));
