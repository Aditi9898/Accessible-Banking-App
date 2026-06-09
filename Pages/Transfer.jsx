import { useState } from "react";
import Card from "../components/Card";
import Field from "../Components/Field";
import Button from "../components/Button";
import { MOCK_ACCOUNTS, formatGBP } from "../data/mock";


export default function Transfer({ onDone, setToast }) {
const [fromId, setFromId] = useState(MOCK_ACCOUNTS[0].id);
const [toName, setToName] = useState("");
const [amount, setAmount] = useState("");
const [reference, setReference] = useState("");


const fromAcc = MOCK_ACCOUNTS.find((a) => a.id === fromId);


const onSubmit = (e) => {
e.preventDefault();
const amt = Number(amount);


if (!toName.trim()) return setToast("Please enter who you are sending money to.");
if (!Number.isFinite(amt) || amt <= 0) return setToast("Please enter a valid amount.");
if (amt > fromAcc.balance) return setToast("Not enough balance for this transfer.");


setToast(`Transfer scheduled: ${formatGBP(amt)} to ${toName}.`);
setToName("");
setAmount("");
setReference("");
};


return (
<Card title="Send money">
<p className="p">A simple transfer screen with clear labels and big tap targets.</p>


<form className="form" onSubmit={onSubmit} aria-label="Send money form">
<div className="grid2">
<Field id="from" label="From account">
<select id="from" className="input" value={fromId} onChange={(e) => setFromId(e.target.value)}>
{MOCK_ACCOUNTS.map((a) => (
<option key={a.id} value={a.id}>{a.name} ({a.number})</option>
))}
</select>
</Field>


<Field id="to" label="Send to" hint="Person or company name">
<input id="to" className="input" value={toName} onChange={(e) => setToName(e.target.value)} />
</Field>


<Field id="amt" label="Amount" hint="Example: 25">
<input
id="amt"
className="input"
inputMode="decimal"
value={amount}
onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
/>
</Field>
<Field id="ref" label="Reference (optional)" hint="Example: Gift">
<input id="ref" className="input" value={reference} onChange={(e) => setReference(e.target.value)} />
</Field>
</div>


<div className="row">
<Button type="submit">Confirm</Button>
<Button type="button" variant="ghost" onClick={onDone}>Back</Button>
</div>


<div className="note">FYI- This is a prototype no real money moves.</div>
</form>
</Card>
);
}