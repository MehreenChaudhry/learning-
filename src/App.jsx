// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'



import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">

       <div className="logo">
  <img
    src="images/rujoo-logo.png"
    alt="RUJOO Online Quran Institute"
    className="footer-logo"
  />
  <span>رُجُوع</span>
</div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#courses">Courses</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

       <a
  href="https://wa.me/923085038455?text=Assalamualaikum%2C%20I%20want%20to%20join%20RUJOO%20Quran%20classes."
  target="_blank"
  rel="noreferrer"
  className="join-btn"
>
  Join Classes
</a>

      </nav>

    {/*  <nav> EMD </nav> */}

<section className="hero" id="home">

  <div className="hero-content">

    <span className="hero-tag">
      WELCOME TO RUJOO
    </span>

    <h1>
      Come Closer to the
      <span> Holy Quran</span>
    </h1>

    <p>
      A beautiful journey towards learning
      the words of Allah. Join us to learn
      Quran with love, care and understanding.
    </p>

    <a href="#courses" className="hero-btn">
  Start Learning
       </a>

  </div>

  <div className="hero-image">
    <img
      src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800"
      alt="Holy Quran"
    />
  </div>

</section>

{/*  Home end here */}

{/* About Section */}

<section className="about" id="about">

  <div className="about-content">

    <span className="section-tag">
      ABOUT RUJOO
    </span>

    <h2>
      A Journey Towards
      <span> The Quran</span>
    </h2>

    <p>
      RUJOO is an online Quran learning
      institute created to make Quran
      education accessible to everyone.
    </p>

    <p>
      Our mission is simple: to encourage
      people to open the Holy Quran,
      learn its words and build a
      beautiful connection with it.
    </p>

    <p>
      We believe that financial difficulties
      should never become a barrier
      to learning the Quran.
    </p>

  </div>

  <div className="about-box">

    <h3>Our Mission</h3>

    <p>
      To become a means of connecting
      people with the words of Allah.
    </p>

    <span>رُجُوع</span>

  </div>

</section>
   

   {/*  */}


{/* Courses Section */}

<section className="courses" id="courses">

  <div className="courses-heading">
    <span className="section-tag">
      WHAT WE TEACH
    </span>

    <h2>Our Quran Courses</h2>

    <p>
      Learn the Quran step by step with
      guidance and care.
    </p>
  </div>

  <div className="course-container">

    <div className="course-card">
      <div className="course-icon">📖</div>
      <h3>Noorani Qaida</h3>
      <p>
        Learn Arabic letters and basic
        Quran reading from the beginning.
      </p>
    </div>

    <div className="course-card">
      <div className="course-icon">☪</div>
      <h3>Nazra Quran</h3>
      <p>
        Learn to read the Holy Quran
        correctly with regular practice.
      </p>
    </div>

    <div className="course-card">
      <div className="course-icon">🤲</div>
      <h3>Six Kalimas</h3>
      <p>
        Learn and memorize the six
        important Kalimas.
      </p>
    </div>

    <div className="course-card">
      <div className="course-icon">🕌</div>
      <h3>Namaz & Duas</h3>
      <p>
        Learn the method of Salah
        and daily Islamic supplications.
      </p>
    </div>

    <div className="course-card">
      <div className="course-icon">✨</div>
      <h3>Quran with Tajweed</h3>
      <p>
        Learn Quran recitation with
        proper pronunciation and rules.
      </p>
    </div>

    <div className="course-card">
      <div className="course-icon">📚</div>
      <h3>Hifz-ul-Quran</h3>
      <p>
        Memorize the Holy Quran with
        regular revision and guidance.
      </p>
    </div>

  </div>

</section>
{/*  */}


{/* Teaching Method Section */}

<section className="teaching">

  <div className="teaching-heading">
    <span className="section-tag">
      LEARNING MADE SIMPLE
    </span>

    <h2>How We Teach</h2>

    <p>
      Learn Quran from the comfort
      of your home.
    </p>
  </div>

  <div className="teaching-container">

    <div className="teaching-card">
      <div className="teaching-icon">💬</div>

      <h3>WhatsApp Classes</h3>

      <p>
        Connect with us through WhatsApp
        for convenient online Quran lessons.
      </p>
    </div>

    <div className="teaching-card">
      <div className="teaching-icon">💻</div>

      <h3>Zoom Classes</h3>

      <p>
        Join live Quran learning sessions
        through Zoom from anywhere.
      </p>
    </div>

  </div>

</section>
{/*  */}

<section className="why-rujoo">
  <div className="why-heading">
    <span className="section-tag">WHY CHOOSE US</span>
    <h2>Why Learn With RUJOO?</h2>
    <p>A welcoming place to begin your journey with the Holy Quran.</p>
  </div>

  <div className="why-container">
    <div className="why-card">
      <h3>🌍 Learn From Anywhere</h3>
      <p>Join online Quran classes from anywhere in the world.</p>
    </div>

    <div className="why-card">
      <h3>💚 Learn With Care</h3>
      <p>Friendly guidance with patience, care and dedication.</p>
    </div>

    <div className="why-card">
      <h3>📖 Beginner Friendly</h3>
      <p>Start learning Quran step by step, even from the basics.</p>
    </div>
  </div>
</section>
{/*            */}
<section className="welcome-section">
  <div className="welcome-content">
    <span className="section-tag">EVERYONE IS WELCOME</span>

    <h2>
      Your Journey With The Quran
      <span> Starts Here</span>
    </h2>

    <p>
      You don't need to be perfect to start learning.
      You just need the willingness to take the first step.
      Financial difficulties should never stop anyone
      from learning the Holy Quran.
    </p>

    <h3>Come closer to the Quran, one step at a time.</h3>
  </div>
</section>
{/* Contact Section */}

<section className="contact" id="contact">

  <div className="contact-heading">
    <span className="section-tag">
      JOIN RUJOO
    </span>

    <h2>Begin Your Quran Journey</h2>

    <p>
      Take the first step towards learning
      the Holy Quran. We welcome children
      and female students.
    </p>
  </div>

  <div className="contact-box">

    <h3>Ready to Start Learning?</h3>

    <p>
      Contact us for class details,
      timings and admission information.
    </p>

    <a
      href="https://wa.me/+923085038455"
      target="_blank"
      rel="noreferrer"
      className="whatsapp-btn"
    >
      Chat on WhatsApp
    </a>

    <span>
      Online Classes Available Worldwide
    </span>

  </div>

</section>
{/* kjoin */}


{/* Footer Section */}


{/* Footer Section */}

<footer className="footer">

  <div className="footer-container">

    {/* Footer About */}

    <div className="footer-about">

      <img
        src="images/rujoo-logo.png"
        alt="RUJOO Online Quran Institute"
        className="footer-logo"
      />

      <p>
        An online Quran learning institute
        dedicated to connecting hearts
        with the words of Allah.
      </p>

    </div>

    {/* Quick Links */}

    <div className="footer-links">

      <h3>Quick Links</h3>

      <a href="#home">Home</a>
      <a href="#about">About Us</a>
      <a href="#courses">Our Courses</a>
      <a href="#contact">Contact</a>

    </div>

    {/* Our Courses */}

    <div className="footer-courses">

      <h3>Our Courses</h3>

      <p>Noorani Qaida</p>
      <p>Nazra Quran</p>
      <p>Six Kalimas</p>
      <p>Namaz & Duas</p>
      <p>Quran with Tajweed</p>
      <p>Hifz-ul-Quran</p>

    </div>

  </div>

  {/* Footer Bottom */}

  <div className="footer-bottom">

    <p>
      © 2026 RUJOO Online Quran Institute.
      All Rights Reserved.
    </p>

    <span>
      Come closer to the Quran.
    </span>

  </div>

</footer>


    </div>
  );
}

export default App;
