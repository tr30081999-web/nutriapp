// ── SCENARIOS ──
// cat: 'food' (ăn uống) | 'move' (vận động)
// options: mỗi đáp án có why (lý do ngắn cho lựa chọn đó)
// learn: bài học chính rút ra — hiện 1 lần sau khi chọn, không phụ thuộc đúng/sai
// when: bối cảnh nên áp dụng bài học này
const SCENARIOS = [

// ===== ĂN UỐNG — bối cảnh freelancer =====
{id:1,cat:'food',text:'Làm việc quên giờ, 3h chiều mới sực nhớ chưa ăn trưa. Bạn sẽ:',
options:[
 {t:'Ăn bù thật no ngay lúc đó',ok:false,why:'Ăn dồn 1 bữa quá no đôi khi khiến đường huyết tăng nhanh và ảnh hưởng bữa tối.'},
 {t:'Ăn nhẹ ngay, rồi ăn tối sớm hơn bình thường',ok:true,why:'Cách này thường giúp đường huyết ổn định hơn, không dồn đói tới mức ăn quá đà.'},
 {t:'Nhịn luôn tới bữa tối cho đỡ mất công',ok:false,why:'Nhịn đói kéo dài ngoài kế hoạch có thể khiến cơ thể căng thẳng hơn bình thường.'}],
learn:'Khi lỡ quên bữa, ăn nhẹ ngay và dời bữa sau sớm hơn thường tốt hơn là dồn ăn quá no hoặc nhịn tiếp tới tối.',
when:'Những ngày làm việc dễ mất tập trung, quên giờ ăn.'},

{id:2,cat:'food',text:'Deadline gấp, đang căng thẳng, bạn tự với tay lấy gói bánh để sẵn trên bàn làm việc dù không đói. Bạn sẽ:',
options:[
 {t:'Ăn hết luôn vì đã lỡ mở gói',ok:false,why:'Ăn theo cảm xúc chứ không phải đói thật — dễ tạo thói quen ăn vặt lặp lại.'},
 {t:'Cất gói bánh đi, uống 1 ly nước trước đã',ok:true,why:'Tách hành động khỏi cảm xúc căng thẳng giúp bạn nhận ra mình có đói thật không.'},
 {t:'Ăn 1-2 miếng cho đỡ thèm rồi dừng',ok:false,why:'Có thể ổn hơn ăn hết cả gói, nhưng vẫn chưa giải quyết gốc vấn đề là ăn theo cảm xúc.'}],
learn:'Đồ ăn để trong tầm mắt/tầm tay thường được ăn theo phản xạ cảm xúc, không phải vì đói. Tạm rời khỏi bàn hoặc uống nước trước là cách đơn giản để tách 2 việc này ra.',
when:'Lúc căng thẳng, deadline gấp, làm việc một mình tại nhà.'},

{id:3,cat:'food',text:'Gia đình nấu bữa trưa hôm nay khá nhiều cơm, ít rau. Bạn có thể tự điều chỉnh gì?',
options:[
 {t:'Ăn nguyên như dọn ra vì không muốn làm phiền',ok:false,why:'Có thể tự điều chỉnh phần ăn của mình mà không cần đổi cả mâm hay làm phiền ai.'},
 {t:'Tự múc thêm rau (nếu có) hoặc bớt 1 muỗng cơm cho phần mình',ok:true,why:'Đây là điều chỉnh nhỏ trong tầm tay, không cần kiểm soát toàn bộ bữa ăn chung.'},
 {t:'Bỏ ăn cơm hẳn để tránh tinh bột',ok:false,why:'Cắt hẳn tinh bột thường không cần thiết — giảm bớt và ưu tiên rau trước là đủ.'}],
learn:'Khi không tự nấu, bạn vẫn có thể điều chỉnh phần ăn của riêng mình (thứ tự ăn, khẩu phần tự múc) mà không cần thay đổi cả mâm cơm chung.',
when:'Khi ăn cùng gia đình/người khác nấu, không tự chủ hoàn toàn thực đơn.'},

{id:4,cat:'food',text:'Đang làm việc, bạn khát nước nhưng lười đứng dậy pha nước lọc — bên cạnh có sẵn trà sữa mua từ hôm qua. Bạn sẽ:',
options:[
 {t:'Uống trà sữa cho tiện',ok:false,why:'Đồ uống có đường ngoài bữa ăn thường không phải là cách giải khát tối ưu.'},
 {t:'Ráng đứng dậy lấy nước lọc, dù hơi lười',ok:true,why:'Một hành động nhỏ như vậy có thể góp phần xây thói quen ăn uống có chủ đích hơn.'},
 {t:'Uống nửa ly trà sữa rồi để đó',ok:false,why:'Dù ít hơn cả ly, đây vẫn chưa phải lựa chọn tối ưu khi có nước lọc sẵn thay thế.'}],
learn:'Những lựa chọn nhỏ, lặp lại nhiều lần trong ngày (chọn nước lọc thay vì đồ uống có đường) thường ảnh hưởng nhiều hơn 1 bữa ăn lớn thỉnh thoảng.',
when:'Bất cứ lúc nào khát nước giữa giờ làm việc.'},

{id:5,cat:'food',text:'Bạn đang chấm bữa tối và thấy mâm cơm hôm nay không có món canh/rau nhiều nước. Điều gì bạn nên ưu tiên làm nếu có thể?',
options:[
 {t:'Không sao, cứ ăn bình thường',ok:false,why:'Rau/chất xơ thường giúp làm chậm hấp thụ đường — nếu tiện thì nên bổ sung.'},
 {t:'Hỏi xin thêm rau sống/dưa leo nếu có sẵn trong tủ lạnh',ok:true,why:'Đây là điều chỉnh nhỏ, không cần đổi cả bữa ăn đã dọn ra.'},
 {t:'Ăn thêm cơm để no thay vì thiếu rau',ok:false,why:'Thêm cơm không giúp bù việc thiếu rau, mà còn tăng tỷ lệ tinh bột trong bữa.'}],
learn:'Nếu bữa ăn thiếu rau, chủ động bổ sung nhỏ (dưa leo, rau sống có sẵn) thường dễ hơn và hợp lý hơn là ăn bù bằng tinh bột.',
when:'Khi bữa ăn có sẵn thiếu nhóm rau/chất xơ.'},

{id:6,cat:'food',text:'Cuối tuần cả nhà đi ăn ngoài, bạn được gọi món tự do. Nên ưu tiên chọn gì theo nguyên tắc đĩa ăn cân bằng?',
options:[
 {t:'Món nhiều tinh bột nhất vì "cuối tuần mà"',ok:false,why:'Cuối tuần không nhất thiết là lý do bỏ hẳn thói quen cân bằng thường ngày.'},
 {t:'Món có đủ rau + đạm, tinh bột vừa phải',ok:true,why:'Ăn ngoài vẫn có thể cân bằng được nếu chọn món khéo léo.'},
 {t:'Không quan tâm, chỉ ăn món yêu thích',ok:false,why:'Thỉnh thoảng không sao, nhưng nếu lặp lại thường xuyên thì có thể cân nhắc điều chỉnh.'}],
learn:'Ăn ngoài không có nghĩa là phải bỏ hết nguyên tắc — chọn món có đủ rau/đạm thường vẫn khả thi ở hầu hết quán ăn.',
when:'Những dịp ăn ngoài, tụ họp gia đình/bạn bè cuối tuần.'},

{id:7,cat:'food',text:'Bạn nhận thấy tuần này mình đã chấm 3/7 bữa trưa thiếu đạm (chỉ có cơm + rau). Nên làm gì?',
options:[
 {t:'Kệ vậy, tuần sau tính tiếp',ok:false,why:'Thiếu đạm nhiều lần liên tiếp có thể ảnh hưởng tới cảm giác no và phục hồi cơ thể.'},
 {t:'Chủ động xin thêm trứng/đậu vào bữa trưa những ngày sau',ok:true,why:'Biến dữ liệu theo dõi thành hành động cụ thể, trao đổi trực tiếp với người nấu.'},
 {t:'Bỏ bữa trưa luôn cho đỡ phải nghĩ',ok:false,why:'Bỏ bữa không giải quyết việc thiếu đạm, mà còn tạo thêm vấn đề khác.'}],
learn:'Dữ liệu theo dõi chỉ có giá trị khi biến thành hành động — nếu thấy 1 mẫu lặp lại (thiếu đạm nhiều lần), hãy chủ động trao đổi thay vì để yên.',
when:'Sau khi xem lại lịch sử vài ngày và thấy 1 nhóm món bị thiếu lặp lại.'},

{id:8,cat:'food',text:'Bạn đang thử nhịn ăn gián đoạn theo khung giờ cố định, nhưng hôm nay gia đình có dịp đặc biệt ăn tối sớm hơn thường lệ. Bạn nên:',
options:[
 {t:'Từ chối ăn cùng để giữ đúng khung giờ',ok:false,why:'Giữ nguyên tắc quá cứng nhắc trong 1 dịp đặc biệt thường không cần thiết.'},
 {t:'Ăn cùng gia đình, điều chỉnh khung giờ hôm đó',ok:true,why:'Thói quen ăn uống thường nên phục vụ cuộc sống, và có thể linh hoạt trong các dịp đặc biệt.'},
 {t:'Ăn cùng nhưng cảm thấy áy náy suốt bữa ăn',ok:false,why:'Có thể không cần tạo áp lực tâm lý cho 1 lần điều chỉnh linh hoạt.'}],
learn:'Một khung giờ ăn cố định là công cụ hỗ trợ, không phải luật cứng — linh hoạt 1 lần vì dịp đặc biệt thường không ảnh hưởng nhiều tới hiệu quả chung.',
when:'Khi có dịp đặc biệt (gia đình, lễ tết) làm lệch khung giờ ăn thường ngày.'},

{id:9,cat:'food',text:'Bạn nhận ra mình hay ăn vặt vào 1 khung giờ nhất định trong ngày làm việc tại nhà. Vì sao điều này đáng chú ý?',
options:[
 {t:'Vì đó là dấu hiệu cần theo dõi thêm, không phải để trách bản thân',ok:true,why:'Nhận biết mốc thời gian dễ ăn vặt giúp bạn chuẩn bị phương án thay thế trước, thay vì phản ứng bị động.'},
 {t:'Vì cần cấm tuyệt đối không được ăn vặt nữa',ok:false,why:'Đặt quy tắc quá cứng nhắc đôi khi phản tác dụng, dễ dẫn tới ăn bù sau đó.'},
 {t:'Không đáng chú ý, ai cũng vậy',ok:false,why:'Nhận diện mốc thời gian lặp lại thường giúp ích cho việc điều chỉnh, dù đó là hiện tượng phổ biến.'}],
learn:'Biết được khung giờ mình dễ ăn vặt nhất giúp chuẩn bị sẵn phương án thay thế (trà, đi bộ ngắn) đúng lúc, thay vì cố cấm đoán hoàn toàn.',
when:'Sau vài lần nhận thấy mình ăn vặt vào cùng 1 khung giờ.'},

{id:10,cat:'food',text:'Ăn vặt rải rác nhiều lần trong ngày có thể ảnh hưởng gì so với ăn tập trung vào bữa chính?',
options:[
 {t:'Không có khác biệt gì đáng kể',ok:false,why:'Cách phân bổ bữa ăn trong ngày có thể ảnh hưởng tới mức đường huyết và cảm giác đói.'},
 {t:'Ăn vặt rải rác có thể khiến đường huyết dao động nhiều hơn',ok:true,why:'Ăn liên tục suốt ngày có thể khiến cơ thể ít có khoảng nghỉ giữa các lần tiêu hoá.'},
 {t:'Ăn vặt luôn tốt hơn vì chia nhỏ khẩu phần',ok:false,why:'Chia nhỏ bữa ăn không phải lúc nào cũng tốt hơn — còn tuỳ vào loại thực phẩm và tần suất.'}],
learn:'Ăn vặt liên tục suốt ngày có thể khiến cơ thể ít có khoảng nghỉ tiêu hoá hơn so với ăn tập trung vào vài bữa chính rõ ràng.',
when:'Khi cân nhắc giữa việc ăn nhiều bữa nhỏ hay ít bữa lớn hơn trong ngày.'},

{id:11,cat:'food',text:'Sau buổi chạy dài, bạn nên ưu tiên bữa ăn phục hồi như thế nào?',
options:[
 {t:'Chỉ ăn tinh bột thật nhiều để bù năng lượng',ok:false,why:'Có thể cân bằng thêm với đạm và chất béo thay vì chỉ dồn vào tinh bột.'},
 {t:'Đạm vừa phải + chất béo tốt + rau/chất xơ',ok:true,why:'Sự kết hợp này thường hỗ trợ phục hồi cơ bắp tốt và giúp no lâu hơn.'},
 {t:'Nhịn ăn luôn vì đã đốt calo qua chạy bộ',ok:false,why:'Để cơ thể thiếu năng lượng ngay sau vận động mạnh thường không phải lựa chọn tốt.'}],
learn:'Bữa ăn phục hồi sau vận động thường được lợi khi có đủ cả đạm, chất béo và rau/chất xơ — không chỉ dồn vào 1 nhóm.',
when:'Sau các buổi chạy dài hoặc tập luyện cường độ cao.'},

{id:12,cat:'food',text:'Bạn cắt giảm cơm trắng nhưng không bù bằng gì khác. Điều gì có thể xảy ra?',
options:[
 {t:'Không sao cả, cắt càng nhiều tinh bột càng tốt',ok:false,why:'Cắt tinh bột không đồng nghĩa với việc không cần quan tâm gì thêm.'},
 {t:'Có thể mất đi lượng chất xơ đi kèm tự nhiên nếu không thay bằng tinh bột nguyên cám',ok:true,why:'Nhiều loại tinh bột tự nhiên đi kèm chất xơ — cắt hẳn có thể làm giảm luôn phần chất xơ đó.'},
 {t:'Không có vấn đề gì, chỉ cần ăn ít calo hơn',ok:false,why:'Vấn đề ở đây không chỉ là lượng calo mà còn là việc thiếu chất xơ hỗ trợ ổn định đường huyết.'}],
learn:'Thay vì "cắt tinh bột" hoàn toàn, có thể cân nhắc "thay tinh bột tinh chế bằng loại giàu chất xơ hơn" để không mất đi lợi ích của chất xơ tự nhiên.',
when:'Khi đang cân nhắc giảm cơm trắng/tinh bột tinh chế trong khẩu phần.'},

{id:13,cat:'food',text:'Một số người thêm giấm/chanh vào bữa ăn có tinh bột. Điều này có thể có tác dụng gì?',
options:[
 {t:'Giúp tiêu hóa nhanh hơn',ok:false,why:'Tác dụng thường được nhắc tới không phải về tốc độ tiêu hóa.'},
 {t:'Có thể giúp làm chậm tốc độ tăng đường huyết sau ăn',ok:true,why:'Một số nghiên cứu cho thấy giấm có thể hỗ trợ làm chậm hấp thụ đường, dù mức độ khác nhau tuỳ người.'},
 {t:'Không có tác dụng gì',ok:false,why:'Trên thực tế, giấm được ghi nhận có tác dụng nhất định trong một số nghiên cứu.'}],
learn:'Giấm/chanh thêm vào bữa ăn có tinh bột có thể góp phần làm chậm tăng đường huyết sau ăn — đây là 1 điều chỉnh nhỏ, không thay thế cho chế độ ăn cân bằng.',
when:'Khi bữa ăn có nhiều tinh bột và bạn muốn thử điều chỉnh nhỏ.'},

{id:14,cat:'food',text:'Bạn ăn khá nhiều thịt gà ức (đạm nạc) mỗi ngày để "ăn healthy". Điều này có đáng cân nhắc lại không?',
options:[
 {t:'Không, đạm càng nhiều càng tốt',ok:false,why:'Ăn quá nhiều 1 nhóm chất, kể cả đạm, thường không phải là cách tối ưu.'},
 {t:'Có thể — nên ăn đạm ở mức vừa phải, cân bằng với rau và chất béo',ok:true,why:'Một khẩu phần cân bằng thường phù hợp hơn là dồn nhiều vào 1 nhóm chất.'},
 {t:'Không, miễn là không ăn kèm tinh bột',ok:false,why:'Việc kết hợp với tinh bột không phải là yếu tố duy nhất cần cân nhắc ở đây.'}],
learn:'"Ăn healthy" không đồng nghĩa với việc dồn thật nhiều vào 1 nhóm chất (kể cả đạm) — cân bằng giữa các nhóm thường phù hợp với đa số hơn.',
when:'Khi đang xây thói quen ăn uống lành mạnh và dễ nghiêng hẳn về 1 nhóm thực phẩm.'},

{id:15,cat:'food',text:'Đồng nghiệp cũ rủ bạn đi ăn buffet cuối tuần — dịp hiếm gặp nhau. Cách tiếp cận nào có thể phù hợp?',
options:[
 {t:'Từ chối để giữ kỷ luật ăn uống tuyệt đối',ok:false,why:'Không nhất thiết phải từ chối những dịp gặp gỡ quan trọng vì lý do ăn uống.'},
 {t:'Đi ăn thoải mái, rồi quay lại nhịp bình thường ngày hôm sau',ok:true,why:'1 bữa hoặc 1 ngày thường không ảnh hưởng nhiều tới xu hướng dài hạn nếu nhịp trung bình vẫn ổn.'},
 {t:'Đi nhưng ăn rất ít và cảm thấy áy náy suốt buổi',ok:false,why:'Có thể không cần tạo áp lực tâm lý không cần thiết cho 1 dịp hiếm hoi.'}],
learn:'Nhịp ăn uống trung bình trong nhiều ngày thường quan trọng hơn 1 bữa ăn đơn lẻ — các dịp xã giao hiếm hoi không cần quá lo lắng.',
when:'Những dịp gặp gỡ, tụ họp hiếm khi xảy ra.'},

{id:16,cat:'food',text:'Bạn để ý bụng đói cồn cào giữa buổi làm dù mới ăn trưa 2 tiếng trước. Điều này có thể liên quan tới đâu?',
options:[
 {t:'Có thể bữa trưa thiếu chất béo/chất xơ nên no không lâu',ok:true,why:'Bữa ăn thiên tinh bột đơn thuần có thể khiến no chỉ trong thời gian ngắn hơn.'},
 {t:'Chỉ là cảm giác thèm ăn thông thường, không cần để ý',ok:false,why:'Đói nhanh bất thường đôi khi có nguyên nhân đáng để xem lại thành phần bữa ăn.'},
 {t:'Do uống nước quá nhiều buổi sáng',ok:false,why:'Nước thường không phải là nguyên nhân chính gây đói nhanh sau bữa ăn.'}],
learn:'Nếu thường xuyên đói nhanh sau bữa ăn, có thể thử xem lại tỷ lệ chất béo/chất xơ trong bữa — 2 nhóm này thường góp phần kéo dài cảm giác no.',
when:'Khi nhận thấy đói bất thường sớm sau bữa ăn.'},

{id:17,cat:'food',text:'Bạn định nhịn ăn dài theo kế hoạch — nhưng cảm thấy mệt/chóng mặt giữa chừng. Bạn nên:',
options:[
 {t:'Cố gắng nhịn hết theo đúng kế hoạch',ok:false,why:'Ép bản thân khi có dấu hiệu bất thường thường không phải lựa chọn an toàn.'},
 {t:'Dừng lại, ăn nhẹ, không tự trách vì đã điều chỉnh theo cơ thể',ok:true,why:'Lắng nghe tín hiệu cơ thể thường quan trọng hơn việc bám sát kế hoạch cứng nhắc.'},
 {t:'Uống cà phê đậm để có sức chịu tiếp',ok:false,why:'Dùng caffeine để cố vượt qua dấu hiệu bất thường khi nhịn ăn có thể không an toàn.'}],
learn:'Kế hoạch ăn uống (kể cả nhịn ăn) nên phục vụ sức khỏe — nếu cơ thể có dấu hiệu bất thường (mệt, chóng mặt), điều chỉnh linh hoạt thường phù hợp hơn là cố ép theo đúng kế hoạch.',
when:'Khi đang thử áp dụng 1 phương pháp ăn uống mới và cơ thể phản ứng bất thường.'},

{id:18,cat:'food',text:'Bữa tối gia đình nấu hơi nhiều dầu mỡ hôm nay. Bạn nên phản ứng thế nào?',
options:[
 {t:'Ăn bình thường, xem đây là chuyện thỉnh thoảng',ok:true,why:'1 bữa nhiều dầu mỡ thỉnh thoảng thường không phải vấn đề lớn nếu không lặp lại thường xuyên.'},
 {t:'Từ chối ăn, yêu cầu nấu lại món khác',ok:false,why:'Phản ứng mạnh cho 1 bữa đơn lẻ có thể tạo căng thẳng không cần thiết trong gia đình.'},
 {t:'Ăn nhưng cảm thấy áy náy suốt bữa',ok:false,why:'Có thể không cần tạo áp lực tâm lý cho 1 bữa ăn bình thường, không thường xuyên.'}],
learn:'Một bữa ăn không hoàn toàn "lý tưởng" thỉnh thoảng thường không đáng lo — điều đáng chú ý hơn là xu hướng lặp lại nhiều lần.',
when:'Khi gặp 1 bữa ăn không theo ý muốn, không thường xuyên.'},

{id:19,cat:'food',text:'Bạn làm việc tại nhà, không có nhịp giờ nghỉ trưa cố định như văn phòng. Cách nào có thể giúp giữ giờ ăn đều đặn hơn?',
options:[
 {t:'Đặt nhắc nhở giờ ăn cố định trên điện thoại',ok:true,why:'Vì không có nhịp giờ tự nhiên như văn phòng, nhắc nhở chủ động có thể giúp tránh quên giờ ăn.'},
 {t:'Ăn khi nào thấy đói mới ăn, không cần cố định',ok:false,why:'Khi tập trung làm việc, tín hiệu đói đôi khi dễ bị bỏ lỡ.'},
 {t:'Không cần làm gì, tự khắc sẽ quen',ok:false,why:'Thói quen mới thường cần một số hỗ trợ ban đầu để hình thành ổn định.'}],
learn:'Làm việc tại nhà thiếu nhịp giờ tự nhiên như văn phòng — nhắc nhở chủ động (báo thức, lịch) có thể là cách đơn giản để bù lại điều đó.',
when:'Khi làm việc tự do, không có ai/lịch trình ép giờ nghỉ cố định.'},

{id:20,cat:'food',text:'Bạn nhận ra tuần này ăn uống khá ổn nhưng lại quên uống đủ nước vì mải làm việc. Điều này có thể ảnh hưởng gì?',
options:[
 {t:'Không ảnh hưởng gì tới ăn uống',ok:false,why:'Thiếu nước đôi khi có thể khiến khó phân biệt giữa đói và khát.'},
 {t:'Có thể khiến bạn nhầm cảm giác khát với đói',ok:true,why:'Để sẵn 1 chai nước trên bàn làm việc là cách đơn giản để giảm khả năng nhầm lẫn này.'},
 {t:'Chỉ ảnh hưởng tới da, không liên quan ăn uống',ok:false,why:'Ngoài ảnh hưởng tới da, thiếu nước có thể liên hệ tới việc kiểm soát cảm giác đói.'}],
learn:'Thiếu nước đôi khi bị nhầm với cảm giác đói — để sẵn nước trong tầm tay có thể giúp phân biệt rõ hơn.',
when:'Khi làm việc tập trung nhiều giờ liền, dễ quên uống nước.'},

{id:21,cat:'food',text:'Bạn thấy mình hay ăn nhanh, vừa ăn vừa làm việc/xem điện thoại. Điều này có thể ảnh hưởng gì?',
options:[
 {t:'Không ảnh hưởng gì, tiết kiệm thời gian là tốt',ok:false,why:'Ăn nhanh và mất tập trung đôi khi khiến khó nhận biết điểm no đúng lúc.'},
 {t:'Có thể dễ ăn quá no vì chưa kịp nhận biết tín hiệu no',ok:true,why:'Ăn chậm và tập trung vào bữa ăn thường giúp nhận biết điểm no rõ ràng hơn.'},
 {t:'Chỉ ảnh hưởng tới tiêu hóa, không liên quan khẩu phần',ok:false,why:'Việc này thường liên quan trực tiếp tới lượng ăn, không chỉ tiêu hóa.'}],
learn:'Ăn chậm hơn, giảm phân tâm trong lúc ăn, có thể giúp nhận biết cảm giác no đúng lúc hơn — dù đây chỉ là 1 yếu tố trong nhiều yếu tố ảnh hưởng khẩu phần.',
when:'Khi thường xuyên vừa ăn vừa làm việc hoặc xem màn hình.'},

// ===== VẬN ĐỘNG =====
{id:22,cat:'move',text:'Hôm nay bạn cảm thấy khá mệt sau 1 ngày làm việc căng thẳng, nhưng vẫn theo đúng lịch tập tạ. Bạn nên:',
options:[
 {t:'Tập đúng 100% cường độ như bình thường để không phá lịch',ok:false,why:'Ép tập full cường độ khi đã mệt có thể làm tăng nguy cơ chấn thương hoặc kiệt sức tích lũy.'},
 {t:'Hạ mức tạ khoảng 20-30%, chỉ cần đủ ra mồ hôi',ok:true,why:'Điều chỉnh độ khó theo năng lượng thực tế của ngày hôm đó thường phù hợp hơn.'},
 {t:'Bỏ tập hẳn hôm nay',ok:false,why:'Không nhất thiết phải bỏ hẳn — hạ chuẩn cường độ vẫn giúp duy trì thói quen.'}],
learn:'Không phải ngày nào cũng cần tập ở mức tối đa — điều chỉnh độ khó theo năng lượng thực tế thường giúp duy trì thói quen bền vững hơn.',
when:'Những ngày cảm thấy mệt mỏi nhưng vẫn muốn giữ lịch tập.'},

{id:23,cat:'move',text:'Bạn lỡ bỏ 1 buổi tập vì công việc đột xuất. Cách tiếp cận nào có thể giúp bạn quay lại nhịp cũ?',
options:[
 {t:'Tự đặt áp lực không bao giờ được lỡ buổi nào',ok:false,why:'Lỡ 1 buổi thỉnh thoảng thường là chuyện bình thường trong quá trình duy trì thói quen dài hạn.'},
 {t:'Chấp nhận lỡ buổi này, nhưng cố gắng vận động (dù ít) vào ngày kế tiếp',ok:true,why:'Duy trì được nhịp liên tục, dù mỗi buổi không hoàn hảo, thường quan trọng hơn từng buổi riêng lẻ.'},
 {t:'Cảm thấy đã thất bại và cân nhắc dừng hẳn kế hoạch',ok:false,why:'1 buổi bị lỡ không nhất thiết phản ánh toàn bộ quá trình duy trì thói quen.'}],
learn:'Việc duy trì thói quen tập luyện dài hạn thường ít bị ảnh hưởng bởi 1 buổi lỡ hơn là bởi việc để nhiều buổi liên tiếp bị bỏ qua.',
when:'Khi vừa lỡ 1 buổi tập vì lý do đột xuất.'},

{id:24,cat:'move',text:'Nghỉ bao lâu giữa các hiệp tập tạ (như Goblet Squat) thường được xem là hợp lý?',
options:[
 {t:'Rất ngắn, càng dồn dập càng tốt',ok:false,why:'Nghỉ quá ngắn có thể khiến cơ chưa hồi phục đủ trước hiệp tiếp theo.'},
 {t:'Khoảng 2-3 phút để cơ thể hồi phục giữa các hiệp',ok:true,why:'Khoảng nghỉ này thường được khuyến nghị để duy trì chất lượng của các hiệp tập tạ.'},
 {t:'Không cần nghỉ giữa hiệp',ok:false,why:'Không nghỉ có thể khiến sức mạnh giảm dần qua từng hiệp, ảnh hưởng hiệu quả buổi tập.'}],
learn:'Tập tạ với mục tiêu kích thích cơ hiệu quả thường cần thời gian nghỉ đủ (khoảng 2-3 phút) giữa các hiệp, không nhất thiết phải liên tục không nghỉ.',
when:'Khi tập các bài tạ có cường độ vừa đến cao.'},

{id:25,cat:'move',text:'Bạn tập tạ vài tuần liên tục nhưng chưa thấy cơ thể thay đổi rõ. Nên hiểu điều này thế nào?',
options:[
 {t:'Bài tập chắc chắn không hiệu quả, nên đổi phương pháp ngay',ok:false,why:'Vài tuần thường là khoảng thời gian còn khá sớm để đánh giá đầy đủ hiệu quả tập luyện.'},
 {t:'Có thể cơ thể đang trong giai đoạn thích nghi trước khi thấy thay đổi rõ',ok:true,why:'Nhiều người trải qua giai đoạn thích nghi ban đầu trước khi thấy thay đổi rõ về vóc dáng.'},
 {t:'Cần tập nặng hơn ngay lập tức để thấy kết quả nhanh',ok:false,why:'Tăng cường độ đột ngột có thể làm tăng nguy cơ chấn thương hơn là đẩy nhanh kết quả.'}],
learn:'Kết quả tập luyện thường không xuất hiện ngay — nhiều người trải qua vài tuần thích nghi trước khi thấy thay đổi rõ ràng hơn.',
when:'Khi mới tập được vài tuần và chưa thấy thay đổi rõ.'},

{id:26,cat:'move',text:'Bạn định chạy bài dài vào cuối tuần. Thời điểm nào trong ngày thường được nhắc tới là có lợi cho việc này?',
options:[
 {t:'Ngay sau bữa tối no nê hôm trước',ok:false,why:'Thời điểm ăn tối hôm trước thường không liên quan trực tiếp tới hiệu quả buổi chạy sáng hôm sau.'},
 {t:'Buổi sáng sớm, trước bữa sáng',ok:true,why:'Một số người nhận thấy chạy khi bụng còn tương đối đói vào buổi sáng có thể phù hợp cho các bài chạy dài.'},
 {t:'Ngay sau khi tập tạ đơn cùng ngày',ok:false,why:'Nhiều người có xu hướng tách riêng ngày cardio và ngày tập tạ để tránh dồn cường độ.'}],
learn:'Nhiều người lựa chọn chạy dài vào buổi sáng khi bụng còn tương đối đói — đây là 1 lựa chọn phổ biến, phù hợp với đa số nhưng không phải quy tắc bắt buộc cho tất cả mọi người.',
when:'Khi lên kế hoạch cho buổi chạy dài cuối tuần.'},

{id:27,cat:'move',text:'Dấu hiệu nào thường được xem là cần chú ý hơn mức mệt mỏi thông thường sau khi tập?',
options:[
 {t:'Đau nhức cơ 1-2 ngày sau khi tập rồi hết',ok:false,why:'Đây thường là phản ứng bình thường của cơ sau khi tập, không phải dấu hiệu đáng lo.'},
 {t:'Mất ngủ dai dẳng, nhịp tim nghỉ tăng bất thường, hiệu suất giảm sút',ok:true,why:'Sự kết hợp của các dấu hiệu này thường đáng để xem xét giảm cường độ tập luyện.'},
 {t:'Hơi mệt nhưng vẫn ngủ ngon bình thường',ok:false,why:'Đây thường là mức mệt mỏi bình thường sau tập, không phải dấu hiệu đáng lo.'}],
learn:'Một vài dấu hiệu riêng lẻ (mệt, đau cơ nhẹ) thường là bình thường — nhưng khi nhiều dấu hiệu xuất hiện cùng lúc (mất ngủ dai dẳng + nhịp tim bất thường + hiệu suất giảm), có thể là lúc nên cân nhắc giảm cường độ.',
when:'Khi theo dõi cảm giác cơ thể sau các đợt tập luyện liên tục.'},

{id:28,cat:'move',text:'Kinh nguyệt của bạn không đều trong giai đoạn tập luyện gần đây. Nên hiểu và cân nhắc thế nào?',
options:[
 {t:'Xem đây là điều bình thường khi tập luyện, cứ tiếp tục như cũ',ok:false,why:'Rối loạn kinh nguyệt kéo dài thường đáng được chú ý hơn là bỏ qua.'},
 {t:'Đây có thể là tín hiệu nên giảm cường độ và tổng áp lực, và cân nhắc hỏi ý kiến chuyên gia',ok:true,why:'Thay đổi chu kỳ kinh nguyệt liên quan tới tập luyện thường được khuyến nghị theo dõi sát và trao đổi với người có chuyên môn.'},
 {t:'Chỉ cần ăn nhiều hơn 1-2 ngày là hết',ok:false,why:'Vấn đề này thường phức tạp hơn và có thể cần thời gian cũng như sự tư vấn chuyên môn để xử lý.'}],
learn:'Rối loạn kinh nguyệt kéo dài trong giai đoạn tập luyện là điều nên được chú ý và trao đổi với chuyên gia y tế/dinh dưỡng, không nên tự chẩn đoán hoặc bỏ qua.',
when:'Khi nhận thấy chu kỳ kinh nguyệt thay đổi bất thường trong giai đoạn tập luyện.'},

{id:29,cat:'move',text:'Bạn thấy hơi mệt mỏi chung, nhưng chưa có dấu hiệu chấn thương rõ ràng. Cách điều chỉnh nào có thể phù hợp?',
options:[
 {t:'Giữ nguyên mức tạ, nhưng giảm bớt số hiệp/lần lặp',ok:true,why:'Đây thường là cách điều chỉnh nhẹ, phù hợp khi chỉ mệt mỏi chung chưa có dấu hiệu nghiêm trọng.'},
 {t:'Giảm cả mức tạ và số hiệp mạnh tay',ok:false,why:'Mức điều chỉnh này thường phù hợp hơn khi có dấu hiệu nghiêm trọng hơn (mất ngủ dai dẳng, đau khớp kéo dài).'},
 {t:'Không cần điều chỉnh gì, cứ tập bình thường',ok:false,why:'Mệt mỏi tích lũy dù nhẹ cũng thường đáng được lắng nghe và điều chỉnh phần nào.'}],
learn:'Mức độ điều chỉnh khi mệt mỏi thường nên tương ứng với mức độ tín hiệu cơ thể đưa ra — mệt nhẹ có thể chỉ cần giảm nhẹ khối lượng, không nhất thiết phải giảm toàn diện.',
when:'Khi cảm thấy hơi mệt mỏi chung nhưng chưa có dấu hiệu nghiêm trọng.'},

{id:30,cat:'move',text:'Bạn đang cân nhắc thực phẩm bổ sung với ngân sách hạn hẹp. Yếu tố nào thường đáng cân nhắc?',
options:[
 {t:'Ưu tiên các loại được quảng cáo "đốt mỡ nhanh"',ok:false,why:'Nhiều sản phẩm dạng này thiếu bằng chứng khoa học rõ ràng và có thể không đáng với chi phí.'},
 {t:'Ưu tiên loại có nhiều nghiên cứu hỗ trợ và chi phí hợp lý (như Creatine Monohydrate)',ok:true,why:'Đây là 1 trong số ít thực phẩm bổ sung được nhiều nghiên cứu ủng hộ về độ an toàn và hiệu quả cho người tập tạ.'},
 {t:'Ưu tiên các sản phẩm đắt tiền vì "tiền nào của nấy"',ok:false,why:'Giá thành cao không phải lúc nào cũng đi kèm hiệu quả tương xứng.'}],
learn:'Với ngân sách hạn hẹp, ưu tiên những lựa chọn có nhiều bằng chứng nghiên cứu hỗ trợ thường hợp lý hơn là chạy theo quảng cáo hoặc giá thành cao.',
when:'Khi cân nhắc bổ sung thêm sản phẩm hỗ trợ tập luyện.'},

{id:31,cat:'move',text:'Bạn đang tập trung làm việc, quên mất buổi tập tạ đã lên lịch tới tận 8h tối. Bạn nên:',
options:[
 {t:'Cố tập full cường độ dù đã muộn và khá mệt',ok:false,why:'Ép tập cường độ cao khi đã mệt và muộn giờ có thể không phải lựa chọn tối ưu.'},
 {t:'Chấp nhận lỡ, hoặc tập nhẹ vài phút, không tự trách',ok:true,why:'Việc duy trì kết nối nhỏ với thói quen thường quan trọng hơn việc hoàn thành trọn vẹn mỗi buổi.'},
 {t:'Bỏ hẳn và cảm thấy đã thất bại tuần này',ok:false,why:'1 buổi bị lỡ không nhất thiết đại diện cho cả quá trình tập luyện của tuần.'}],
learn:'Việc duy trì kết nối nhỏ với thói quen (dù chỉ vài phút) thường có giá trị hơn việc hoàn toàn bỏ qua vì không đủ thời gian cho 1 buổi tập trọn vẹn.',
when:'Khi phát hiện lỡ giờ tập đã lên lịch vì bận việc khác.'},

{id:32,cat:'move',text:'RIR (Reps In Reserve — số lần lặp còn dư sức) là khái niệm dùng để làm gì?',
options:[
 {t:'Đếm số hiệp đã tập được trong buổi',ok:false,why:'Đây là khái niệm khác, không liên quan trực tiếp tới RIR.'},
 {t:'Ước lượng mức độ gắng sức còn lại trước khi đạt giới hạn',ok:true,why:'RIR thường được dùng để tự điều chỉnh cường độ tập theo cảm nhận mỗi ngày, thay vì theo 1 con số cố định.'},
 {t:'Đo thời gian nghỉ giữa các hiệp',ok:false,why:'Đây là khái niệm khác (thời gian nghỉ), không phải RIR.'}],
learn:'RIR là công cụ giúp tự điều chỉnh cường độ tập theo cảm nhận thực tế mỗi ngày — ngày khỏe có thể tập gần giới hạn hơn, ngày mệt nên giữ khoảng cách xa giới hạn hơn.',
when:'Khi muốn điều chỉnh độ khó buổi tập theo thể trạng ngày hôm đó.'},

{id:33,cat:'move',text:'Bạn làm việc tại nhà cả ngày, ít có lý do di chuyển. Hành động nhỏ nào có thể giúp giảm ảnh hưởng của việc ngồi lâu?',
options:[
 {t:'Không cần làm gì thêm nếu đã có lịch tập chính riêng',ok:false,why:'Vận động ngắt quãng trong ngày thường có vai trò riêng, không hoàn toàn thay thế được bởi buổi tập chính.'},
 {t:'Đứng dậy đi lại/vận động nhẹ 1-2 phút mỗi giờ làm việc',ok:true,why:'Vận động ngắn xen kẽ trong ngày có thể giúp giảm phần nào ảnh hưởng của việc ngồi liên tục nhiều giờ.'},
 {t:'Uống thêm cà phê để tỉnh táo, bù lại việc ngồi nhiều',ok:false,why:'Cà phê không thay thế được tác dụng của vận động thể chất.'}],
learn:'Vận động ngắn xen kẽ trong ngày làm việc (đứng dậy, đi lại vài phút mỗi giờ) có vai trò riêng, khác với buổi tập chính — cả hai có thể bổ sung cho nhau.',
when:'Khi công việc đòi hỏi ngồi liên tục nhiều giờ trong ngày.'},

{id:34,cat:'move',text:'Bạn thấy mình "không có động lực tập luyện" khi đang trong giai đoạn stress công việc cao. Nên hiểu điều này thế nào?',
options:[
 {t:'Đây là dấu hiệu nên dừng tập hẳn',ok:false,why:'Cảm giác này thường chỉ là tạm thời khi stress cao, không nhất thiết phản ánh xu hướng lâu dài.'},
 {t:'Có thể là hiện tượng tạm thời — 1 hành động nhỏ cũng có thể giúp duy trì kết nối với thói quen',ok:true,why:'Không cần một buổi tập hoàn chỉnh để duy trì cảm giác gắn kết với thói quen tập luyện.'},
 {t:'Cần đổi hẳn sang môn thể thao khác ngay',ok:false,why:'Đổi môn không nhất thiết giải quyết được nguyên nhân gốc là do giai đoạn căng thẳng tạm thời.'}],
learn:'Cảm giác mất động lực khi stress cao thường là tạm thời — những hành động nhỏ (chuẩn bị đồ tập, vận động ngắn) có thể giúp duy trì kết nối với thói quen mà không cần áp lực phải tập trọn vẹn.',
when:'Trong giai đoạn công việc căng thẳng, cảm thấy thiếu động lực tập luyện.'},

];
