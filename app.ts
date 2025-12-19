import express, { Application, Response, Request, NextFunction } from "express";
import { loggerHandler } from "./middleware/loggerHandler";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFoundHandler";
import partials from "express-partials";
import cookieParser from "cookie-parser";
import session from "express-session";
import csrf from "csurf";
import cors from "cors";
import { authenticated, requireAuthentication, auth, logOut, getCsrfToken } from "./middleware/utilities";
import { config, sequelize } from "./config";
import authRouter from "./api/v1/auth/routes/user.routes";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import passport from "./api/v1/auth/passport.config";
import profileRouter from "./api/v1/profiles/routes/profile.routes";
import messageRouter from "./api/v1/messages/routes/message.routes";
import notificationRouter from "./api/v1/notifications/routes/notification.routes";
import reviewRouter from "./api/v1/reviews/routes/review.routes";
import { getTransactionUrl } from "./api/v1/payments/paystack/getTransactionURL";
import { verifyTransaction } from "./api/v1/payments/paystack/verifyTransaction";
import propertyRouter from "./api/v1/properties/routes/property.routes";
import { searchByLocationAndTypeHandler } from "./api/v1/properties/handlers/searchByLocationAndTypeHandler";
import { getWebhookData } from "./api/v1/payments/paystack/getWebhookData";
import bookingRouter from "./api/v1/bookings/routes/booking.routes";
import { scheduleEmailJob, scheduleEmailRecurrenceJob } from "./utils/schedulejob";
import favouriteRouter from "./api/v1/favourites/routes/favourite.routes";
import cartRouter from "./api/v1/carts/routes/cart.routes";

declare module 'express-session' {
  interface SessionData {
    pageCount?: number;
  }
}

const app: Application = express();
// set view engine
app.set('view engine', 'ejs');
// set view
app.set('views', __dirname + '/views');
// set view option
app.set('view options', { defaultLayout: 'layout' });
// use partial
app.use(partials());
// log request
app.use(loggerHandler);
// prevent hacker from knowing our stack
app.disable("x-powered-by");
// help set response headers
app.use(helmet())
// limit user request
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, //15mins  
  max: 100 // limit each ip to 100 request per WindowMs i.e 15min
}));
// apply cors
app.use(cors({
  origin: ["http://localhost:5173", "https://hostel4students.vercel.app"],
  credentials: true,
  // methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'] 
}));
// parse cookie
app.use(cookieParser(config.secret));
// session
app.use(session({
  secret: config.secret,
  resave: true,
  saveUninitialized: true,
  // cookie:{
  //   secure:true,
  // }
}));
// static file
app.use(express.static(__dirname + '/public'));
// initialize newpassport
app.use(passport.initialize());
// use passport session
app.use(passport.session());
// parse json
app.use(express.json());
// parse form
app.use(express.urlencoded({ extended: false }));
// app.use(csrf());
// app.use(csrf({ cookie: true }));
// app.use(getCsrfToken);
app.use(authenticated);
// test session
app.use(function (req: Request, res: Response, next: NextFunction) {
  if (req.session.pageCount) {
    req.session.pageCount++;
  } else {
    req.session.pageCount = 1;
  }
  next();
});

// test connection and synchronise to database
((async () => {
  // await scheduleEmailJob();
  // await scheduleEmailRecurrenceJob();

  sequelize.authenticate().then(() => {
    console.log("connected with database successfully");
  }).catch((error: any) => {
    console.error("Unable to connect with database: " + error);
  });

  sequelize.sync({ alter: true, force: false }).then(() => {
    console.log("database synced successfully");
  }).catch((error: any) => {
    console.error("Unable to sync with database: " + error);
  })

}))();

// authentication route
app.use(config.routes.auth, authRouter);
// profiles routes
app.use(config.routes.profiles, profileRouter);
// hostels routes
app.use(config.routes.properties, propertyRouter);
// favourites routes
app.use(config.routes.favourites, favouriteRouter);
// carts routes
app.use(config.routes.carts, cartRouter);
// messages routes
app.use(config.routes.messages, messageRouter);
// Notification routes
app.use(config.routes.notifications, notificationRouter);
// review routes
app.use(config.routes.reviews, reviewRouter);
// server home
app.get(config.routes.home, (req: Request, res: Response) => { res.send('Welcome to Hostel Booking App Server') });
// check health route
app.use(config.routes.healthz, (req: Request, res: Response) => { res.send("I am healthy") });
// get csrf token route
app.get(config.routes.csrf, (req: Request, res: Response) => {
  // let XSRF_TOKEN = req.csrfToken();
  // res.cookie('_csrf', XSRF_TOKEN);
  // res.json({ status: 'success', message: 'token generated', data: { _csrf: XSRF_TOKEN } });
});
app.get(config.routes.search, searchByLocationAndTypeHandler);
// booking routes
app.use(config.routes.bookings, bookingRouter);


// for Express of typical SPA
// app.all("*", function name(req, res) {
//   let XSRF_TOKEN = req.csrfToken();
//   res.cookie('XSRF-TOKEN', XSRF_TOKEN);
//   res.render("index")
// })

// paystack routes
app.use(config.routes.paystack_transaction_url, getTransactionUrl);
app.use(config.routes.paystack_verify_transaction, verifyTransaction);
app.use(config.routes.paystack_verify_wc_webhook, getWebhookData);

app.get(config.routes.login, (req: Request, res: Response) => {
  res.render('login', { title: 'Login', message: "req.flash('error')" });
});

app.post(config.routes.login, (req: Request, res: Response) => {
  var isAuth = auth(req.body.username, req.body.password, req.session as any);
  if (isAuth) {
    res.redirect(config.routes.chat);
  } else {
    res.redirect(config.routes.login);
  }
}
);

app.get(config.routes.chat, [requireAuthentication], (req: Request, res: Response) => {
  res.render('chat', { title: 'Chat' });
});

app.get(config.routes.logout, (req: Request, res: Response) => {
  logOut(req.session);
  res.redirect(config.routes.home);
});
// log error
app.use(errorHandler);
// not found page handler
app.use(notFoundHandler);

const server = app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});

server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;

// for test purpose
// export{app}