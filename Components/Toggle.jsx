export default function Toggle({ label, checked, onChange }) {
return (
<label className="toggle">
<span className="toggle__label">{label}</span>
<input
type="checkbox"
checked={checked}
onChange={(e) => onChange(e.target.checked)}
aria-label={label}
/>
<span className="toggle__ui" aria-hidden="true" />
</label>
);
}