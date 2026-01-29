import { Routes, Route } from "react-router-dom";
import Author from "@/pages/Author";
import Category from "@/pages/Category";
import Post from "@/pages/Posts";
import PostDetail from "./pages/PostDetail";
import PageNotFound from "./pages/PageNotFound";
import { DashboardLayout } from "./components/DashbordLayout";

export default function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Author />} />
        <Route path="/categories" element={<Category />} />
        <Route path="/posts" element={<Post />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </DashboardLayout>
  );
}