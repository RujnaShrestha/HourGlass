const styles = {
    error: "bg-red-100 text-red-800",
    success: "bg-green-100 text-green-800",
};

export default function Alert({ type = "error", children }) {
    if (!children) return null;

    return (
        <div role="alert" className={`rounded-xl p-3 text-xs ${styles[type]}`}>
            {children}
        </div>
    );
}
