const express = require('express');
const router = express.Router();

const itemController = require('../app/controllers/ItemController');

router.get('/create', itemController.create)
router.post('/store', itemController.store)
router.get("/:id/edit", itemController.edit);
router.post("/handle-form-actions", itemController.handleFormActions);
// [PUT]
router.put("/:id", itemController.update);
router.patch("/:id/restore", itemController.restore);

// [GET] /items
router.delete("/:id", itemController.destroy);
router.delete("/:id/force", itemController.forcedestroy);
router.get('/:slug', itemController.show);

module.exports = router;
