# TapQuest · Challenge mini game: tổng hợp thư viện có sẵn

Cập nhật: 2026-12-17. Game cụ thể sẽ định nghĩa sau, tài liệu này chỉ gom các thư viện và nguồn tham khảo.

## Yêu cầu đã chốt
- Chơi trên web, dễ chơi, dễ thắng.
- HTML + JS thuần, nhẹ, chạy mobile không lag, kể cả máy yếu và mạng yếu.
- Mỗi phiên server chọn ngẫu nhiên 1 game (chỉ ngẫu nhiên ở việc chọn game, phần thưởng không có may rủi).
- Chơi xong là hoàn thành challenge. Sau đó phải chờ một khoảng thời gian mới chơi lại được, hoặc không cho chơi lại.
- Chưa gắn nội dung vào game ở giai đoạn này. Không làm game quay thưởng, bốc thăm.

## A. Micro-engine cho game vẽ bằng canvas (rất nhẹ)
| Thư viện | Kích thước | Giấy phép | Ghi chú |
|---|---|---|---|
| Kontra.js, https://straker.github.io/kontra | 14.4 kB (5.21 kB gzip) | Cần kiểm tra | Chia module, chỉ lấy phần cần dùng. Làm cho cuộc thi js13kGames |
| LittleJS, https://killedbyapixel.github.io/LittleJS/ | Nhỏ | MIT | Có vẽ, âm thanh, xử lý chạm, hiệu năng tốt |
| Litecanvas, https://github.com/litecanvas/game-engine | khoảng 4 KB | Cần kiểm tra | Không có giao diện, chỉ code |
| Danh sách micro-framework js13k, https://js13kgames.github.io/resources | | | Nơi để tìm thêm lựa chọn |

## B. Engine đầy đủ (dự phòng, nặng hơn)
| Thư viện | Kích thước | Giấy phép | Ghi chú |
|---|---|---|---|
| Phaser 3, https://npmjs.com/package/phaser | khoảng 670 KB | MIT | Đầy đủ nhất, cộng đồng lớn. Có thể build tuỳ chỉnh để giảm dung lượng. Chỉ nên dùng khi có game cần chuyển động phức tạp |
| PixiJS | khoảng 460 KB | MIT | Chỉ vẽ đồ hoạ, không có logic game |

Lưu ý: Phaser 4 còn đang phát triển, dùng Phaser 3 nếu chọn hướng này.

## C. Thư viện theo loại game
| Loại game | Thư viện | Ghi chú |
|---|---|---|
| Ghép hình (jigsaw) | Headbreaker, https://www.npmjs.com/package/headbreaker | JS thuần, có hỗ trợ ảnh, âm thanh, sự kiện, tự kiểm tra thắng. Cần kiểm tra giấy phép |
| Trượt ô (sliding puzzle) | ptpt/SlidingPuzzle, https://github.com/ptpt/SlidingPuzzle | Nhỏ gọn |
| Trượt ô bằng DOM | krishealty/puzzle, https://github.com/krishealty/puzzle | Không canvas, không thư viện ngoài |
| Kéo thả, cảm ứng | interact.js | Nhẹ, đa chạm |

## D. Bộ game HTML/JS thuần để tham khảo hoặc lấy ý tưởng
- wavde/games, https://github.com/wavde/games : 12 game cổ điển (memory, 2048, minesweeper, tic-tac-toe...), không framework, ưu tiên mobile.
- lsvekis/JavaScript-DOM-Exercises, https://github.com/lsvekis/JavaScript-DOM-Exercises : 100 mini game DOM/Canvas bằng JS thuần (đo phản xạ, ghép ô, mê cung...).
- katorlys/jsminigame, https://github.com/katorlys/jsminigame : mỗi game một thư mục, giấy phép MPL 2.0 (sửa file nào phải công khai file đó).
- taihen/games, https://github.com/taihen/games : game thuần HTML/CSS/JS, không build.
- Arrums/JS-project-games, https://github.com/Arrums/JS-project-games : memory, tic-tac-toe.

Phần lớn repo loại này là dự án học tập, giấy phép và chất lượng không đồng đều. Dùng để học cách làm là chính.

## E. Nên tránh
- react-jigsaw-puzzle: giấy phép GPL-3.0 (buộc công khai mã nguồn sản phẩm dùng nó), cần React.
- jqJigsawPuzzle: cần jQuery và chỉ chạy tốt trên trình duyệt WebKit.
- Nền tảng no-code (Wyng, Easypromos, Playgent): tính phí, dữ liệu ở bên thứ ba, khó gắn vào luồng chip → challenge → huy hiệu.
- Template mua sẵn (CodeCanyon, MarketJS): dùng làm tham khảo. Nếu mua phải kiểm tra giấy phép có cho sửa mã và đổi thương hiệu không.

## Gợi ý chọn
1. Mặc định HTML/JS thuần (DOM + CSS) cho game đơn giản: lật thẻ, quiz, ghép ô, bấm đúng mục tiêu.
2. Khi cần vẽ chuyển động trên canvas: LittleJS hoặc Kontra.js.
3. Game ghép hình hoặc trượt ô: dùng thư viện ở mục C, hoặc tự viết nếu giấy phép không phù hợp.
4. Phaser 3 chỉ khi thật cần.

## Cần làm trước khi chốt
- Dev kiểm tra giấy phép từng thư viện dự định dùng (nhất là các mục ghi "Cần kiểm tra").
- Thử prototype 3–4 game trên điện thoại cấu hình thấp, mạng yếu, đo thời gian tải.
- Các game phải có độ khó tương đương, để việc chọn ngẫu nhiên game không tạo ra lối tắt.
- Chống gian lận nằm ở lớp phiên chơi trên server (mã phiên, hạn, thời gian tối thiểu, nộp một lần), không nằm trong từng game.

## Nguồn
LogRocket, OpenReplay, npm (Phaser), docs Kontra, README LittleJS và Litecanvas, GitHub các repo nêu trên, tài nguyên js13kGames. Chưa kiểm tra chi tiết mã và giấy phép từng repo.
