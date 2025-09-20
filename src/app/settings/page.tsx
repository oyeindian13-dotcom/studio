
import { Phone, Mail, MapPin, Clock, Star, Map, MessageSquare, Instagram, Globe } from 'lucide-react';
import './settings.css';

export default function SettingsPage() {
  return (
    <div className="container-settings">
        <header>
            <h1>AMAN JEWELLERS</h1>
            <p>Exquisite Jewelry For Every Occasion</p>
        </header>
        
        <div className="contact-info">
            <h2>Contact Information</h2>
            <p><Phone /> +91-8858874858, 9336785250</p>
            <p><Mail /> info@amansonar.in</p>
        </div>
        
        <div className="address">
            <p><MapPin /> Dhoomanganj, Prayagraj, Uttar Pradesh 211011</p>
        </div>
        
        <div className="timings">
            <p><Clock /> <strong>Open Hours:</strong> Every day 10:00 AM to 7:00 PM</p>
        </div>
        
        <a href="https://g.page/r/CZJtUHZ48aROEAE/review" className="review-button" target="_blank" rel="noopener noreferrer">
            <Star /> Click here to leave us a review on Google!
        </a>
        
        <div className="map-container">
            <h3>Find Us Here</h3>
            <p>Get directions to our store</p>
            <a href="https://maps.app.goo.gl/ewqDLGsVByKsVkHGA" className="map-button" target="_blank" rel="noopener noreferrer">
                <Map /> Get Directions
            </a>
        </div>
        
        <h2>FOLLOW US ON</h2>
        <div className="social-links">
            <a href="https://wa.me/918858874858" className="social-link" target="_blank" rel="noopener noreferrer">
                <div className="social-icon">
                    <MessageSquare size={30} />
                </div>
                <span>WHATSAPP</span>
            </a>
            <a href="https://www.instagram.com/aman_jewellers_prayagraj?igsh=aWJuMjByY2hxOW1r" className="social-link" target="_blank" rel="noopener noreferrer">
                <div className="social-icon">
                    <Instagram size={30} />
                </div>
                <span>INSTAGRAM</span>
            </a>
            <a href="https://www.amansonar.in" className="social-link" target="_blank" rel="noopener noreferrer">
                <div className="social-icon">
                    <Globe size={30} />
                </div>
                <span>WEBSITE</span>
            </a>
        </div>
        
        <div className="bank-details">
            <div className="bank-header">
                <div className="sbi-svg-logo">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="80" height="80">
                        <defs>
                            <style>
                                {`
                                .sbi-cls-1 { fill: #2e2c76; stroke: #000; stroke-miterlimit: 22.93; stroke-width: .39px; }
                                .sbi-cls-1, .sbi-cls-2 { fill-rule: evenodd; }
                                .sbi-cls-2 { fill: #22b3e8; }
                                `}
                            </style>
                        </defs>
                        <path className="sbi-cls-2" d="M97.55,127.64c0-18.55-15.04-33.58-33.58-33.58s-33.58,15.04-33.58,33.58,13.77,32.46,31.33,33.58v-25.99c-3.23-.98-5.62-3.93-5.62-7.59,0-4.22,3.51-7.73,7.87-7.73s7.87,3.51,7.87,7.73c0,3.65-2.39,6.6-5.76,7.59v25.99c17.56-1.12,31.47-15.74,31.47-33.58h0Z"/>
                        <path className="sbi-cls-1" d="M145.14,113.64c2.04-4.07,4.07-8.14,6.11-12.21-11.56-10.81-33.52-10.33-40.68,5.14-1.91,4.12-1.84,8.69-.02,13.5,.88,2.32,2.46,5.21,4.97,7.28,1.28,1.06,6.21,3.5,10.20,5.31,3.73,1.69,8.86,2.9,11.22,6.23,2.69,3.81,1.03,8.51-5.22,9.36-3.50,.48-8.71-.98-16.47-7.24-2.74,3.58-5.47,7.16-8.21,10.74,26.11,22.77,50.22,2.83,44.57-14.89-1.43-4.50-4.39-7.96-8.04-10.60-5.66-4.08-11.56-5.19-15.50-6.91-7.39-3.22-6.34-12.28,3.90-11.73,6.48,.35,8.56,2.20,13.19,6.02h0Z"/>
                        <path className="sbi-cls-1" d="M158.37,94.03h25.32c8.51,0,18.49,7.40,18.49,16.23,0,2.04,.14,3.57,0,5.94-.28,4.69-4.60,9.94-7.39,9.94,4.34,0,8.67,6.21,9.73,10.51,2.58,10.44-2.90,25.31-20.84,25.31h-25.32V94.03h0Zm13.58,12.40h9.95c3.73,0,6.79,3.17,6.79,7.04v1.01c0,3.32-2.62,6.03-5.82,6.03h-4.11v12.56h4.79c4.33,0,7.87,3.67,7.87,8.16h0c0,4.49-3.54,8.16-7.87,8.16h-11.61v-42.98h0Z"/>
                        <polygon className="sbi-cls-1" points="211.30 94.03 225.61 94.03 225.61 161.97 211.30 161.97 211.30 94.03 211.30 94.03"/>
                    </svg>
                </div>
                <h3>STATE BANK OF INDIA</h3>
            </div>
            
            <div className="bank-info">
                <strong>Bank Name:</strong>
                <span>STATE BANK OF INDIA</span>
            </div>
            <div className="bank-info">
                <strong>Account Name:</strong>
                <span>AMAN JEWELLERS</span>
            </div>
            <div className="bank-info">
                <strong>Account No:</strong>
                <span>44102705816</span>
            </div>
            <div className="bank-info">
                <strong>IFSC Code:</strong>
                <span>SBINO002576</span>
            </div>
            <div className="bank-info">
                <strong>Branch:</strong>
                <span>MANUARI BAZAR</span>
            </div>
        </div>
        
        <footer>
            <p>© 2024 Aman Jewellers. All Rights Reserved.</p>
        </footer>
    </div>
  );
}
