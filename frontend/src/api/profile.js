import { api } from "./client.js";

export function uploadAvatar(formData) {
    return api("/profile/avatar", { method: "PUT", body: formData });
}
export function removeAvatar() {
    return api("/profile/avatar", { method: "DELETE" });
}
export function updateUsername(username) {
    return api("/profile/username", { method: "PUT", body: { username } });
}