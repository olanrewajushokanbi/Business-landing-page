import "./style.css";
import { Menu } from "lucide-react";
function App() {
  return (
    <div>
      <title>GafarWeb | Modern Web Design & Development</title>
      <nav className="navbar">
        <div className="container nav-content">
          <img
            src="business-landing/image-6.jpg"
            className="business-logo"
          ></img>

          <ul className="nav-links">
            <li> Home</li>
            <a href="#about">
              <li>About</li>
            </a>
            <a href="#service">
              <li>Services</li>
            </a>

            <a href="#contact">
              <li>Contact</li>
            </a>
          </ul>
          <button className="btn">Get Started</button>
          <div className="logo-menu">
            <Menu size={45} color="black" className="sidebar" />
            <nav className="logo-nav">
              <a href="/">Home</a>
              <a href="#about">About</a>
              <a href="#service">Services</a>

              <a href="#contact">Contact</a>
            </nav>
          </div>
        </div>
      </nav>
      {/*Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>We provide Digital Solutions for Your Business</h1>

          <p>
            Grow your business with our cutting-edge digital solutions.We help
            you reach your goals with our expert services
          </p>
          <button className="primary-btn">Get Started</button>
        </div>

        <div className="hero-img">
          <img
            className="img-hero"
            src="/business-landing-hero.jpg"
            alt="hero"
          ></img>
        </div>
      </section>
      {/* */}
      <section className="about" id="about">
        <div className="about-text">
          <h2>About Us</h2>

          <p>
            We are a passionate team dedicated to delivering the best digital
            solutions for your business. Our mission is to drive your success
            through novative technology & creative strategies We are a team
            dedicated to building modern and responsive websites that help
            businesses grow online.
          </p>
          <button className="secondary-btn">Learn More</button>
        </div>

        <div className="about-box">
          <div className="about-box2">
            <div className="about-style">
              {" "}
              <i className="fa-solid fa-house icon"></i>
              <p className="experience-text">10+ Years Experience</p>
            </div>
            <div className="about-style">
              <i className="fa-solid fa-circle-user icon"></i>
              <p className="experience-text">500+ Clients</p>
            </div>
            <div className="about-style">
              <i className="fa-solid fa-file icon"></i>
              <p className="experience-text">100+ Projects</p>
            </div>
          </div>
        </div>
      </section>
      <section className="service" id="service">
        <div className="service-header">Our Service</div>
        <div className="service-note">
          We offer a wide range of services to help your business grow
        </div>
        <div className="service-details-grid">
          <div className="service-details">
            <img
              className="service-image"
              src="business-landing/Web Design.jpg"
            ></img>
            <div className="service-name">Web Design</div>
            <div className="service-description">
              Clean and modern designs that match your brand identity
            </div>
          </div>

          <div className="service-details">
            <img
              className="service-image"
              src="business-landing/Web Development.jpg"
            ></img>
            <div className="service-name">Web Development</div>
            <div className="service-description">
              Fast and responsive website built for all devices.
            </div>
          </div>

          <div className="service-details">
            <img
              className="service-image"
              src="business-landing/UX Design.jpg"
            ></img>
            <div className="service-name">UI/UX Design</div>
            <div className="service-description">
              Simple and intuitive designs focused on user experience.
            </div>
          </div>
          <div className="service-details">
            <img
              className="service-image"
              src="business-landing/Website Optimization.jpg"
            ></img>
            <div className="service-name">Website Optimisation</div>
            <div className="service-description">
              Improving speed,performance, and search engine visibility
            </div>
          </div>
          <div className="service-details">
            <img
              className="service-image"
              src="business-landing/E-commerce Development.jpg"
            ></img>
            <div className="service-name">E-commerce Development</div>
            <div className="service-description">
              Online stores designed to sell and grow your business
            </div>
          </div>
        </div>
      </section>
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="why-choose-us-container">
            <div className="choose-us-heading">Why Choose Us</div>
            <div className="choose-us-subheading">What Sets Us Apart?</div>
            <div className="why-choose-us-grid">
              <div className="why-choose-us-details">
                <p className="why">PRODUCTIZED SERVICES</p>
                <p className="why-details">
                  Ditch developer management hassle. We deliver a tailored
                  solution, covering everything from ideation to maintenanace
                </p>
              </div>
              <div className="why-choose-us-details">
                <p className="why">Transparent communication</p>
                <p className="why-details">
                  Stayinformed every step of the way with clear communication
                  and progress updates
                </p>
              </div>
              <div className="why-choose-us-details">
                <p className="why">scalable solution</p>
                <p className="why-details">
                  We adapt to your growing needs, ensuring a seamless team
                  expansion
                </p>
              </div>

              <div className="why-choose-us-details">
                <p className="why">24/7 SUPPORT & UNLIMITED REQUESTS</p>
                <p className="why-details">
                  Get the help you need, whenever you need it without worrying
                  about limits
                </p>
              </div>
            </div>
          </div>
          <div className="user-info-container">
            <div className="user-contact-heading">Contact Us</div>
            <p className="user-contact-subheading">
              Get in touch with us for free consultation
            </p>
            <form
              action="malito:olanrewajushokanbi@gmail.com"
              method="POST"
              encType="text/plain"
              className="form"
            >
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  name="name"
                  className="contact-name"
                  required
                ></input>
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Your Email"
                  name="email"
                  required
                  className="contact-name"
                ></input>
              </div>

              <div>
                <textarea
                  placeholder="Your Message"
                  name="message"
                  required
                  className="contact-textarea"
                />
              </div>

              <div>
                <button type="submit" className="send-message">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
