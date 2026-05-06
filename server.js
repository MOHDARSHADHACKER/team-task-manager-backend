const express = require("express");
const cors = require("cors");

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const taskRoutes = require("./routes/task");
const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

// ✅ CORS
app.use(cors());

// body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// test route
app.get("/", (req, res) => {
  res.json({ message: "API is running..." });
});

// ✅ ROUTES
require("./routes/project.routes")(app);

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/task', taskRoutes);
app.use('/api/dashboard', dashboardRoutes);

// 🔥 DB CONNECT
const db = require("./models");

db.mongoose
  .connect(db.url)   // ✅ FIXED
  .then(() => {
    console.log("Connected to the database!");

    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  })
  .catch(err => {
    console.log("Cannot connect to the database!", err);
    process.exit();
  });