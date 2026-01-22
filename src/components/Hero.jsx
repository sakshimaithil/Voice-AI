import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="blob blue"></div>
      <div className="blob purple"></div>

      <h1>Voice AI</h1>

      <p className="subtitle">
        Create, customize, and deploy live Voice AI Agents with a stunning,
        intuitive interface.
      </p>

      <p className="highlight">
        Transform your customer interactions today.
      </p>

      <div className="hero-buttons">
        <button className="primary-btn">Get Started Free →</button>
        <button className="secondary-btn">Learn More</button>
      </div>

      <div className="scroll-text">Explore Features ↓</div>
    </section>
  );
}

export default Hero;
