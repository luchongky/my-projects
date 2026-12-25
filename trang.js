// Dựng trang danh mục từ danh sách trong du-an.js. Tác giả: Lục Hồng Kỳ.
const TAT_CA = "Tất cả";
const hai = (n) => String(n).padStart(2, "0");
const khacNhau = (truong) => [...new Set(DU_AN.map((d) => d[truong]))];
const luaChon = (ds) =>
  [TAT_CA, ...ds].map((x) => `<option>${x}</option>`).join("");

function the(d) {
  return `
    <article class="project-card accent-${d.accent}">
      <div class="card-topline">
        <span class="project-number">${hai(DU_AN.indexOf(d) + 1)}</span>
        <span class="status"><i></i>${d.status}</span>
      </div>
      <div class="card-heading">
        <p class="eyebrow">${d.category}</p>
        <h3>${d.name}</h3>
      </div>
      <p class="summary">${d.summary}</p>
      <div class="card-footer">
        <span class="tech"><span class="tech-dot"></span>${d.technology}</span>
        <a class="project-link" href="${d.url}" target="_blank" rel="noreferrer">
          Mở website <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `;
}

document.querySelector("#app").innerHTML = `
    <main>
      <header class="site-header">
        <a class="wordmark" href="./" aria-label="Trang chủ danh mục dự án">
          <span class="wordmark-mark">LK</span>
          <span>HỒ SƠ<br /><b>DỰ ÁN</b></span>
        </a>
        <div class="header-meta">
          <span>Danh mục cá nhân</span>
          <span class="header-rule"></span>
          <span>01 / 2026</span>
        </div>
      </header>
      <div class="music-row">
        <audio id="site-audio" loop preload="auto" src="audio/nhung-dong-so-yeu-thuong.mp3"></audio>
        <button id="music-toggle" class="music-toggle" type="button" aria-pressed="false">
          <span class="music-icon" aria-hidden="true">♫</span><span class="music-label">Bật nhạc</span>
        </button>
      </div>

      <section class="hero" aria-labelledby="page-title">
        <div class="hero-copy">
          <p class="kicker"><span></span> Tuyển tập dự án số</p>
          <h1 id="page-title">Những công cụ<br /><em>giải quyết việc thật.</em></h1>
          <p class="hero-description">Một góc nhìn tập trung về các dự án dữ liệu, quản trị và tự động hóa đang được xây dựng — nơi mỗi sản phẩm bắt đầu từ một nhu cầu cụ thể.</p>
        </div>
        <aside class="hero-note">
          <span class="note-label">Ghi chú biên tập</span>
          <p>Danh mục này được cập nhật theo từng chặng phát triển. Mở từng hồ sơ để truy cập website tương ứng.</p>
          <span class="note-line"></span>
        </aside>
      </section>

      <figure class="family-feature">
        <img src="images/em-be-tuong-lai-viet-nam.jpg" alt="Em bé trong trang phục màu vàng, đứng cạnh bảng viết Những điều tốt đẹp luôn ở phía trước." loading="eager" />
        <figcaption>Những điều tốt đẹp luôn ở phía trước.</figcaption>
      </figure>

      <section class="stats" aria-label="Tổng quan danh mục">
        <div class="stat-item"><strong>${DU_AN.length}</strong><span>Dự án<br />trong danh mục</span></div>
        <div class="stat-item"><strong>${khacNhau("category").length}</strong><span>Nhóm<br />ứng dụng</span></div>
        <div class="stat-item"><strong>${hai(DU_AN.length)}</strong><span>Hồ sơ<br />đang theo dõi</span></div>
        <div class="stats-caption">Cập nhật gần nhất<br /><b>${CAP_NHAT}</b></div>
      </section>

      <section class="catalogue" aria-labelledby="catalogue-title">
        <div class="section-heading">
          <div><p class="kicker"><span></span> Bảng kê dự án</p><h2 id="catalogue-title">Danh mục đang xây dựng</h2></div>
          <p class="section-index">01 — ${hai(DU_AN.length)}</p>
        </div>
        <div class="filters" aria-label="Bộ lọc dự án">
          <label>Nhóm dự án <select id="category-filter">${luaChon(khacNhau("category"))}</select></label>
          <label>Công nghệ <select id="technology-filter">${luaChon(khacNhau("technology"))}</select></label>
          <button id="reset-filter" type="button">Đặt lại <span>↺</span></button>
        </div>
        <div id="project-grid" class="project-grid">${DU_AN.map(the).join("")}</div>
        <p id="empty-state" class="empty-state" hidden>Chưa có dự án nào phù hợp với bộ lọc hiện tại.</p>
      </section>

      <footer class="site-footer">
        <div><span class="footer-mark">LK</span><span>Danh mục dự án cá nhân</span></div>
        <span>Thiết kế &amp; phát triển độc lập</span>
        <a href="https://github.com/luchongky/my-projects" target="_blank" rel="noreferrer">Repository tổng hợp ↗</a>
        <div class="footer-owner">Lục Hồng Kỳ · Sở Tài chính tỉnh Cao Bằng</div>
      </footer>
    </main>
  `;

// Bộ lọc
const nhom = document.querySelector("#category-filter");
const congNghe = document.querySelector("#technology-filter");
const luoi = document.querySelector("#project-grid");
const trong = document.querySelector("#empty-state");

function loc() {
  const ds = DU_AN.filter(
    (d) =>
      (nhom.value === TAT_CA || d.category === nhom.value) &&
      (congNghe.value === TAT_CA || d.technology === congNghe.value),
  );
  luoi.innerHTML = ds.map(the).join("");
  trong.hidden = ds.length > 0;
}
nhom.addEventListener("change", loc);
congNghe.addEventListener("change", loc);
document.querySelector("#reset-filter").addEventListener("click", () => {
  nhom.value = TAT_CA;
  congNghe.value = TAT_CA;
  loc();
});

// Nhạc nền: trình duyệt thường chỉ cho phát sau lần chạm đầu tiên; nhớ lựa chọn tắt nhạc của người xem.
const KHOA_NHAC = "projecthub-music";
const nhac = document.querySelector("#site-audio");
const nut = document.querySelector("#music-toggle");
const nhanNut = nut.querySelector(".music-label");
const doc = () => {
  try {
    return localStorage.getItem(KHOA_NHAC);
  } catch (e) {
    return null;
  }
};
const ghi = (v) => {
  try {
    localStorage.setItem(KHOA_NHAC, v);
  } catch (e) {
    /* máy chặn lưu: bỏ qua */
  }
};

function hien(dangPhat) {
  nut.classList.toggle("is-playing", dangPhat);
  nut.setAttribute("aria-pressed", String(dangPhat));
  nhanNut.textContent = dangPhat ? "Tắt nhạc" : "Bật nhạc";
}
function phat() {
  nhac
    .play()
    .then(() => hien(true))
    .catch(() => hien(false));
}
nhac.volume = 0.55;
hien(false);
if (doc() !== "off") {
  phat();
  // Lần chạm đầu rơi đúng vào nút nhạc thì để nút tự xử lý, nếu không nhạc vừa bật đã bị tắt.
  document.addEventListener("pointerdown", (e) => { if (!nut.contains(e.target)) phat(); }, { once: true });
}
nut.addEventListener("click", () => {
  if (nhac.paused) {
    ghi("on");
    phat();
  } else {
    nhac.pause();
    ghi("off");
    hien(false);
  }
});
