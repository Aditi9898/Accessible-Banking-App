import Card from "../components/Card";
import Field from "../components/Field";
import Button from "../components/Button";


export default function SignIn({ pin, setPin, onSignIn }) {
return (
<Card title="Sign in">
<p className="p">Prototype login: enter any <strong>4-digit</strong> PIN.</p>
<div className="grid2">
<Field id="pin" label="PIN" hint="Enter 4 digits">
<input
id="pin"
className="input"
inputMode="numeric"
autoComplete="one-time-code"
value={pin}
onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
aria-label="PIN, four digits"
/>
</Field>
<div className="field" style={{ alignSelf: "end" }}>
<Button onClick={onSignIn}>Sign in</Button>
</div>
</div>


<div className="note">Tip: Open <strong>Accessibility</strong> to adjust text size, contrast, and voice.</div>
</Card>
);
}