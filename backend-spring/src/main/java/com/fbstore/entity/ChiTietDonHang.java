package com.fbstore.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "ChiTietDonHang")
public class ChiTietDonHang {
    @EmbeddedId
    private ChiTietDonHangId id;

    @Column(name = "soLuong", nullable = false)
    private Integer soLuong;

    @Column(name = "donGiaLucDat", nullable = false)
    private BigDecimal donGiaLucDat;

    public ChiTietDonHangId getId() { return id; }
    public void setId(ChiTietDonHangId id) { this.id = id; }
    public Integer getSoLuong() { return soLuong; }
    public void setSoLuong(Integer soLuong) { this.soLuong = soLuong; }
    public BigDecimal getDonGiaLucDat() { return donGiaLucDat; }
    public void setDonGiaLucDat(BigDecimal donGiaLucDat) { this.donGiaLucDat = donGiaLucDat; }
}
