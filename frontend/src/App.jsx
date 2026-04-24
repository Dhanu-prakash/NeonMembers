import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { getMembers } from "./api/memberApi";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import { ThemeProvider } from "./context/ThemeContext";
import AddMember from "./pages/AddMember";
import EditMember from "./pages/EditMember";
import Home from "./pages/Home";
import MemberDetail from "./pages/MemberDetail";
import ViewMembers from "./pages/ViewMembers";

function App() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const refreshMembers = async () => {
    // #region agent log
    fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H1',location:'src/App.jsx:20',message:'refreshMembers-start',data:{apiBase:import.meta.env.VITE_API_URL || 'http://localhost:5000/api'},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    try {
      const response = await getMembers();
      // #region agent log
      fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H1',location:'src/App.jsx:24',message:'refreshMembers-success',data:{count:(response.data || []).length},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      setMembers(response.data || []);
    } catch (error) {
      // #region agent log
      fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H1',location:'src/App.jsx:29',message:'refreshMembers-error',data:{message:error?.message,status:error?.response?.status},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      setToast({ type: "error", message: error.response?.data?.message || "Failed to load members" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7440/ingest/c63314ca-706d-4ef9-b950-7b70589d1826',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'f68a78'},body:JSON.stringify({sessionId:'f68a78',runId:'run1',hypothesisId:'H2',location:'src/App.jsx:40',message:'app-useEffect-initial-load',data:{},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const loadInitialMembers = async () => {
      setLoading(true);
      await refreshMembers();
      setLoading(false);
    };
    loadInitialMembers();
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen">
          <Navbar />
          <Toast toast={toast} onClose={() => setToast(null)} />
          <Routes>
            <Route path="/" element={<Home totalMembers={members.length} />} />
            <Route path="/add-member" element={<AddMember setToast={setToast} />} />
            <Route
              path="/members"
              element={<ViewMembers members={members} loading={loading} refreshMembers={refreshMembers} setToast={setToast} />}
            />
            <Route path="/members/:id" element={<MemberDetail setToast={setToast} />} />
            <Route path="/edit-member/:id" element={<EditMember setToast={setToast} />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
