import axios from "axios";

export default axios.create({
  baseURL: `${process.env.REACT_APP_BACKEND_URL}/api/todos`,
  headers: {
    "Content-Type": "application/json"
  }
});