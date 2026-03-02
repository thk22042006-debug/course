module.exports = function SortMiddleware(req, res, next) {
  res.locals._sort = {
    enabled: false,
    type: "default",
  };

  if (req.query && req.query._sort) {
    // res.locals._sort.enabled = true;
    // res.locals._sort.type = req.query.type 
    // res.locals._sort.column = req.query.column
    // hợp nhất 2 
    Object.assign(res.locals._sort, {
      enabled: true,
      type: req.query.type,
      column: req.query.column
    }); 
  }

  next();
};
