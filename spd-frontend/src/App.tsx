import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Templates from "./pages/Template";
import TemplateEditor from "./pages/EditorTemplate";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/template" element={<Templates />} />
        <Route path="/editor-template" element={<TemplateEditor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; 