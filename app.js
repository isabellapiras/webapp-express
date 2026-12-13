import express from "express";
import booksRouter from "./routers/booksRouter.js";
import errorsHandler from "./middlewares/errorsHandler.js";
import notFound from "./middlewares/notFound.js";
import categoriesRouter from "./routers/categories.js";
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/books", booksRouter);
app.use("/categories", categoriesRouter);

app.use(notFound);
app.use(errorsHandler);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
