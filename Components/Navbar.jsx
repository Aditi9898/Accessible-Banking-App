export default function Navbar({ page, setPage, signedIn, onSignOut }) {
return (
<nav className="navbar" aria-label="Primary navigation">
<div className="navbar__brand">
<div className="logo" aria-hidden="true">AB</div>
<div>
<div className="brandTitle">Accessible Banking</div>
<div className="brandSub">Simple • Clear • Senior-friendly</div>
</div>
</div>


<div className="navbar__links">
<NavBtn active={page === "home"} onClick={() => setPage("home")}>Home</NavBtn>
<NavBtn active={page === "transfer"} onClick={() => setPage("transfer")}>Send Money</NavBtn>
<NavBtn active={page === "help"} onClick={() => setPage("help")}>Help</NavBtn>
<NavBtn active={page === "access"} onClick={() => setPage("access")}>Accessibility</NavBtn>


{signedIn ? (
<button className="navlink danger" onClick={onSignOut}>Sign out</button>
) : null}
</div>
</nav>
);
}


function NavBtn({ active, children, ...props }) {
return (
<button className={`navlink ${active ? "active" : ""}`} aria-current={active ? "page" : undefined} {...props}>
{children}
</button>
);
}