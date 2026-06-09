import Card from "../components/Card";


export default function Help() {
return (
<Card title="Help">
<div className="helpGrid">
<div className="helpCard">
<div className="helpTitle">Need support?</div>
<p className="p">Call <strong>0800 000 000</strong> (example).</p>
<div className="note">In a real app, this links to official bank support.</div>
</div>


<div className="helpCard">
<div className="helpTitle">Common questions</div>
<ul className="bullets">
<li>How do I increase text size? Go to Accessibility.</li>
<li>How do I turn on voice? Enable Voice feedback.</li>
<li>Pressed the wrong thing? Use Back—nothing is final until Confirm.</li>
</ul>
</div>


<div className="helpCard">
<div className="helpTitle">Safety tips</div>
<ul className="bullets">
<li>Never share your PIN.</li>
<li>Beware of calls asking for codes.</li>
<li>Use trusted devices and networks.</li>
</ul>
</div>
</div>
</Card>
);
}