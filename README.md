Sau build, bundle JS chính đang là khoảng 547KB rendered size.
![alt text](bundle-size-preact.png)

## Bundle Statistics (Preact Build)

| Metric       | Size      |
| ------------ | --------- |
| **Rendered** | 547.02 KB |
| **Gzip**     | 168.73 KB |
| **Brotli**   | 142.92 KB |

Bundle JS chính sau build là khoảng 547KB chưa nén. Khi gửi qua network, nếu dùng gzip thì còn khoảng 168KB, nếu dùng Brotli thì còn khoảng 143KB.

> Build optimized with Preact and rollup-plugin-visualizer. View detailed breakdown in [stats.html](stats.html)

- So với bản cũ dùng React, bundle JS chính đang là khoảng 727KB rendered size.
  ![alt text](bundle-size-react.png)

## Bundle Statistics (React Build)

| Metric       | Size      |
| ------------ | --------- |
| **Rendered** | 727.37 KB |
| **Gzip**     | 212.85 KB |
| **Brotli**   | 179.99 KB |

=> Kết luận: Preact giúp giảm bundle đáng kể so với React. Cụ thể, bundle rendered giảm khoảng 24.8%, còn sau nén thì giảm khoảng 20–21% ở cả gzip và Brotli. Điều này cho thấy việc chuyển sang Preact đã cải thiện rõ rệt kích thước tải xuống và hiệu năng khởi tạo ứng dụng.
