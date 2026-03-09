import "./Navbar.css";

export default function Navbar() {
  return (
    <nav>
      <div className="logo">
        <a href="">
          Res<span>ToranLakay</span>
        </a>
      </div>
      <div className="Link">
        <a href="">Acceuil</a>
        <a href="">Menu</a>
        <a href="">A propos</a>
        <a href="">Contact</a>
        <button className="Btn_rsv">Reserver</button>
      </div>
    </nav>
  );
}
