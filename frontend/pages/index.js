import { useState, useEffect } from 'react';

export default function FBStorePage() {
  const [menuList, setMenuList] = useState([]);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('menu');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Tiền mặt (COD)');
  const [receiver, setReceiver] = useState({
    hoTen: 'Nguyễn Văn Khải',
    soDienThoai: '0123456789',
    diaChi: 'Số 254 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, Đà Nẵng',
    ghiChu: ''
  });

  useEffect(() => {
    fetch('http://localhost:8080/api/mon')
      .then((res) => res.json())
      .then((data) => setMenuList(data))
      .catch(() => {
        // Fallback dữ liệu mẫu từ schema.sql nếu chưa bật backend
        setMenuList([
          { maMon: 'M01', tenMon: 'Combo Trà Chiều Hoàng Gia', donGia: 62000, moTa: '1x Trà Sữa Hoàng Gia (Size L) + 1x Tiramisu Ý Hảo Hạng', trangThai: 'Đang bán' },
          { maMon: 'M02', tenMon: 'Đại Tiệc Giòn Cay', donGia: 69000, moTa: '2x Đùi Gà Sốt Cay Seoul + 1x Trà Đào Cam Sả Mát Lạnh', trangThai: 'Đang bán' },
          { maMon: 'M03', tenMon: 'Combo Sáng Đậm Đà', donGia: 47000, moTa: '1x Cà Phê Muối Xứ Huế + 1x Su Kem Phô Mai Vỏ Giòn', trangThai: 'Đang bán' },
          { maMon: 'M04', tenMon: 'Trà Sữa Trân Châu Hoàng Gia', donGia: 35000, moTa: 'Trà sữa truyền thống kèm trân châu đường đen', trangThai: 'Đang bán' },
          { maMon: 'M05', tenMon: 'Gà Rán Giòn Sốt Cay Hàn Quốc', donGia: 49000, moTa: 'Gà rán giòn rụm phủ sốt cay Hàn Quốc đặc trưng', trangThai: 'Đang bán' }
        ]);
      });
  }, []);

  const addToCart = (mon) => {
    setCart((prev) => {
      const exist = prev.find((i) => i.maMon === mon.maMon);
      if (exist) {
        return prev.map((i) => i.maMon === mon.maMon ? { ...i, soLuong: i.soLuong + 1 } : i);
      }
      return [...prev, { ...mon, soLuong: 1 }];
    });
    setDrawerOpen(true);
  };

  const updateQty = (maMon, delta) => {
    setCart((prev) =>
      prev
        .map((i) => i.maMon === maMon ? { ...i, soLuong: i.soLuong + delta } : i)
        .filter((i) => i.soLuong > 0)
    );
  };

  const totalQty = cart.reduce((sum, item) => sum + item.soLuong, 0);
  const subTotal = cart.reduce((sum, item) => sum + Number(item.donGia) * item.soLuong, 0);
  const shippingFee = cart.length > 0 ? 15000 : 0;
  const totalAmount = Math.max(0, subTotal + shippingFee - discount);

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === 'GIAM10K') {
      setDiscount(10000);
      alert('Áp dụng mã GIAM10K thành công (-10.000đ)');
    } else if (code === 'FREESHIP') {
      setDiscount(15000);
      alert('Áp dụng mã FREESHIP thành công (-15.000đ)');
    } else {
      alert('Mã giảm giá không hợp lệ! Thử GIAM10K hoặc FREESHIP.');
    }
  };

  const handleConfirmOrder = async () => {
    if (cart.length === 0) return alert('Giỏ hàng đang trống!');
    if (!receiver.hoTen || !receiver.soDienThoai || !receiver.diaChi) {
      return alert('Vui lòng nhập đầy đủ thông tin nhận hàng!');
    }
    try {
      const response = await fetch('http://localhost:8080/api/dat-hang', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          maKH: 'KH01',
          hinhThucThanhToan: paymentMethod,
          tongTien: totalAmount,
          danhSachMon: cart
        })
      });
      const result = await response.json();
      if (result.status === 'SUCCESS') {
        alert(`${result.message} Mã đơn của bạn: ${result.maDonHang}`);
        setCart([]);
        setDiscount(0);
        setView('menu');
      }
    } catch (err) {
      alert('Không thể kết nối Backend Spring Boot (Port 8080). Vui lòng kiểm tra server!');
    }
  };

  const filteredMenu = menuList.filter((m) =>
    m.tenMon.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Demo Switcher Bar */}
      <div className="demo-switcher-bar">
        <div className="demo-title">
          <span className="demo-badge">F&B STORE</span>
          <span>Case Study 5 — Next.js + Java Spring Boot + MySQL</span>
        </div>
        <div className="demo-buttons">
          <button className={`btn-switch-view ${view === 'menu' ? 'active' : ''}`} onClick={() => setView('menu')}>
            1. Thực Đơn Món Ăn
          </button>
          <button className={`btn-switch-view ${view === 'checkout' ? 'active' : ''}`} onClick={() => setView('checkout')}>
            2. Giỏ Hàng & Thanh Toán ({totalQty})
          </button>
        </div>
      </div>

      {/* Navbar */}
      <header className="navbar">
        <div className="nav-brand" onClick={() => setView('menu')}>
          <div className="brand-icon">F&B</div>
          <div className="brand-title-wrap">
            <div className="brand-title">F&B Store <span className="badge-pro">PRO</span></div>
            <div className="brand-subtitle">Đồ Ăn & Thức Uống CS403C</div>
          </div>
        </div>

        <nav className="nav-menu">
          <button className={`nav-link ${view === 'menu' ? 'active' : ''}`} onClick={() => setView('menu')}>
            Thực Đơn Món
          </button>
          <button className="nav-link nav-link-cart" onClick={() => setDrawerOpen(true)}>
            Giỏ Hàng <span className="badge-count">{totalQty}</span>
          </button>
          <button className={`nav-link ${view === 'checkout' ? 'active' : ''}`} onClick={() => setView('checkout')}>
            Thanh Toán
          </button>
        </nav>

        <div className="nav-actions">
          <div className="user-profile-pill">
            <div className="avatar-circle">K</div>
            <div className="user-info">
              <span className="user-name">Nguyễn Văn Khải</span>
              <span className="user-role">Khách hàng (KH01)</span>
            </div>
          </div>
        </div>
      </header>

      {/* VIEW 1: THỰC ĐƠN */}
      {view === 'menu' && (
        <main className="view-menu">
          <div className="search-filter-bar">
            <div className="search-input-wrap">
              <input
                className="search-input"
                placeholder="Tìm kiếm món ăn, thức uống (trà sữa, gà rán, combo...)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="section-combo-header">
            <div className="combo-title-row">
              <h2 className="combo-h2">Thực Đơn Món Ăn & Thức Uống</h2>
              <span className="badge-discount-banner">DỮ LIỆU MYSQL</span>
            </div>
            <p className="combo-desc">Chọn món yêu thích để thêm vào giỏ hàng và đặt giao tận nơi</p>
          </div>

          <div className="combos-grid">
            {filteredMenu.map((mon) => (
              <div key={mon.maMon} className="combo-card">
                <div className="combo-img-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffedd5', color: '#ea580c', fontWeight: 800, fontSize: 18 }}>
                  {mon.maMon}
                  <span className="tag-sale-percent">HOT</span>
                  <span className="tag-rating">★ 4.9</span>
                </div>
                <div className="combo-body">
                  <div className="combo-subtag-row">
                    <span className="tag-trend">{mon.trangThai}</span>
                    <span className="text-sold">Mã: {mon.maMon}</span>
                  </div>
                  <h3 className="combo-name">{mon.tenMon}</h3>
                  <div className="combo-items-desc">{mon.moTa}</div>
                  <div className="combo-footer-row">
                    <div className="price-group">
                      <span className="price-current">{Number(mon.donGia).toLocaleString('vi-VN')} đ</span>
                    </div>
                    <button className="btn-select-combo" onClick={() => addToCart(mon)}>
                      + Chọn Món
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* VIEW 2: XÁC NHẬN ĐƠN HÀNG & THANH TOÁN */}
      {view === 'checkout' && (
        <main className="view-checkout">
          <div className="page-header">
            <h1 className="page-title">Xác Nhận Đơn Hàng & Thanh Toán</h1>
            <p className="page-desc">Hoàn tất thông tin nhận hàng và chọn hình thức thanh toán thuận tiện nhất</p>
          </div>

          <div className="checkout-grid">
            <div className="card-box">
              <div className="section-title-wrap">
                <div className="title-left">
                  <div className="icon-circle-peach">1</div>
                  <div>
                    <h2 className="section-h2">Thông Tin Nhận Hàng & Thanh Toán</h2>
                    <p className="section-sub">Đồng bộ trực tiếp với CSDL MySQL (DonHang)</p>
                  </div>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-row-2col">
                  <div className="form-group">
                    <label className="form-label">Tên người nhận</label>
                    <input className="form-input" value={receiver.hoTen} onChange={(e) => setReceiver({ ...receiver, hoTen: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Số điện thoại</label>
                    <input className="form-input" value={receiver.soDienThoai} onChange={(e) => setReceiver({ ...receiver, soDienThoai: e.target.value })} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Địa chỉ giao hàng chi tiết</label>
                  <input className="form-input" value={receiver.diaChi} onChange={(e) => setReceiver({ ...receiver, diaChi: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label">Hình thức thanh toán</label>
                  <select className="form-input" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    <option value="Tiền mặt (COD)">Tiền mặt khi nhận hàng (COD)</option>
                    <option value="Chuyển khoản QR">Chuyển khoản ngân hàng / Ví QR</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="card-box summary-card">
              <h2 className="summary-title">Tóm Tắt Đơn Đặt ({totalQty} món)</h2>

              <div className="summary-items-list">
                {cart.length === 0 ? (
                  <p style={{ color: '#64748b', fontSize: 13 }}>Chưa có món nào trong giỏ hàng.</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.maMon} className="summary-item-row" style={{ marginBottom: 8 }}>
                      <span className="item-qty-name">
                        <span className="item-qty-highlight">{item.soLuong}x</span> {item.tenMon}
                      </span>
                      <span className="item-price">{(Number(item.donGia) * item.soLuong).toLocaleString('vi-VN')} đ</span>
                    </div>
                  ))
                )}
              </div>

              <div className="coupon-box">
                <div className="coupon-input-wrap">
                  <input
                    className="coupon-input"
                    placeholder="MÃ GIẢM GIÁ (FREESHIP / GIAM10K)"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                </div>
                <button className="btn-apply-coupon" onClick={applyCoupon}>Áp Dụng</button>
              </div>

              <div className="pricing-breakdown">
                <div className="calc-row">
                  <span>Tạm tính tiền món</span>
                  <span className="calc-value">{subTotal.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="calc-row">
                  <span>Phí giao hàng</span>
                  <span className="calc-value">{shippingFee.toLocaleString('vi-VN')} đ</span>
                </div>
                {discount > 0 && (
                  <div className="calc-row">
                    <span>Giảm giá khuyến mãi</span>
                    <span className="calc-value" style={{ color: '#10b981' }}>-{discount.toLocaleString('vi-VN')} đ</span>
                  </div>
                )}
                <div className="divider"></div>
                <div className="calc-total-row">
                  <span className="calc-total-label">Tổng thanh toán</span>
                  <span className="calc-total-price">{totalAmount.toLocaleString('vi-VN')} đ</span>
                </div>
              </div>

              <button className="btn-confirm-order" onClick={handleConfirmOrder}>
                Xác Nhận Đặt Món Ngay →
              </button>
              <div className="trust-badge-footer">
                Cam kết giao đúng hẹn &amp; bảo đảm vệ sinh an toàn thực phẩm
              </div>
            </div>
          </div>
        </main>
      )}

      {/* SIDE DRAWER: GIỎ HÀNG */}
      <div className={`cart-backdrop ${drawerOpen ? '' : 'closed'}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`cart-drawer ${drawerOpen ? '' : 'closed'}`}>
        <div className="drawer-header">
          <div className="drawer-header-left">
            <div className="icon-bag-sq">🛒</div>
            <div>
              <h2 className="drawer-h2">Giỏ Hàng Của Tôi</h2>
              <p className="drawer-sub">{totalQty} món đã chọn</p>
            </div>
          </div>
          <button className="btn-close-drawer" onClick={() => setDrawerOpen(false)}>✕</button>
        </div>

        <div className="drawer-items-list">
          {cart.length === 0 ? (
            <p style={{ color: '#64748b', textAlign: 'center', marginTop: 40 }}>Giỏ hàng của bạn đang trống.</p>
          ) : (
            cart.map((item) => (
              <div key={item.maMon} className="cart-item-card">
                <div className="cart-item-info">
                  <div className="cart-item-head">
                    <span className="cart-item-title">{item.tenMon}</span>
                    <button className="btn-delete-item" onClick={() => updateQty(item.maMon, -item.soLuong)}>🗑</button>
                  </div>
                  <span className="tag-option-badge">Tiêu chuẩn</span>
                  <div className="cart-item-bottom">
                    <span className="cart-item-price">{(Number(item.donGia) * item.soLuong).toLocaleString('vi-VN')} đ</span>
                    <div className="stepper-wrap">
                      <button className="btn-stepper" onClick={() => updateQty(item.maMon, -1)}>-</button>
                      <span className="stepper-val">{item.soLuong}</span>
                      <button className="btn-stepper" onClick={() => updateQty(item.maMon, 1)}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="drawer-calc-group">
            <div className="drawer-calc-row">
              <span>Tạm tính tiền món</span>
              <span>{subTotal.toLocaleString('vi-VN')} đ</span>
            </div>
            <div className="drawer-calc-row">
              <span>Phí giao hàng dự kiến</span>
              <span>{shippingFee.toLocaleString('vi-VN')} đ</span>
            </div>
            <div className="drawer-calc-row total">
              <span className="drawer-total-label">Tổng cộng</span>
              <span className="drawer-total-value">{(subTotal + shippingFee).toLocaleString('vi-VN')} đ</span>
            </div>
          </div>
          <div className="drawer-actions-row">
            <button className="btn-view-cart-page" onClick={() => setDrawerOpen(false)}>Chọn Thêm Món</button>
            <button className="btn-checkout-now" onClick={() => { setDrawerOpen(false); setView('checkout'); }}>
              Đặt Món Ngay →
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
