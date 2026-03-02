const Item = require("../models/Item");
const { mongooseToObject } = require("../../ulti/mongoose");

class ItemController {
  // [GET] /items :slug

  show(req, res, next) {
    //dùng query parameters lấy ra từ url
    Item.findOne({ slug: req.params.slug })
      .then((item) => {
        res.render("Item/show", {
          item: mongooseToObject(item),
        });
      })
      .catch(next);
  }

  //[GET]  /items/create
  create(req, res, next) {
    res.render("Item/create");
  }
  //thêm items
  //[POST]  /items/store
  store(req, res) {
    req.body.img = `https://img.youtube.com/vi/${req.body.videoId}/hqdefault.jpg`;
    // req.body là dữ liệu client gửi lên
    const item = new Item(req.body);
    item
      .save()
      // trả về trang chủ
      .then(() => res.redirect("/me/stored/items"))
      .catch((err) => {});
  }
  //[GET] /items/:id/edit
  edit(req, res, next) {
    Item.findById(req.params.id)
      .then((item) =>
        res.render("Item/edit", {
          item: mongooseToObject(item),
        })
      )
      .catch(next);
  }
  //[PUT] /items/:id
  // chỉnh sửa items
  update(req, res, next) {
    // lấy ra id từ params(url)
    Item.updateOne({ _id: req.params.id }, req.body)
      .then(() => res.redirect("/me/stored/items"))
      .catch(next);
  }

  //[DELETE] /items/:id
  destroy(req, res, next) {
    Item.delete({ _id: req.params.id })
      //delete là hàm xóa mềm
      .then(() => res.redirect("/me/stored/items"))
      .catch(next);
  }

  //[PATCH] /items/:id/restore
  restore(req, res, next) {
    Item.restore({ _id: req.params.id })

      .then(() => res.redirect("/me/trash/items"))
      .catch(next);
  }
  //[DELETE] /items/:id/force
  forcedestroy(req, res, next) {
    Item.deleteOne({ _id: req.params.id })
      //deleteOne xóa hẳn
      .then(() => res.redirect("/me/trash/items"))
      .catch(next);
  }

  // [POST] /items/handle-form-actions
  handleFormActions(req,res,next){
    switch(req.body.action){
      case'delete' :
      Item.delete({ _id: { $in: req.body.itemIds } })
        //delete là hàm xóa mềm
        .then(() => res.redirect("/me/stored/items"))
        .catch(next);
        break;
    default:
      res.json({message:'Action is '})
      
    }
  }
}

module.exports = new ItemController();
