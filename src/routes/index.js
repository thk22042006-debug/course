const newsRouter = require("./new");
const meRouter = require('./me')
const siteRouter = require("./site");
const itemsRouter = require("./Item");

function route(app) {
  app.use("/new", newsRouter);
  app.use("/me", meRouter);
  app.use("/items", itemsRouter);

  app.use("/", siteRouter);
}

module.exports = route;
