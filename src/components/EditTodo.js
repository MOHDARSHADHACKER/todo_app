import React, { Component } from "react";
import TodoDataService from "../services/todo.service";

export default class EditTodo extends Component {
  constructor(props) {
    super(props);

    this.onChangeTitle = this.onChangeTitle.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.getTodo = this.getTodo.bind(this);
    this.updateTodo = this.updateTodo.bind(this);

    this.state = {
      currentTodo: {
        _id: null,
        title: "",
        description: "",
        completed: false,
      },
      message: "",
    };
  }

  componentDidMount() {
    const id = window.location.pathname.split("/")[2];
    console.log("ID:", id); 
    this.getTodo(id);
  }

  onChangeTitle(e) {
    this.setState({
      currentTodo: {
        ...this.state.currentTodo,
        title: e.target.value,
      },
    });
  }

  onChangeDescription(e) {
    this.setState({
      currentTodo: {
        ...this.state.currentTodo,
        description: e.target.value,
      },
    });
  }

  getTodo(id) {
    const token = localStorage.getItem("token");

    TodoDataService.getById(id, token)
      .then((response) => {
        console.log("DATA:", response.data); 
        this.setState({
          currentTodo: response.data,
        });
      })
      .catch((e) => console.log(e));
  }

  updateTodo() {
    console.log("Update clicked"); 

    const token = localStorage.getItem("token");

    TodoDataService.update(
      this.state.currentTodo._id,
      this.state.currentTodo,
      token
    )
      .then(() => {
        this.setState({
          message: "Todo updated successfully!",
        });

        
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 1000);
      })
      .catch((e) => console.log(e));
  }

  render() {
    const { currentTodo } = this.state;

    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="card p-4 shadow" style={{ width: "400px" }}>
          <h4>Edit Todo</h4>

          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              className="form-control"
              value={currentTodo.title || ""}
              onChange={this.onChangeTitle}
            />
          </div>

          <div className="form-group mt-3">
            <label>Description</label>
            <input
              type="text"
              className="form-control"
              value={currentTodo.description || ""}
              onChange={this.onChangeDescription}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary mt-3 w-100"
            onClick={this.updateTodo}
          >
            Update
          </button>

          <p className="mt-2 text-success">{this.state.message}</p>
        </div>
      </div>
    );
  }
}