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
| Signature Move (enerji 35) | H | L |
| Finisher Move (enerji 70) | T | I |
| Ultimate Move (enerji 100, rakibin canı %20'nin altında) | H+T veya Y | L+I veya O |

Duraklat: P · Geri: Backspace · Ses: M
