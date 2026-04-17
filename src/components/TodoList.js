import React, { Component } from "react";
import TodoDataService from "../services/todo.service";
import { Link } from "react-router-dom";

export default class TodosList extends Component {
  constructor(props) {
    super(props);
    this.retrieveTodos = this.retrieveTodos.bind(this);
    this.onChangeSearchTitle = this.onChangeSearchTitle.bind(this);
    this.searchTitle = this.searchTitle.bind(this);
    this.setActiveTodo = this.setActiveTodo.bind(this);
    this.refreshList = this.refreshList.bind(this);
    this.markComplete = this.markComplete.bind(this);
    this.deleteTodo = this.deleteTodo.bind(this);

    this.state = {
      todos: [],
      currentTodo: null,
      currentIndex: -1,
      searchTitle: "",
    };
  }

  componentDidMount() {
    this.retrieveTodos();
  }

  onChangeSearchTitle(e) {
    this.setState({
      searchTitle: e.target.value,
    });
  }

  retrieveTodos() {
    const token = localStorage.getItem("token");

    TodoDataService.get(token)
      .then((response) => {
        console.log("DATA:", response.data); // debug

        this.setState({
          todos: Array.isArray(response.data) ? response.data : [], // ✅ FIX
        });
      })
      .catch((e) => {
        console.log(e);
        this.setState({ todos: [] }); // safety
      });
  }

  refreshList() {
    this.retrieveTodos();
    this.setState({
      currentTodo: null,
      currentIndex: -1,
    });
  }

  setActiveTodo(todo, index) {
    this.setState({
      currentTodo: todo,
      currentIndex: index,
    });
  }

  searchTitle() {
    const token = localStorage.getItem("token");

    TodoDataService.findByTitle(this.state.searchTitle, token)
      .then((response) => {
        this.setState({
          todos: Array.isArray(response.data) ? response.data : [], // ✅ FIX
        });
      })
      .catch((e) => {
        console.log(e);
      });
  }

  markComplete(id) {
    const token = localStorage.getItem("token");

    TodoDataService.update(id, { completed: true }, token)
      .then(() => {
        this.retrieveTodos();
      })
      .catch((e) => console.log(e));
  }

  deleteTodo(id) {
    const token = localStorage.getItem("token");

    if (window.confirm("Are you sure you want to delete this task?")) {
      TodoDataService.delete(id, token)
        .then(() => {
          this.refreshList();
        })
        .catch((e) => console.log(e));
    }
  }

  render() {
    const { todos, searchTitle, currentIndex, currentTodo } = this.state;

    return (
      <div className="list row">
        <div className="col-md-8">
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title"
              value={searchTitle}
              onChange={this.onChangeSearchTitle}
            />
            <div className="input-group-append">
              <button
                className="btn btn-primary"
                type="button"
                onClick={this.searchTitle}
              >
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <h4>Todos List</h4>

          <ul className="list-group">
            {Array.isArray(todos) &&
              todos.map((todo, index) => (
                <li
                  className={
                    "list-group-item " +
                    (index === currentIndex ? "active" : "")
                  }
                  onClick={() => this.setActiveTodo(todo, index)}
                  key={index}
                >
                  {todo.title}
                </li>
              ))}
          </ul>
        </div>

        <div className="col-md-6">
          {currentTodo ? (
            <div>
              <h4>Todo Details</h4>

              <div>
                <strong>Title:</strong> {currentTodo.title}
              </div>

              <div>
                <strong>Description:</strong> {currentTodo.description}
              </div>

              <div>
                <strong>Status:</strong>{" "}
                {currentTodo.completed ? "Completed" : "Pending"}
              </div>

              <Link
                to={"/todos/" + currentTodo._id}
                className="badge bg-warning text-dark me-2"
              >
                Edit
              </Link>

              <button
                className="btn btn-success mt-2"
                onClick={() => this.markComplete(currentTodo._id)}
              >
                Mark as Complete
              </button>

              <button
                className="btn btn-danger mt-2 ms-2"
                onClick={() => this.deleteTodo(currentTodo._id)}
              >
                Delete
              </button>
            </div>
          ) : (
            <div>
              <br />
              <p>Please click on a Todo...</p>
            </div>
          )}
        </div>
      </div>
    );
  }
}
