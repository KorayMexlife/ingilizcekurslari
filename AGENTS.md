# AGENTS.md

Bu depo üzerinde çalışan yapay zekâ ajanları (Claude, Gemini, ChatGPT, Manus) için kurallar.

## Derleme

- Kod değişikliğinden sonra `npm run build` çalıştırılır, `dist/` ve `preview/` git'e eklenmez.
- Harici bağımlılık eklenmez. Leaflet 1.9.4 CDN üzerinden yalnızca ana sayfa ve kurs sayfalarında yüklenir.

## Şablon kuralları

- Tüm sayfalar `site/render.js` içindeki fonksiyonlardan üretilir, statik derleme ve önizleme aynı kodu kullanır. `mode` değeri `static` veya `spa` olur.
- Bağlantılar her zaman `href()`, `hrefP()`, `anchor()` ve `raw()` yardımcılarıyla üretilir, elle yol yazılmaz.
- Kurs adları içerikte `shortName()` ile kısaltılır ve tırnak içinde verilir (`qn()`), H1, title alanı ve yapısal veri `name` alanı tam Google adını korur.
- Yeni bölüm eklerken anlamsal etiketler kullanılır (`section`, `article`, `nav`, `dl`, `time`, `address`, `blockquote`).
- Her metrik ve rozet görünür değeri tekrar etmeyen bir ipucu (`tip()`) taşır.
- Türkçe metinlerde iki nokta, uzun tire ve Oxford virgülü kullanılmaz, sayılar rakamla yazılır.

## Doğrulama

- Derleme sonrası 3.692 sayfa üretilmelidir.
- Her sayfadaki JSON-LD geçerli JSON olmalı ve `@graph` içindeki tüm `@id` başvuruları çözülmelidir.
- Masaüstü (1280 px) ve mobil (390 px) ekran görüntüleriyle yatay taşma olmadığı kontrol edilir.
