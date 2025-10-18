import React, { Component } from "react";
import TodoDataService from "../services/todo.service";
import { Link } from "react-router-dom";

export default class TodosList extends Component {
    constructor(props) {
        super(props);
        this.retrieveTodos = this.retrieveTodos.bind(this);
        this.onChangeSearchTitle = this.onChangeSearchTitle.bind(this);
        this.searchTitle = this.searchTitle.bind(this);
        this.setActiveTodos = this.setActiveTodo.bind(this);
        this.refreshList = this.refreshList.bind(this);
        this.removeAllTodos = this.removeAllTodos.bind(this);

        this.state = {
            todos: [],
            currentTodo: null,
            currentIndex: -1,
            searchTitle: ""
        };
    }

    componentDidMount() {
        this.retrieveTodos();
    }

    onChangeSearchTitle(e) {
        const searchTitle = e.target.value;

        this.setState({
            searchTitle: searchTitle
        });
    }

    retrieveTodos() {
        TodoDataService.get()
            .then(response => {
                this.setState({ todos: response.data });
                console.log(response.data);
            })
            .catch(e => {
                console.log(e);
            });
    }

    refreshList() {
        this.retrieveTodos();
        this.setState({
            currentTodo: null,
            currentIndex: -1
        });
    }

    setActiveTodo(todo, index) {
        this.setState({
            currentTodo: todo,
            currentIndex: index
        });
    }

    removeAllTodos() {
        TodoDataService.deleteAll()
            .then(response => {
                console.log(response.data);
                this.refreshList();
            })
            .catch(e => {
                console.log(e);
            });
    }

    searchTitle() {
        TodoDataService.findByTitle(this.state.searchTitle)
            .then(response => {
                this.setState({
                    todos: response.data
                });
                console.log(response.data);
            })
            .catch(e => {
                console.log(e);
            });
    }

    render() {
        const { todos, searchTitle, currentIndex, currentTodo } = this.state;

        return (
            <div className=" list row">
                <div className="col-md-8">
                    <div className="input-group mb-3">
                        <input
                            type="text"
                            className="form-conyrol"
                            placeholder="Search by title"
                            value={searchTitle}
                            onChange={this.onChangeSearchTitle}
                        />
                        <div className="input-group-append">
                            <button
                                className="btn-btn-outline-secondary"
                                type="button"
                                onClick={this.searchTitle}
                            >search</button>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <h4>Todos List</h4>

                    <ul className="list-group">
                        {todos &&
                            todos.map((todo, index) => (
                                <li
                                    className={
                                        "list-group-item" +
                                        (index === currentIndex ? " active" : "")
                                    }
                                    onClick={() => this.setActiveTodo(todo, index)}
                                    key={index}
                                >
                                    {todo.title}
                                </li>
                            ))}
                    </ul>
                    <button
                        className="m-3 btn btn-sm btn-danger"
                        onClick={this.removeAllTodos}
                    >
                        Remove All
                    </button>
                </div>
                <div className="col-md-6">
                    {currentTodo ? (
                        <div>
                            <h4> Todo</h4>
                            <div>
                                <label>
                                    <strong>Title:</strong>
                                </label>{" "}
                                {currentTodo.title}
                            </div>
                            <div>
                                <label>
                                    <strong>Description:</strong>
                                </label>{" "}
                                {currentTodo.description}
                            </div>
                            <div>
                                <label>
                                    <strong>Status:</strong>
                                </label>{" "}
                                {currentTodo.published ? "Published" : "Pending"}
                            </div>
                            <Link
                             to={"/todos/" + currentTodo._id}
                             className="badge badge-warning"
                             >
                                Edit
                             </Link>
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
