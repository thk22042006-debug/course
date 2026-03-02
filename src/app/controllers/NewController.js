class NewController {
    // [GET] /NEW
    index(req, res) {
        res.render('new');
    }
    show(req, res) {
        res.send('new detail page');
    }
}

module.exports = new NewController();
