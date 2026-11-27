package com.fbstore.repository;

import com.fbstore.entity.Mon;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MonRepository extends JpaRepository<Mon, String> {
    List<Mon> findByTrangThai(String trangThai);
}
