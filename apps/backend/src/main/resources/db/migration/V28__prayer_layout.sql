-- Bố cục bài khấn theo file Word mẫu (DECISIONS #109): ký hiệu căn lề đầu dòng (>> giữa, << trái, - thụt lề),
-- dòng trống để cách đoạn; Lưu ý chuyển sang tiêu đề ## , bảng | … | và khung. Chỉ sửa bài còn nguyên như V27
-- (so SHA-256 sau khi bỏ CR), bài Admin đã sửa tay thì giữ nguyên.

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Kính lạy Đức Ông Tu Đạt Tôn Giả, Thập Bát Long Thần, Già Lam Chân Tể.
<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Cùng toàn thể gia đình thành tâm đến trước cửa chùa, kính dâng lễ bạc, hương hoa, phẩm vật.

Chúng con kính lễ Đức Ông, cúi xin Ngài chứng giám lòng thành, phù hộ độ trì cho chúng con và toàn thể gia đình được thân tâm an lạc, sức khỏe dồi dào, gia đạo hưng long, công việc hanh thông, sở cầu như ý, sở nguyện tòng tâm.

Cúi xin Ngài che chở, giúp chúng con tránh điều tai ương, gặp nhiều thiện duyên, làm ăn chân chính, tích phúc tích đức.

Chúng con lễ bạc tâm thành, cúi xin chứng giám.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Đức Ông' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '701f24985d2b20017832d793964a679232807ba8ff612de4a61e9f10ad30ac91';

UPDATE prayer SET notes = '## TRÌNH TỰ ĐI LỄ CHÙA
| Thứ tự | Nơi hành lễ | Nội dung |
| 1 | Ban Đức Ông | Kính lễ, trình lễ |
| 2 | Ban Tam Bảo | Lễ Phật, cầu bình an, sám hối |
| 3 | Ban Quan Thế Âm | Cầu sức khỏe, an lành |
| 4 | Ban Đức Thánh Hiền | Cầu trí tuệ, thiện duyên |
| 5 | Ban thờ Mẫu (nếu có) | Kính lễ chư vị Thánh Mẫu |
| 6 | Nhà thờ Tổ | Kính lễ chư vị Tổ sư |

**Lưu ý khi đi lễ chùa:** Nên chuẩn bị lễ chay, hương, hoa tươi, trái cây, oản, xôi chè. Không đặt lễ mặn, vàng mã hay tiền thật trực tiếp trên ban thờ Phật. Ăn mặc trang nghiêm, giữ tâm thanh tịnh.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Đức Ông' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '0718922bd9733682f5ae3e41ae9d696b6f37c9a6e5e673428509bcd3d8ec5b36';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Con lạy mười phương chư Phật, chư Phật mười phương.
Con kính lạy Đức Bản Sư Thích Ca Mâu Ni Phật.
Con kính lạy Đức Phật A Di Đà.
Con kính lạy Đức Quan Thế Âm Bồ Tát.
Con kính lạy Đức Đại Thế Chí Bồ Tát.
Con kính lạy chư vị Bồ Tát, chư Hiền Thánh Tăng.
<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Hôm nay, chúng con thành tâm đến trước Phật đài, kính dâng hương hoa, lễ vật, một lòng hướng về Tam Bảo.

Chúng con tự xét từ trước đến nay, vì vô minh mà có những điều sai trái trong thân, khẩu, ý, nay thành tâm sám hối, nguyện sửa mình, làm điều thiện, tránh điều ác, tích đức tu nhân.

Cúi xin chư Phật, chư vị Bồ Tát từ bi gia hộ cho bản thân con cùng toàn thể gia đình:

- Cha mẹ mạnh khỏe, trường thọ.
- Vợ chồng hòa thuận, gia đạo bình an.
- Con cháu khỏe mạnh, chăm ngoan, học hành tiến bộ.
- Công danh sự nghiệp thuận lợi, công việc hanh thông, gặp được quý nhân, mọi việc thuận duyên, tài lộc chân chính, phúc đức lâu bền.
Nguyện cho chúng con có đủ trí tuệ, sức khỏe và nghị lực để vượt qua mọi khó khăn, làm nhiều việc thiện, giúp ích cho gia đình và xã hội.

Nguyện cầu quốc thái dân an, chúng sinh an lạc.

Chúng con lễ bạc tâm thành, cúi xin chư Phật, chư vị Bồ Tát từ bi chứng giám.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Tam Bảo (Chính điện)' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '8219f1e85d08e734ef6c819bc453e10e0759b8841f47eea62e94c3921f52fb8d';

UPDATE prayer SET notes = '## TRÌNH TỰ ĐI LỄ CHÙA
| Thứ tự | Nơi hành lễ | Nội dung |
| 1 | Ban Đức Ông | Kính lễ, trình lễ |
| 2 | Ban Tam Bảo | Lễ Phật, cầu bình an, sám hối |
| 3 | Ban Quan Thế Âm | Cầu sức khỏe, an lành |
| 4 | Ban Đức Thánh Hiền | Cầu trí tuệ, thiện duyên |
| 5 | Ban thờ Mẫu (nếu có) | Kính lễ chư vị Thánh Mẫu |
| 6 | Nhà thờ Tổ | Kính lễ chư vị Tổ sư |

**Lưu ý khi đi lễ chùa:** Nên chuẩn bị lễ chay, hương, hoa tươi, trái cây, oản, xôi chè. Không đặt lễ mặn, vàng mã hay tiền thật trực tiếp trên ban thờ Phật. Ăn mặc trang nghiêm, giữ tâm thanh tịnh.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Tam Bảo (Chính điện)' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '0718922bd9733682f5ae3e41ae9d696b6f37c9a6e5e673428509bcd3d8ec5b36';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

>> **Nam mô Đại Từ Đại Bi Cứu Khổ Cứu Nạn Quan Thế Âm Bồ Tát! (3 lần)**

<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Chúng con thành tâm dâng hương, kính lễ Đức Quan Thế Âm Bồ Tát.

Cúi xin Ngài từ bi gia hộ, che chở cho bản thân con cùng toàn thể gia đình được bình an, mạnh khỏe, tiêu trừ nghiệp chướng, giảm bớt tai ương, bệnh tật, gặp dữ hóa lành, mọi sự thuận duyên.

Cầu cho gia đạo hòa thuận, con cháu ngoan hiền, công danh sự nghiệp thuận lợi, tâm sáng trí minh, gặp nhiều thiện duyên trong cuộc sống.

Chúng con nguyện noi theo hạnh từ bi của Ngài, sống nhân hậu, yêu thương mọi người, làm việc thiện, tích phúc tích đức.

Cúi xin Ngài từ bi chứng giám lòng thành.

>> **Nam mô Đại Từ Đại Bi Quan Thế Âm Bồ Tát! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Quan Thế Âm Bồ Tát' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '59efb7db45eaa749e51e57d549bb2bfe9a23582a2a44175caba55776b5cb3c38';

UPDATE prayer SET notes = '## TRÌNH TỰ ĐI LỄ CHÙA
| Thứ tự | Nơi hành lễ | Nội dung |
| 1 | Ban Đức Ông | Kính lễ, trình lễ |
| 2 | Ban Tam Bảo | Lễ Phật, cầu bình an, sám hối |
| 3 | Ban Quan Thế Âm | Cầu sức khỏe, an lành |
| 4 | Ban Đức Thánh Hiền | Cầu trí tuệ, thiện duyên |
| 5 | Ban thờ Mẫu (nếu có) | Kính lễ chư vị Thánh Mẫu |
| 6 | Nhà thờ Tổ | Kính lễ chư vị Tổ sư |

**Lưu ý khi đi lễ chùa:** Nên chuẩn bị lễ chay, hương, hoa tươi, trái cây, oản, xôi chè. Không đặt lễ mặn, vàng mã hay tiền thật trực tiếp trên ban thờ Phật. Ăn mặc trang nghiêm, giữ tâm thanh tịnh.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Quan Thế Âm Bồ Tát' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '0718922bd9733682f5ae3e41ae9d696b6f37c9a6e5e673428509bcd3d8ec5b36';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy Đức Thánh Hiền, chư vị Hộ Pháp, chư vị Hiền Thánh Tăng.
<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Chúng con thành tâm kính lễ, dâng hương trước ban Đức Thánh Hiền.

Cúi xin chư vị chứng giám lòng thành, gia hộ cho chúng con và toàn thể gia đình được sức khỏe, bình an, trí tuệ sáng suốt, công việc thuận lợi, con cháu học hành tấn tới, gia đạo hưng thịnh.

Nguyện cho chúng con biết hướng thiện, giữ gìn đạo đức, sống có nhân nghĩa, làm nhiều việc phúc lành.

Chúng con lễ bạc tâm thành, cúi xin chứng giám.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Đức Thánh Hiền' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '4c71058b9b27f5e64e34f870c2246e44348385e2c92f23fca9dd46caf21eb669';

UPDATE prayer SET notes = '## TRÌNH TỰ ĐI LỄ CHÙA
| Thứ tự | Nơi hành lễ | Nội dung |
| 1 | Ban Đức Ông | Kính lễ, trình lễ |
| 2 | Ban Tam Bảo | Lễ Phật, cầu bình an, sám hối |
| 3 | Ban Quan Thế Âm | Cầu sức khỏe, an lành |
| 4 | Ban Đức Thánh Hiền | Cầu trí tuệ, thiện duyên |
| 5 | Ban thờ Mẫu (nếu có) | Kính lễ chư vị Thánh Mẫu |
| 6 | Nhà thờ Tổ | Kính lễ chư vị Tổ sư |

**Lưu ý khi đi lễ chùa:** Nên chuẩn bị lễ chay, hương, hoa tươi, trái cây, oản, xôi chè. Không đặt lễ mặn, vàng mã hay tiền thật trực tiếp trên ban thờ Phật. Ăn mặc trang nghiêm, giữ tâm thanh tịnh.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ban Đức Thánh Hiền' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '0718922bd9733682f5ae3e41ae9d696b6f37c9a6e5e673428509bcd3d8ec5b36';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy Hoàng Thiên Hậu Thổ, chư vị Tôn thần.
Con kính lạy ngài Kim Niên Đương cai Thái Tuế Chí Đức Tôn thần.
Con kính lạy ngài Bản cảnh Thành hoàng, chư vị Đại Vương.
Con kính lạy các ngài Thần linh, Thánh hiền cai quản nơi đây.
Con kính lạy chư vị Tôn thần bản đền.
<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm}

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Hôm nay, con cùng toàn thể gia đình thành tâm đến cửa đền, kính dâng hương hoa, lễ vật, cúi xin chư vị Tôn thần, chư vị Thánh hiền chứng giám lòng thành, thụ hưởng lễ vật.

Cúi xin các ngài phù hộ độ trì cho con cùng toàn thể gia đình:

Thân tâm an lạc, mạnh khỏe bình an, gia đạo hưng long, trên thuận dưới hòa, mọi sự hanh thông.

Cầu cho công việc thuận lợi, sự nghiệp phát triển, kinh doanh phát đạt, tài lộc tăng tiến, gặp nhiều quý nhân phù trợ, mọi việc được thuận duyên, thành tựu như ý.

Cầu cho cha mẹ, vợ con và toàn thể gia quyến được sức khỏe dồi dào, tai qua nạn khỏi, con cái chăm ngoan, học hành tấn tới, gia đình hạnh phúc, phúc lộc dài lâu.

Cầu cho quốc thái dân an, mưa thuận gió hòa, nhân dân an cư lạc nghiệp.

Chúng con nguyện sống thiện lương, giữ gìn đạo nghĩa, tích đức hành thiện, làm ăn chân chính, không phụ ân đức của chư vị Thần linh, Thánh hiền.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn khi đi lễ đền' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = 'd876b3214811c85cb19b567a746ede6dbdcf956bc5a1d970ee0a8616f78eef31';

UPDATE prayer SET notes = '**Lưu ý khi đi lễ đền:**
- Khi biết danh hiệu vị Thánh hoặc vị Thần được thờ tại đền, anh nên xưng danh hiệu của ngài trong phần kính lạy.
- Dâng lễ, thắp hương theo quy định của từng đền.
- Khi khấn nên giữ tâm thanh tịnh, thành kính, cầu mong những điều chính đáng.
- Khi lễ xong, vái tạ rồi lui ra.
Bài trên là bài khấn chung, có bổ sung phần cầu bình an, công danh, sự nghiệp, kinh doanh và tài lộc để phù hợp với nhu cầu của anh. Những đền thờ Đức Thánh Trần, Đức Thánh Gióng, Mẫu Liễu Hạnh, Bà Chúa Kho… có thể sử dụng bài khấn riêng theo vị được thờ.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn khi đi lễ đền' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = 'c11a4f4e04fa30406941629da40ab679c031e2bfa7a7981df20329fa4a3be1ac';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Kính lạy Đức Đương Lai Hạ Sinh Di Lặc Tôn Phật.
Kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Kính lạy ngài Cựu niên Đương cai Hành khiển, Cựu niên Hành binh chi thần, Cựu niên Phán quan.
Kính lạy ngài Tân niên Đương cai Hành khiển, Tân niên Hành binh chi thần, Tân niên Phán quan.
Kính lạy ngài Bản cảnh Thành hoàng chư vị Đại Vương.
Kính lạy ngài Bản xứ Thần linh Thổ địa, Phúc đức Chính thần, Ngũ phương, Ngũ thổ, Long mạch Tôn thần.
Kính lạy các ngài Ngũ phương, Ngũ hổ, Táo quân và chư vị Tôn thần.
<< Nay là phút giao thừa năm {Năm cũ} chuyển sang năm {Năm mới}

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Nhân phút thiêng liêng giao thừa vừa tới, năm cũ qua đi, đón mừng năm mới, tam dương khai thái, vạn tượng canh tân.

Nay ngài Cựu niên Đương cai Hành khiển về triều, lưu phúc lưu ân. Ngài Tân niên Đương cai Hành khiển xuống thế, thể đức hiếu sinh, ban tài tiếp lộc.

Nhân buổi tân xuân, tín chủ chúng con thành tâm sửa biện hương hoa, phẩm vật, lễ nghi cung trần, dâng lên trước án, cúng dường Phật Thánh, kính dâng Tôn thần, đốt nén tâm hương, thành tâm kính lễ. Chúng con kính mời các ngài giáng lâm trước án, thụ hưởng lễ vật, chứng giám lòng thành.

Cúi xin chư vị Tôn thần phù hộ độ trì cho toàn gia chúng con năm mới được an khang thịnh vượng, vạn sự tốt lành, bốn mùa bình an, tám tiết hưởng vinh, gia đạo hưng long, công việc hanh thông, tài lộc tăng tiến. Nguyện cho quốc thái dân an, phong điều vũ thuận, nhà nhà hạnh phúc, người người bình an.

Chúng con lễ bạc tâm thành, cúi xin chứng giám, phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn giao thừa ngoài trời' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '6da3ba706d11ecaf4a4e9fd8d506842961136bafb3c412501fb936135784e16c';

UPDATE prayer SET notes = '## CHUẨN BỊ LỄ CÚNG GIAO THỪA
| Lễ vật | Ngoài trời | Trong nhà |
| Hương, hoa tươi | ✓ | ✓ |
| Đèn hoặc nến | ✓ | ✓ |
| Trầu cau | ✓ | ✓ |
| Rượu, trà, nước sạch | ✓ | ✓ |
| Gà trống luộc | ✓ | ✓ |
| Bánh chưng | ✓ | ✓ |
| Xôi gấc | ✓ | ✓ |
| Mâm ngũ quả | ✓ | ✓ |
| Muối, gạo | ✓ | Tùy nghi |
| Mâm cơm cúng gia tiên |  | ✓ |
| Vàng mã | Tùy nghi | Tùy nghi |

## TRÌNH TỰ THỰC HIỆN LỄ GIAO THỪA
- Chuẩn bị đầy đủ lễ vật trước 23 giờ đêm cuối năm.
- Cúng giao thừa ngoài trời vào thời khắc chuyển giao năm mới, khoảng 0 giờ.
- Sau khi cúng ngoài trời, vào nhà thắp hương ban thờ thần linh và gia tiên.
- Đọc văn khấn giao thừa trong nhà.
- Hóa vàng nếu có, theo phong tục gia đình và bảo đảm an toàn phòng cháy.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn giao thừa ngoài trời' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '4d212ff4694532e2ed3cdd6cc78cadd3559bb988729a55b2939408aa70acffa4';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Kính lạy ngài Bản cảnh Thành hoàng chư vị Đại Vương.
Kính lạy ngài Bản xứ Thần linh Thổ địa, ngài Bản gia Táo quân cùng chư vị Tôn thần.
Kính lạy các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá thúc huynh đệ, cô di tỷ muội, nội ngoại tiên linh, chư vị hương linh gia tiên dòng họ.
<< Hôm nay là phút giao thừa năm {Năm cũ} chuyển sang năm {Năm mới}

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Phút giao thừa vừa tới, nay theo vận luật, đông tàn xuân đến, năm cũ qua đi, đón mừng năm mới.

Nhân dịp tân xuân, tín chủ chúng con thành tâm sửa biện hương hoa, phẩm vật, cơm canh, lễ nghi cung trần, dâng lên trước án.

Chúng con kính mời các ngài Bản cảnh Thành hoàng, Bản xứ Thần linh Thổ địa, Bản gia Táo quân, Long mạch Tôn thần cùng chư vị Tôn thần giáng lâm trước án, thụ hưởng lễ vật, chứng giám lòng thành.

Chúng con kính mời các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị tiên linh nội ngoại gia tiên, các hương linh trong dòng họ, cúi xin thương xót con cháu, giáng về linh sàng, thụ hưởng lễ vật, cùng con cháu vui đón năm mới.

Cúi xin chư vị Tôn thần, gia tiên tiền tổ phù hộ độ trì cho toàn gia chúng con:

Bốn mùa bình an, tám tiết hưởng phúc.
Gia đạo hưng long, trên dưới thuận hòa.
Ông bà, cha mẹ mạnh khỏe, trường thọ.
Con cháu chăm ngoan, học hành tấn tới.
Công danh sự nghiệp hanh thông, kinh doanh thuận lợi.
Tài lộc dồi dào, quý nhân phù trợ.
Sở cầu như ý, sở nguyện tòng tâm.
Tiêu tai giải ách, vạn sự cát tường.
Chúng con nguyện sống có tâm, có đức, giữ gìn gia phong, hiếu kính tổ tiên, yêu thương đùm bọc lẫn nhau, tích phúc hành thiện.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin chư vị Tôn thần và gia tiên tiền tổ chứng giám, phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn giao thừa trong nhà' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '893f8f00e34766e3edc40183bdee0496451e17073f17f36152f52350ffa03f09';

UPDATE prayer SET notes = '## CHUẨN BỊ LỄ CÚNG GIAO THỪA
| Lễ vật | Ngoài trời | Trong nhà |
| Hương, hoa tươi | ✓ | ✓ |
| Đèn hoặc nến | ✓ | ✓ |
| Trầu cau | ✓ | ✓ |
| Rượu, trà, nước sạch | ✓ | ✓ |
| Gà trống luộc | ✓ | ✓ |
| Bánh chưng | ✓ | ✓ |
| Xôi gấc | ✓ | ✓ |
| Mâm ngũ quả | ✓ | ✓ |
| Muối, gạo | ✓ | Tùy nghi |
| Mâm cơm cúng gia tiên |  | ✓ |
| Vàng mã | Tùy nghi | Tùy nghi |

## TRÌNH TỰ THỰC HIỆN LỄ GIAO THỪA
- Chuẩn bị đầy đủ lễ vật trước 23 giờ đêm cuối năm.
- Cúng giao thừa ngoài trời vào thời khắc chuyển giao năm mới, khoảng 0 giờ.
- Sau khi cúng ngoài trời, vào nhà thắp hương ban thờ thần linh và gia tiên.
- Đọc văn khấn giao thừa trong nhà.
- Hóa vàng nếu có, theo phong tục gia đình và bảo đảm an toàn phòng cháy.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn giao thừa trong nhà' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '8791cd55fac00433fad736c771d0d06675dfb0dccae46c0afab8e95a73039b08';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Đương niên Thiên quan.
Con kính lạy ngài Bản cảnh Thành hoàng chư vị Đại Vương.
Con kính lạy ngài Bản xứ Thần linh Thổ địa.
Con kính lạy ngài Bản gia Táo quân cùng chư vị Tôn thần.
<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

<< Hôm nay là ngày mùng 1 tháng Giêng năm {Năm âm}, nhân tiết Nguyên đán, đầu xuân năm mới.

Tín chủ chúng con cùng toàn thể gia đình thành tâm sửa biện hương hoa, lễ vật, trà quả, cơm canh, dâng lên trước án.

Chúng con kính mời các ngài Đương niên Thái Tuế chí đức Tôn thần, ngài Bản cảnh Thành hoàng chư vị Đại Vương, ngài Bản xứ Thần linh Thổ địa, ngài Bản gia Táo quân, Long Mạch, Tài Thần cùng chư vị Tôn thần cai quản trong khu vực này.

Cúi xin các ngài giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Nguyện xin chư vị Tôn thần phù hộ độ trì cho toàn thể gia đình chúng con năm mới:

Thân tâm an lạc, sức khỏe dồi dào.
Gia đạo hưng long, trên thuận dưới hòa.
Công việc hanh thông, sự nghiệp phát triển.
Kinh doanh thuận lợi, tài lộc tăng tiến.
Xuất hành bình an, gặp nhiều may mắn.
Con cháu chăm ngoan, học hành tiến bộ.
Bốn mùa không hạn ách, tám tiết hưởng bình an.
Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn Thần linh mùng 1 Tết' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '620eac671855d2b5f633644e978652d1070ea04986d215ca13acd2370c3d70bc';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy các cụ Tổ khảo, Tổ tỷ, chư vị Hương linh Gia tiên nội ngoại.
<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

<< Hôm nay là ngày mùng 1 tháng Giêng năm {Năm âm}

Nhân tiết Nguyên đán, đầu xuân năm mới, năm cũ đã qua, năm mới vừa tới, vạn vật đổi mới, lòng người hân hoan.

Con cháu chúng con tưởng nhớ công ơn trời biển của Tổ tiên, ông bà, cha mẹ, thành tâm sửa biện hương hoa, lễ vật, trà quả, cơm canh, kính dâng trước án.

Chúng con kính mời các cụ Cao tằng Tổ khảo, Cao tằng Tổ tỷ, Bá thúc huynh đệ, Cô di tỷ muội, Bà cô, Ông mãnh cùng toàn thể chư vị Hương linh Gia tiên nội ngoại.

Cúi xin các cụ thương xót con cháu, linh thiêng giáng về linh sàng, chứng giám lòng thành, thụ hưởng lễ vật, cùng con cháu đón mừng năm mới.

Cúi xin Tổ tiên phù hộ độ trì cho toàn thể gia đình chúng con năm mới mạnh khỏe, bình an, gia đình hòa thuận, hạnh phúc viên mãn.

Cho con cháu công danh thành đạt, sự nghiệp hanh thông, kinh doanh thuận lợi, tài lộc dồi dào, gặp được quý nhân phù trợ, mọi việc sở cầu như ý, sở nguyện tòng tâm.

Nguyện cho con cháu luôn giữ gìn phúc đức Tổ tiên, hiếu kính với ông bà, cha mẹ, anh em đoàn kết, sống nhân nghĩa, làm nhiều việc thiện.

Cầu cho gia đình chúng con:

- **Phúc – Lộc – Thọ – Khang – Ninh.**
- **An khang thịnh vượng, vạn sự như ý.**
- **Gia đạo bình an, bách sự hanh thông.**
Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn gia tiên mùng 1 Tết' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '4a8261880c2b3c0b988999d43b5be9f8e7b0219638a65a7505245de1535e13c4';

UPDATE prayer SET notes = '## Lễ vật cúng sáng mùng 1 Tết
- Hương, hoa tươi, đèn hoặc nến.
- Mâm ngũ quả.
- Trầu cau, trà, rượu, nước sạch.
- Bánh chưng, bánh kẹo.
- Mâm cơm chay hoặc mặn tùy theo phong tục gia đình.
- Vàng mã tùy theo tập quán.

## Thứ tự hành lễ
- Thắp hương và dâng lễ.
- Khấn Thần linh, Thổ công.
- Khấn Gia tiên nội ngoại.
- Vái lạy, kính lễ.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn gia tiên mùng 1 Tết' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = 'd20bfd873cfeedaabc2cd94cbd29d842a1526f2f08bec52ae08823810b672b6d';

UPDATE prayer SET content = '>> _(Ngày 23 tháng Chạp hằng năm)_

>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.
Con kính lạy ngài Bản gia Thổ Công, Bản gia Thổ Địa, Bản gia Táo Quân cùng chư vị Tôn thần cai quản trong xứ này.
<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

<< Hôm nay là ngày 23 tháng Chạp năm {Năm âm}

Tín chủ chúng con thành tâm sửa biện hương hoa, phẩm vật, lễ nghi cung trần, dâng lên trước án, kính cẩn tâu trình.

Kính thưa chư vị Tôn thần!

Thời vận tuần hoàn, tháng năm qua hết. Hôm nay đến ngày Táo Quân chầu trời, tín chủ chúng con thành tâm kính lễ, tiễn đưa chư vị Táo Quân về chầu Ngọc Hoàng Thượng Đế.

Cúi xin chư vị Tôn thần thương xót tín chủ, giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Trong năm qua, nếu gia đình chúng con có điều gì thiếu sót, việc gì chưa phải, cúi xin chư vị rộng lòng lượng thứ.

Kính xin Táo Quân khi về chầu trời, tâu trình những điều tốt đẹp, cầu xin Ngọc Hoàng Thượng Đế ban phúc, ban lộc, che chở cho toàn thể gia đình chúng con.

Cầu cho năm mới:

- Gia đạo hưng long, bình an khang thái.
- Trên dưới thuận hòa, gia đình hạnh phúc.
- Mọi người mạnh khỏe, tiêu tai giải hạn.
- Công việc hanh thông, sự nghiệp thăng tiến.
- Kinh doanh thuận lợi, tài lộc dồi dào.
- Vạn sự như ý, sở cầu tất ứng, sở nguyện tòng tâm.
Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ông Công ông Táo' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '4c47295295d4df8266d11b42f3f93b29e91b11a1363b9b38ac8fb5eb5a17551a';

UPDATE prayer SET notes = '**Lưu ý khi cúng ông Công ông Táo**
- **Thời gian:** Theo phong tục, nên hoàn thành lễ cúng trước 12 giờ trưa ngày 23 tháng Chạp.
- **Lễ vật:** Hương, hoa tươi, trầu cau, nước sạch, rượu, mâm cỗ chay hoặc mặn, bộ mũ áo Táo Quân và cá chép.
- **Nơi cúng:** Ban thờ Táo Quân hoặc ban thờ thần linh của gia đình.
- **Phóng sinh:** Thả cá chép nhẹ nhàng xuống nguồn nước sạch, không thả túi nilon xuống sông hồ.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn ông Công ông Táo' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = 'd60ef4ae6f13c44f1d26a7f86680f6ca527b670448dcbadf2151745bd9eb5c3d';

UPDATE prayer SET content = '>> _(Lễ tạ năm mới – Tiễn đưa ông bà, tổ tiên)_

>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ, chư vị Tôn thần.
Con kính lạy ngài Đương niên Hành khiển, ngài Bản cảnh Thành hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo quân cùng chư vị Tôn thần.
Con kính lạy các cụ Tổ khảo, Tổ tỷ, chư vị Hương linh gia tiên nội ngoại.
<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

<< Hôm nay là ngày {Ngày âm} tháng Giêng năm {Năm âm}

Nhân tiết xuân đầu năm, tín chủ chúng con thành tâm sửa biện hương hoa, lễ vật, kim ngân, trà quả, cùng các thức cúng dâng, bày trước án tọa, kính cẩn thưa trình:

>> _Tiệc xuân đã mãn,_
>> _Nguyên đán đã qua,_
>> _Nay xin thiêu hóa kim ngân,_
>> _Lễ tạ Tôn thần,_
>> _Rước tiễn tiên linh,_
>> _Trở về âm giới._
Kính xin các vị Tôn thần, gia tiên nội ngoại chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho con cháu được chữ bình an, gia đạo hưng long, vạn sự tốt lành, sở cầu như ý, sở nguyện tòng tâm.

Cúi xin chư vị Tôn thần phù hộ độ trì cho toàn gia chúng con một năm mới mạnh khỏe, bình an, tài lộc hanh thông, công danh thuận lợi, làm ăn phát đạt, mọi sự hanh thông, gia đình hòa thuận, con cháu hiếu thảo, học hành tấn tới.

Kính xin các cụ Tổ khảo, Tổ tỷ, bá thúc huynh đệ, cô di tỷ muội, cùng toàn thể chư vị Hương linh gia tiên nội ngoại thương xót con cháu, chứng giám lòng thành, thụ hưởng lễ vật, nhận lấy kim ngân, phù hộ cho con cháu trong năm mới được an khang thịnh vượng, phúc lộc viên mãn.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Bài văn khấn hóa vàng ngày Tết' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = 'aad36d57190e4bdbd1c6e72f19cf230585ea4e085021363744890325da317a12';

UPDATE prayer SET notes = '**Lưu ý khi làm lễ hóa vàng:**
- Thường thực hiện từ mùng 3 đến mùng 7 tháng Giêng, tùy theo phong tục gia đình.
- Sắm lễ gồm hương, hoa tươi, mâm cơm, rượu, trà, trầu cau, bánh chưng, trái cây và vàng mã tùy tâm.
- Khấn tạ thần linh trước, gia tiên sau.
- Khi hóa vàng, theo lệ truyền thống, hóa phần của thần linh trước, phần của gia tiên sau.
- Hóa vàng đúng nơi quy định, bảo đảm an toàn phòng cháy và không đốt quá nhiều vàng mã.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Bài văn khấn hóa vàng ngày Tết' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '05d37739cfee2602ed78d7d1915412439b56c9e6f6ba2db1470d19083ebd1e24';

UPDATE prayer SET content = '>> _(Dùng trong ngày giỗ thường – Cát Kỵ, từ năm thứ ba trở đi)_

>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ, chư vị Tôn thần.
Con kính lạy ngài Bản gia Táo quân, Bản gia Thổ Công, Long Mạch, Tài Thần cùng chư vị Tôn thần.
Con kính lạy Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội, nội ngoại gia tiên họ {Họ}
<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Chính ngày giỗ của: {Người được giỗ}

Ngày tháng qua mau, thấm thoắt đã đến ngày húy nhật. Âm dương cách trở, lòng con cháu luôn tưởng nhớ công ơn sinh thành, dưỡng dục, gây dựng cơ nghiệp của tổ tiên, ông bà, cha mẹ.

Nhân ngày chính giỗ, toàn thể con cháu trong gia đình thành tâm sắm sửa lễ vật, hương hoa, trà quả, cơm canh, thắp nén tâm hương, kính dâng trước án.

Thành khẩn kính mời hương linh:

<< {Người được giỗ}

<< Mất ngày {Ngày mất} tháng {Tháng mất} năm {Năm mất}

<< An táng tại: {An táng tại}

Cúi xin linh thiêng giáng về linh sàng, chứng giám lòng thành, thụ hưởng lễ vật.

Con lại kính mời các cụ Tổ Khảo, Tổ Tỷ, chư vị hương linh gia tiên nội ngoại, Bá Thúc, Huynh Đệ, Cô Di, Tỷ Muội cùng các hương linh trong dòng họ về đây đồng lai hâm hưởng.

Con kính mời các ngài Thần linh, Thổ địa, Táo quân cùng chư vị Tôn thần cai quản trong xứ này về chứng giám lòng thành, phù hộ độ trì cho toàn gia chúng con.

Cúi xin gia tiên thương xót con cháu, phù hộ độ trì cho toàn gia mạnh khỏe, bình an, gia đạo hưng long, trên thuận dưới hòa, con cháu hiếu thảo, học hành tiến bộ, công danh thành đạt, công việc hanh thông, tài lộc tăng tiến, vạn sự cát tường.

Chúng con nguyện sống có nhân, có đức, giữ gìn nề nếp gia phong, anh em hòa thuận, con cháu đoàn kết, không quên cội nguồn, xứng đáng với công ơn tiên tổ.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật!**

>> **Nam mô A Di Đà Phật!**

>> **Nam mô A Di Đà Phật!**

>> _(Vái 3 vái)_', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn gia tiên ngày giỗ' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '69b3ebb71c1a84f56f875bed0b5be54a95dfd0039768190139b8de9306b5da8f';

UPDATE prayer SET notes = '**Lưu ý khi làm lễ ngày giỗ:**
- Giỗ đầu (Tiểu Tường): Tròn một năm ngày mất.
- Giỗ hết (Đại Tường): Tròn hai năm ngày mất.
- Giỗ thường (Cát Kỵ): Từ năm thứ ba trở đi.
- Nên khấn Thần linh, Thổ Công trước khi khấn gia tiên.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn gia tiên ngày giỗ' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '0b90f4cb4798570e3fa9f83ad6c7e2ee568262fc1455a2bd60687b329a499d36';

UPDATE prayer SET content = '>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
Con kính lạy ngài Bản cảnh Thành hoàng, ngài Bản xứ Thổ Địa, ngài Bản gia Táo Quân cùng chư vị Tôn thần.
Con kính lạy Tổ tiên, Cao tằng tổkhảo, Cao tằng tổ tỷ, bá thúc huynh đệ, cô dì tỷ muội, chư vị Hương linh nội ngoại dòng họ Nguyễn Nhân
<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} âm lịch.

Nhân ngày Rằm (hoặc ngày mùng Một), tín chủ con nhờ ơn đức Trời Đất, chư vị Tôn thần, cù lao Tiên tổ, thành tâm sắm lễ, hương hoa, trà quả, thắp nén tâm hương dâng lên trước án.

Chúng con kính mời các cụ Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, chư vị Hương linh Gia tiên nội ngoại họ Nguyễn, họ Dương, cúi xin thương xót con cháu, linh thiêng hiện về, chứng giám tâm thành, thụ hưởng lễ vật.

Tín chủ con lại kính mời các vị Tiền chủ, Hậu chủ ngụ tại đất này, đồng lâm án tiền, đồng lai hâm hưởng, phù hộ cho gia đình chúng con luôn luôn mạnh khỏe, mọi sự bình an, vạn sự tốt lành, làm ăn thịnh vượng, gia đình hòa thuận.

Cúi xin Tiên tổ phù hộ độ trì cho con cháu mạnh khỏe, thân tâm an lạc, học hành tiến bộ, công danh thuận lợi, sự nghiệp hanh thông, tài lộc hưng vượng, gia đạo bình an, trên dưới thuận hòa, mọi việc được thuận duyên như ý.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn gia tiên ngày rằm và mùng 1' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '3f74bb1ad3898b037b16310c2adaef564c06082227dced5eb5183566117bd226';

UPDATE prayer SET content = '>> _(Đền Mỏ Hạc Linh Từ – Hưng Nguyên, Nghệ An / Đền Củi – Nghi Xuân, Hà Tĩnh)_

>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Vua Cha Ngọc Hoàng Thượng Đế.
Con kính lạy Tam Tòa Thánh Mẫu: Mẫu Đệ Nhất Thượng Thiên, Mẫu Đệ Nhị Thượng Ngàn, Mẫu Đệ Tam Thoải Phủ.
Con kính lạy Tứ Phủ Vạn Linh, Công Đồng Tứ Phủ, Hội Đồng Các Quan.
Con kính lạy Ngũ Vị Tôn Ông, Tứ Phủ Chầu Bà, Tứ Phủ Thánh Hoàng, Tứ Phủ Thánh Cô, Tứ Phủ Thánh Cậu.
Con kính lạy Đức Thánh Quan Hoàng Mười – Vị Thánh Hoàng trấn thủ Nghệ An, Hà Tĩnh, tối linh hiển hách.
Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thần linh Thổ địa cùng chư vị Tôn thần cai quản trong khu vực bản đền.
<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Hôm nay, tín chủ con cùng toàn thể gia đình nhất tâm thành kính tìm về cửa đền linh thiêng, sửa biện hương hoa, lễ vật, trầu cau, trà quả, kim ngân cung trần dâng lên trước án.

Chúng con kính mời Tam Tòa Thánh Mẫu, Hội Đồng Tứ Phủ, đặc biệt cung thỉnh Đức Thánh Quan Hoàng Mười giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Cúi xin Thánh Mẫu từ bi, Đức Thánh Quan Hoàng Mười uy linh phù hộ độ trì cho bản thân con cùng toàn thể gia đình:

Thân tâm an lạc, sức khỏe dồi dào, tai qua nạn khỏi, bách bệnh tiêu tan.
Gia đạo hưng long, trên thuận dưới hòa, vợ chồng hạnh phúc, con cháu chăm ngoan, học hành đỗ đạt, công thành danh toại.
Công việc hanh thông, sự nghiệp vững vàng, kinh doanh buôn bán thuận lợi, gặp nhiều quý nhân phù trợ, tài lộc dồi dào, vạn sự cát tường, sở cầu như ý, sở nguyện tòng tâm.
Chúng con nguyện giữ tâm hướng thiện, sống có nhân có đức, làm ăn chân chính, tích phúc hành thiện, không phụ ân đức che chở của Thánh Mẫu và Đức Thánh Quan Hoàng Mười.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn Mẫu đền Ông Hoàng Mười' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '7d716eeab97808e4f2469c0455cab9e7558597b583dc2bca52f8b35afa151387';

UPDATE prayer SET notes = '**Lưu ý khi đi lễ Đền Ông Hoàng Mười:**
- **Trình tự hành lễ:** Nên vào dâng hương tại Ban Công Đồng (Ban Quan Lớn) trước để trình lễ, sau đó đến Cung Thánh Mẫu, Cung Đức Thánh Ông Hoàng Mười, rồi mới tới các ban Ngũ Hổ, Sơn Trang, Cô, Cậu.
- **Sắm lễ:** Có thể chuẩn bị lễ chay (hương, hoa tươi, trái cây, oản, xôi chè, nước, trầu cau) hoặc lễ mặn (gà luộc, giò chả, rượu...) tùy tâm. Tại ban Ông Hoàng Mười, lễ vật thường có thêm thuốc lá, chè, rượu trắng, hoa vàng hoặc trắng, nón, hia, ngựa vàng (nếu dâng mã).
- **Tâm thế:** Ăn mặc kín đáo, trang nghiêm; giữ lời ăn tiếng nói chừng mực, cầu nguyện những điều chính đáng, thiện lành.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn Mẫu đền Ông Hoàng Mười' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = 'c6ad3b749d13397a07663e112b06c54e7bbbab0af48ce4f8b3863fb68eb7f132';

UPDATE prayer SET content = '>> _(Đền Thánh Mẫu Kỳ Anh – Phường Kỳ Ninh, Thị xã Kỳ Anh, Hà Tĩnh / Đền thờ Chế Thắng Phu Nhân Nguyễn Thị Bích Châu)_

>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Vua Cha Ngọc Hoàng Thượng Đế.
Con kính lạy Tam Tòa Thánh Mẫu: Mẫu Đệ Nhất Thượng Thiên, Mẫu Đệ Nhị Thượng Ngàn, Mẫu Đệ Tam Thoải Phủ.
Con kính lạy Tứ Phủ Vạn Linh, Công Đồng Tứ Phủ, Hội Đồng Các Quan.
Con kính lạy Đức Thánh Mẫu Chế Thắng Phu Nhân Nguyễn Thị Bích Châu – Bà Chúa Bích Châu, Quý Minh Hoàng Hậu, vị Thánh Mẫu tối linh hiển hách trấn giữ vùng biển Kỳ Anh, Hà Tĩnh.
Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thần linh Thổ địa, Long Mạch Tôn thần, Ngũ Phương Tôn thần cùng chư vị Tôn thần cai quản trong khu vực bản đền.
<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Hôm nay, tín chủ con cùng toàn thể gia đình nhất tâm thành kính tìm về cửa Đền Mẫu Kỳ Anh linh thiêng, sửa biện hương hoa, lễ vật, trầu cau, trà quả, kim ngân cung trần dâng lên trước án.

Chúng con kính mời Tam Tòa Thánh Mẫu, Hội Đồng Tứ Phủ, đặc biệt cung thỉnh Đức Thánh Mẫu Chế Thắng Phu Nhân Nguyễn Thị Bích Châu giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Cúi xin Đức Thánh Mẫu từ bi, uy linh phù hộ độ trì cho bản thân con cùng toàn thể gia đình:

Thân tâm an lạc, sức khỏe dồi dào, tai qua nạn khỏi, bách bệnh tiêu tan.
Gia đạo hưng long, trên thuận dưới hòa, vợ chồng hạnh phúc, con cháu chăm ngoan, học hành tiến bộ, công thành danh toại.
Công việc hanh thông, sự nghiệp vững vàng, kinh doanh buôn bán thuận lợi, đi đến nơi về đến chốn, gặp nhiều quý nhân phù trợ, tài lộc dồi dào, vạn sự cát tường, sở cầu như ý, sở nguyện tòng tâm.
Chúng con nguyện giữ tâm hướng thiện, sống có nhân có đức, làm ăn chân chính, tích phúc hành thiện, không phụ ân đức che chở của Đức Thánh Mẫu và chư vị Tôn thần.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn đền Mẫu Kỳ Anh Hà Tĩnh' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '5bdc8762c865cd52527f95fa8f3007ea9b2c0c7d136d1286024100f7d7dfd184';

UPDATE prayer SET notes = '**Lưu ý khi đi lễ Đền Mẫu Kỳ Anh (Đền Bà Hải):**
- **Trình tự hành lễ:** Nên vào dâng hương tại Ban Công Đồng (Ban Hội Đồng) trước để trình lễ, sau đó đến Cung Chính Thờ Đức Thánh Mẫu Chế Thắng Phu Nhân (Bà Chúa Bích Châu), tiếp đến là Cung Tam Tòa Thánh Mẫu và các ban thờ xung quanh.
- **Sắm lễ:** Có thể chuẩn bị lễ chay (hương, hoa tươi, trái cây, oản, xôi chè, nước, trầu cau) hoặc lễ mặn (gà luộc, giò chả, rượu...) tùy tâm. Khi dâng lễ tại đền Mẫu vùng biển (Đền Bà Hải), người dân thường dâng kèm nón, hài, trầu têm cánh phượng và hoa tươi trang nhã.
- **Tâm thế:** Ăn mặc kín đáo, lịch sự; giữ không gian trang nghiêm, không chen lấn, cầu nguyện những điều chính đáng, thiện lành.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn đền Mẫu Kỳ Anh Hà Tĩnh' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = 'e5f6f5acb2593a237607513f0092dd9c047446625e8a8442bb5ce0bf444655cb';

UPDATE prayer SET content = '>> _(Đền Sòng – Phường Bắc Sơn, Thị xã Bỉm Sơn, Thanh Hóa / Nơi thờ Thánh Mẫu Liễu Hạnh hiển linh)_

>> **Nam mô A Di Đà Phật! (3 lần)**

Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.
Con kính lạy Đức Vua Cha Ngọc Hoàng Thượng Đế.
Con kính lạy Tam Tòa Thánh Mẫu:
Mẫu Đệ Nhất Thượng Thiên (Mẫu Liễu Hạnh Công Chúa – Chế Thắng Hòa Diệu Đại Vương, vị Thánh Mẫu tối linh hiển hách ngự tại Đền Sòng Sơn).
Mẫu Đệ Nhị Thượng Ngàn.
Mẫu Đệ Tam Thoải Phủ.
Con kính lạy Tứ Phủ Vạn Linh, Công Đồng Tứ Phủ, Hội Đồng Các Quan.
Con kính lạy Ngũ Vị Tôn Ông, Tứ Phủ Chầu Bà, Tứ Phủ Thánh Hoàng, Tứ Phủ Thánh Cô, Tứ Phủ Thánh Cậu.
Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thần linh Thổ địa, Long Mạch Tôn thần, Ngũ Phương Tôn thần cùng chư vị Tôn thần cai quản trong khu vực Đền Sòng Sơn.
<< Hôm nay là ngày {Ngày âm} tháng {Tháng âm} năm {Năm âm} (âm lịch).

<< Tín chủ con là: {Tín chủ}

<< Ngụ tại: {Ngụ tại}

Hôm nay, tín chủ con cùng toàn thể gia đình nhất tâm thành kính tìm về cửa Đền Sòng Sơn linh thiêng, sửa biện hương hoa, lễ vật, trầu cau, trà quả, kim ngân cung trần dâng lên trước án.

Chúng con kính mời Tam Tòa Thánh Mẫu, Hội Đồng Tứ Phủ, đặc biệt cung thỉnh Đức Thánh Mẫu Liễu Hạnh Công Chúa giáng lâm trước án, chứng giám lòng thành, thụ hưởng lễ vật.

Cúi xin Đức Thánh Mẫu từ bi, uy linh phù hộ độ trì cho bản thân con cùng toàn thể gia đình:

Thân tâm an lạc, sức khỏe dồi dào, tai qua nạn khỏi, bách bệnh tiêu tan.
Gia đạo hưng long, trên thuận dưới hòa, vợ chồng hạnh phúc, con cháu chăm ngoan, học hành tiến bộ, công thành danh toại.
Công việc hanh thông, sự nghiệp vững vàng, kinh doanh buôn bán thuận lợi, gặp nhiều quý nhân phù trợ, tài lộc dồi dào, vạn sự cát tường, sở cầu như ý, sở nguyện tòng tâm.
Chúng con nguyện giữ tâm hướng thiện, sống có nhân có đức, làm ăn chân chính, tích phúc hành thiện, không phụ ân đức che chở của Đức Thánh Mẫu và chư vị Tôn thần.

Chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin được phù hộ độ trì.

>> **Nam mô A Di Đà Phật! (3 lần, 3 lạy)**', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn Mẫu đền Sòng Sơn' AND SHA2(REPLACE(content, CHAR(13), ''), 256) = '9d9d2f8a30925e1ac5405921fa223f52d477e9af16a7d47b136423561a35af99';

UPDATE prayer SET notes = '**Lưu ý khi đi lễ Đền Sòng Sơn:**
- **Trình tự hành lễ:** Nên vào dâng hương tại Ban Công Đồng (Ban Quan Lớn) trước để trình lễ, sau đó đến Cung Tam Tòa Thánh Mẫu (Cung Chính Thờ Mẫu Liễu Hạnh), tiếp đến là Cung Sơn Trang (thờ Mẫu Thượng Ngàn, Chầu Bé, Cô Bé) và các ban thờ xung quanh. Sau khi lễ tại Đền Sòng, du khách thường kết hợp sang lễ tại Đền Chín Giếng cách đó không xa để trọn vẹn nghi thức.
- **Sắm lễ:** Có thể chuẩn bị lễ chay (hương, hoa tươi màu đỏ hoặc hồng, trái cây, oản đỏ, xôi chè, nước, trầu têm cánh phượng) hoặc lễ mặn (gà luộc, giò chả, rượu...) tùy tâm. Tại Cung Sơn Trang, nên dâng thêm hoa quả rừng, cua, ốc, trứng hoặc các sản vật địa phương (tránh đặt đồ mặn tại ban Phật nếu có).
- **Tâm thế:** Ăn mặc kín đáo, lịch sự; giữ không gian trang nghiêm, không chen lấn, cầu nguyện những điều chính đáng, thiện lành.', updated_at = UTC_TIMESTAMP(6)
WHERE title = 'Văn khấn Mẫu đền Sòng Sơn' AND SHA2(REPLACE(notes, CHAR(13), ''), 256) = '7268fe1604b203d743297978dfbf0ef3d64ce9c0c036df8c00781c6b61074ed3';
