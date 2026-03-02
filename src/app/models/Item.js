const mongoose = require("mongoose");
const slugify = require("slugify");
const mongoosedelete = require("mongoose-delete");
//dùng để xóa mềm(xóa tạm thời)

const Schema = mongoose.Schema;

const Item = new Schema(
  {
    name: String,
    description: String,
    img: String,
    videoId: String,
    level: String,
    slug: String,
  },
  {
    collection: "Items",
    timestamps: true,
  }
);

// Tự tạo slug trước khi save
Item.pre("save", async function () {
  if (this.name) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
    });
  }

})

Item.plugin(mongoosedelete, { 
  overrideMethods: "all" , 
  deletedAt: true 
});




module.exports = mongoose.model("Item", Item);
