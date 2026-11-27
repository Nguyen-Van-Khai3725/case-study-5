package com.fbstore.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "KhachHang")
public class KhachHang {
    @Id
    @Column(name = "maKH")
    private String maKH;

    @Column(name = "hoTen", nullable = false)
    private String hoTen;

    @Column(name = "soDienThoai", nullable = false)
    private String soDienThoai;

    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @Column(name = "diaChi")
    private String diaChi;

    @Column(name = "matKhau", nullable = false)
    private String matKhau;

    public String getMaKH() { return maKH; }
    public void setMaKH(String maKH) { this.maKH = maKH; }
    public String getHoTen() { return hoTen; }
    public void setHoTen(String hoTen) { this.hoTen = hoTen; }
    public String getSoDienThoai() { return soDienThoai; }
    public void setSoDienThoai(String soDienThoai) { this.soDienThoai = soDienThoai; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getDiaChi() { return diaChi; }
    public void setDiaChi(String diaChi) { this.diaChi = diaChi; }
    public String getMatKhau() { return matKhau; }
    public void setMatKhau(String matKhau) { this.matKhau = matKhau; }
}
