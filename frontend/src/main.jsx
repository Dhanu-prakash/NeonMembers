import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import App from './App.jsx'

// #region agent log
fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H2',location:'src/main.jsx:6',message:'main-entry',data:{hasRoot:!!document.getElementById('root'),readyState:document.readyState},timestamp:Date.now()})}).catch(()=>{});
window.addEventListener('error',(event)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H4',location:'src/main.jsx:7',message:'window-error',data:{message:event.message,filename:event.filename},timestamp:Date.now()})}).catch(()=>{});});
window.addEventListener('unhandledrejection',(event)=>{fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H3',location:'src/main.jsx:8',message:'unhandled-rejection',data:{reason:String(event.reason)},timestamp:Date.now()})}).catch(()=>{});});
// #endregion

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// #region agent log
fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H2',location:'src/main.jsx:18',message:'react-render-called',data:{},timestamp:Date.now()})}).catch(()=>{});
// #endregion
