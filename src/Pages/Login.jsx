import React from "react";

function Login() {
  return (
    <div className="login-page">
      <div className="container my-5">
        <div className="row align-items-center">
          {/* Left side - Login Form */}
          <div className="col-md-6">
            <div className="login-card">
              <h3 className="text-center mb-4">Login</h3>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Enter Username
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder="Enter username here"
                    autoComplete="off"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="inputPassword5" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    id="inputPassword5"
                    className="form-control"
                    placeholder="Enter your password"
                  />
                </div>
                <button type="button" className="btn btn-info w-100">
                  Login
                </button>
              </form>
            </div>
          </div>

          {/* Right side  */}
          <div className="col-md-6 text-center">
           <img
              src="imgs/download.png"
              className="img-fluid img-thumbnail shadow"
            ></img>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
