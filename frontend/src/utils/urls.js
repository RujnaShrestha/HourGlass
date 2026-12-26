export function uploadUrl(path) {
    const server = import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "");
    return `${server}/uploads/${path}`;
}