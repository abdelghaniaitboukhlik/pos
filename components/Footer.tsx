"use client";

import "./Footer.css";
import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="footer">

      <div className="footer-container">

        <div className="footer-content">

          {/* LOGO + DESCRIPTION */}
          <div className="footer-box">
            <div className="footer-logo">
              <Image
                src="/savora.png"
                width={45}
                height={45}
                alt="Savora Logo"
              />

              <h2>Savora</h2>
            </div>

            <p>
              Experience delicious food and a warm atmosphere
              at Savora Restaurant.
            </p>
          </div>

          {/* CONTACT */}
          <div className="footer-box">
            <h3>Contact Us</h3>

            <p>📞 +212000000000</p>
            <p>📧 savora@gmail.com</p>
            <p><a href="https://maps.app.goo.gl/4S5pQwhxBvs5F78e8">🚩</a> Beni Mellal, Morocco</p>
          </div>

          {/* SOCIAL MEDIA */}
          <div className="footer-box">
            <h3>Follow Us</h3>

            <div className="social-links">

              <a href="https://www.facebook.com/">Facebook</a>
              <a href="https://www.instagram.com/">Instagram</a>
              <a href="https://www.tiktok.com/">TikTok</a>
              <a href="https://x.com/?lang=fr">X</a>

            </div>
          </div>

        </div>

        <hr />

        <p className="copyright">
          © 2026 Savora . All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}