# Sonraki video (kullanıcının onayladığı)

Durum: ÜRETİLDİ (videolar/2026-12-17-lihtenstayn-ordusu.mp4 + -ig.mp4)
Tarih: 2026-12-17
Onay: Kullanıcı 2026-12-16'da Lihtenştayn senaryosu için "uygun" dedi (takvim.md).
(Önceki: Keçi Onbaşı 2026-12-16 ÜRETİLDİ → videolar/2026-12-16-keci-onbasi.mp4)

## KULLANICI KURALLARI
- (2026-12-16 16:02) OTOMATİK MOD 16–20 ARALIK: "bu hafta daha bana sorma bu haftalık herşeyi otomatikleştir". 20 Aralık 23:59'a kadar paylaşım ve senaryo/fikir onayı SORULMAZ: temiz video 17:00'de otomatik paylaşılır; takvimdeki senaryolar (Eyfel, Kahkaha Salgını yedeği, Maraton, Le Lavandou) otomatik yazılıp onaylı sayılır; 16:00 mesajı yalnız kısa bilgi. 21 Aralık'tan itibaren normal onaylı akış.
- (2026-12-10) Mantık hataları olmasın (analiz/ogrenimler.md → "Mantık kontrolü").
- (2026-12-12) Üretimden ÖNCE geçmiş videoların analizini (analiz/metrikler.md + ogrenimler.md) incele ve izleyiciyi tutma/beğeni için uygula. Olabildiğince az token kullan. [17 Ara'dan itibaren GEÇERSİZ → TEK DENEME kuralına bak: yalnız 1 tam render] (bkz. ogrenimler.md → "Üretim kuralı").
- (2026-12-14) "İnsanlar absürt ve değişik şeyleri seviyor." → Fikir seçerken ve görsel anlatımda absürtlüğü öne çıkar (bkz. ogrenimler.md → "Kullanıcı tercihi").
- (2026-12-14) Senaryoda ana kelimeler korunur, yardımcı kelimelerle kısaltılır; hedef ≤ 35 sn (Kaan ≈ 0,47 sn/kelime → ≤ 72 kelime).

- (2026-12-14) Kullanıcıya cevaplar KISA olsun (token tasarrufu); üretim ve kontrol kalitesi düşmesin.
- (2026-12-14) Açılışta büyük konu yazısı KULLANMA (yapay görünür); 2026-12-21'de veriyle yeniden bak.
- (2026-12-15) BAŞLIKLAR: YouTube başlığında (ve kapak dışındaki tüm başlıklarda) HER KELİME BÜYÜK HARFLE başlar (Title Case). Ör: "Ordu Onbaşının Rütbesini Söktü… Onbaşı Bir Keçiydi 🐐 #shorts". #shorts küçük kalır.
- (2026-12-15) MESAJLAR: Kullanıcı telefondan okuyor → günlük mesajlar çok KISA, madde madde, kısa satırlar; uzun paragraf ve birleşik metin YOK. Senaryolar ayrı blokta kalabilir, açıklamalar 1 satır.
- (2026-12-15) SENKRON PAYLAŞIM: Her video YouTube (Metricool) + Instagram (Buffer) AYNI GÜN AYNI SAAT 17:00 (+03:00). 16:00 onay → 17:00 iki platform. Paylaşımdan sonra 17:06'da iki gönderiyi kontrol et; Instagram hata verirse hemen kullanıcıya bildir.
- (2026-12-16) TAKVİM — KANAL AÇIKLAMASI DOĞRU OLSUN (kullanıcı: "açıklamalardaki yapmadığımız hikayeleri yapalım"). Kanal açıklaması: "Mahkemeye çağrılan fareler, kuşlara savaşı kaybeden ordular, Eyfel Kulesi'ni satan dolandırıcılar…". Emu yapıldı; kalan 2 hikâye (kullanıcı seçimi):
  * 17 Ara 16:00: 5 fikir YERİNE "Eyfel Kulesi'ni Satan Adam" (Victor Lustig, Paris, 1925) senaryosunu onaya sun (Türkçede çok işlenmiş → belgelenmiş az bilinen detay/farklı ters köşe bul, web'de doğrula).
  * 18 Ara: Eyfel üretilir, 17:00 YouTube + Instagram. 18 Ara 16:00: 5 fikir sun.
  * 19 Ara: YEDEK "Farelere Dava" 17:00 paylaşılır (YouTube Metricool + kapaklar/farelere-dava.jpg; Instagram Buffer taslağı 6b17191102be411e0778aaba → yayına al; Buffer YouTube taslağı yayına ALINMAZ). Dosya videolar/ altına taşınır. 19 Ara sabahı: 18'de seçilen fikir üretilir → yeni yedek (yedek/), yeni taslaklar. 19 Ara 16:00: Fareler onayı + 5 fikir (seçilen 20 Ara).
- (2026-12-16) TAKVİM DOSYASI: takvim.md'yi oku. Dolu günler için 16:00'da 5 fikir sunma; o günün senaryosunu onaya sun.
- (2026-12-16) İLK YORUM DENEMESİ (3 video, 17 Ara'dan itibaren): Metricool YouTube gönderisinde firstCommentText = konuya özel kısa soru (ör. "Sence 81. asker kimdi? 🤔"). Çalışmazsa atla ve kullanıcıya 1 satır yaz. Sabitleme API ile yapılamıyor. Sonra yorum sayısını önceki videolarla karşılaştır.
- (2026-12-16) KULLANICI İSTEMEDİ: YouTube Studio "ilgili video"/oynatma listesi önerisi ve TikTok paylaşımı (para kazandırmıyor). Tekrar önerme.
- (2026-12-17) TEK DENEME: Her video için SADECE 1 tam render. Render öncesi kare önizlemeleriyle (stills) hataları yakala; tam render sonrası yeniden render yok (kritik hata olursa önce kullanıcıya sor). İki turlu kontrol render öncesi önizlemede yapılır.
- (2026-12-17) HAFTALIK ÜRETİM: Kullanıcı videoları haftalık seçecek; seçilen videoların hepsi tek günde üretilir ve zamanlanmış paylaşımla (17:00, YouTube Metricool + Instagram Buffer) yayınlanır. İlk toplu üretim 18 Ara: Eyfel (18) + Maraton (20); Fareler (19) hazır yedekten.
- (2026-12-17) 18 ARALIK TOPLU ÜRETİM (kullanıcı: "yarın pazar dahil pazara kadar olan videoların hepsini yap ve paylaşma zamanlarını ayarla"): 18 Ara sabahı takvim.md'deki Eyfel (18 Ara) VE Maraton (20 Ara) senaryolarıyla ikisini de üret (otomatik mod: onaylı sayılır; ses → her biri tek render). Eyfel 18 Ara 17:00, Maraton 20 Ara 17:00 (YouTube Metricool + Instagram Buffer). Fareler (19 Ara) hazır yedekten zamanla: YouTube Metricool 19 Ara 17:00 (kapaklar/farelere-dava.jpg), Instagram Buffer taslağı 6b17191102be411e0778aaba → saveToDraft:false, customScheduled 19 Ara 17:00; Buffer YouTube taslağı 6b17191102be411e0778aa8a yayına ALINMAZ. Yeni yedek (Kahkaha Salgını) kredi yeterse (kalan ≥ 1500 bırakacak şekilde) üretilir, yoksa atlanır ve kullanıcıya 1 satır yazılır.
- (2026-12-17) HAFTALIK AKIŞ (21 Ara'dan itibaren): Pazar 16:00 → gelecek haftanın (Pzt–Paz) videoları için fikir listesi (≈14, kısa madde) sun; kullanıcı seçer; seçilenlerin senaryoları aynı mesajda/sonra onaya. Onaydan sonraki ilk sabah HEPSİ üretilir (her biri tek render) ve her gün 17:00'ye zamanlanır. Diğer günler: üretim yok; 16:00'da yalnız kısa 3. gün analizi + paylaşım kontrolü (17:06). ElevenLabs kredisi haftalık ihtiyacı (video × ~500) karşılamıyorsa seçim mesajında açıkça söyle.

## Konu
80 Asker Gitti 81 Asker Döndü (Lihtenştayn, 1866): Avusturya–Prusya Savaşı'nda Lihtenştayn 80 asker gönderdi; görev Stilfser Joch (Stelvio) geçidini Garibaldi'nin İtalyanlarına karşı beklemekti. Çatışma olmadı. Popüler efsaneye göre ordu 81 kişi döndü (Avusturyalı irtibat subayı ya da İtalyan bir çiftçi). Ordu 12 Şubat 1868'de kaldırıldı; ülkenin hâlâ ordusu yok.

## Senaryo (seslendirilecek TAM metin, değiştirme)
Bir ordu savaşa seksen askerle gitti. Seksen bir askerle döndü. Bin sekiz yüz altmış altı, Avrupa'da büyük savaş. Minicik Lihtenştayn da seksen asker gönderiyor. Görev: Alplerde bir dağ geçidini beklemek. Düşman gelmiyor. Çatışma yok, kayıp yok. Anlatılana göre günler şarap ve pipoyla geçiyor. Savaş bitiyor, ordu evine yürüyor. Sayıyorlar: Seksen bir. Rivayete göre yolda bir arkadaş daha katılmış. İki yıl sonra ülke ordusunu tamamen kaldırıyor. Hâlâ ordusu yok.

## Kapak başlığı
80 GİTTİ / 81 DÖNDÜ!  (vurgu: 2. satır sarı)
Kapak karakteri: Lihtenştaynlı asker yakın planda, şaşkın, parmakla sayıyor; day.

## Görsel plan
- Kanca ilk karede asker sayımı (80 → 81 rakam sayacı).
- 5–8 sn: minicik ülke haritası + dev Avrupa ordularının yanında 80 kişilik sıra (absürt ölçek).
- Dağ geçidi, sıkılan askerler (şarap/pipo "anlatılana göre"), dönüş yürüyüşü, sayım, 81. kişi (kimliği belirsiz silüet / ? işareti), son: "ORDU YOK" tabelası.
- Mantık: sayım sahnesinde ekrandaki kişi sayısı sayaçla tutarlı; 81. kişi sayımdan önce görünmesin.

## Doğrulama notları
- Wikipedia "Military of Liechtenstein": 80 asker, Stilfser Joch/Stelvio, Tirol sınırı, Garibaldi; 22 Temmuz'da savaş bitti; 81. adam "popüler efsane" (Avusturyalı irtibat subayı ya da İtalyan çiftçi); ordu 12 Şubat 1868'de kaldırıldı, sürekli tarafsızlık.
- Şarap/pipo: WATM'nin War History Online alıntısı → "anlatılana göre".

## Paylaşım metinleri (taslak)
- YouTube başlığı: 80 Asker Savaşa Gitti… 81 Asker Döndü 🪖 #shorts
- Konuya özel etiketler: #lihtenştayn #ordu
- Instagram: 80 asker savaşa gitti… 81 asker döndü 🪖 Sence 81. kimdi? #tarih #komik #ilginçbilgiler #tarihterskose #lihtenştayn
- İlk yorum denemesi (Metricool firstCommentText): "Sence 81. asker kimdi? 🤔"
