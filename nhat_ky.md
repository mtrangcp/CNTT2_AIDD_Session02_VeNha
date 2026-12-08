# Nhật ký giao việc: màn hình việc theo trạng thái

Bản phát chạy `npm.cmd test` trên Node.js v22.18.0 cho kết quả **tests 14, pass 4, fail 10**. Commit khởi đầu `7bfd5c0` lưu toàn bộ tệp phát. `npm.cmd test` gọi script `test` trong `package.json` trên Windows.

| Lượt | Phần | Commit trước khi giao | Chế độ                               | Tệp agent đổi    | Kết quả npm test          | Quyết định | Lý do và bằng chứng                                                                                                                                                                                                                                              |
| ---- | ---- | --------------------- | ------------------------------------ | ---------------- | ------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | A    | `7bfd5c0`             | Lập kế hoạch và rà soát diff (Codex) | `src/filters.js` | tests 14, pass 7, fail 7  | Giữ        | Diff chỉ thêm thân hàm lọc. `' Done '` trả T3. Kiểm tra thêm dữ liệu có `done` là chuỗi hoặc số, trạng thái lạ, mảng mới và thứ tự đầu vào. Các lỗi còn lại thuộc B, C và D.                                                                                     |
| 2    | B    | `75233a0`             | Lập kế hoạch và rà soát diff (Codex) | `src/report.js`  | tests 14, pass 9, fail 5  | Giữ        | Kiểm tra lúc 00:30 ngày 08/12 ở Asia/Bangkok, America/Los_Angeles và Pacific/Kiritimati. Cả ba trả `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`. Kiểm tra thêm hạn trống, tên có khoảng trắng, tên `__proto__` và thời điểm không hợp lệ. Các lỗi còn lại thuộc C và D. |
| 3    | C    | `c2b48fb`             | Lập kế hoạch và rà soát diff (Codex) | `src/tasks.js`   | tests 14, pass 12, fail 2 | Giữ        | Kiểm tra tiêu đề rỗng và không phải chuỗi, giới hạn 60/61 ký tự, mã T9 và cập nhật trên danh sách đóng băng. Thay đổi chỉ nằm trong `renameTask`. Hai lỗi còn lại thuộc D                                                                                        |

## Yêu cầu đã gửi

Yêu cầu chung được gửi một lần trong cuộc trò chuyện với Codex. Ba lượt trong bảng là ba lần thực hiện theo phạm vi riêng, với điểm lưu và kiểm thử riêng. Các mục bên dưới ghi nguyên văn yêu cầu chung và trích phần đề bài áp dụng cho từng lượt.

> tiếp tục với 1 bài tập mới, đọc file de_bai.md và hoàn thành các yêu cầu trong đề cho tôi. lên kế hoạch, duyệt kế hoạch, kiểm thử, làm bài, kiểm thử, trả về cho tôi phiên bản hoàn thiện với yêu cầu đề bài nhé

### Lượt 1

> Hàm `filterByStatus(tasks, status)` trả các việc theo `status`: `'all'` là mọi việc, `'active'` là việc chưa xong, `'done'` là việc đã xong.
>
> `status` bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (`' Done '` như `'done'`). Giá trị khác ba giá trị trên, kể cả không truyền, `null`, số, thì lấy mọi việc, không báo lỗi.
>
> Luôn trả một mảng mới, giữ thứ tự của danh sách.

### Lượt 2

> Hàm `countOverdueByAssignee(tasks, now)` trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm `now`. Chỉ có người có ít nhất 1 việc quá hạn; không ai thì trả `{}`.
>
> Việc **quá hạn** là việc chưa xong và có hạn (`due`, dạng `YYYY-MM-DD`) trước ngày của `now` theo giờ máy. Việc có hạn đúng ngày hôm nay chưa quá hạn. Hạn trống (`null`, chuỗi rỗng, không có trường `due`) không tính.
>
> Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (`null`, chuỗi rỗng, không có trường `assignee`) thì ghi là `'Chưa giao'`.
>
> Dùng đúng thời điểm `now` được truyền vào, cho kết quả đúng ở mọi múi giờ của máy. `now` không phải một ngày giờ hợp lệ thì ném lỗi `Error` với thông báo `Thời điểm không hợp lệ`.

### Lượt 3

> Hàm `renameTask(list, id, newTitle)` trả danh sách mới, trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên.

Ba thông báo lỗi theo bảng phần C của đề là `Tiêu đề phải là chuỗi khác rỗng`, `Tiêu đề tối đa 60 ký tự` và `Không có việc T9` (thay T9 bằng mã cần tìm).

## Phần D

<<<<<<< HEAD
Phần D dành cho người học tự làm theo mức AI-0. Sau khi tự viết và chạy đủ 14 test qua, ghi dòng D trong bảng với điểm lưu là commit ngay trước commit phần D.
=======
Phần D
Tự viết bản đầu của phần D. Sau khi kiểm thử ở các trường hợp ngoài bộ test có sẵn, thấy kết quả chưa tối ưu logic nên có sửa lại.

> > > > > > > f9f8a51 (done)
