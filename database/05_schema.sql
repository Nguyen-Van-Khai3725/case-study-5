CREATE DATABASE IF NOT EXISTS fb_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fb_store;

CREATE TABLE IF NOT EXISTS KhachHang (
    maKH VARCHAR(20) NOT NULL,
    hoTen VARCHAR(100) NOT NULL,
    soDienThoai VARCHAR(15) NOT NULL,
    email VARCHAR(100) NOT NULL,
    diaChi VARCHAR(255) NULL,
    matKhau VARCHAR(255) NOT NULL,
    CONSTRAINT PK_KhachHang PRIMARY KEY (maKH),
    CONSTRAINT UQ_KhachHang_Email UNIQUE (email)
);

CREATE TABLE IF NOT EXISTS Mon (
    maMon VARCHAR(20) NOT NULL,
    tenMon VARCHAR(150) NOT NULL,
    donGia DECIMAL(12, 2) NOT NULL,
    moTa TEXT NULL,
    trangThai VARCHAR(50) DEFAULT 'Đang bán',
    CONSTRAINT PK_Mon PRIMARY KEY (maMon),
    CONSTRAINT CK_Mon_DonGia CHECK (donGia >= 0)
);

CREATE TABLE IF NOT EXISTS DonHang (
    maDonHang VARCHAR(20) NOT NULL,
    ngayDat DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    tongTien DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    trangThai VARCHAR(50) NOT NULL DEFAULT 'Chờ xác nhận',
    hinhThucThanhToan VARCHAR(50) NOT NULL,
    maKH VARCHAR(20) NOT NULL,
    CONSTRAINT PK_DonHang PRIMARY KEY (maDonHang),
    CONSTRAINT FK_DonHang_KhachHang FOREIGN KEY (maKH)
        REFERENCES KhachHang(maKH) ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS ChiTietDonHang (
    maDonHang VARCHAR(20) NOT NULL,
    maMon VARCHAR(20) NOT NULL,
    soLuong INT NOT NULL DEFAULT 1,
    donGiaLucDat DECIMAL(12, 2) NOT NULL,
    CONSTRAINT PK_ChiTietDonHang PRIMARY KEY (maDonHang, maMon),
    CONSTRAINT CK_CTDH_SoLuong CHECK (soLuong > 0),
    CONSTRAINT CK_CTDH_DonGia CHECK (donGiaLucDat >= 0),
    CONSTRAINT FK_CTDH_DonHang FOREIGN KEY (maDonHang)
        REFERENCES DonHang(maDonHang) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT FK_CTDH_Mon FOREIGN KEY (maMon)
        REFERENCES Mon(maMon) ON UPDATE CASCADE ON DELETE RESTRICT
);

INSERT INTO KhachHang (maKH, hoTen, soDienThoai, email, diaChi, matKhau) VALUES
('KH01', 'Nguyễn Văn Khải', '0123456789', 'khai@gmail.com', 'Số 254 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, Đà Nẵng', '123456'),
('KH02', 'Huỳnh Tấn Lộc', '0905999888', 'loc@gmail.com', 'Tòa nhà FPT Complex, Ngũ Hành Sơn, Đà Nẵng', '123456');

INSERT INTO Mon (maMon, tenMon, donGia, moTa, trangThai) VALUES
('M01', 'Combo Trà Chiều Hoàng Gia', 62000, '1x Trà Sữa Hoàng Gia (Size L) + 1x Tiramisu Ý Hảo Hạng', 'Đang bán'),
('M02', 'Đại Tiệc Giòn Cay', 69000, '2x Đùi Gà Sốt Cay Seoul + 1x Trà Đào Cam Sả Mát Lạnh', 'Đang bán'),
('M03', 'Combo Sáng Đậm Đà', 47000, '1x Cà Phê Muối Xứ Huế + 1x Su Kem Phô Mai Vỏ Giòn', 'Đang bán'),
('M04', 'Trà Sữa Trân Châu Hoàng Gia', 35000, 'Trà sữa truyền thống kèm trân châu đường đen', 'Đang bán'),
('M05', 'Gà Rán Giòn Sốt Cay Hàn Quốc', 49000, 'Gà rán giòn rụm phủ sốt cay Hàn Quốc đặc trưng', 'Đang bán');
