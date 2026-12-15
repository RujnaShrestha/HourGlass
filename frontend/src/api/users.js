import { api } from "./client.js";

export function getUsers() {
    return api("/users");
}

export function createUser(data) {
    return api("/users", { method: "POST", body: data });
}

export function updateUser(id, data) {
    return api(`/users/${id}`, { method: "PUT", body: data });
}

export function deleteUser(id) {
    return api(`/users/${id}`, { method: "DELETE" });
}
