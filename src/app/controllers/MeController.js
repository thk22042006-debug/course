const Item = require("../models/Item");
const { mutipleMongooseToObject } = require("../../ulti/mongoose");

class MeController {


  // [GET] /me/stored/items

  storedItems(req, res, next) {
    const itemQuery = Item.find({});
    //if(req.query.hasOwnProperty('_sort')){
    // itemQuery= itemQuery.sort({
    ///[req.query.column]:req.query.type
    //})
    // }
    // Hiển thị số lượng items đã xóa
    Promise.all([Item.find({}), Item.countDocumentsDeleted()])
      .then(([items, countDeleted]) => {
        res.render("me/stored-items", {
          deletedcount: countDeleted,
          items: mutipleMongooseToObject(items),
        });
      })
      .catch(next);
  }

  // [GET] /me/trash/items
  trashItems(req, res, next) {
    Item.findDeleted({})
      .then((items) => {
        res.render("me/trash-items", {
          items: mutipleMongooseToObject(items),
        });
      })
      .catch(next);
  }
  
}

module.exports = new MeController();
