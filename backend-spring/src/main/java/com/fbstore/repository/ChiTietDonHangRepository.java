package com.fbstore.repository;

import com.fbstore.entity.ChiTietDonHang;
import com.fbstore.entity.ChiTietDonHangId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChiTietDonHangRepository extends JpaRepository<ChiTietDonHang, ChiTietDonHangId> {
}
