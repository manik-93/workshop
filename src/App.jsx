import Header from "./components/Header";
import Slider from "./components/Slider";
import Footer from "./components/Footer";
import Products from "./components/Products";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Services from "./Pages/Services";
import PageNotFound from './components/PageNotFound'


function App() {
  return (
    <>
      <Router>
        <div className="container-fluid">
          <div className="row mb-1">
            <div className="col-12">
              <Header />
            </div>
          </div>

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <div className="row">
                    <div className="col-12">
                      <Slider />
                    </div>
                  </div>

                  <div className="container my-2 gap-5">
                    <div className="row mb-2">
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/aa.png"
                          title="AWS Certification"
                          text=" Master Amazon Web Services with real-world cloud computing skills..."
                          btnText="Explore"
                        />
                      </div>

                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/ggl.jpg"
                          title="Google Cloud"
                          text="Get certified in Google Cloud Platform and become cloud-ready..."
                          btnText="Explore"
                        />
                      </div>

                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/o.png"
                          title="Oracle Certification"
                          text=" Build expertise with Oracle Database and Cloud certifications..."
                          btnText="Explore"
                        />
                      </div>

                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Products
                          imgSrc="/imgs/dv.png"
                          title="DevOps"
                          text="Learn CI/CD, Kubernetes, and automation to excel in DevOps."
                          btnText="Explore"
                        />
                      </div>
                    </div>
                  </div>
                </>
              }
            ></Route>
            <Route path="/about" element={<About />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
             <Route path="/login" element={<Login />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/services" element={<Services/>}></Route>
            <Route path="/*" element={<PageNotFound/>}></Route>
           
          </Routes>

          <div className="row">
            <div className="col-12">
              <Footer />
            </div>
          </div>
        </div>
      </Router>
    </>
  );
}

export default App;