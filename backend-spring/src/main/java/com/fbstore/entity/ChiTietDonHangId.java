package com.fbstore.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class ChiTietDonHangId implements Serializable {
    @Column(name = "maDonHang")
    private String maDonHang;

    @Column(name = "maMon")
    private String maMon;

    public ChiTietDonHangId() {}
    public ChiTietDonHangId(String maDonHang, String maMon) {
        this.maDonHang = maDonHang;
        this.maMon = maMon;
    }

    public String getMaDonHang() { return maDonHang; }
    public void setMaDonHang(String maDonHang) { this.maDonHang = maDonHang; }
    public String getMaMon() { return maMon; }
    public void setMaMon(String maMon) { this.maMon = maMon; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ChiTietDonHangId that)) return false;
        return Objects.equals(maDonHang, that.maDonHang) && Objects.equals(maMon, that.maMon);
    }

    @Override
    public int hashCode() {
        return Objects.hash(maDonHang, maMon);
    }
}
