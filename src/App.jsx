import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <section className="page">
      <h2>Clima hoy</h2>
      <p>
        el clima es el estado de la atmósfera en un lugar y momento específicos.
        Factores como la temperatura, la humedad, el viento y la probabilidad de
        lluvia influyen directamente en nuestras actividades diarias.
      </p>
      <p>
        cnsultar el clima nos ayuda a planear mejor nuestro día, elegir la ropa
        adecuada y tomar precauciones ante cambios bruscos como tormentas o
        temperaturas extremas.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="page">
      <h2>Acerca del clima</h2>
      <p>
        El clima se diferencia del tiempo atmosférico en que se analiza a largo
        plazo. Por ejemplo, cuando decimos que una región es cálida o lluviosa,
        estamos hablando de su clima.
      </p>
      <p>
        Estudiar el clima es importante para la agricultura, la economía y la
        prevención de desastres naturales.
      </p>
    </section>
  );
}

function Contact() {
  return (
    <section className="page">
      <h2>Contacto</h2>
      <p>
        <h3>Espitia Verdugo Marlon Jose</h3>
        6677801483
        mj.espitia24@info.uas.edu.mx
      </p>
    </section>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <h1>Sitio del clima </h1>
      <div className="links">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/about"> Acerca</NavLink>
        <NavLink to="/contact"> Contacto</NavLink>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
