const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // #region agent log
    fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B1',location:'backend/config/db.js:6',message:'db-connect-attempt',data:{hasMongoUri:Boolean(process.env.MONGO_URI),mongoUriLength:(process.env.MONGO_URI||'').length},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    await mongoose.connect(process.env.MONGO_URI);
    // #region agent log
    fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B2',location:'backend/config/db.js:10',message:'db-connect-success',data:{readyState:mongoose.connection.readyState},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    console.log("MongoDB connected successfully");
  } catch (error) {
    // #region agent log
    fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'B2',location:'backend/config/db.js:14',message:'db-connect-failed',data:{message:error.message,name:error.name},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
