import { Routes, Route } from "react-router-dom";
import Layout from "@/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Analyze from "@/pages/Analyze";
import Results from "@/pages/Results";
import MyAnalyses from "@/pages/MyAnalyses";
import PageNotFound from "@/lib/PageNotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/results" element={<Results />} />
        <Route path="/my-analyses" element={<MyAnalyses />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
}
