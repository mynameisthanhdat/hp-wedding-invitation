import { useState, useEffect } from 'react';
import photos from './assets/imgs';

function InvCardCountdown({ dateISO }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const target = new Date(dateISO);
    const tick = () => {
      const diff = target - new Date();
      if (diff <= 0) { setPast(true); return; }
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [dateISO]);

  if (past) return <p className="inv-countdown-past">18 · 04 · 2026</p>;
  if (!timeLeft) return null;

  return (
    <div className="inv-countdown">
      {[
        { v: timeLeft.d, l: 'Ngày' },
        { v: timeLeft.h, l: 'Giờ' },
        { v: timeLeft.m, l: 'Phút' },
        { v: timeLeft.s, l: 'Giây' },
      ].map(({ v, l }) => (
        <div key={l} className="inv-countdown-item">
          <span className="inv-countdown-num">{String(v).padStart(2, '0')}</span>
          <span className="inv-countdown-label">{l}</span>
        </div>
      ))}
    </div>
  );
}

function InvitationCard({ guestName, ceremony, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(onOpen, 700);
  };

  return (
    <div
      className={`inv-page${isOpening ? ' inv-page--out' : ''}`}
      style={{ backgroundImage: `url(${photos[4]})` }}
    >
      <div className="inv-page-overlay" />

      <div className="inv-card">
        <div className="inv-card-inner-border" />

        <p className="inv-pre-tag">— {ceremony.label} —</p>

        <div className="inv-couple-names">
          {ceremony.brideFirst ? (
            <>
              <span className="inv-name">Diễm Phương</span>
              <span className="inv-amp">&#38;</span>
              <span className="inv-name">Trọng Hiếu</span>
            </>
          ) : (
            <>
              <span className="inv-name">Trọng Hiếu</span>
              <span className="inv-amp">&#38;</span>
              <span className="inv-name">Diễm Phương</span>
            </>
          )}
        </div>

        <div className="inv-ornament-line">
          <span className="inv-ornament-dot" />
          <span className="inv-ornament-line-bar" />
          <span className="inv-ornament-dot" />
        </div>

        <p className="inv-greeting">Trân trọng kính mời</p>

        <div className="inv-guest-box">
          <p className="inv-guest-name">{guestName}</p>
        </div>

        <p className="inv-body-text">
          Đến dự {ceremony.label.toLowerCase()} của chúng tôi
        </p>

        <div className="inv-details">
          <div className="inv-detail-row">
            <span className="inv-detail-icon">☼</span>
            <span className="inv-detail-text">{ceremony.date}</span>
          </div>
          <div className="inv-detail-row">
            <span className="inv-detail-icon">◷</span>
            <span className="inv-detail-text">{ceremony.time}</span>
          </div>
          <div className="inv-detail-row">
            <span className="inv-detail-icon">♡</span>
            <span className="inv-detail-text">
              {ceremony.venue}<br />
              {ceremony.address}
            </span>
          </div>
        </div>

        <div className="inv-ornament-line">
          <span className="inv-ornament-dot" />
          <span className="inv-ornament-line-bar" />
          <span className="inv-ornament-dot" />
        </div>

        <button className="inv-open-btn" onClick={handleOpen}>
          Xem thiệp cưới <span className="inv-btn-arrow">›</span>
        </button>

        <p className="inv-footer-note">
          Kính mong sự hiện diện của quý khách
        </p>
      </div>
    </div>
  );
}

export default InvitationCard;
