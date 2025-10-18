import http from "../http-common";

class TodoDataService {

  create(data) {
    return http.post("/", data);
  }

  get(data) {
    return http.get("/", data);
  }

    getById(id) {
    return http.get(`/${id}`);
  }


  findByTitle(title){
    return http.get(`/?title=${title}`);
  }

  deleteAll() {
    return http.delete("/");
  }

delete(id) {
  return http.delete(`/${id}`);
}

update(id, data) {
  return http.put(`/${id}`, data);
}

}

export default new TodoDataService();