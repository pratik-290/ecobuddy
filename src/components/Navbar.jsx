import { getCities, getAreas } from "../api/envApi";

export default function Navbar({
  lang,
  setLang,
  city,
  setCity,
  area,
  setArea,
  t,
}) {
  const cities = getCities();
  const areas = getAreas(city);

  return (
    <div className="navbar">
      <div className="container navbar-inner">

        <div className="brand">
          <img className="brand-logo" src="/ecobuddy-logo.png" alt="EcoBuddy" />

          <div className="brand-text">
            <div className="brand-title">EcoBuddy</div>
            <div className="brand-sub">Your smart environmental companion</div>
          </div>
        </div>

        <div className="nav-controls">
          <select className="pill" value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>

          <select
            className="pill"
            value={city}
            onChange={(e) => {
              const nextCity = e.target.value;
              setCity(nextCity);
              setArea(getAreas(nextCity)[0]);
            }}
          >
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select className="pill" value={area} onChange={(e) => setArea(e.target.value)}>
            {areas.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

      </div>
    </div>
  );
}