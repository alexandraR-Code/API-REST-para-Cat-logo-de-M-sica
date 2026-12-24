import express, {type Request, type Response} from 'express';
import albumesRouter from "./routes/albumes.js";
import cancionesRouter from "./routes/canciones.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use(albumesRouter);
app.use(cancionesRouter);


app.listen(port, () => {
  console.log("servidor levantado en el puerto http://localhost:" + port);
});