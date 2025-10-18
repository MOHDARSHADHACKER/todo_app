import React, { Component } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import TodoList from "./components/TodoList";
import AddTodo from "./components/AddTodo";
import Todo from "./components/Todo.component";

class App extends Component {
  render() {
    return (
      <div>
            <div className="container mt-4">
              <nav className="navbar navbar-expand navbar-dark bg-dark px-3 rounded">
          <Link to={"/todos"} className="navbar-brand">
            Web-Todo
          </Link>
            <div className="navbar-nav mr-auto">
              <li className="nav-item">
                <Link to="/todos" className="nav-link">Todos</Link>
              </li>
              <li className="nav-item">
                <Link to="/add" className="nav-link">Add Todo</Link>
              </li>
            </div>
          </nav>

          <br></br>

          <Routes>
            <Route path="/" element={<TodoList />} />
            <Route path="/add" element={<AddTodo />} />
            <Route path="/todos" element={<TodoList />} />
            <Route path="/todos/:id" element={<Todo />} />
          </Routes>
        </div>
    </div>
    );
  }
}

export default App;