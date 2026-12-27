import "./Background.css";

export function Background() {
    return (
        <iframe
        className="background"
        src="/background/index.html"
        title="background"
        tabIndex={-1}
        />
    );
}