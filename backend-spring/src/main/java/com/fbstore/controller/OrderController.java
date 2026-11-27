package com.fbstore.controller;

import com.fbstore.entity.*;
import com.fbstore.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private MonRepository monRepository;

    @Autowired
    private DonHangRepository donHangRepository;

    @Autowired
    private ChiTietDonHangRepository chiTietRepository;

    @Autowired
    private KhachHangRepository khachHangRepository;

    @GetMapping("/mon")
    public List<Mon> getDanhSachMon() {
        return monRepository.findByTrangThai("Đang bán");
    }

    @GetMapping("/don-hang")
    public List<DonHang> getDanhSachDonHang() {
        return donHangRepository.findAll();
    }

    @PostMapping("/dang-nhap")
    public ResponseEntity<?> dangNhap(@RequestBody Map<String, String> body) {
        KhachHang kh = khachHangRepository.findByEmailAndMatKhau(body.get("email"), body.get("matKhau"));
        if (kh == null) {
            return ResponseEntity.status(401).body(Map.of("status", "FAIL", "message", "Sai email hoặc mật khẩu!"));
        }
        return ResponseEntity.ok(Map.of("status", "SUCCESS", "khachHang", kh));
    }

    @PostMapping("/dat-hang")
    @Transactional
    public ResponseEntity<?> datHang(@RequestBody Map<String, Object> payload) {
        String maDonHang = "DH" + (System.currentTimeMillis() % 1000000);
        String maKH = (String) payload.getOrDefault("maKH", "KH01");
        String hinhThuc = (String) payload.getOrDefault("hinhThucThanhToan", "Tiền mặt (COD)");
        BigDecimal tongTien = new BigDecimal(payload.get("tongTien").toString());

        DonHang donHang = new DonHang();
        donHang.setMaDonHang(maDonHang);
        donHang.setMaKH(maKH);
        donHang.setHinhThucThanhToan(hinhThuc);
        donHang.setTongTien(tongTien);
        donHangRepository.save(donHang);

        @SuppressWarnings("unchecked")
        List<Map<String, Object>> items = (List<Map<String, Object>>) payload.get("danhSachMon");
        for (Map<String, Object> item : items) {
            ChiTietDonHang ct = new ChiTietDonHang();
            ct.setId(new ChiTietDonHangId(maDonHang, item.get("maMon").toString()));
            ct.setSoLuong(Integer.parseInt(item.get("soLuong").toString()));
            ct.setDonGiaLucDat(new BigDecimal(item.get("donGia").toString()));
            chiTietRepository.save(ct);
        }

        return ResponseEntity.ok(Map.of(
            "status", "SUCCESS",
            "message", "Đặt món thành công!",
            "maDonHang", maDonHang
        ));
    }
}
