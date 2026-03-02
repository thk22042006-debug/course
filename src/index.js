// làm việc với đường dẫn, tạo ra đường dẫn
const path = require('path');
// để tạo server
const express = require('express');
// dùng để log các requeset
const morgan = require('morgan');
// dùng để hỗ trợ put và delete trong form
const methodOverride = require("method-override");
// để sd handlebars tạo ra view và layout , viết tên fiel theo exit
const { engine } = require('express-handlebars');
const SortMiddleware = require("./app/Middlerwares/SortMiddlerware");



const app = express();
const port = 3000;
const routes = require('./routes');
const db = require('./config/db/index');
const { types } = require('util');
//connet to db
db.connect();
const viewsPath = path.join(__dirname, 'resources','views');

app.use(express.static(path.join(__dirname, 'public')));
app.use(morgan('combined'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
// custom middleware
app.use(SortMiddleware);
console.log("TYPEOF SortMiddleware:", typeof SortMiddleware);

app.engine(
    'hbs',
    engine({
        extname: '.hbs',
        layoutsDir: path.join(viewsPath, 'layouts'),
        partialsDir: path.join(viewsPath, 'partials'),
        defaultLayout: 'main',
        helpers: {
           sum: (a,b) => a+b,
           // index ở trang me
           sortable: (filed, _sort)=>{
            const _sortType= filed=== _sort.column ? _sort.type : ''
            const icons = {
              default: "fa-solid fa-sort",
              asc: "fa-solid fa-sort-up",
              desc: "fa-solid fa-sort-down",
            };
            const types = {
                default: "desc",
                asc:'desc',
                desc:'desc'

            }
            const type = types[_sortType];

            const icon =icons[_sortType] || icons.default;
             return `<a href="?_sort&column=${filed}&type=${type}">
           <i class="${icon}"></i>
          </a>`;
           }
        }
    }),
);

app.set('view engine', 'hbs');
app.set('views', viewsPath);

// routes init
routes(app);

app.listen(port, () => {
    console.log(` app listening on port ${port}`);
});
