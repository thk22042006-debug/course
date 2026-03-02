const express = require('express');
const router = express.Router();

const meController = require('../app/controllers/MeController');
router.get('/stored/items', meController.storedItems)
router.get("/trash/items", meController.trashItems);


module.exports = router;
