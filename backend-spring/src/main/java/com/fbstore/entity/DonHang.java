package com.fbstore.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "DonHang")
public class DonHang {
    @Id
    @Column(name = "maDonHang")
    private String maDonHang;

    @Column(name = "ngayDat")
    private LocalDateTime ngayDat = LocalDateTime.now();

    @Column(name = "tongTien")
    private BigDecimal tongTien;

    @Column(name = "trangThai")
    private String trangThai = "Chờ xác nhận";

    @Column(name = "hinhThucThanhToan")
    private String hinhThucThanhToan;

    @Column(name = "maKH")
    private String maKH;

    public String getMaDonHang() { return maDonHang; }
    public void setMaDonHang(String maDonHang) { this.maDonHang = maDonHang; }
    public LocalDateTime getNgayDat() { return ngayDat; }
    public void setNgayDat(LocalDateTime ngayDat) { this.ngayDat = ngayDat; }
    public BigDecimal getTongTien() { return tongTien; }
    public void setTongTien(BigDecimal tongTien) { this.tongTien = tongTien; }
    public String getTrangThai() { return trangThai; }
    public void setTrangThai(String trangThai) { this.trangThai = trangThai; }
    public String getHinhThucThanhToan() { return hinhThucThanhToan; }
    public void setHinhThucThanhToan(String hinhThucThanhToan) { this.hinhThucThanhToan = hinhThucThanhToan; }
    public String getMaKH() { return maKH; }
    public void setMaKH(String maKH) { this.maKH = maKH; }
}
