import { Route, Routes } from "react-router-dom";
import "./App.css";
import {
  Navbar,
  Footer,
  Home,
  Detect,
  NotFound,
  Dashboard,
} from "./components";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


// Toast notification helper
const notifyMsg = (type, msg) => {
  if (type === "success") {
    toast.success(msg);
  } else {
    toast.error(msg);
  }
};


// Layout wrapper with Navbar + Footer
const Layout = ({ children }) => {
  return (
    <>
      <Navbar notifyMsg={notifyMsg} />
      {children}
      <Footer />
    </>
  );
};


function App() {
  return (
    <div className="App">
      <Routes>
        {/* Home Page */}
        <Route
          exact
          path="/"
          element={
            <Layout notifyMsg={notifyMsg}>
              <Home />
            </Layout>
          }
        />


        {/* Detect Page - direct access (no Firebase) */}
        <Route
          exact
          path="/detect"
          element={
            <Layout>
              <Detect />
            </Layout>
          }
        />


        {/* Dashboard Page */}
        <Route
          exact
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />


        {/* Fallback Page */}
        <Route exact path="*" element={<NotFound />} />
      </Routes>


      {/* Toast Notifications */}
      <ToastContainer
        position="top-left"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
      />
    </div>
  );
}


export default App;


