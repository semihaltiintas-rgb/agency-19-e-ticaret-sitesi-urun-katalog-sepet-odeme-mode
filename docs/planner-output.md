# PLANNER Çıktısı

# E-Ticaret Projesi - Detaylı Görev Planı

## 📋 Proje Genel Bilgileri
- **Tahmini Süre**: 8 hafta
- **Toplam Görev**: 35 görev
- **Ajan Sayısı**: 4 (Backend, Frontend, DevOps, QA)

---

## 🔥 HAFTA 1-2: Temel Altyapı (Kritik Yol)

### Backend Ajan Görevleri

**1. Proje Setup ve Database Schema**
- **Sorumlu**: Backend Ajan
- **Süre**: 3 gün
- **Bağımlılık**: -
- **Kabul Kriterleri**: 
  - PostgreSQL veritabanı kurulu
  - Prisma ORM yapılandırıldı
  - Temel tablolar (users, products, categories, orders) oluşturuldu
  - Seed data hazır

**2. Auth Servisi (JWT + Refresh Token)**
- **Sorumlu**: Backend Ajan
- **Süre**: 4 gün
- **Bağımlılık**: Görev #1
- **Kabul Kriterleri**:
  - Kullanıcı kayıt/giriş API'ları
  - JWT token oluşturma/doğrulama
  - Refresh token mekanizması
  - Password hash (bcrypt)
  - Mock API endpoints Frontend için hazır

**3. Ürün & Kategori API'ları**
- **Sorumlu**: Backend Ajan
- **Süre**: 3 gün
- **Bağımlılık**: Görev #1
- **Kabul Kriterleri**:
  - CRUD operasyonları
  - Filtreleme ve arama
  - Pagination
  - Kategori hiyerarşisi
  - Mock data ile test edilmiş

### DevOps Ajan Görevleri

**4. Docker & Geliştirme Ortamı**
- **Sorumlu**: DevOps Ajan
- **Süre**: 2 gün
- **Bağımlılık**: -
- **Kabul Kriterleri**:
  - Docker Compose ile backend/db/redis
  - Hot reload aktif
  - Environment variables yönetimi
  - README dokümantasyonu

### Frontend Ajan Görevleri

**5. Proje Setup & Design System**
- **Sorumlu**: Frontend Ajan
- **Süre**: 4 gün
- **Bağımlılık**: Görev #2 (Mock API)
- **Kabul Kriterleri**:
  - React + TypeScript + Vite kurulumu
  - Tailwind CSS yapılandırması
  - Temel komponentler (Button, Input, Card)
  - Zustand store setup
  - React Query yapılandırması

**6. Auth Sayfaları (Login/Register)**
- **Sorumlu**: Frontend Ajan
- **Süre**: 3 gün
- **Bağımlılık**: Görev #5, Görev #2
- **Kabul Kriterleri**:
  - Login/Register formları
  - Form validasyonu (Zod)
  - Token yönetimi
  - Protected route wrapper
  - Responsive tasarım

---

## ⚡ HAFTA 3-4: Core E-ticaret Özellikleri

### Backend Ajan Görevleri

**7. Sepet Servisi**
- **Sorumlu**: Backend Ajan
- **Süre**: 3 gün
- **Bağımlılık**: Görev #2, #3
- **Kabul Kriterleri**:
  - Redis cache entegrasyonu
  - Sepet CRUD operasyonları
  - Stok kontrolü
  - Session yönetimi
  - Guest kullanıcı desteği

**8. Sipariş Yönetimi API**
- **Sorumlu**: Backend Ajan
- **Süre**: 4 gün
- **Bağımlılık**: Görev #7
- **Kabul Kriterleri**:
  - Sipariş oluşturma
  - Sipariş durumu yönetimi
  - Kullanıcı sipariş geçmişi
  - Stok güncelleme
  - Email bildirimleri

### Frontend Ajan Görevleri

**9. Ürün Kataloğu & Filtreleme**
- **Sorumlu**: Frontend Ajan
- **Süre**: 5 gün
- **Bağımlılık**: Görev #6, Backend Görev #3
- **Kabul Kriterleri**:
  - Ürün listeleme grid/list view
  - Kategori filtreleri
  - Fiyat aralığı filtresi
  - Arama funktiyonu
  - Sayfalama (pagination)
  - Ürün detay sayfası

**10. Alışveriş Sepeti UI**
- **Sorumlu**: Frontend Ajan
- **Süre**: 3 gün
- **Bağımlılık**: Backend Görev #7
- **Kabul Kriterleri**:
  - Sepet sayfası
  - Ürün ekleme/çıkarma
  - Miktar güncelleme
  - Toplam hesaplama
  - Mini sepet dropdown

### QA Ajan Görevleri

**11. API Entegrasyon Testleri**
- **Sorumlu**: QA Ajan
- **Süre**: 3 gün
- **Bağımlılık**: Backend Görev #8
- **Kabul Kriterleri**:
  - Postman collection
  - Automated API tests (Jest)
  - Auth flow testleri
  - CRUD operasyon testleri
  - Error handling testleri

---

## 💳 HAFTA 5-6: Ödeme ve Checkout

### Backend Ajan Görevleri

**12. Ödeme Entegrasyonu (İyzico)**
- **Sorumlu**: Backend Ajan
- **Süre**: 5 gün
- **Bağımlılık**: Görev #8
- **Kabul Kriterleri**:
  - İyzico sandbox entegrasyonu
  - Kart ile ödeme
  - 3D Secure desteği
  - Webhook handling
  - Ödeme durumu takibi
  - Hata yönetimi

**13. Bildirim Servisi**
- **Sorumlu**: Backend Ajan
- **Süre**: 2 gün
- **Bağımlılık**: Görev #12
- **Kabul Kriterleri**:
  - Email template sistemi
  - Sipariş onay maili
  - Ödeme başarı/başarısız bildirimi
  - Queue mekanizması

### Frontend Ajan Görevleri

**14. Checkout Flow**
- **Sorumlu**: Frontend Ajan
- **Süre**: 5 gün
- **Bağımlılık**: Görev #10, Backend Görev #12
- **Kabul Kriterleri**:
  - Checkout adımları (Adres, Ödeme, Onay)
  - Form validasyonları
  - Ödeme formu entegrasyonu
  - Loading states
  - Hata handling
  - Başarı sayfası

**15. Sipariş Takip Sayfası**
- **Sorumlu**: Frontend Ajan