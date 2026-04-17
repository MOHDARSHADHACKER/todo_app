import http from "../http-common";

class TodoDataService {

  getAuthHeader(token) {
    return {
      headers: {
        Authorization: "Bearer " + token,
      },
    };
  }

  create(data, token) {
    return http.post("/", data, this.getAuthHeader(token));
  }

  get(token) {
    return http.get("/", this.getAuthHeader(token));
  }

  getById(id, token) {
    return http.get(`/${id}`, this.getAuthHeader(token));
  }

  findByTitle(title, token) {
    return http.get(`/?title=${title}`, this.getAuthHeader(token));
  }

  delete(id, token) {
    return http.delete(`/${id}`, this.getAuthHeader(token));
  }

  update(id, data, token) {
    return http.put(`/${id}`, data, this.getAuthHeader(token));
  }

}

const todoService = new TodoDataService();
export default todoService;