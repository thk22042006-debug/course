const Item = require('../models/Item')
const { mutipleMongooseToObject }= require('../../ulti/mongoose');


class SiteController {
  async index(req, res, next) {
    Item.find({})
      .then(items =>{
        //items = items.map(item => item.toObject()): nhx chỉ đc 1 khóa
        //lỗi khi dùng handlebars vì nó không hiểu được định dạng của mongoose
        //cần function để chuyển đổi định dạng 
        //cần viết 1 file chuyển đổi định dạng mongoose sang object
        res.render("home", {
          items: mutipleMongooseToObject(items)
        });
      })
      .catch(next)
  }
  

  search(req, res) {
    res.send("home detail page");
  }
}

module.exports = new SiteController();
