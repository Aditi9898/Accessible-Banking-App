export default function Card({ title, children, actions }) {
return (
<section className="card" aria-label={title}>
<div className="card__head">
<h2 className="h2">{title}</h2>
{actions ? <div className="card__actions">{actions}</div> : null}
</div>
<div className="card__body">{children}</div>
</section>
);
}