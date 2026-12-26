import { uploadUrl } from "../../utils/urls.js";

export default function ProfilePhoto({ user }) {
  
    if (user.avatar_path) {
        return (
            <img
                src={uploadUrl(user.avatar_path)}
                alt="Profile"
                className="size-14 shrink-0 rounded-xl object-cover"
            />
        );
    }
        return (
        <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-panel text-2xl font-medium text-ink">
            {(user.username?.[0] ?? "U").toUpperCase()}
        </div>
    );
}