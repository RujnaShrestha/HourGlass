import { api } from "./client.js";

export function getTitles() {
    return api("/titles");
}

export function createTitle(name) {
    return api("/titles", { method: "POST", body: { name } });
}

export function deleteTitle(id) {
    return api(`/titles/${id}`, { method: "DELETE" });
}