import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// #region agent log
fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run2',hypothesisId:'F1',location:'frontend/vite.config.js:5',message:'vite-config-evaluated',data:{node:process.version,cwd:process.cwd(),platform:process.platform},timestamp:Date.now()})}).catch(()=>{});
process.on('exit',(code)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run2',hypothesisId:'F2',location:'frontend/vite.config.js:6',message:'vite-process-exit',data:{code},timestamp:Date.now()})}).catch(()=>{});});
process.on('uncaughtException',(error)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run2',hypothesisId:'F3',location:'frontend/vite.config.js:7',message:'vite-uncaught-exception',data:{message:error.message,name:error.name},timestamp:Date.now()})}).catch(()=>{});});
process.on('unhandledRejection',(reason)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run2',hypothesisId:'F4',location:'frontend/vite.config.js:8',message:'vite-unhandled-rejection',data:{reason:String(reason)},timestamp:Date.now()})}).catch(()=>{});});
// #endregion

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
