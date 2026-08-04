// src/App.jsx
import React, { useState, useEffect } from 'react';
import './index.css';

// --- IMPORT LOGO ---
import logoEsc from './assets/logo-esc.jpg';

// --- IMPORT DIRECT FOTO ROSTER HOK ---
import fotoNaru from './assets/roster/naru.png';
import fotoDesky from './assets/roster/desky.png';
import fotoVannn from './assets/roster/vannn.png';
import fotoKamiyaw from './assets/roster/kamiyaw.png';
import fotoIkurisu from './assets/roster/ikurisu.png';
import fotoGessovin from './assets/roster/gessovin.png';
import fotoSyntharis from './assets/roster/syntharis.png';

// --- PLACEHOLDER / IMPORT FOTO MLBB ---
import fotoFazril from './assets/roster/fazril.png';
import fotoNicholas from './assets/roster/nicholas.png';
import fotoIbrahim from './assets/roster/ibrahim.png';
import fotoAlFath from './assets/roster/alfath.png';
import fotoAslam from './assets/roster/aslam.png';

import fotoCakra from './assets/roster/cakra.png';
import fotoAleen from './assets/roster/aleen.png';
import fotoMalik from './assets/roster/malik.png';
import fotoFathan from './assets/roster/fathan.png';
import fotoOwen from './assets/roster/owen.png';

import fotoAurel from './assets/roster/aurel.png';
import fotoMRival from './assets/roster/mrival.png';
import fotoAhmad from './assets/roster/ahmad.png';
import fotoHanuroby from './assets/roster/hanuroby.png';
import fotoEvan from './assets/roster/evan.png';

// --- PLACEHOLDER / IMPORT FOTO VALORANT ---
import fotoRois from './assets/roster/rois.png';
import fotoReagan from './assets/roster/reagan.png';
import fotoAkbar from './assets/roster/akbar.png';
import fotoJovan from './assets/roster/jovan.png';
import fotoNio from './assets/roster/nio.png';

import fotoAstha from './assets/roster/astha.png';
import fotoIdris from './assets/roster/idris.png';
import fotoFayyaz from './assets/roster/fayyaz.png';
import fotoIbnu from './assets/roster/rois.png';

// --- SLIDER IMAGES ---
import fotoSlider1 from './assets/foto/foto1.png';
import fotoSlider2 from './assets/foto/foto2.png';
import fotoSlider3 from './assets/foto/foto3.png';

// --- IMPORT FOTO DIVISI PENGURUS INTI ---
import fotoRamaPI from './assets/division/rama.png';
import fotoFazliPI from './assets/division/fazli.png';
import fotoSamPI from './assets/division/sam.png';
import fotoHanaPI from './assets/division/hana.png';
import fotoPrimaPI from './assets/division/prima.png';

// --- IMPORT FOTO DIVISI MANAGER ESPORT ---
import fotoZidaneMgr from './assets/division/zidane.png';
import fotoFaarisMgr from './assets/division/faaris.png';
import fotoPrimaMgr from './assets/division/prima.png';

// --- IMPORT FOTO DIVISI TALENT (CASTER) ---
import fotoKevinCaster from './assets/division/kevin.png';
import fotoSifaCaster from './assets/division/sifa.png';
import fotoShaqCaster from './assets/division/shaq.png';
import fotoChrisCaster from './assets/division/chris.png';
import fotoAhnafCaster from './assets/division/ahnaf.png';
import fotoRafiStreamer from './assets/division/rafi.png';
import fotoFionaStreamer from './assets/division/fiona.png';
import fotoAliyahStreamer from './assets/division/aliyah.png';
import fotoUmamStreamer from './assets/division/umam.png';

// --- IMPORT FOTO DIVISI EVENT (BPH) ---
import fotoMorenoEv from './assets/division/moreno.png';
import fotoJaqiEv from './assets/division/jaqi.png';
import fotoMalikEv from './assets/division/malik.png';

// --- IMPORT FOTO DIVISI EVENT (STAFF) ---
import fotoGustiEv from './assets/division/gusti.png';
import fotoKiranEv from './assets/division/kiran.png';
import fotoZubairEv from './assets/division/zubair.png';
import fotoPriscillaEv from './assets/division/priscilla.png';
import fotoMaxEv from './assets/division/max.png';
import fotoIqbalEv from './assets/division/iqbal.png';
import fotoHayuEv from './assets/division/hayu.png';
import fotoFaizEv from './assets/division/faiz.png';
import fotoDiraEv from './assets/division/dira.png';
import fotoAnyaEv from './assets/division/anya.png';
import fotoAlvinEv from './assets/division/alvin.png';

// --- IMPORT FOTO DIVISI COMMUNITY (BPH) ---
import fotoHilkimCom from './assets/division/hilkim.png';
import fotoFatehCom from './assets/division/fateh.png';

// --- IMPORT FOTO DIVISI COMMUNITY (STAFF) ---
import fotoElCom from './assets/division/el.png';
import fotoFiryalCom from './assets/division/firyal.png';
import fotoJazlanCom from './assets/division/jazlan.png';
import fotoKeisyaCom from './assets/division/keisya.png';
import fotoRasyaCom from './assets/division/rasya.png';

// --- IMPORT FOTO DIVISI DESIGN & CONTENT ---
import fotoHannahDc from './assets/division/hannah.png';
import fotoKikoDc from './assets/division/kiko.png';
import fotoChairulDc from './assets/division/chairul.png';
import fotoFadhilaDc from './assets/division/fadhila.png';
import fotoAurelDc from './assets/division/aurel.png';
import fotoShandyDc from './assets/division/shandy.png';
import fotoBilqisDc from './assets/division/bilqis.png';
import fotoNetaDc from './assets/division/neta.png';


// ==========================================
// KODE UTAMA: APP COMPONENT (GLOBAL RESPONSIVE)
// ==========================================
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleGlobalResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleGlobalResize);
    return () => window.removeEventListener('resize', handleGlobalResize);
  }, []);

  return (
    <div style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      overflowX: 'hidden',
      backgroundColor: '#050a0f',
      color: '#ffffff',
      width: '100%'
    }}>
      
      {/* 1. ORNAMEN BACKGROUND */}
      <div className="glow-cyan"></div>
      <div className="glow-coral"></div>
      
      <div className="ornament-lines">
        <div className="line line-1"></div>
        <div className="line line-2"></div>
        <div className="line line-3"></div>
      </div>
      
      <div className="ornament-dots">
        <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
        <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
      </div>

      {/* --- EFEK BINGKAI GRADASI DI PINGGIRAN LAYAR KIRI & KANAN --- */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: isMobile ? '4px' : '12px', // Mengecil di HP agar tidak mempersempit layar luar
        height: '100vh',
        background: 'linear-gradient(to bottom, #06b6d4, #ff4757, #06b6d4)',
        boxShadow: '0 0 25px rgba(6, 182, 212, 0.7)',
        zIndex: 9999,
        pointerEvents: 'none'
      }}></div>

      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: isMobile ? '4px' : '12px',
        height: '100vh',
        background: 'linear-gradient(to bottom, #ff4757, #06b6d4, #ff4757)',
        boxShadow: '0 0 25px rgba(255, 71, 87, 0.7)',
        zIndex: 9999,
        pointerEvents: 'none'
      }}></div>

      {/* 2. NAVBAR SECTION (RESPONSIF SANGAT PAS) */}
      <header style={{ 
        width: '100%', 
        position: 'sticky', 
        top: 0, 
        zIndex: 100, 
        background: 'rgba(5, 10, 15, 0.85)', 
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          width: '100%', 
          padding: isMobile ? '12px 15px' : '16px 30px',
          boxSizing: 'border-box'
        }}>
          
          {/* SISI KIRI: LOGO & NAMA */}
          <div 
            onClick={() => setCurrentPage('home')} 
            style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '14px', cursor: 'pointer' }}
          >
            <div style={{ width: isMobile ? '28px' : '40px', height: isMobile ? '28px' : '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img 
                src={logoEsc} 
                alt="UI ESC Logo" 
                style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
              />
            </div>
            <span className="header-title font-orbitron" style={{ fontSize: isMobile ? '14px' : '19px', fontWeight: '700', letterSpacing: '1px' }}>
              UI ESPORT
            </span>
          </div>
          
          {/* SISI KANAN: MENU NAVIGASI & TOMBOL DISCORD */}
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '12px' : '40px' }}>
            <nav style={{ display: 'flex', gap: isMobile ? '12px' : '24px' }}>
              <button 
                onClick={() => setCurrentPage('home')} 
                className={`font-orbitron ${currentPage === 'home' ? 'active' : ''}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: isMobile ? '13px' : '15px', fontWeight: currentPage === 'home' ? 'bold' : 'normal', color: currentPage === 'home' ? 'var(--neon-cyan)' : '#ffffff' }}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentPage('divisions')} 
                className={`font-orbitron ${currentPage === 'divisions' ? 'active' : ''}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: isMobile ? '13px' : '15px', fontWeight: currentPage === 'divisions' ? 'bold' : 'normal', color: currentPage === 'divisions' ? 'var(--neon-cyan)' : '#ffffff' }}
              >
                Divisions
              </button>
              <button 
                onClick={() => setCurrentPage('roster')} 
                className={`font-orbitron ${currentPage === 'roster' ? 'active' : ''}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: isMobile ? '13px' : '15px', fontWeight: currentPage === 'roster' ? 'bold' : 'normal', color: currentPage === 'roster' ? 'var(--neon-cyan)' : '#ffffff' }}
              >
                Roster
              </button>
            </nav>

            <a 
              href="https://discord.gg/sZD78exwK" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ textDecoration: 'none' }}
            >
              
              <span className="btn btn-cta-discord bg-gradient-logo font-orbitron" style={{ 
                padding: isMobile ? '6px 12px' : '10px 20px', 
                fontSize: isMobile ? '11px' : '13px',
                borderRadius: '6px',
                display: 'inline-block'
              }}>
                Join Discord
              </span>
            </a>
          </div>

        </div>
      </header>

      {/* 3. LOGIKA KONDISIONAL HALAMAN */}
      <div className="page-fade-in" style={{ 
        flexGrow: 1, 
        paddingLeft: isMobile ? '15px' : '50px', 
        paddingRight: isMobile ? '15px' : '50px', 
        boxSizing: 'border-box', 
        paddingBottom: '40px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {currentPage === 'home' && <HomePage changePage={setCurrentPage} />}
        {currentPage === 'divisions' && <DivisionsPage />}
        {currentPage === 'roster' && <RosterPage />}
      </div>

      {/* --- FOOTER TRADEMARK SECTION --- */}
      <footer style={{
        width: '100%',
        padding: isMobile ? '20px 15px' : '30px 40px',
        boxSizing: 'border-box',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        background: 'linear-gradient(to top, rgba(5, 10, 15, 0.8), transparent)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 'auto',
        zIndex: 10
      }}>
        <div className="font-orbitron" style={{
          fontSize: isMobile ? '11px' : '13px',
          letterSpacing: '1px',
          color: 'rgba(255, 255, 255, 0.4)',
          textAlign: 'center',
          lineHeight: '1.8'
        }}>
          © 2026 <span style={{ color: 'var(--neon-cyan)', fontWeight: '600' }}>UI ESPORT CLUB</span> - <span style={{ color: '#ff4757', fontStyle: 'italic' }}>We Are Student Athletes</span>
        </div>
      </footer>

    </div>
  );
}


// ==========================================
// A. KOMPONEN HALAMAN: HOME
// ==========================================
function HomePage({ changePage }) {
  const sliderImages = [fotoSlider1, fotoSlider2, fotoSlider3];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 5000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(interval);
    };
  }, [sliderImages.length]);

  return (
    <main className="container" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      textAlign: 'center',  
      paddingTop: isMobile ? '40px' : '100px',
      paddingBottom: '60px',
      width: '100%'
    }}>
      
      {/* --- HERO TEXT SECTION --- */}
      <section style={{ 
        minHeight: isMobile ? 'auto' : '70vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        width: '100%',
        marginBottom: isMobile ? '30px' : '0px'
      }}>
        <div className="hero-prefix font-orbitron" style={{ 
          letterSpacing: '1px', 
          marginBottom: '15px',
          fontSize: isMobile ? '11px' : '14px',
          color: 'var(--neon-cyan)'
        }}>
          // UNIVERSITAS INDONESIA OFFICIAL ESPORTS
        </div>
        
        <h1 className="hero-main-title font-orbitron" style={{ 
          fontSize: isMobile ? '32px' : 'clamp(40px, 8vw, 90px)', 
          lineHeight: '1.2', 
          marginBottom: '25px',
          fontWeight: '800'
        }}>
          WE ARE <br />
          <span className="text-gradient">STUDENT ATHLETE.</span>
        </h1>
        
        <p className="hero-description" style={{ 
          maxWidth: '800px', 
          margin: '0 auto 30px auto',
          fontSize: isMobile ? '14px' : '18px',
          lineHeight: '1.6',
          color: 'rgba(255, 255, 255, 0.7)'
        }}>
          Wadah resmi esports Universitas Indonesia. Kami membuktikan bahwa prestasi akademik yang cemerlang berjalan beriringan dengan kejayaan dan semangat kompetitif di arena digital.
        </p>
        
        {/* BUTTON AKSI UTAMA */}
        <div className="hero-actions" style={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row',
          gap: '15px', 
          justifyContent: 'center', 
          width: isMobile ? '100%' : 'auto',
          maxWidth: isMobile ? '280px' : 'none',
          marginBottom: '35px'
        }}>
          <button onClick={() => changePage('roster')} className="btn btn-primary bg-gradient-logo" style={{ width: '100%' }}>
            Explore Roster
          </button>
          <button onClick={() => changePage('divisions')} className="btn btn-secondary" style={{ width: '100%' }}>
            Meet Our Divisions
          </button>
        </div>

        {/* --- SOSIAL MEDIA & LINK KOLABORASI --- */}
        <div className="font-orbitron" style={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '18px' : '30px', 
          justifyContent: 'center', 
          alignItems: 'center',
          width: '100%',
          fontSize: isMobile ? '13px' : '14px',
          letterSpacing: '1px',
          marginTop: '10px'
        }}>
          <a 
            href="https://www.tiktok.com/@ui.esports?is_from_webapp=1&sender_device=pc" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ 
              color: '#06b6d4', 
              textDecoration: 'none', 
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textShadow: '0 0 8px rgba(6, 182, 212, 0.3)'
            }}
            onMouseEnter={(e) => { e.target.style.color = '#ff0050'; }}
            onMouseLeave={(e) => { e.target.style.color = '#06b6d4'; }}
          >
            <i className="fa-brands fa-tiktok"></i> Follow Our Tiktok
          </a>

          {!isMobile && <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>}

          <a 
            href="https://www.instagram.com/ui.esports?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ 
              color: '#ff4757', 
              textDecoration: 'none', 
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textShadow: '0 0 8px rgba(255, 71, 87, 0.3)'
            }}
            onMouseEnter={(e) => { e.target.style.color = '#e1306c'; }}
            onMouseLeave={(e) => { e.target.style.color = '#ff4757'; }}
          >
            <i className="fa-brands fa-instagram"></i> Follow Our Instagram
          </a>

          {!isMobile && <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>}

          <a 
            href="https://wa.me/628179243107?text=Halo%20UI%20Esports%2C%20kami%20tertarik%20untuk%20mengajukan%20kolaborasi." 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ 
              color: 'var(--ornament-yellow)', 
              textDecoration: 'none', 
              fontWeight: '600',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textShadow: '0 0 8px rgba(255, 215, 0, 0.2)'
            }}
            onMouseEnter={(e) => { e.target.style.color = '#25d366'; }}
            onMouseLeave={(e) => { e.target.style.color = 'var(--ornament-yellow)'; }}
          >
            <i className="fa-brands fa-whatsapp"></i> Collaborate With Us
          </a>
        </div>
      </section>

      {/* --- AUTOMATIC PHOTO SLIDER SECTION --- */}
      <div style={{
        width: '100%',
        maxWidth: '1200px',
        marginTop: isMobile ? '50px' : '150px', 
        overflow: 'hidden',
        borderRadius: isMobile ? '12px' : '20px',
        border: '2px solid rgba(6, 182, 212, 0.2)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        backgroundColor: 'transparent',
        height: 'auto',
        aspectRatio: isMobile ? '16/9' : 'auto'
      }}>
        <div style={{
          display: 'flex',
          width: `${sliderImages.length * 100}%`,
          transform: `translateX(-${(currentIndex * 100) / sliderImages.length}%)`,
          transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          height: '100%'
        }}>
          {sliderImages.map((imgSrc, idx) => (
            <div key={idx} style={{ width: `${100 / sliderImages.length}%`, height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src={imgSrc} 
                alt={`Highlight ${idx + 1}`} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  maxHeight: isMobile ? 'none' : '700px',
                  objectFit: isMobile ? 'cover' : 'contain', 
                  display: 'block'
                }} 
              />
            </div>
          ))}
        </div>

        {/* Navigasi Indikator */}
        <div style={{
          position: 'absolute',
          bottom: isMobile ? '10px' : '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: isMobile ? '8px' : '12px',
          zIndex: 10,
          background: 'rgba(0, 0, 0, 0.4)',
          padding: isMobile ? '4px 12px' : '8px 16px',
          borderRadius: '30px',
          backdropFilter: 'blur(8px)'
        }}>
          {sliderImages.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: currentIndex === idx ? (isMobile ? '20px' : '30px') : (isMobile ? '6px' : '10px'),
                height: isMobile ? '6px' : '10px',
                borderRadius: '5px',
                backgroundColor: currentIndex === idx ? 'var(--neon-cyan)' : 'rgba(255, 255, 255, 0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}


// ==========================================
// B. KOMPONEN HALAMAN: DIVISIONS
// ==========================================
function DivisionsPage() {
  const [activeDivision, setActiveDivision] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const divisionData = {
    "pengurus-inti": {
      title: "PENGURUS INTI",
      hasGroups: false,
      roles: [
        { name: "RAMA", role: "Ketua Umum", imageSource: fotoRamaPI },
        { name: "FAZLI", role: "Wakil Ketua", imageSource: fotoFazliPI },
        { name: "SAM", role: "Bendahara", imageSource: fotoSamPI },
        { name: "HANA", role: "Wakil Eksternal", imageSource: fotoHanaPI },
        { name: "PRIMA", role: "General Manajer", imageSource: fotoPrimaPI }
      ]
    },
    "manager-esport": {
      title: "MANAGER ESPORT",
      hasGroups: false,
      roles: [
        { name: "PRIMA", role: "Manager Valorant", imageSource: fotoPrimaMgr },
        { name: "ZIDANE", role: "Manager MLBB", imageSource: fotoZidaneMgr },
        { name: "FAARIS", role: "Manager HOK", imageSource: fotoFaarisMgr }
      ]
    },
    "talent": {
      title: "TALENT DIVISION",
      hasGroups: true,
      groups: [
        { 
          label: "STREAMER", 
          roles: [
            { name: "RAFI", role: "BPH Talent", imageSource: fotoRafiStreamer },
            { name: "FIONA", role: "BPH Talent", imageSource: fotoFionaStreamer },
            { name: "ALIYAH", role: "Official Streamer", imageSource: fotoAliyahStreamer },
            { name: "UMAM", role: "Official Streamer", imageSource: fotoUmamStreamer }
          ] 
        },
        { 
          label: "CASTER", 
          roles: [
            { name: "KEVIN", role: "Official Caster", imageSource: fotoKevinCaster },
            { name: "SIFA", role: "Official Caster", imageSource: fotoSifaCaster },
            { name: "SHAQ", role: "Official Caster", imageSource: fotoShaqCaster },
            { name: "CHRIS", role: "Official Caster", imageSource: fotoChrisCaster },
            { name: "AHNAF", role: "Official Caster", imageSource: fotoAhnafCaster }
          ] 
        }
      ]
    },
    "event": {
      title: "EVENT DIVISION",
      hasGroups: true,
      groups: [
        { 
          label: "BPH", 
          roles: [
            { name: "MORENO", role: "BPH Event", imageSource: fotoMorenoEv }, 
            { name: "JAQI", role: "BPH Event", imageSource: fotoJaqiEv },
            { name: "MALIK", role: "BPH Event", imageSource: fotoMalikEv }
          ] 
        },
        { 
          label: "STAFF", 
          roles: [
            { name: "GUSTI", role: "Staff Event", imageSource: fotoGustiEv }, 
            { name: "KIRAN", role: "Staff Event", imageSource: fotoKiranEv },
            { name: "ZUBAIR", role: "Staff Event", imageSource: fotoZubairEv },
            { name: "PRISCILLA", role: "Staff Event", imageSource: fotoPriscillaEv },
            { name: "MAX", role: "Staff Event", imageSource: fotoMaxEv },
            { name: "IQBAL", role: "Staff Event", imageSource: fotoIqbalEv },
            { name: "HAYU", role: "Staff Event", imageSource: fotoHayuEv },
            { name: "FAIZ", role: "Staff Event", imageSource: fotoFaizEv },
            { name: "DIRA", role: "Staff Event", imageSource: fotoDiraEv },
            { name: "ANYA", role: "Staff Event", imageSource: fotoAnyaEv },
            { name: "ALVIN", role: "Staff Event", imageSource: fotoAlvinEv }
          ] 
        }
      ]
    },
    "community": {
      title: "COMMUNITY DIVISION",
      hasGroups: true,
      groups: [
        { 
          label: "BPH", 
          roles: [
            { name: "HILKIM", role: "BPH Community", imageSource: fotoHilkimCom }, 
            { name: "FATEH", role: "BPH Community", imageSource: fotoFatehCom }
          ] 
        },
        { 
          label: "STAFF", 
          roles: [
            { name: "EL", role: "Staff Community", imageSource: fotoElCom }, 
            { name: "FIRYAL", role: "Staff Community", imageSource: fotoFiryalCom },
            { name: "JAZLAN", role: "Staff Community", imageSource: fotoJazlanCom },
            { name: "KEISYA", role: "Staff Community", imageSource: fotoKeisyaCom },
            { name: "RASYA", role: "Staff Community", imageSource: fotoRasyaCom }
          ] 
        }
      ]
    },
    "design": {
      title: "DESIGN & CONTENT",
      hasGroups: true,
      groups: [
        { 
          label: "DESIGN", 
          roles: [
            { name: "HANNAH", role: "BPH Desain", imageSource: fotoHannahDc }, 
            { name: "SHANDY", role: "Staff Desain", imageSource: fotoShandyDc }, 
            { name: "BILQIS", role: "Staff Desain", imageSource: fotoBilqisDc }, 
            { name: "NETA", role: "Staff Desain", imageSource: fotoNetaDc }
          ] 
        },
        { 
          label: "KONTEN", 
          roles: [
            { name: "KIKO", role: "BPH Konten", imageSource: fotoKikoDc }, 
            { name: "CHAIRUL", role: "BPH Konten", imageSource: fotoChairulDc }, 
            { name: "FADHILA", role: "Staff Konten", imageSource: fotoFadhilaDc }, 
            { name: "AUREL", role: "Staff Konten", imageSource: fotoAurelDc }
          ] 
        }
      ]
    }
  };

  if (activeDivision) {
    const data = divisionData[activeDivision];
    return (
      <section className="divisions-section page-fade-in" style={{ width: '100%' }}>
        <div className="container" style={{ width: '100%', padding: '0px' }}>
          <button 
            onClick={() => setActiveDivision(null)}
            style={{ 
              background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: 'white', 
              padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', marginBottom: '25px',
              fontSize: isMobile ? '12px' : '14px'
            }}
            className="font-orbitron"
          >
            <i className="fa-solid fa-arrow-left" style={{ marginRight: '8px' }}></i> Back to Menu
          </button>

          <h2 className="divisions-title font-orbitron text-gradient" style={{ textAlign: 'center', marginBottom: isMobile ? '30px' : '50px', fontSize: isMobile ? '28px' : '36px' }}>
            {data.title}
          </h2>

          {!data.hasGroups && (
            <div className="roster-grid">
              {data.roles.map((member, idx) => (
                <PlayerCard key={idx} name={member.name} role={member.role} imageSource={member.imageSource} />
              ))}
            </div>
          )}

          {data.hasGroups && data.groups.map((group, idx) => (
            <div key={idx} style={{ marginBottom: '50px' }}>
              <div className="font-orbitron" style={{ color: 'var(--ornament-yellow)', fontSize: isMobile ? '16px' : '18px', textAlign: 'center', marginBottom: '25px', letterSpacing: '2px' }}>
                {group.label}
              </div>
              <div className="roster-grid">
                {group.roles.map((member, mIdx) => (
                  <PlayerCard key={mIdx} name={member.name} role={member.role} imageSource={member.imageSource} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="divisions-section" style={{ width: '100%' }}>
      <div className="container divisions-content" style={{ width: '100%', padding: '0px' }}>
        <div className="divisions-title-block" style={{ marginBottom: isMobile ? '30px' : '50px' }}>
          <h2 className="divisions-title font-orbitron text-gradient" style={{ fontSize: isMobile ? '28px' : '36px' }}>BEHIND THE SCENE</h2>
          <p className="divisions-subtitle" style={{ fontSize: isMobile ? '13px' : '15px' }}>Klik pada divisi untuk melihat jajaran pengurus dan staf.</p>
        </div>
        <div className="divisions-grid">
          <div onClick={() => setActiveDivision('pengurus-inti')} style={{ cursor: 'pointer' }}>
            <DivisionCard icon="fa-solid fa-user-shield" title="Pengurus Inti" info="Ketua, Wakil, Bendahara, Eksternal & GM." />
          </div>
          <div onClick={() => setActiveDivision('manager-esport')} style={{ cursor: 'pointer' }}>
            <DivisionCard icon="fa-solid fa-user-tie" title="Manager Esport" info="Manager tim Valorant, MLBB, dan HOK." />
          </div>
          <div onClick={() => setActiveDivision('talent')} style={{ cursor: 'pointer' }}>
            <DivisionCard icon="fa-solid fa-microphone-lines" title="Talent Division" info="Streamer & Caster resmi UI Esport." />
          </div>
          <div onClick={() => setActiveDivision('event')} style={{ cursor: 'pointer' }}>
            <DivisionCard icon="fa-solid fa-calendar-check" title="Event Division" info="Konseptor turnamen dan kegiatan seru." />
          </div>
          <div onClick={() => setActiveDivision('community')} style={{ cursor: 'pointer' }}>
            <DivisionCard icon="fa-solid fa-people-group" title="Community Division" info="Penjaga kehangatan seluruh gamers di UI." />
          </div>
          <div onClick={() => setActiveDivision('design')} style={{ cursor: 'pointer' }}>
            <DivisionCard icon="fa-solid fa-bezier-curve" title="Design & Content" info="Kreator visual dan konten sosial media." />
          </div>
        </div>
      </div>
    </section>
  );
}

function DivisionCard({ icon, title, info }) {
  return (
    <div className="division-card">
      <div className="division-icon-box"><i className={icon}></i></div>
      <h3 className="division-name font-orbitron">{title}</h3>
      <p className="division-info">{info}</p>
    </div>
  );
}


// ==========================================
// C. KOMPONEN HALAMAN: ROSTER
// ==========================================
function RosterPage() {
  const [selectedGame, setSelectedGame] = useState('mlbb');
  const [selectedMlTeam, setSelectedMlTeam] = useState('genderang');
  const [selectedValoTeam, setSelectedValoTeam] = useState('kuro');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="roster-section" style={{ width: '100%' }}>
      <div className="container roster-content" style={{ width: '100%', padding: '0px' }}>
        
        <div className="roster-title-block" style={{ marginBottom: isMobile ? '25px' : '40px' }}>
          <div className="roster-subtitle font-orbitron" style={{ fontSize: isMobile ? '12px' : '14px' }}>OFFICIAL ROSTER</div>
          <h2 className="roster-title font-orbitron text-gradient" style={{ fontSize: isMobile ? '28px' : '36px' }}>MEET THE ATHLETES</h2>
        </div>

        {/* Filter Game Utama */}
        <div style={{ display: 'flex', gap: isMobile ? '8px' : '16px', marginBottom: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => setSelectedGame('mlbb')} className="font-orbitron" style={{ padding: isMobile ? '8px 16px' : '12px 24px', fontSize: isMobile ? '12px' : '15px', backgroundColor: selectedGame === 'mlbb' ? 'transparent' : 'rgba(255,255,255,0.03)', border: selectedGame === 'mlbb' ? '2px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedGame === 'mlbb' ? 'var(--neon-cyan)' : 'var(--text-gray)', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s ease' }}>
            Mobile Legends
          </button>
          <button onClick={() => setSelectedGame('valorant')} className="font-orbitron" style={{ padding: isMobile ? '8px 16px' : '12px 24px', fontSize: isMobile ? '12px' : '15px', backgroundColor: selectedGame === 'valorant' ? 'transparent' : 'rgba(255,255,255,0.03)', border: selectedGame === 'valorant' ? '2px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedGame === 'valorant' ? 'var(--neon-cyan)' : 'var(--text-gray)', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s ease' }}>
            Valorant
          </button>
          <button onClick={() => setSelectedGame('hok')} className="font-orbitron" style={{ padding: isMobile ? '8px 16px' : '12px 24px', fontSize: isMobile ? '12px' : '15px', backgroundColor: selectedGame === 'hok' ? 'transparent' : 'rgba(255,255,255,0.03)', border: selectedGame === 'hok' ? '2px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedGame === 'hok' ? 'var(--neon-cyan)' : 'var(--text-gray)', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s ease' }}>
            Honor of Kings
          </button>
        </div>

        <div className="page-fade-in" style={{ width: '100%' }}>
          
          {/* KONTEN MOBILE LEGENDS */}
          {selectedGame === 'mlbb' && (
            <div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '30px', flexWrap: 'wrap' }}>
                <button onClick={() => setSelectedMlTeam('genderang')} className="font-orbitron" style={{ padding: '6px 14px', fontSize: '11px', borderRadius: '20px', cursor: 'pointer', background: selectedMlTeam === 'genderang' ? 'rgba(6, 182, 212, 0.15)' : 'transparent', border: selectedMlTeam === 'genderang' ? '1px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedMlTeam === 'genderang' ? 'var(--neon-cyan)' : 'var(--text-gray)' }}>
                  Genderang UI
                </button>
                <button onClick={() => setSelectedMlTeam('iauiu')} className="font-orbitron" style={{ padding: '6px 14px', fontSize: '11px', borderRadius: '20px', cursor: 'pointer', background: selectedMlTeam === 'iauiu' ? 'rgba(6, 182, 212, 0.15)' : 'transparent', border: selectedMlTeam === 'iauiu' ? '1px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedMlTeam === 'iauiu' ? 'var(--neon-cyan)' : 'var(--text-gray)' }}>
                  UI IAUIUIIAI
                </button>
                <button onClick={() => setSelectedMlTeam('pegasus')} className="font-orbitron" style={{ padding: '6px 14px', fontSize: '11px', borderRadius: '20px', cursor: 'pointer', background: selectedMlTeam === 'pegasus' ? 'rgba(6, 182, 212, 0.15)' : 'transparent', border: selectedMlTeam === 'pegasus' ? '1px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedMlTeam === 'pegasus' ? 'var(--neon-cyan)' : 'var(--text-gray)' }}>
                  UI Pegasus
                </button>
              </div>

              {selectedMlTeam === 'genderang' && (
                <div>
                  <div className="font-orbitron" style={{ color: 'var(--ornament-yellow)', fontSize: isMobile ? '18px' : '24px', textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>TIM GENDERANG UI</div>
                  <div className="roster-grid">
                    <PlayerCard name="FAZRIL" role="Roamer" imageSource={fotoFazril} />
                    <PlayerCard name="NICHOLAS" role="Midlaner" imageSource={fotoNicholas} />
                    <PlayerCard name="IBRAHIM" role="EXP Laner" imageSource={fotoIbrahim} />
                    <PlayerCard name="AL FATH" role="Gold Laner" imageSource={fotoAlFath} />
                    <PlayerCard name="ASLAM" role="Jungler" imageSource={fotoAslam} />
                  </div>
                </div>
              )}

              {selectedMlTeam === 'iauiu' && (
                <div>
                  <div className="font-orbitron" style={{ color: 'var(--ornament-yellow)', fontSize: isMobile ? '18px' : '24px', textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>TIM UI IAUIUIIAI</div>
                  <div className="roster-grid">
                    <PlayerCard name="CAKRA" role="Roamer" imageSource={fotoCakra} />
                    <PlayerCard name="ALEEN" role="Midlaner" imageSource={fotoAleen} />
                    <PlayerCard name="MALIK" role="EXP Laner" imageSource={fotoMalik} />
                    <PlayerCard name="FATHAN" role="Gold Laner" imageSource={fotoFathan} />
                    <PlayerCard name="OWEN" role="Jungler" imageSource={fotoOwen} />
                  </div>
                </div>
              )}

              {selectedMlTeam === 'pegasus' && (
                <div>
                  <div className="font-orbitron" style={{ color: 'var(--ornament-yellow)', fontSize: isMobile ? '18px' : '24px', textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>TIM UI PEGASUS</div>
                  <div className="roster-grid">
                    <PlayerCard name="AUREL" role="Roamer" imageSource={fotoAurel} />
                    <PlayerCard name="MRIVAL" role="Midlaner" imageSource={fotoMRival} />
                    <PlayerCard name="AHMAD HIBRIZI" role="EXP Laner" imageSource={fotoAhmad} />
                    <PlayerCard name="HANUROBY" role="Gold Laner" imageSource={fotoHanuroby} />
                    <PlayerCard name="EVAN" role="Jungler" imageSource={fotoEvan} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* KONTEN VALORANT */}
          {selectedGame === 'valorant' && (
            <div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '30px', flexWrap: 'wrap' }}>
                <button onClick={() => setSelectedValoTeam('kuro')} className="font-orbitron" style={{ padding: '6px 14px', fontSize: '11px', borderRadius: '20px', cursor: 'pointer', background: selectedValoTeam === 'kuro' ? 'rgba(6, 182, 212, 0.15)' : 'transparent', border: selectedValoTeam === 'kuro' ? '1px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedValoTeam === 'kuro' ? 'var(--neon-cyan)' : 'var(--text-gray)' }}>
                  UI Kuro
                </button>
                <button onClick={() => setSelectedValoTeam('hakuji')} className="font-orbitron" style={{ padding: '6px 14px', fontSize: '11px', borderRadius: '20px', cursor: 'pointer', background: selectedValoTeam === 'hakuji' ? 'rgba(6, 182, 212, 0.15)' : 'transparent', border: selectedValoTeam === 'hakuji' ? '1px solid var(--neon-cyan)' : '1px solid rgba(255,255,255,0.1)', color: selectedValoTeam === 'hakuji' ? 'var(--neon-cyan)' : 'var(--text-gray)' }}>
                  UI Hakuji
                </button>
              </div>

              {selectedValoTeam === 'kuro' && (
                <div>
                  <div className="font-orbitron" style={{ color: 'var(--ornament-yellow)', fontSize: isMobile ? '18px' : '24px', textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>TIM UI KURO</div>
                  <div className="roster-grid">
                    <PlayerCard name="ROIS" role="Duelist" imageSource={fotoRois} />
                    <PlayerCard name="REAGAN" role="Sentinel" imageSource={fotoReagan} />
                    <PlayerCard name="AKBAR" role="Controller" imageSource={fotoAkbar} />
                    <PlayerCard name="JOVAN" role="Duelist" imageSource={fotoJovan} />
                    <PlayerCard name="NIO" role="Initiator" imageSource={fotoNio} />
                  </div>
                </div>
              )}

              {selectedValoTeam === 'hakuji' && (
                <div>
                  <div className="font-orbitron" style={{ color: 'var(--ornament-yellow)', fontSize: isMobile ? '18px' : '24px', textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>TIM UI HAKUJI</div>
                  <div className="roster-grid">
                    <PlayerCard name="ASTHA" role="IGL" imageSource={fotoAstha} />
                    <PlayerCard name="RADITH" role="Sentinel" imageSource={null} />
                    <PlayerCard name="IDRIS" role="Controller" imageSource={fotoIdris} />
                    <PlayerCard name="FAYYAZ" role="Duelist" imageSource={fotoFayyaz} />
                    <PlayerCard name="DAFFA" role="Controller" imageSource={null} />
                    <PlayerCard name="IBNU" role="Flex" imageSource={fotoIbnu} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* KONTEN HONOR OF KINGS */}
          {selectedGame === 'hok' && (
            <div>
              <div className="font-orbitron" style={{ color: 'var(--ornament-yellow)', fontSize: isMobile ? '18px' : '24px', letterSpacing: '1px', textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>
                TEAM UI QILIN
              </div>
              <div className="roster-grid">
                <PlayerCard name="FIKRUL" role="Jungler" imageSource={fotoNaru} />
                <PlayerCard name="DESKY" role="Clash Lane" imageSource={fotoDesky} />
                <PlayerCard name="REVAN" role="Farm Lane" imageSource={fotoVannn} />
                <PlayerCard name="BRYAN" role="Mid Lane" imageSource={fotoKamiyaw} />
                <PlayerCard name="RAMA" role="Roamer" imageSource={fotoIkurisu} />
                <PlayerCard name="AHNAF" role="Farm Lane" imageSource={fotoGessovin} />
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}


// ==========================================
// D. KOMPONEN KARTU PEMAIN
// ==========================================
function PlayerCard({ name, role, imageSource }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="player-card" style={{ padding: isMobile ? '15px' : '20px' }}>
      {imageSource ? (
        <div style={{ 
          width: isMobile ? '100px' : '120px', 
          height: isMobile ? '100px' : '120px', 
          margin: '0 auto 15px', 
          borderRadius: '50%', 
          overflow: 'hidden', 
          border: '2px solid var(--neon-cyan)', 
          backgroundColor: 'rgba(255,255,255,0.03)' 
        }}>
          <img 
            src={imageSource} 
            alt={name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} 
          />
        </div>
      ) : (
        <div className="player-photo-placeholder font-orbitron" style={{ 
          width: isMobile ? '100px' : '120px', 
          height: isMobile ? '100px' : '120px',
          fontSize: isMobile ? '24px' : '32px',
          margin: '0 auto 15px'
        }}>
          {name.split(' ')[1]?.charAt(0) || name.charAt(0)}
        </div>
      )}
      <h3 className="player-name font-orbitron text-gradient" style={{ fontSize: isMobile ? '15px' : '18px' }}>{name}</h3>
      <p className="player-role font-orbitron" style={{ fontSize: isMobile ? '11px' : '13px' }}>{role}</p>
    </div>
  );
}

export default App;