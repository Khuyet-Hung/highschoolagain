# Phương Anh — bộ biểu cảm v001

- Trạng thái: phần biểu cảm khuôn mặt của cả năm ảnh đã được người dùng duyệt. Sprite cơ bản v002 đã duyệt tư thế và tạo hình.
- Nguồn và phạm vi duyệt: người dùng xác nhận “đồng ý” sau khi xem cả năm ảnh và được hỏi phần biểu cảm khuôn mặt đã ổn chưa. Áp dụng các bản happy, laugh, surprised, sad và annoyed v001; không đồng nghĩa duyệt độ ổn định phần thân hoặc hoàn tất hậu kỳ alpha.
- Công cụ: image_gen tích hợp; mỗi biểu cảm chỉnh trực tiếp từ `phuong-anh-sprite-neutral-v002.png`, không nối tiếp từ biểu cảm khác.
- Tham chiếu thêm: [concept](../concepts/phuong-anh-concept-v001.png) và [bộ góc mặt](../references/phuong-anh-face-views-v001.png) đã duyệt.
- Các ảnh: vui (`happy`), cười (`laugh`), ngạc nhiên (`surprised`), buồn (`sad`), khó chịu nhẹ (`annoyed`), tên `phuong-anh-sprite-{biểu cảm}-v001.png` trong cùng thư mục.
- Kiểm tra trực quan: các biểu cảm rõ, tạo hình và tư thế nhìn khá nhất quán. Chưa kết luận chuyển biểu cảm không rung hoặc vân áo không đổi. Chưa hoàn thiện kiểm tra viền alpha trên nền sáng/tối; chưa tích hợp game.
- Kiểm tra kỹ thuật: cả năm PNG đều 1024 × 1536, Format32bppArgb, alpha tại góc (0,0) bằng 0. So sánh lưới 1120 điểm vùng thân (x từ 150 đến dưới 850, y từ 500 đến dưới 1500, bước 25) với sprite cơ bản: số điểm màu khác nhau trong vùng cả hai ảnh có alpha > 240 lần lượt happy 735, laugh 732, surprised 730, sad 732, annoyed 733; số điểm alpha khác nhau lần lượt 112, 113, 128, 139, 124. Công cụ đã thay đổi cả chi tiết ngoài mặt; chưa đạt giữ nguyên tuyệt đối phần thân khi chuyển biểu cảm. Đây là kiểm tra lấy mẫu, không phải tỷ lệ sai lệch toàn ảnh.

## Nguồn và prompt từng ảnh

### happy

- Ảnh: `phuong-anh-sprite-happy-v001.png`.
- Nguồn sinh: `C:/Users/phiph/.codex/generated_images/01a22b04-6e9c-7870-a055-4e76bb385b0d/exec-440436f7-3228-4a8d-879e-bf9448cc8a61.png`.

Edit ONLY facial expression in image 1, the approved Phương Anh neutral sprite. Images 2 and 3 are approved identity references. Preserve EXACTLY image 1's canvas size, crop, head position and angle, face identity, hair silhouette and strands, ears, neck, body, arms, hands, shirt folds and watercolor pigment pattern, trousers, lighting, colors, linework, and alpha silhouette. Do not redraw body or change posture. Single same character, no props, text or environment. Genuine transparent background, retain alpha outside character, no glow or shadow added. Keep skin and clothing opaque. Fine watercolor manga style exactly as reference. Change only eyes, eyebrows and mouth as required: Warm happy expression: clearly brighter closed-mouth smile than neutral, corners of mouth raised, eyes gently smiling but open, relaxed slightly lifted brows. Gentle and natural, no exaggerated blush.

### laugh

- Ảnh: `phuong-anh-sprite-laugh-v001.png`.
- Nguồn sinh: `C:/Users/phiph/.codex/generated_images/01a22b04-6e9c-7870-a055-4e76bb385b0d/exec-0ad95d9f-2738-4096-b7b9-d8d06e00e537.png`.

Edit ONLY facial expression in image 1, the approved Phương Anh neutral sprite. Images 2 and 3 are approved identity references. Preserve EXACTLY image 1's canvas size, crop, head position and angle, face identity, hair silhouette and strands, ears, neck, body, arms, hands, shirt folds and watercolor pigment pattern, trousers, lighting, colors, linework, and alpha silhouette. Do not redraw body or change posture. Single same character, no props, text or environment. Genuine transparent background, retain alpha outside character, no glow or shadow added. Keep skin and clothing opaque. Fine watercolor manga style exactly as reference. Change only eyes, eyebrows and mouth as required: Gentle cheerful laughter: eyes softly closed in smiling arcs, mouth open in a modest natural laugh with a little upper teeth visible. No head tilt or movement, no wide screaming mouth.

### surprised

- Ảnh: `phuong-anh-sprite-surprised-v001.png`.
- Nguồn sinh: `C:/Users/phiph/.codex/generated_images/01a22b04-6e9c-7870-a055-4e76bb385b0d/exec-0e3558ae-8e51-47ef-a788-2dbc7bd78cf3.png`.

Edit ONLY facial expression in image 1, the approved Phương Anh neutral sprite. Images 2 and 3 are approved identity references. Preserve EXACTLY image 1's canvas size, crop, head position and angle, face identity, hair silhouette and strands, ears, neck, body, arms, hands, shirt folds and watercolor pigment pattern, trousers, lighting, colors, linework, and alpha silhouette. Do not redraw body or change posture. Single same character, no props, text or environment. Genuine transparent background, retain alpha outside character, no glow or shadow added. Keep skin and clothing opaque. Fine watercolor manga style exactly as reference. Change only eyes, eyebrows and mouth as required: Mild natural surprise: eyes slightly widened, eyebrows raised, lips parted into a small soft oval. No shock symbols, no exaggerated cartoon eyes, no head movement.

### sad

- Ảnh: `phuong-anh-sprite-sad-v001.png`.
- Nguồn sinh: `C:/Users/phiph/.codex/generated_images/01a22b04-6e9c-7870-a055-4e76bb385b0d/exec-3e95443f-da39-48ce-9758-449fa19c11b3.png`.

Edit ONLY facial expression in image 1, the approved Phương Anh neutral sprite. Images 2 and 3 are approved identity references. Preserve EXACTLY image 1's canvas size, crop, head position and angle, face identity, hair silhouette and strands, ears, neck, body, arms, hands, shirt folds and watercolor pigment pattern, trousers, lighting, colors, linework, and alpha silhouette. Do not redraw body or change posture. Single same character, no props, text or environment. Genuine transparent background, retain alpha outside character, no glow or shadow added. Keep skin and clothing opaque. Fine watercolor manga style exactly as reference. Change only eyes, eyebrows and mouth as required: Quiet sadness: inner eyebrows slightly raised and drawn together, eyelids subtly lowered, closed mouth with gently lowered corners. Restrained everyday sadness, no tears, no sobbing, maintain same gaze direction and upright head.

### annoyed

- Ảnh: `phuong-anh-sprite-annoyed-v001.png`.
- Nguồn sinh: `C:/Users/phiph/.codex/generated_images/01a22b04-6e9c-7870-a055-4e76bb385b0d/exec-b0563362-c916-4662-8feb-a1c6f3424b6e.png`.

Edit ONLY facial expression in image 1, the approved Phương Anh neutral sprite. Images 2 and 3 are approved identity references. Preserve EXACTLY image 1's canvas size, crop, head position and angle, face identity, hair silhouette and strands, ears, neck, body, arms, hands, shirt folds and watercolor pigment pattern, trousers, lighting, colors, linework, and alpha silhouette. Do not redraw body or change posture. Single same character, no props, text or environment. Genuine transparent background, retain alpha outside character, no glow or shadow added. Keep skin and clothing opaque. Fine watercolor manga style exactly as reference. Change only eyes, eyebrows and mouth as required: Mild displeasure: eyebrows subtly drawn inward and lowered, eyes slightly narrowed, closed mouth with a small restrained frown. Gentle schoolgirl showing everyday annoyance, no snarling, no anger symbols, no exaggerated scowl, same upright head.


