# Dükkan Kapışması

Dükkan ekibinin dövüştüğü, tarayıcıda oynanan pixel art dövüş oyunu. İki roundu alan kazanır.

**Oyna:** https://taskiranme.github.io/dukkan-kapismasi/

Tek bir `index.html` dosyası, kurulum gerektirmez. CPU'ya karşı, aynı klavyede iki kişi ya da **online** (oda koduyla, her oyuncu kendi telefonunda) oynanır.

**Online:** Ana menüde "ONLİNE · oda koduyla" seçilir. Biri *Oda aç* der ve çıkan 4 haneli kodu arkadaşına söyler, arkadaşı kodu girip *Odaya katıl* der. Oyunu açan 1P (sol), katılan 2P (sağ) olur. Bağlantı için [PeerJS](https://peerjs.com/) (`peerjs.min.js`) kullanılır.

| | 1. Oyuncu | 2. Oyuncu |
|---|---|---|
| Hareket | A / D | ← / → |
| Zıpla / Blok | W / S | ↑ / ↓ |
| Yumruk | F | J |
| Tekme | G | K |
| Ulti 1 (enerji 35) | H | L |
| Ulti 2 (enerji 70) | T | I |

Duraklat: P · Geri: Backspace · Ses: M
