import React, { Component } from "react";
import TodoDataService from '../services/todo.service';
import { withRouter } from "../common/with-router";

class Todo extends Component {
    constructor(props) {
        super(props);
        this.onChangeTitle = this.onChangeTitle.bind(this);
        this.onChangeDescription = this.onChangeDescription.bind(this);
        this.getTodo = this.getTodo.bind(this);
        this.updatePublished = this.updatePublished.bind(this);
        this.updateTodo = this.updateTodo.bind(this);
        this.deleteTodo = this.deleteTodo.bind(this);
        

        this.state = {
            currentTodo: {
                _id: null,
                title: "",
                description: "",
                published: false
            },
            message: ""
        };
    }

    componentDidMount() {
        this.getTodo(this.props.router.params.id);
    }

    onChangeTitle(e) {
        const title = e.target.value;

        this.setState(function (prevState) {
            // console.log('previous::::', ...prevState.currentTodo);
            return {
                currentTodo: {
                    ...prevState.currentTodo,
                    title: title
                }
            };
        });
    }

    onChangeDescription(e) {
        const description = e.target.value;

        this.setState(prevState => ({
            currentTodo: {
                ...prevState.currentTodo,
                description: description
            }
        }));
    }

 

    getTodo(id) {
         console.log("ID from route:", id);
        TodoDataService.getById(id)
            .then(response => {

                console.log('response::::::', response.data)
                this.setState({
                    currentTodo: response.data
                });
                console.log(response.data);
            })
            .catch(e => {
                console.log(e);
            });
    }

    updatePublished(status) {
        var data = {
            id: this.state.currentTodo._id,
            title: this.state.currentTodo.title,
            description: this.state.currentTodo.description,
            published: status
        };

      TodoDataService.update(this.state.currentTodo._id, data)
         .then(response => {
            this.setState(prevState => ({
                currentTodo: {
                    ...prevState.currentTodo,
                    published: status
                }
            }));
            console.log(response.data);
         })
         .catch(e => {
            console.log(e);
         });

    }

    updateTodo() {
        console.log("id :" , this.state.currentTodo);
        TodoDataService.update(
            this.state.currentTodo._id,
            this.state.currentTodo
        )
          .then(response => {
            console.log(response.data);
            this.setState({
                message: "The Todo Was Updated Successfully!"
            });
          })
          .catch(e => {
            console.log(e);
          });
    }

    deleteTodo() {
        TodoDataService.delete(this.state.currentTodo._id)
         .then(response => {
            console.log(response.data);
            this.props.router.navigate('/todos');
         })
         .catch(e => {
            console.log(e);
         });
    }

    render() {
        const { currentTodo } = this.state;

        return (
            <div>
                {currentTodo && currentTodo._id !== null ? (
                    <div className="edit-form">
                        <h4>Todo</h4>
                        <form>
                            <div className="form-group">
                                <label htmlFor="title">Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="title"
                                    value={currentTodo.title || ""}
                                    onChange={this.onChangeTitle}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="description"
                                    value={currentTodo.description || ""}
                                    onChange={this.onChangeDescription}
                                />
                            </div>
                            <div className="form-group">
                                <label>
                                    <strong>Status:</strong>
                                </label>
                                {currentTodo.published ? "Published" : "Pending"}
                            </div>
                        </form> {currentTodo.published ? (
                            <button
                                className="badge badge-primary mr-2"
                                onClick={() => this.updatePublished(false)}
                            >
                                UnPublish
                            </button>
                        ) : (
                            <button
                                className="badge badge-primary mr-2"
                                onClick={() => this.updatePublished(true)}
                            >
                                Publish
                            </button>
                        )}

                        <button
                            className="badge badge-danger mr-2"
                            onClick={this.deleteTodo}
                        >
                            Delete
                        </button>

                        <button
                            type="submit"
                            className="badge badge-success"
                            onClick={this.updateTodo}
                        >
                            Update
                        </button>
                        <p>{this.state.message}</p>
                    </div>
                ) : (
                    <div>
                        <br />
                        <p>Please click on a Todo...</p>
                    </div>
                )}


<button className="badge-badge-danger">Click me</button>


            </div>
        );
    }
}
export default withRouter(Todo);