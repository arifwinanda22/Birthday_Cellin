import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Music, Gift, Star, X } from 'lucide-react';
import './App.css';
import Bunga from './Bunga';

// --- MODAL 1: VOUCHER ---
const SurpriseModal = ({ isOpen, onClose, onNextSurprise }) => {
  return (
    <motion.div 
      className="modal-overlay"
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      style={{ zIndex: 10000 }}
      onClick={onClose}
    >
      <motion.div 
        className="modal-content"
        initial={{ scale: 0.8, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          <X size={24}/>
        </button>
        <h2 style={{color: '#d63384'}}>Happy 21st Birthday, Sayang! 🎂</h2>
        <p className="modal-text">
          Di hari spesial ini, aku cuma mau bilang terima kasih sudah lahir ke dunia.
          You are my favorite bloom. I Love You! ❤️
        </p>
        <div className="gift-box">🎁 (Voucher Surpriseee!)</div>
        <button className="next-surprise-btn" onClick={onNextSurprise}>
          Buka Kejutan Lainnya dongg hihi 💝
        </button>
      </motion.div>
    </motion.div>
  );
};

// --- MODAL 2: BUNGA ---
const SecondSurpriseModal = ({ isOpen, onClose }) => {
  return (
    <motion.div 
      className="modal-overlay"
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      style={{ zIndex: 10002 }}
      onClick={onClose}
    >
      <motion.div 
        className="modal-content extra-surprise"
        initial={{ y: 50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          <X size={24}/>
        </button>
        
        <h2>🌸 Special Flower for You 🌸</h2>

        <div className="flower-container-animation">
          <Bunga />
        </div>

        <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#555' }}>
          Semoga harimu selalu indah dan mekar seperti bunga ini.
          Jangan lupa senyum hari ini yaa, my babyku cantikkuu!!
        </p>
      </motion.div>
    </motion.div>
  );
};

function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [showSecondSurprise, setShowSecondSurprise] = useState(false);

  // Fungsi untuk memicu Confetti + Modal
  const triggerSurprise = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    setShowSurprise(true);
  };

  // Fungsi untuk buka modal kedua
  const handleNextSurprise = () => {
    console.log('🎉 Button clicked!');
    setShowSurprise(false);
    setTimeout(() => {
      console.log('🌸 Opening flower modal...');
      setShowSecondSurprise(true);
      triggerSurprise();
    }, 600);
  };

  return (
    <div className="container">
      {/* --- NAVBAR --- */}
      <nav className="navbar">
        <div className="logo">Cellin's Day ❤️</div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Memories</li>
          <li>Wishes</li>
        </ul>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="hero">
        <video className="video-bg" autoPlay loop muted playsInline> 
          <source src="/Video_Birthday_Cellin.mp4" type="video/mp4" />
          Browser kamu tidak mendukung video tag.
        </video>
       
        <div className="hero-overlay">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <h1>THIS BEAUTIFUL GIRL HAS TURN 21st THIS YEAR, LETS CELEBRATE 🥳 </h1>
            <p>Happy Birthday to the girl who makes every season feel like spring.</p>
            <button className="cta-button" onClick={triggerSurprise}>
              Open Your Gift
            </button>
          </motion.div>
        </div>
      </header>

      {/* --- GRID SECTION --- */}
      <section className="section grid-section">
        <div className="section-header">
          <h2>Ini adalah foto foto pacarku yang sangat cantik dan aku sangat menyayanginyaa aaaaa</h2>
          <p>I LOVE YOU SO MUCH SELINA RAMADANTI.</p>
        </div>
        
        <div className="grid-container">
          {[
            { title: "My Queen", img: "/Foto_Cellin1.jpg" },
            { title: "She Blooms", img: "/FotoCellin2.jpg" },
            { title: "The Special", img: "/FotoCellin3.jpg" },
            { title: "Love, Loudly", img: "/FotoCellin4.jpg" },
            { title: "Sweetest Smile", img: "/FotoCellin5.jpg" }, 
            { title: "My Partner", img: "/FotoCellin6.jpg" }, 
            { title: "So Beautifulll aaaaa", img: "/FotoCellin7.jpg" }, 
            { title: "This is pap for me when she wants to go home, imagine it 🥹", img: "/FotoCellin8.jpg" }, 
            { title: "This is her bored face but still looks good for mee", img: "/FotoCellin9.jpg" },
            { title: "Forever Us", img: "/FotoCellin10.jpg" } 
          ].map((item, index) => (
            <motion.div 
              key={index}
              className="grid-item"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <img 
                src={item.img} 
                alt={item.title}
                onError={(e) => {e.target.src = "https://via.placeholder.com/300?text=No+Image"}}
              />
              <h3>{item.title}</h3>
            </motion.div>
          ))}
        </div>

        {/* --- KATA-KATA BARU DI BAWAH FOTO --- */}
        <motion.div 
          className="gallery-caption"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>
            "From your silly faces to your stunning looks, I fall in love with every version of you.
            Let's capture a million more memories like these, just you and me." 📸❤️
          </p>
        </motion.div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="section features-section">
        <div className="section-header">
          <h2>My Wish For You Babyyy</h2>
          <p>Doa-doa terbaik khusus untuk kamu yang paling spesial.</p>
        </div>
        <div className="features-grid">
          {[
            { 
              icon: <Heart color="#d63384"/>, 
              title: "Makin Bahagia", 
              desc: "Semoga harimu selalu dipenuhi tawa, senyum manis, dan hal-hal baik yang bikin hati senang." 
            },
            { 
              icon: <Star color="#ffc107"/>, 
              title: "Makin Bersinar", 
              desc: "Di usia 21 ini, semoga kamu makin percaya diri, makin dewasa, dan pesonamu makin memancar!" 
            },
            { 
              icon: <Gift color="#198754"/>, 
              title: "Rezeki Lancar", 
              desc: "Semoga segala impian dan cita-citamu dimudahkan jalannya. Semangat terus kejar mimpimu ya!" 
            },
            { 
              icon: <Music color="#0d6efd"/>, 
              title: "Kita Selamanya", 
              desc: "Semoga kita bisa terus bareng, saling support, dan merayakan banyak ulang tahun lagi ke depannya." 
            }
          ].map((feat, index) => (
            <div className="feature-card" key={index}>
              <div className="icon-box">{feat.icon}</div>
              <h4>{feat.title}</h4>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- TESTIMONIAL/MESSAGE SECTION --- */}
      <section className="section message-section">
        <div className="message-content">
          <div className="stars">★★★★★</div>
          <blockquote>
            "Beautiful soul, delivered right on time into my life. 
            She loved me—and so did I. Thank you for making my life perfect!"
          </blockquote>
          <div className="author">
            <img src="/FotoKerenArip.jpg" alt="Boyfriend" />
            <span>Your Handsome Boyfriend</span>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <h3>Join Our Journey</h3>
            <p>Let's make more memories, travel to new places, and grow old together.</p>
            <div className="input-group">
              <input type="text" placeholder="Write a wish for my girlfriend" />
              <button>SEND</button>
            </div>
          </div>
          <div className="footer-right">
            <p>Contacts: +62 811111111</p>
            <p>Social: @ariflubis._ (Jangan lupa follow yaa.. hihi)</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2025 Made with love for My Cellin ❤️.
        </div>
      </footer>

      {/* ===== MODALS ===== */}
      <AnimatePresence mode="wait">
        {showSurprise && (
          <SurpriseModal 
            key="modal1"
            isOpen={showSurprise} 
            onClose={() => setShowSurprise(false)} 
            onNextSurprise={handleNextSurprise} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {showSecondSurprise && (
          <SecondSurpriseModal 
            key="modal2"
            isOpen={showSecondSurprise} 
            onClose={() => setShowSecondSurprise(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;