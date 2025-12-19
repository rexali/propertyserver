"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const loggerHandler_1 = require("./middleware/loggerHandler");
const errorHandler_1 = require("./middleware/errorHandler");
const notFoundHandler_1 = require("./middleware/notFoundHandler");
const express_partials_1 = __importDefault(require("express-partials"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_session_1 = __importDefault(require("express-session"));
const cors_1 = __importDefault(require("cors"));
const utilities_1 = require("./middleware/utilities");
const config_1 = require("./config");
const user_routes_1 = __importDefault(require("./api/v1/auth/routes/user.routes"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const passport_config_1 = __importDefault(require("./api/v1/auth/passport.config"));
const profile_routes_1 = __importDefault(require("./api/v1/profiles/routes/profile.routes"));
const message_routes_1 = __importDefault(require("./api/v1/messages/routes/message.routes"));
const notification_routes_1 = __importDefault(require("./api/v1/notifications/routes/notification.routes"));
const review_routes_1 = __importDefault(require("./api/v1/reviews/routes/review.routes"));
const getTransactionURL_1 = require("./api/v1/payments/paystack/getTransactionURL");
const verifyTransaction_1 = require("./api/v1/payments/paystack/verifyTransaction");
const property_routes_1 = __importDefault(require("./api/v1/properties/routes/property.routes"));
const searchByLocationAndTypeHandler_1 = require("./api/v1/properties/handlers/searchByLocationAndTypeHandler");
const getWebhookData_1 = require("./api/v1/payments/paystack/getWebhookData");
const booking_routes_1 = __importDefault(require("./api/v1/bookings/routes/booking.routes"));
const favourite_routes_1 = __importDefault(require("./api/v1/favourites/routes/favourite.routes"));
const cart_routes_1 = __importDefault(require("./api/v1/carts/routes/cart.routes"));
const app = (0, express_1.default)();
// set view engine
app.set('view engine', 'ejs');
// set view
app.set('views', __dirname + '/views');
// set view option
app.set('view options', { defaultLayout: 'layout' });
// use partial
app.use((0, express_partials_1.default)());
// log request
app.use(loggerHandler_1.loggerHandler);
// prevent hacker from knowing our stack
app.disable("x-powered-by");
// help set response headers
app.use((0, helmet_1.default)());
// limit user request
app.use((0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, //15mins  
    max: 100 // limit each ip to 100 request per WindowMs i.e 15min
}));
// apply cors
app.use((0, cors_1.default)({
    origin: ["http://localhost:5173", "https://hostel4students.vercel.app"],
    credentials: true,
    // methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'] 
}));
// parse cookie
app.use((0, cookie_parser_1.default)(config_1.config.secret));
// session
app.use((0, express_session_1.default)({
    secret: config_1.config.secret,
    resave: true,
    saveUninitialized: true,
    // cookie:{
    //   secure:true,
    // }
}));
// static file
app.use(express_1.default.static(__dirname + '/public'));
// initialize newpassport
app.use(passport_config_1.default.initialize());
// use passport session
app.use(passport_config_1.default.session());
// parse json
app.use(express_1.default.json());
// parse form
app.use(express_1.default.urlencoded({ extended: false }));
// app.use(csrf());
// app.use(csrf({ cookie: true }));
// app.use(getCsrfToken);
app.use(utilities_1.authenticated);
// test session
app.use(function (req, res, next) {
    if (req.session.pageCount) {
        req.session.pageCount++;
    }
    else {
        req.session.pageCount = 1;
    }
    next();
});
// test connection and synchronise to database
((async () => {
    // await scheduleEmailJob();
    // await scheduleEmailRecurrenceJob();
    config_1.sequelize.authenticate().then(() => {
        console.log("connected with database successfully");
    }).catch((error) => {
        console.error("Unable to connect with database: " + error);
    });
    config_1.sequelize.sync({ alter: true, force: false }).then(() => {
        console.log("database synced successfully");
    }).catch((error) => {
        console.error("Unable to sync with database: " + error);
    });
}))();
// authentication route
app.use(config_1.config.routes.auth, user_routes_1.default);
// profiles routes
app.use(config_1.config.routes.profiles, profile_routes_1.default);
// hostels routes
app.use(config_1.config.routes.properties, property_routes_1.default);
// favourites routes
app.use(config_1.config.routes.favourites, favourite_routes_1.default);
// carts routes
app.use(config_1.config.routes.carts, cart_routes_1.default);
// messages routes
app.use(config_1.config.routes.messages, message_routes_1.default);
// Notification routes
app.use(config_1.config.routes.notifications, notification_routes_1.default);
// review routes
app.use(config_1.config.routes.reviews, review_routes_1.default);
// server home
app.get(config_1.config.routes.home, (req, res) => { res.send('Welcome to Hostel Booking App Server'); });
// check health route
app.use(config_1.config.routes.healthz, (req, res) => { res.send("I am healthy"); });
// get csrf token route
app.get(config_1.config.routes.csrf, (req, res) => {
    // let XSRF_TOKEN = req.csrfToken();
    // res.cookie('_csrf', XSRF_TOKEN);
    // res.json({ status: 'success', message: 'token generated', data: { _csrf: XSRF_TOKEN } });
});
app.get(config_1.config.routes.search, searchByLocationAndTypeHandler_1.searchByLocationAndTypeHandler);
// booking routes
app.use(config_1.config.routes.bookings, booking_routes_1.default);
// for Express of typical SPA
// app.all("*", function name(req, res) {
//   let XSRF_TOKEN = req.csrfToken();
//   res.cookie('XSRF-TOKEN', XSRF_TOKEN);
//   res.render("index")
// })
// paystack routes
app.use(config_1.config.routes.paystack_transaction_url, getTransactionURL_1.getTransactionUrl);
app.use(config_1.config.routes.paystack_verify_transaction, verifyTransaction_1.verifyTransaction);
app.use(config_1.config.routes.paystack_verify_wc_webhook, getWebhookData_1.getWebhookData);
app.get(config_1.config.routes.login, (req, res) => {
    res.render('login', { title: 'Login', message: "req.flash('error')" });
});
app.post(config_1.config.routes.login, (req, res) => {
    var isAuth = (0, utilities_1.auth)(req.body.username, req.body.password, req.session);
    if (isAuth) {
        res.redirect(config_1.config.routes.chat);
    }
    else {
        res.redirect(config_1.config.routes.login);
    }
});
app.get(config_1.config.routes.chat, [utilities_1.requireAuthentication], (req, res) => {
    res.render('chat', { title: 'Chat' });
});
app.get(config_1.config.routes.logout, (req, res) => {
    (0, utilities_1.logOut)(req.session);
    res.redirect(config_1.config.routes.home);
});
// log error
app.use(errorHandler_1.errorHandler);
// not found page handler
app.use(notFoundHandler_1.notFoundHandler);
const server = app.listen(config_1.config.port, () => {
    console.log(`Server is running on port ${config_1.config.port}`);
});
server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;
// for test purpose
// export{app}
