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
      errors: {}, 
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

  validate() {
    let err = {};

    if (!this.state.title.trim()) {
      err.title = "Title is required";
    } else if (this.state.title.length < 3) {
      err.title = "Minimum 3 characters";
    }

    if (!this.state.description.trim()) {
      err.description = "Description is required";
    }

    this.setState({ errors: err });
    return Object.keys(err).length === 0;
  }

  saveTodo() {
    if (!this.validate()) return; 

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
          errors: {}, // reset errors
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
      errors: {},
    });
  }

  render() {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="card p-4 shadow" style={{ width: "400px" }}>
          
          {this.state.submitted ? (
            <div className="text-center">
              <h4>Task added successfully!</h4>
              <button className="btn btn-success mt-3" onClick={this.newTodo}>
                Add Another
              </button>
            </div>
          ) : (
            <div>
              <h4 className="text-center mb-3">Add Todo</h4>

              {/* Title */}
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={this.state.title}
                  onChange={this.onChangeTitle}
                />
                <small className="text-danger">
                  {this.state.errors.title}
                </small>
              </div>

              {/* Description */}
              <div className="form-group mt-3">
                <label>Description</label>
                <input
                  type="text"
                  className="form-control"
                  value={this.state.description}
                  onChange={this.onChangeDescription}
                />
                <small className="text-danger">
                  {this.state.errors.description}
                </small>
              </div>

              <button
                onClick={this.saveTodo}
                className="btn btn-primary w-100 mt-3"
              >
                Submit
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
}