import Button from "./Button";


export default function Toast({ message, onClose }) {
if (!message) return null;
return (
<div className="toast" role="status" aria-live="polite" aria-atomic="true">
<div className="toast__msg">{message}</div>
<Button variant="ghost" onClick={onClose} aria-label="Close message">
✕
</Button>
</div>
);
}