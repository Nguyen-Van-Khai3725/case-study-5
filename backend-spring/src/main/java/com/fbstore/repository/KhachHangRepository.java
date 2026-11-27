package com.fbstore.repository;

import com.fbstore.entity.KhachHang;
import org.springframework.data.jpa.repository.JpaRepository;

public interface KhachHangRepository extends JpaRepository<KhachHang, String> {
    KhachHang findByEmailAndMatKhau(String email, String matKhau);
}
