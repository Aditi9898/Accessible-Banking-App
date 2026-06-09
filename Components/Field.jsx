export default function Field({ id, label, hint, children }) {
return (
<div className="field">
<label className="label" htmlFor={id}>
{label}
</label>
{hint ? <div className="hint">{hint}</div> : null}
{children}
</div>
);
}