import React, { Component } from "react";
import TodoDataService from "../services/todo.service";

export default class AddTodo extends Component {
  constructor(props) {
    super(props);
    this.onChangeTitle = this.onChangeTitle.bind(this);
    this.onChangeDescription = this.onChangeDescription.bind(this);
    this.saveTodo = this.saveTodo.bind(this);
    this.newTodo = this.newTodo.bind(this);

    this.state = {
      id: null,
      title: "",
      description: "",
      completed: false,
      submitted: false,
    };
  }

  onChangeTitle(e) {
    this.setState({
      title: e.target.value,
    });
  }

  onChangeDescription(e) {
    this.setState({
      description: e.target.value,
    });
  }

  saveTodo() {
    const token = localStorage.getItem("token");

    const data = {
      title: this.state.title,
      description: this.state.description,
      completed: false,
    };

    TodoDataService.create(data, token)
      .then((response) => {
        this.setState({
          id: response.data._id,
          title: response.data.title,
          description: response.data.description,
          completed: response.data.completed,
          submitted: true,
        });
      })
      .catch((e) => {
        console.log(e);
      });
  }

  newTodo() {
    this.setState({
      id: null,
      title: "",
      description: "",
      completed: false,
      submitted: false,
    });
  }

  render() {
    return (
      <div className="submit-form">
        {this.state.submitted ? (
          <div>
            <h4>Task added successfully!</h4>
            <button className="btn btn-success" onClick={this.newTodo}>
              Add Another
            </button>
          </div>
        ) : (
          <div>
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                className="form-control"
                id="title"
                required
                value={this.state.title}
                onChange={this.onChangeTitle}
              />
            </div>

            <div className="form-group mt-3">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                className="form-control"
                id="description"
                required
                value={this.state.description}
                onChange={this.onChangeDescription}
              />
            </div>

            <button onClick={this.saveTodo} className="btn btn-success mt-3">
              Submit
            </button>
          </div>
        )}
      </div>
    );
  }
}