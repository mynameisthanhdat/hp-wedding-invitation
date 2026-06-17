import { useState, useEffect, useCallback } from 'react';
import photos from './assets/imgs';

function Divider() {
  return (
    <div className="wp-divider">
      <span className="wp-divider-line" />
      <span className="wp-divider-icon">✦</span>
      <span className="wp-divider-line" />
    </div>
  );
}

function Countdown({ dateISO }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [married, setMarried] = useState(false);

  useEffect(() => {
    const target = new Date(dateISO);
    const tick = () => {
      const diff = target - new Date();
      if (diff <= 0) {
        setMarried(true);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [dateISO]);

  if (married) {
    return <p className="wp-married-text">Chúng tôi sẽ kết hôn ❤</p>;
  }

  if (!timeLeft) return null;

  const units = [
    { value: timeLeft.days, label: 'ngày' },
    { value: timeLeft.hours, label: 'giờ' },
    { value: timeLeft.minutes, label: 'phút' },
    { value: timeLeft.seconds, label: 'giây' },
  ];

  return (
    <div className="wp-countdown">
      {units.map(({ value, label }) => (
        <div key={label} className="wp-countdown-item">
          <span className="wp-countdown-num">
            {String(value).padStart(2, '0')}
          </span>
          <span className="wp-countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function RSVPForm({ guestName }) {
  const [form, setForm] = useState({
    name: guestName !== 'Quý Khách' ? guestName : '',
    attendance: 'yes',
    guestOf: 'both',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="wp-rsvp-success">
        <span className="wp-rsvp-success-icon">❤</span>
        <h3 className="wp-rsvp-success-title">
          Cảm ơn {form.name || 'quý khách'}!
        </h3>
        <p className="wp-rsvp-success-msg">
          {form.attendance === 'yes'
            ? 'Chúng tôi rất vui vì được đón tiếp bạn trong ngày trọng đại 18.04.2026.'
            : 'Chúng tôi rất trân trọng lời phản hồi của bạn và luôn giữ bạn trong tim.'}
        </p>
      </div>
    );
  }

  return (
    <form className="wp-rsvp-form" onSubmit={handleSubmit}>
      <div className="wp-form-group">
        <label className="wp-form-label">Họ và tên</label>
        <input
          className="wp-form-input"
          type="text"
          name="name"
          placeholder="Nhập họ và tên..."
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="wp-form-group">
        <label className="wp-form-label">Xác nhận tham dự</label>
        <div className="wp-radio-group">
          {[
            { value: 'yes', label: 'Có, tôi sẽ tham dự ❤' },
            { value: 'no', label: 'Rất tiếc, tôi không thể đến' },
          ].map(({ value, label }) => (
            <label key={value} className="wp-radio-label">
              <input
                type="radio"
                name="attendance"
                value={value}
                checked={form.attendance === value}
                onChange={handleChange}
              />
              <span className="wp-radio-custom" />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="wp-form-group">
        <label className="wp-form-label">Khách của</label>
        <select
          className="wp-form-select"
          name="guestOf"
          value={form.guestOf}
          onChange={handleChange}
        >
          <option value="both">Cô dâu &amp; Chú rể</option>
          <option value="groom">Chú rể (Trọng Hiếu)</option>
          <option value="bride">Cô dâu (Diễm Phương)</option>
          <option value="groom-parents">Gia đình nhà trai</option>
          <option value="bride-parents">Gia đình nhà gái</option>
        </select>
      </div>

      <div className="wp-form-group">
        <label className="wp-form-label">Lời chúc (tuỳ chọn)</label>
        <textarea
          className="wp-form-textarea"
          name="message"
          placeholder="Gửi lời chúc tới cô dâu chú rể..."
          value={form.message}
          onChange={handleChange}
          rows={4}
        />
      </div>

      <button type="submit" className="wp-form-submit">
        Gửi xác nhận
      </button>
    </form>
  );
}

function PhotoCarousel({ photos, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex);

  const prev = useCallback(() => setCurrent(c => (c - 1 + photos.length) % photos.length), [photos.length]);
  const next = useCallback(() => setCurrent(c => (c + 1) % photos.length), [photos.length]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="wp-carousel-overlay" onClick={onClose}>
      <button className="wp-carousel-close" onClick={onClose} aria-label="Đóng">✕</button>
      <button
        className="wp-carousel-nav wp-carousel-nav--prev"
        onClick={e => { e.stopPropagation(); prev(); }}
        aria-label="Ảnh trước"
      >‹</button>
      <div className="wp-carousel-img-wrap" onClick={e => e.stopPropagation()}>
        <img src={photos[current]} alt={`Ảnh cưới ${current + 1}`} className="wp-carousel-img" />
      </div>
      <button
        className="wp-carousel-nav wp-carousel-nav--next"
        onClick={e => { e.stopPropagation(); next(); }}
        aria-label="Ảnh tiếp"
      >›</button>
      <p className="wp-carousel-counter">{current + 1} / {photos.length}</p>
      <div className="wp-carousel-dots">
        {photos.map((_, i) => (
          <button
            key={i}
            className={`wp-carousel-dot${i === current ? ' wp-carousel-dot--active' : ''}`}
            onClick={e => { e.stopPropagation(); setCurrent(i); }}
            aria-label={`Ảnh ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function GallerySection() {
  const [carouselIndex, setCarouselIndex] = useState(null);

  return (
    <section className="wp-section wp-gallery-section">
      <div className="wp-section-inner wp-section-inner--wide">
        <p className="wp-section-tag">— Our Moments —</p>
        <h2 className="wp-section-title">Bộ Ảnh Yêu Thương</h2>
        <Divider />
        <div className="wp-gallery-grid">
          {photos.map((src, i) => (
            <div key={i} className="wp-gallery-item" onClick={() => setCarouselIndex(i)}>
              <img src={src} alt={`Ảnh cưới ${i + 1}`} loading="lazy" />
              <div className="wp-gallery-item-overlay">
                <span className="wp-gallery-item-icon">⊕</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {carouselIndex !== null && (
        <PhotoCarousel
          photos={photos}
          startIndex={carouselIndex}
          onClose={() => setCarouselIndex(null)}
        />
      )}
    </section>
  );
}

function WeddingPage({ guestName, ceremony }) {
  return (
    <div className="wp">
      {/* ─── HERO ─── */}
      <section
        className="wp-hero"
        style={{ backgroundImage: `url(${photos[4]})` }}
      >
        <div className="wp-hero-overlay" />
        <div className="wp-hero-content">
          <p className="wp-hero-tag">{ceremony.label}</p>
          <h1 className="wp-hero-names">
            {ceremony.brideFirst ? (
              <>
                <span className="wp-hero-name">Diễm Phương</span>
                <span className="wp-hero-amp">&</span>
                <span className="wp-hero-name">Trọng Hiếu</span>
              </>
            ) : (
              <>
                <span className="wp-hero-name">Trọng Hiếu</span>
                <span className="wp-hero-amp">&</span>
                <span className="wp-hero-name">Diễm Phương</span>
              </>
            )}
          </h1>
          <p className="wp-hero-date">{ceremony.dateShort}</p>
          <Countdown dateISO={ceremony.dateISO} />
          <p className="wp-hero-venue">
            {ceremony.venue} · Lâm Đồng
          </p>
        </div>
        <a href="#message" className="wp-scroll-hint">
          <span className="wp-scroll-arrow">↓</span>
        </a>
      </section>

      {/* ─── CẶP ĐÔI ─── */}
      <section className="wp-couple-section">
        <div className="wp-couple-header">
          <span className="wp-couple-script">Our</span>
          <span className="wp-couple-caps">FOREVER LOVE</span>
        </div>
        <div className="wp-couple-grid">
          <div className="wp-polaroid wp-polaroid--first">
            <img src={photos[ceremony.brideFirst ? 3 : 4]} alt={ceremony.brideFirst ? 'Cô dâu' : 'Chú rể'} />
            <div className="wp-polaroid-caption">
              <span className="wp-polaroid-role">{ceremony.brideFirst ? 'Cô Dâu' : 'Chú Rể'}</span>
              <span className="wp-polaroid-name">{ceremony.brideFirst ? 'Diễm Phương' : 'Trọng Hiếu'}</span>
            </div>
          </div>
          <span className="wp-couple-deco">✿</span>
          <div className="wp-polaroid wp-polaroid--second">
            <img src={photos[ceremony.brideFirst ? 4 : 3]} alt={ceremony.brideFirst ? 'Chú rể' : 'Cô dâu'} />
            <div className="wp-polaroid-caption">
              <span className="wp-polaroid-role">{ceremony.brideFirst ? 'Chú Rể' : 'Cô Dâu'}</span>
              <span className="wp-polaroid-name">{ceremony.brideFirst ? 'Trọng Hiếu' : 'Diễm Phương'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── THÔNG ĐIỆP ─── */}
      <section id="message" className="wp-section wp-message-section">
        <div className="wp-section-inner">
          <p className="wp-section-tag">— Our Story —</p>
          <h2 className="wp-section-title">Câu chuyện tình yêu</h2>
          <Divider />
          <div className="wp-message-text">
            <p>
              Có lẽ tình yêu trưởng thành không phải lúc nào cũng rực rỡ
              như ánh bình minh hay lãng mạn như cơn mưa chiều — đôi khi
              nó chỉ đơn giản là sự yên bình khi ở bên nhau mỗi ngày.
            </p>
            <p>
              Ngày <strong>18 tháng 04 năm 2026</strong>, chúng tôi sẽ
              chính thức nên duyên vợ chồng. Sự hiện diện của bạn chính
              là món quà trân quý nhất mà chúng tôi mong chờ trong ngày
              trọng đại này.
            </p>
          </div>
        </div>
      </section>

      {/* ─── GIA ĐÌNH ─── */}
      <section className="wp-section wp-family-section">
        <div className="wp-section-inner">
          <p className="wp-section-tag">— The Families —</p>
          <h2 className="wp-section-title">Hai Gia Đình</h2>
          <Divider />
          <div className="wp-family-grid">
            {ceremony.brideFirst ? (
              <>
                <div className="wp-family-card">
                  <p className="wp-family-side">Nhà Gái</p>
                  <p className="wp-family-parents">
                    Ông <strong>Lương Văn Năm</strong><br />
                    Bà <strong>Phạm Thị Út</strong>
                  </p>
                  <p className="wp-family-groom-label">trân trọng thông báo</p>
                  <p className="wp-family-child">Cô dâu</p>
                  <p className="wp-family-child-name">Lương Thị Diễm Phương</p>
                </div>

                <div className="wp-family-heart">❤</div>

                <div className="wp-family-card">
                  <p className="wp-family-side">Nhà Trai</p>
                  <p className="wp-family-parents">
                    Ông <strong>Phạm Hùng</strong><br />
                    Bà <strong>Lê Thị Như Thủy</strong>
                  </p>
                  <p className="wp-family-groom-label">trân trọng thông báo</p>
                  <p className="wp-family-child">Chú rể</p>
                  <p className="wp-family-child-name">Phạm Trọng Hiếu</p>
                </div>
              </>
            ) : (
              <>
                <div className="wp-family-card">
                  <p className="wp-family-side">Nhà Trai</p>
                  <p className="wp-family-parents">
                    Ông <strong>Phạm Hùng</strong><br />
                    Bà <strong>Lê Thị Như Thủy</strong>
                  </p>
                  <p className="wp-family-groom-label">trân trọng thông báo</p>
                  <p className="wp-family-child">Chú rể</p>
                  <p className="wp-family-child-name">Phạm Trọng Hiếu</p>
                </div>

                <div className="wp-family-heart">❤</div>

                <div className="wp-family-card">
                  <p className="wp-family-side">Nhà Gái</p>
                  <p className="wp-family-parents">
                    Ông <strong>Lương Văn Năm</strong><br />
                    Bà <strong>Phạm Thị Út</strong>
                  </p>
                  <p className="wp-family-groom-label">trân trọng thông báo</p>
                  <p className="wp-family-child">Cô dâu</p>
                  <p className="wp-family-child-name">Lương Thị Diễm Phương</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ─── THÔNG TIN LỄ CƯỚI ─── */}
      <section className="wp-section wp-info-section">
        <div className="wp-section-inner">
          <p className="wp-section-tag">— Ceremony —</p>
          <h2 className="wp-section-title">Thông Tin {ceremony.label}</h2>
          <Divider />
          <div className="wp-info-cards">
            <div className="wp-info-card">
              <span className="wp-info-icon">☼</span>
              <h3 className="wp-info-card-title">Ngày cưới</h3>
              <p>Thứ Tư, 08.07.2026</p>
              <p className="wp-info-lunar">{ceremony.lunar}</p>
            </div>
            <div className="wp-info-card">
              <span className="wp-info-icon">◷</span>
              <h3 className="wp-info-card-title">Thời gian</h3>
              <p>{ceremony.time}</p>
              <p className="wp-info-note">{ceremony.timeNote}</p>
            </div>
            <div className="wp-info-card">
              <span className="wp-info-icon">♡</span>
              <h3 className="wp-info-card-title">Địa điểm</h3>
              <p>{ceremony.venue}</p>
              <p className="wp-info-note">{ceremony.address}</p>
              <a
                className="wp-map-link"
                href={ceremony.mapLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Xem bản đồ →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHƯƠNG TRÌNH ─── */}
      <section className="wp-section wp-schedule-section">
        <div className="wp-section-inner">
          <p className="wp-section-tag">— Schedule —</p>
          <h2 className="wp-section-title">Chương Trình</h2>
          <Divider />
          <div className="wp-timeline">
            {ceremony.schedule.map(({ time, event, note }) => (
              <div key={time} className="wp-timeline-item">
                <div className="wp-timeline-time">{time}</div>
                <div className="wp-timeline-dot" />
                <div className="wp-timeline-content">
                  <p className="wp-timeline-event">{event}</p>
                  <p className="wp-timeline-note">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BỘ ẢNH ─── */}
      <GallerySection />

      {/* ─── XÁC NHẬN THAM DỰ ─── */}
      <section id="rsvp" className="wp-section wp-rsvp-section">
        <div className="wp-section-inner wp-section-inner--sm">
          <p className="wp-section-tag">— RSVP —</p>
          <h2 className="wp-section-title">Xác Nhận Tham Dự</h2>
          <Divider />
          <p className="wp-rsvp-intro">
            Vui lòng xác nhận sự tham dự trước ngày <strong>{ceremony.brideFirst ? '07.07.2026' : '20.07.2026'}</strong>{' '}
            để chúng tôi chuẩn bị chu đáo hơn nhé.
          </p>
          <RSVPForm guestName={guestName} />
        </div>
      </section>

      {/* ─── MỪNG CƯỚI ─── */}
      <section className="wp-section wp-gift-section">
        <div className="wp-section-inner wp-section-inner--sm">
          <p className="wp-section-tag">— Gift —</p>
          <h2 className="wp-section-title">Mừng Cưới</h2>
          <Divider />
          <p className="wp-gift-text">
            Sự hiện diện của quý khách chính là món quà ý nghĩa nhất với
            chúng tôi. Nếu muốn gửi thêm lời chúc qua phong bì, thông tin
            bên dưới sẽ giúp bạn dễ dàng hơn.
          </p>
          <div className="wp-gift-cards">
            <div className="wp-gift-card">
              <p className="wp-gift-owner">Chú rể · Trọng Hiếu</p>
              <p className="wp-gift-bank">Ngân hàng: <strong>Vietcombank</strong></p>
              <p className="wp-gift-account">STK: <strong>1234 5678 9012</strong></p>
            </div>
            <div className="wp-gift-card">
              <p className="wp-gift-owner">Cô dâu · Diễm Phương</p>
              <p className="wp-gift-bank">Ngân hàng: <strong>Techcombank</strong></p>
              <p className="wp-gift-account">STK: <strong>9876 5432 1098</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="wp-footer">
        <p className="wp-footer-names">Trọng Hiếu ❤ Diễm Phương</p>
        <p className="wp-footer-date">{ceremony.dateShort}</p>
        <p className="wp-footer-venue">
          {ceremony.venue} · Đà Nẵng
        </p>
      </footer>
    </div>
  );
}

export default WeddingPage;
