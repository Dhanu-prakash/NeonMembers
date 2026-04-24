const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");
const memberRoutes = require("./routes/memberRoutes");

dotenv.config();
// #region agent log
fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B1',location:'backend/server.js:9',message:'dotenv-loaded',data:{hasMongoUri:Boolean(process.env.MONGO_URI),hasPort:Boolean(process.env.PORT)},timestamp:Date.now()})}).catch(()=>{});
process.on('exit',(code)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B4',location:'backend/server.js:10',message:'process-exit',data:{code},timestamp:Date.now()})}).catch(()=>{});});
process.on('uncaughtException',(error)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B5',location:'backend/server.js:11',message:'uncaught-exception',data:{message:error.message},timestamp:Date.now()})}).catch(()=>{});});
process.on('unhandledRejection',(reason)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B5',location:'backend/server.js:12',message:'unhandled-rejection',data:{reason:String(reason)},timestamp:Date.now()})}).catch(()=>{});});
// #endregion
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (_req, res) => {
  res.json({ success: true, message: "Member API is running" });
});

app.use("/api/members", memberRoutes);

app.use((err, _req, res, _next) => {
  res.status(400).json({ success: false, message: err.message || "Something went wrong" });
});

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.listen(PORT, () => {
  // #region agent log
  fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B3',location:'backend/server.js:38',message:'listen-started',data:{port:PORT},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  console.log(`Server running on port ${PORT}`);
});
