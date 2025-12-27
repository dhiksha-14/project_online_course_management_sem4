import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import CourseList from "./components/CourseList";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import HomePage from "./pages/HomePage";
function App() {
  return (
    <>      
         <Header />
      <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/courses" element={<CourseList />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/instructor" element={<InstructorDashboard />} />
    </Routes>
    <Footer />
      
    </>
  );
}

export default App;

