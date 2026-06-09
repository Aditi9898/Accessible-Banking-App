export default function HelpCard({ title, text }) {
return (
<div className="card help">
<h3>{title}</h3>
<p>{text}</p>
</div>
);
}