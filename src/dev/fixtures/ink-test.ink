// Fixture kỹ thuật; không phải lời thoại chính thức hoặc EVT-003.
VAR selected_branch = 0

Câu kiểm tra từ Ink: sân trường, nắng sớm, những ngày đi học. # thought
@camera # camera: closer
Đây là văn bản thử Ink, chưa phải lời thoại chính thức của Huy. # speaker: Huy

* [Kiểm tra nhánh A]
    ~ selected_branch = 1
    -> result
* [Kiểm tra nhánh B]
    ~ selected_branch = 2
    -> result

=== result ===
{ selected_branch == 1:
    Bạn đã chọn nhánh A trong kịch bản thử. # thought
- else:
    Bạn đã chọn nhánh B trong kịch bản thử. # thought
}
-> END
