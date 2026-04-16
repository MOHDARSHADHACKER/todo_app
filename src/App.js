import React, { Component } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import AddTodo from "./components/AddTodo";
import Todo from "./components/Todo.component";

// NEW
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

class App extends Component {

  logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  render() {
    const isLoggedIn = localStorage.getItem("token");

    return (
      <div>
        <div className="container mt-4">
          
          {/* NAVBAR */}
          <nav className="navbar navbar-expand navbar-dark bg-dark px-3 rounded">
            
            <Link to="/" className="navbar-brand">
              Web-Todo
            </Link>

            <div className="navbar-nav mr-auto">
              {isLoggedIn && (
                <>
                  <li className="nav-item">
                    <Link to="/dashboard" className="nav-link">Dashboard</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/add" className="nav-link">Add Todo</Link>
                  </li>
                </>
              )}
            </div>

            <div className="navbar-nav ms-auto">
              {!isLoggedIn ? (
                <>
                  <li className="nav-item">
                    <Link to="/" className="nav-link">Login</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/register" className="nav-link">Register</Link>
                  </li>
                </>
              ) : (
                <button className="btn btn-danger" onClick={this.logout}>
                  Logout
                </button>
              )}
            </div>

          </nav>

          <br />

          {/* ROUTES */}
          <Routes>
            {/* Auth Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Todo Routes */}
            <Route path="/add" element={<AddTodo />} />
            <Route path="/todos/:id" element={<Todo />} />
          </Routes>

        </div>
      </div>
    );
  }
}

export default App;