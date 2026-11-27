# F&B Store - Dự án Website Kinh Doanh Dịch Vụ Ẩm Thực (Case Study 5)

## Tech Stack
- **Frontend:** Next.js (React) + HTML5/CSS3 (kế thừa từ Case Study 4)
- **Backend:** Java 17 + Spring Boot 3.2 (Spring Web, Spring Data JPA)
- **Database:** MySQL 8.0

## Hướng dẫn chạy dự án

### Bước 1: Khởi tạo Cơ sở dữ liệu MySQL
1. Mở XAMPP (MySQL) hoặc MySQL Workbench.
2. Chạy toàn bộ file `database/05_schema.sql` để tạo database `fb_store`, 4 bảng (`KhachHang`, `Mon`, `DonHang`, `ChiTietDonHang`) và dữ liệu mẫu.

### Bước 2: Chạy Backend Java Spring Boot
```bash
cd backend-spring
./mvnw spring-boot:run
```
Backend chạy tại: `http://localhost:8080`
- Test API lấy món: `GET http://localhost:8080/api/mon`
- Test API đặt hàng: `POST http://localhost:8080/api/dat-hang`

### Bước 3: Chạy Frontend Next.js
```bash
cd frontend
npm install
npm run dev
```
Truy cập giao diện tại: `http://localhost:3000`
