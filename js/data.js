// Dữ liệu câu hỏi TOEIC Part 5 - Practice 1 (101–130) & cấu trúc 7 Parts
window.TOEIC_DATA = {
  parts: [
    {
      partNumber: 1,
      category: 'listening',
      name: 'Part 1',
      vietnameseName: 'Photographs (Mô tả tranh)',
      questionRange: '1–6',
      description: 'Nghe 4 câu mô tả và chọn câu mô tả đúng nhất nội dung bức tranh.',
      practices: [
        {
          id: 'part1-practice-1',
          title: 'Practice 1',
          rangeLabel: '1–6',
          isAvailable: true,
          questions: [
            {
              id: 1,
              type: 'photo',
              image: 'images/part1/practice1/q1.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả 1 người (Ngoài trời)',
              spokenText: 'A worker wearing a hard hat is bending over a box.',
              memoryTip: 'Câu 1 → (C) | Công nhân đội mũ bảo hộ cúi xuống hộp',
              translation: 'Mô tả tranh: Một công nhân đội mũ bảo hộ và đeo đai dụng cụ đang cúi người cầm/kiểm tra chiếc hộp đặt trên tấm nền ngoài trời.',
              explanation: 'Đáp án đúng là (C). Khi ôn Part 1 cho bức tranh này, hãy chú ý các từ khóa hình ảnh: worker (công nhân), hard hat (mũ bảo hộ), tool belt (đai dụng cụ), bending over / lifting a box (cúi xuống / nhấc hộp).'
            },
            {
              id: 2,
              type: 'photo',
              image: 'images/part1/practice1/q2.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả cảnh vật (Ngoài trời)',
              spokenText: 'Plants and flowers are growing next to a building.',
              memoryTip: 'Câu 2 → (D) | Cây hoa mọc sát vách ngôi nhà',
              translation: 'Mô tả tranh: Các bụi cây và hoa mọc dọc theo bức tường bên ngoài ngôi nhà có cửa sổ và cửa ra vào.',
              explanation: 'Đáp án đúng là (D). Tranh không có người, tập trung vào từ khóa: plants / flowers / bushes (cây cối, hoa, bụi cây), growing next to / outside a house (mọc sát bên / bên ngoài ngôi nhà), window (cửa sổ).'
            },
            {
              id: 3,
              type: 'photo',
              image: 'images/part1/practice1/q3.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả 1 người (Trong nhà)',
              spokenText: 'A man is exercising on a stationary bicycle indoors.',
              memoryTip: 'Câu 3 → (B) | Người đàn ông đạp xe tập thể dục',
              translation: 'Mô tả tranh: Một người đàn ông đang ngồi đạp xe trên máy tập thể dục cố định trong phòng gần cửa sổ lớn.',
              explanation: 'Đáp án đúng là (B). Các từ khóa thường gặp cho tranh này: exercising / working out (tập thể dục), stationary bike / exercise bicycle (xe đạp tập cố định), seated / sitting (đang ngồi).'
            },
            {
              id: 4,
              type: 'photo',
              image: 'images/part1/practice1/q4.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả 1 người (Ăn uống)',
              spokenText: 'A woman wearing a knit hat is holding a bowl and a spoon.',
              memoryTip: 'Câu 4 → (C) | Cô gái đội mũ len cầm bát và thìa',
              translation: 'Mô tả tranh: Một người phụ nữ đội mũ len và mặc áo sọc ngang đang cầm một cái bát và chiếc thìa, mắt nhìn xuống bát.',
              explanation: 'Đáp án đúng là (C). Chú ý các động từ và danh từ mô tả: wearing a hat / knit cap (đội mũ len), holding a bowl (cầm bát), spoon (thìa), looking down (nhìn xuống).'
            },
            {
              id: 5,
              type: 'photo',
              image: 'images/part1/practice1/q5.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả cảnh vật (Trong phòng)',
              spokenText: 'A long dining table has been set with dishes and surrounded by chairs.',
              memoryTip: 'Câu 5 → (B) | Bàn dài phủ khăn trắng bày sẵn chén đĩa',
              translation: 'Mô tả tranh: Một chiếc bàn ăn dài phủ khăn trải bàn trắng đã được bày sẵn đĩa, tách và bao quanh bởi hai hàng ghế gỗ trong phòng.',
              explanation: 'Đáp án đúng là (B). Với tranh phòng ăn không có người, chú ý cấu trúc bị động: has been set / is set (đã được dọn sẵn), covered with a tablecloth (phủ khăn trải bàn), surrounded by chairs (xung quanh có ghế), unoccupied / empty (trống).'
            },
            {
              id: 6,
              type: 'photo',
              image: 'images/part1/practice1/q6.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'A',
              grammarTag: 'Mô tả nhiều người (Ngoài trời)',
              spokenText: 'People are seated at outdoor tables under umbrellas.',
              memoryTip: 'Câu 6 → (A) | Mọi người ngồi bàn ngoài trời dưới dù che',
              translation: 'Mô tả tranh: Nhiều người đang ngồi tại các bàn ăn ngoài trời dưới những chiếc ô dù che nắng lớn và hàng cây.',
              explanation: 'Đáp án đúng là (A). Các từ khóa quan trọng: seated / sitting outdoors (ngồi ngoài trời), umbrellas / canopies (ô dù / mái che), patio / outdoor dining area (khu vực ăn uống ngoài trời).'
            }
          ]
        },
        {
          id: 'part1-practice-2',
          title: 'Practice 2',
          rangeLabel: '1–6',
          isAvailable: true,
          questions: [
            {
              id: 1,
              type: 'photo',
              image: 'images/part1/practice2/q1.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả 1 người (Văn phòng)',
              spokenText: 'A woman is standing beside an open drawer holding some papers.',
              memoryTip: 'Câu 1 → (B) | Người phụ nữ đứng bên ngăn kéo mở cầm giấy tờ',
              translation: 'Mô tả tranh: Một người phụ nữ mặc áo sơ mi kẻ caro đứng cạnh quầy tủ văn phòng, tay cầm tập giấy phía trên ngăn kéo đang kéo mở.',
              explanation: 'Đáp án đúng là (B). Từ khóa hình ảnh cần nhớ: open drawer (ngăn kéo đang mở), holding papers / documents (cầm giấy tờ), standing at a counter (đứng cạnh quầy), fax machine / printer (máy fax/máy in).'
            },
            {
              id: 2,
              type: 'photo',
              image: 'images/part1/practice2/q2.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả 1 người (Vườn ươm)',
              spokenText: 'A man is tending to potted plants next to a wheeled cart.',
              memoryTip: 'Câu 2 → (D) | Người đàn ông chăm sóc chậu cây cạnh xe kéo',
              translation: 'Mô tả tranh: Một người đàn ông đội mũ đang cúi người chăm sóc các chậu cây xương rồng xếp trên bàn gỗ, bên cạnh là chiếc xe kéo có bánh xe.',
              explanation: 'Đáp án đúng là (D). Từ khóa hình ảnh cần nhớ: potted plants / cactus (chậu cây), tending to / arranging plants (chăm sóc / sắp xếp cây), wheeled cart / wagon (xe đẩy/kéo bốn bánh).'
            },
            {
              id: 3,
              type: 'photo',
              image: 'images/part1/practice2/q3.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả 1 người (Phòng gym)',
              spokenText: 'A man is lifting a weight beside a dumbbell rack.',
              memoryTip: 'Câu 3 → (C) | Người đàn ông ngồi nâng tạ cạnh giá để tạ',
              translation: 'Mô tả tranh: Một người đàn ông đang ngồi tập nâng tạ tay bên cạnh giá đựng nhiều quả tạ trong phòng tập thể hình.',
              explanation: 'Đáp án đúng là (C). Từ khóa hình ảnh cần nhớ: lifting a weight / dumbbell (nâng tạ), weight rack (giá để tạ), exercising in a gym (tập luyện trong phòng gym).'
            },
            {
              id: 4,
              type: 'photo',
              image: 'images/part1/practice2/q4.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'A',
              grammarTag: 'Mô tả cảnh vật (Trong phòng)',
              spokenText: 'A framed picture hangs on the wall above a small table and armchairs.',
              memoryTip: 'Câu 4 → (A) | Ghế bành, bàn nhỏ và tranh treo tường',
              translation: 'Mô tả tranh: Hai chiếc ghế bành đặt hai bên chiếc bàn nhỏ có tượng trang trí, phía sau là bộ tản nhiệt và một bức tranh đóng khung treo trên tường.',
              explanation: 'Đáp án đúng là (A). Tranh không có người, chú ý cấu trúc mô tả vị trí đồ vật: framed picture / artwork hanging on the wall (tranh đóng khung treo tường), armchairs (ghế bành), small table between chairs (bàn nhỏ giữa hai ghế).'
            },
            {
              id: 5,
              type: 'photo',
              image: 'images/part1/practice2/q5.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'A',
              grammarTag: 'Mô tả nhiều người (Cửa hàng)',
              spokenText: 'Shoppers are browsing merchandise inside a store.',
              memoryTip: 'Câu 5 → (A) | Khách đang xem hàng hóa trong cửa hàng',
              translation: 'Mô tả tranh: Các vị khách bên trong cửa hàng đang cầm và xem các món hàng trưng bày trên bàn và kệ.',
              explanation: 'Đáp án đúng là (A). Từ khóa hình ảnh cần nhớ: browsing / looking at merchandise (xem hàng hóa), holding an item (cầm một món đồ), wearing a backpack (đeo ba lô), shelves (kệ hàng).'
            },
            {
              id: 6,
              type: 'photo',
              image: 'images/part1/practice2/q6.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả cảnh vật (Ngoài trời)',
              spokenText: 'Traffic cones have been placed near painted parking spaces.',
              memoryTip: 'Câu 6 → (B) | Cọc tiêu đặt cạnh vạch kẻ bãi đỗ xe',
              translation: 'Mô tả tranh: Một khu vực bãi đỗ xe ngoài trời có vạch kẻ sơn trắng, vài chiếc cọc tiêu hình nón đặt gần đó và hàng cây, bụi rậm phía sau.',
              explanation: 'Đáp án đúng là (B). Tranh không có người, chú ý các danh từ: traffic cones (cọc tiêu giao thông), parking lot / parking spaces (bãi đỗ xe / ô đỗ xe), painted lines (vạch kẻ sơn), bushes / trees (bụi cây, cây xanh).'
            }
          ]
        },
        {
          id: 'part1-practice-3',
          title: 'Practice 3',
          rangeLabel: '1–6',
          isAvailable: true,
          questions: [
            {
              id: 1,
              type: 'photo',
              image: 'images/part1/practice3/q1.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả 1 người (Trong nhà)',
              spokenText: 'A man is looking at a map posted on a wall.',
              memoryTip: 'Câu 1 → (D) | Người đàn ông chắp tay sau lưng xem bản đồ treo tường',
              translation: 'Mô tả tranh: Một người đàn ông mặc áo khoác đứng chắp tay sau lưng, hướng mắt nhìn vào tấm bản đồ/bảng thông tin dán trên bức tường gạch.',
              explanation: 'Đáp án đúng là (D). Từ khóa hình ảnh cần nhớ: looking at / examining a map (nhìn / xem bản đồ), posted on a wall (treo/dán trên tường), hands behind his back (hai tay sau lưng).'
            },
            {
              id: 2,
              type: 'photo',
              image: 'images/part1/practice3/q2.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả 1 người (Bãi biển)',
              spokenText: 'A person is sitting in a folding chair facing the water.',
              memoryTip: 'Câu 2 → (C) | Người ngồi ghế gấp hướng mặt ra biển',
              translation: 'Mô tả tranh: Một người đội mũ đang ngồi trên chiếc ghế xếp đặt trên bãi cát nhìn ra mặt biển, bên cạnh có một chiếc ghế trống và thùng giữ nhiệt.',
              explanation: 'Đáp án đúng là (C). Từ khóa hình ảnh cần nhớ: folding chair / beach chair (ghế gấp/ghế bãi biển), facing the water / ocean (hướng mặt ra biển), unoccupied chair (ghế trống bên cạnh), cooler / bag (thùng đá / túi).'
            },
            {
              id: 3,
              type: 'photo',
              image: 'images/part1/practice3/q3.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả 1 người (Siêu thị)',
              spokenText: 'A shopper is pushing a cart along a store aisle.',
              memoryTip: 'Câu 3 → (B) | Khách hàng đẩy xe mua sắm dọc lối đi kệ hàng',
              translation: 'Mô tả tranh: Một người phụ nữ đang đẩy xe đẩy mua sắm dọc theo lối đi trong cửa hàng, mắt nhìn vào các sản phẩm trưng bày trên kệ.',
              explanation: 'Đáp án đúng là (B). Từ khóa hình ảnh cần nhớ: pushing a shopping cart (đẩy xe hàng), store aisle (lối đi giữa các kệ), shelves stocked with items (kệ đầy hàng hóa).'
            },
            {
              id: 4,
              type: 'photo',
              image: 'images/part1/practice3/q4.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả nhiều người (Ngoài trời)',
              spokenText: 'Visitors are walking near a fenced garden area.',
              memoryTip: 'Câu 4 → (C) | Mọi người đi bộ bên hàng rào khu vườn',
              translation: 'Mô tả tranh: Một số người đang đi dạo và ngắm cây hoa trong khu vườn có hàng rào lưới thấp bao quanh.',
              explanation: 'Đáp án đúng là (C). Từ khóa hình ảnh cần nhớ: walking along / near a fence (đi dọc theo hàng rào), garden / bushes / flowers (khu vườn, bụi cây, hoa), outdoors (ngoài trời).'
            },
            {
              id: 5,
              type: 'photo',
              image: 'images/part1/practice3/q5.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả cảnh vật (Phòng khách)',
              spokenText: 'A sofa and a coffee table are arranged on a patterned rug.',
              memoryTip: 'Câu 5 → (D) | Ghế sofa, bàn trà và sách đặt trên tấm thảm',
              translation: 'Mô tả tranh: Phòng khách không có người gồm ghế sofa đặt gối tựa trước cửa sổ, bàn trà đặt sách ở giữa trên tấm thảm hoa văn cùng ghế bành và đèn bàn.',
              explanation: 'Đáp án đúng là (D). Tranh nội thất không có người, chú ý các từ khóa: sofa / couch with cushions (ghế sofa có gối tựa), coffee table (bàn trà), rug / carpet (tấm thảm), lamp (đèn bàn), windows (cửa sổ).'
            },
            {
              id: 6,
              type: 'photo',
              image: 'images/part1/practice3/q6.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'A',
              grammarTag: 'Mô tả nhiều người (Biểu diễn)',
              spokenText: 'Musicians are playing instruments on a covered porch.',
              memoryTip: 'Câu 6 → (A) | Nhóm nhạc công đứng chơi nhạc trên hiên nhà',
              translation: 'Mô tả tranh: Một ban nhạc đứng trên hiên nhà có mái che và cột trụ, trước mặt là các giá đỡ bản nhạc, đang cùng nhau chơi nhạc cụ.',
              explanation: 'Đáp án đúng là (A). Từ khóa hình ảnh cần nhớ: musicians (nhạc công), playing musical instruments (chơi nhạc cụ), music stands (giá để bản nhạc), standing on a porch (đứng trên hiên nhà).'
            }
          ]
        },
        {
          id: 'part1-practice-4',
          title: 'Practice 4',
          rangeLabel: '1–6',
          isAvailable: true,
          questions: [
            {
              id: 1,
              type: 'photo',
              image: 'images/part1/practice4/q1.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả 1 người (Ngoài trời)',
              spokenText: 'A woman wearing a backpack is pushing a stroller along a building.',
              memoryTip: 'Câu 1 → (D) | Người đeo ba lô đẩy xe nôi đi dọc tòa nhà',
              translation: 'Mô tả tranh: Một người phụ nữ đeo ba lô đang đi bộ ngoài trời dọc theo bức tường/cửa cuốn của tòa nhà và đẩy một chiếc xe đẩy em bé.',
              explanation: 'Đáp án đúng là (D). Từ khóa hình ảnh cần nhớ: wearing a backpack (đeo ba lô), pushing a stroller / baby carriage (đẩy xe đẩy em bé), walking along a wall / sidewalk (đi dọc theo tường / vỉa hè).'
            },
            {
              id: 2,
              type: 'photo',
              image: 'images/part1/practice4/q2.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả 1 người (Cửa hàng)',
              spokenText: 'A man is examining a jacket hanging on a rack.',
              memoryTip: 'Câu 2 → (B) | Người đàn ông xem áo khoác treo trên giá',
              translation: 'Mô tả tranh: Một người đàn ông đứng trong cửa hàng thời trang, một tay chạm vào xem chiếc áo khoác đang treo trên giá.',
              explanation: 'Đáp án đúng là (B). Từ khóa hình ảnh cần nhớ: examining / looking at a jacket (xem áo khoác), hanging on a rack / hanger (treo trên giá / móc), clothing store (cửa hàng quần áo).'
            },
            {
              id: 3,
              type: 'photo',
              image: 'images/part1/practice4/q3.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả nhiều người (Ngoài trời)',
              spokenText: 'A person is crouching down to take a photograph.',
              memoryTip: 'Câu 3 → (C) | Người ngồi xổm giơ điện thoại chụp ảnh',
              translation: 'Mô tả tranh: Ở khoảng sân trước tòa nhà, một người đeo ba lô đang ngồi xổm giơ điện thoại lên chụp ảnh cho người phụ nữ đứng tạo dáng cạnh cổng sắt.',
              explanation: 'Đáp án đúng là (C). Từ khóa hình ảnh cần nhớ: crouching / kneeling down (ngồi xổm / quỳ xuống), taking a photograph / picture (chụp ảnh), posing near a gate (tạo dáng gần cổng).'
            },
            {
              id: 4,
              type: 'photo',
              image: 'images/part1/practice4/q4.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả cảnh vật (Cửa hàng)',
              spokenText: 'Pillows are stacked on display shelves inside a store.',
              memoryTip: 'Câu 4 → (C) | Gối tựa xếp đầy trên các kệ trưng bày',
              translation: 'Mô tả tranh: Trong cửa hàng không có người, rất nhiều chiếc gối tựa với đủ hoa văn được xếp ngay ngắn trên các tầng kệ trưng bày.',
              explanation: 'Đáp án đúng là (C). Tranh không có người, chú ý từ khóa: pillows / cushions (gối, gối tựa), arranged / stacked / displayed on shelves (được xếp/trưng bày trên kệ).'
            },
            {
              id: 5,
              type: 'photo',
              image: 'images/part1/practice4/q5.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả 1 người (Siêu thị)',
              spokenText: 'A worker is standing on a step ladder to reach an upper shelf.',
              memoryTip: 'Câu 5 → (C) | Nhân viên đứng trên thang gấp sắp xếp kệ trên cao',
              translation: 'Mô tả tranh: Một nhân viên đứng trên chiếc thang gấp nhỏ trong siêu thị và với tay lên sắp xếp hàng hóa ở tầng kệ cao.',
              explanation: 'Đáp án đúng là (C). Từ khóa hình ảnh cần nhớ: standing on a step ladder (đứng trên thang gấp), reaching for / stocking an upper shelf (với tới / xếp hàng lên kệ trên cao).'
            },
            {
              id: 6,
              type: 'photo',
              image: 'images/part1/practice4/q6.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả 1 người (Làm mộc)',
              spokenText: 'A man wearing gloves is using a hammer to assemble a wooden box.',
              memoryTip: 'Câu 6 → (D) | Người đeo găng tay cầm búa đóng thùng gỗ',
              translation: 'Mô tả tranh: Một người đàn ông đeo găng tay bảo hộ, tay phải cầm búa đang đóng ghép một khung bồn cây bằng gỗ ở sân sau ngôi nhà.',
              explanation: 'Đáp án đúng là (D). Từ khóa hình ảnh cần nhớ: wearing work gloves (đeo găng tay lao động), holding a hammer (cầm búa), assembling / building a wooden box (lắp ráp/đóng thùng gỗ).'
            }
          ]
        },
        {
          id: 'part1-practice-5',
          title: 'Practice 5',
          rangeLabel: '1–6',
          isAvailable: true,
          questions: [
            {
              id: 1,
              type: 'photo',
              image: 'images/part1/practice5/q1.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả 1 người (Ngoài trời)',
              spokenText: 'A hiker wearing a backpack is walking along a rocky trail.',
              memoryTip: 'Câu 1 → (B) | Người đeo ba lô đi bộ trên đường mòn cây cối',
              translation: 'Mô tả tranh: Một người đội mũ và đeo ba lô đang đi bộ leo dốc trên lối mòn có đá và cây cối xung quanh.',
              explanation: 'Đáp án đúng là (B). Từ khóa hình ảnh cần nhớ: hiker (người đi bộ đường dài), wearing a backpack (đeo ba lô), walking along a trail / path (đi dọc lối mòn), trees / woods (cây cối / rừng).'
            },
            {
              id: 2,
              type: 'photo',
              image: 'images/part1/practice5/q2.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'C',
              grammarTag: 'Mô tả 1 người (Làm việc ngoài sân)',
              spokenText: 'A man is working at an outdoor workbench with tools.',
              memoryTip: 'Câu 2 → (C) | Người đàn ông thao tác với dụng cụ trên bàn gỗ',
              translation: 'Mô tả tranh: Một người đàn ông đứng ngoài trời trước chiếc bàn gỗ có đặt thước và dụng cụ để đo/gia công tấm gỗ.',
              explanation: 'Đáp án đúng là (C). Từ khóa hình ảnh cần nhớ: workbench / wooden table (bàn làm việc bằng gỗ), tools / ruler / measuring (dụng cụ / thước / đo đạc), working outdoors (làm việc ngoài trời).'
            },
            {
              id: 3,
              type: 'photo',
              image: 'images/part1/practice5/q3.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả 2 người (Trong phòng)',
              spokenText: 'Two women are seated across from each other looking at an open display case.',
              memoryTip: 'Câu 3 → (D) | Hai phụ nữ ngồi đối diện xem bộ mẫu trên bàn',
              translation: 'Mô tả tranh: Hai người phụ nữ ngồi đối diện nhau qua chiếc bàn, cùng xem một khay/hộp gập trưng bày nhiều vật dụng nhỏ xếp thành hàng.',
              explanation: 'Đáp án đúng là (D). Từ khóa hình ảnh cần nhớ: seated across from each other (ngồi đối diện nhau), examining / looking at items on a table (xem các vật trên bàn), indoor office / room (trong phòng).'
            },
            {
              id: 4,
              type: 'photo',
              image: 'images/part1/practice5/q4.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả cảnh & người (Ngoài trời)',
              spokenText: 'Empty tables and chairs are arranged in an outdoor seating area.',
              memoryTip: 'Câu 4 → (D) | Bàn ghế ngoài trời trống phía trước, xe tải phía sau',
              translation: 'Mô tả tranh: Khu vực ngồi ngoài trời dưới tán cây với các bàn ghế trống ở phía trước, phía sau có hai người đang ngồi trò chuyện và một xe tải đỗ bên đường.',
              explanation: 'Đáp án đúng là (D). Từ khóa hình ảnh cần nhớ: outdoor patio / seating area (khu vực ngồi ngoài trời), unoccupied tables and chairs (bàn ghế trống), parked truck (xe tải đậu), trees (cây xanh).'
            },
            {
              id: 5,
              type: 'photo',
              image: 'images/part1/practice5/q5.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'D',
              grammarTag: 'Mô tả 1 người (Trong phòng)',
              spokenText: 'A woman is seated on a sofa across from a wall-mounted screen.',
              memoryTip: 'Câu 5 → (D) | Người phụ nữ ngồi sofa đối diện màn hình treo tường',
              translation: 'Mô tả tranh: Một người phụ nữ ngồi trên ghế sofa trong phòng khách/phòng chờ, một tay đưa lên gần mặt, đối diện là bức tường gạch có treo màn hình lớn.',
              explanation: 'Đáp án đúng là (D). Từ khóa hình ảnh cần nhớ: seated on a sofa / couch (ngồi trên ghế sofa), brick wall (tường gạch), wall-mounted screen / television (màn hình/TV treo tường).'
            },
            {
              id: 6,
              type: 'photo',
              image: 'images/part1/practice5/q6.jpg',
              question: 'Quan sát tranh và chọn đáp án đúng (A, B, C hoặc D).',
              options: { A: 'Đáp án A', B: 'Đáp án B', C: 'Đáp án C', D: 'Đáp án D' },
              correctAnswer: 'B',
              grammarTag: 'Mô tả cảnh vật (Xe cộ)',
              spokenText: 'Several vehicles are parked in a row in front of a wooden fence and trees.',
              memoryTip: 'Câu 6 → (B) | Các xe bán tải & SUV đỗ thành hàng trước hàng rào gỗ',
              translation: 'Mô tả tranh: Bốn chiếc ô tô (xe bán tải và SUV) đỗ thành hàng quay đuôi lại phía trước hàng rào gỗ và hàng cây rậm rạp.',
              explanation: 'Đáp án đúng là (B). Tranh không có người, chú ý từ khóa: vehicles / pickup trucks parked in a row (các xe đỗ thành hàng), wooden fence (hàng rào gỗ), trees / foliage (cây cối).'
            }
          ]
        }
      ]
    },
    {
      partNumber: 2,
      category: 'listening',
      name: 'Part 2',
      vietnameseName: 'Question-Response (Hỏi - Đáp)',
      questionRange: '7–31',
      description: 'Nghe một câu hỏi hoặc câu nói và chọn câu phản hồi phù hợp nhất.',
      practices: [
        { id: 'part2-practice-1', title: 'Practice 1', rangeLabel: '7–31', isAvailable: false, questions: [] },
        { id: 'part2-practice-2', title: 'Practice 2', rangeLabel: '7–31', isAvailable: false, questions: [] },
        { id: 'part2-practice-3', title: 'Practice 3', rangeLabel: '7–31', isAvailable: false, questions: [] },
        { id: 'part2-practice-4', title: 'Practice 4', rangeLabel: '7–31', isAvailable: false, questions: [] },
        { id: 'part2-practice-5', title: 'Practice 5', rangeLabel: '7–31', isAvailable: false, questions: [] }
      ]
    },
    {
      partNumber: 3,
      category: 'listening',
      name: 'Part 3',
      vietnameseName: 'Conversations (Đoạn hội thoại)',
      questionRange: '32–70',
      description: 'Nghe các đoạn hội thoại giữa 2–3 người và trả lời câu hỏi trắc nghiệm.',
      practices: [
        {
          id: 'part3-practice-1',
          title: 'Practice 1',
          rangeLabel: '32–70',
          isAvailable: true,
          questions: [
            {
              id: 32,
              question: 'Why is the woman talking to the man?',
              options: {
                A: 'She wants to cancel a reservation.',
                B: 'She wants to watch a demonstration.',
                C: 'She wants to rent some equipment.',
                D: 'She wants to hire a gardener.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 32–34 • Mục đích',
              spokenText: 'Why is the woman talking to the man? She wants to watch a demonstration.',
              memoryTip: 'Câu 32 → (B) | Muốn xem một buổi trình diễn/hướng dẫn (watch a demonstration)',
              translation: 'Câu hỏi: Tại sao người phụ nữ nói chuyện với người đàn ông? → Đáp án (B): Cô ấy muốn xem một buổi trình diễn.',
              explanation: 'Đáp án khoanh trong đề là (B) She wants to watch a demonstration. Lưu ý: demonstration (buổi trình diễn/hướng dẫn thực hành), liên kết với ngữ cảnh sự kiện ở câu 33–34.'
            },
            {
              id: 33,
              question: 'What problem does the man mention?',
              options: {
                A: 'A garden show has been canceled.',
                B: 'A radio program was discontinued.',
                C: 'A presenter is not available.',
                D: 'Some equipment is late arriving.'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 32–34 • Vấn đề',
              spokenText: 'What problem does the man mention? A presenter is not available.',
              memoryTip: 'Câu 33 → (C) | Diễn giả / người hướng dẫn không có mặt (presenter not available)',
              translation: 'Câu hỏi: Người đàn ông đề cập đến vấn đề gì? → Đáp án (C): Một người thuyết trình/hướng dẫn không thể tham gia.',
              explanation: 'Đáp án khoanh trong đề là (C) A presenter is not available. Từ khóa: presenter (diễn giả/người thuyết trình), not available (không có mặt/bận).'
            },
            {
              id: 34,
              question: 'What does the man advise the woman to do?',
              options: {
                A: 'Talk to the manager on Saturday',
                B: 'Sign up for a class online',
                C: 'Place an order for some tools',
                D: 'Arrive early for an event'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 32–34 • Lời khuyên',
              spokenText: 'What does the man advise the woman to do? Arrive early for an event.',
              memoryTip: 'Câu 34 → (D) | Đến sớm dự sự kiện (Arrive early for an event)',
              translation: 'Câu hỏi: Người đàn ông khuyên người phụ nữ làm gì? → Đáp án (D): Đến sớm tham dự sự kiện.',
              explanation: 'Đáp án khoanh trong đề là (D) Arrive early for an event. Ghi nhớ cụm advise someone to arrive early (khuyên đến sớm).'
            },
            {
              id: 35,
              question: 'What does the woman need advice about?',
              options: {
                A: 'Which company to hire',
                B: 'Which materials to use',
                C: 'When to begin some repair work',
                D: 'Where to lay down some paths'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 35–37 • Chủ đề',
              spokenText: 'What does the woman need advice about? Which company to hire.',
              memoryTip: 'Câu 35 → (A) | Cần lời khuyên nên thuê công ty nào (Which company to hire)',
              translation: 'Câu hỏi: Người phụ nữ cần lời khuyên về điều gì? → Đáp án (A): Nên thuê công ty nào.',
              explanation: 'Đáp án khoanh trong đề là (A) Which company to hire. Liên kết với câu 36 (công việc sửa chữa là một phần của dự án lớn hơn) và câu 37 (gặp Mr. Lukich).'
            },
            {
              id: 36,
              question: 'According to the woman, why is some repair work complicated?',
              options: {
                A: 'It will take place during the winter.',
                B: 'It is part of a larger job.',
                C: 'It has been postponed.',
                D: 'It requires a special permit.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 35–37 • Lý do',
              spokenText: 'According to the woman, why is some repair work complicated? It is part of a larger job.',
              memoryTip: 'Câu 36 → (B) | Là một phần của công việc lớn hơn (part of a larger job)',
              translation: 'Câu hỏi: Theo người phụ nữ, tại sao công việc sửa chữa lại phức tạp? → Đáp án (B): Nó là một phần của công việc lớn hơn.',
              explanation: 'Đáp án khoanh trong đề là (B) It is part of a larger job. Từ khóa: complicated (phức tạp), part of a larger job (thuộc một công việc quy mô lớn hơn).'
            },
            {
              id: 37,
              question: 'Why does the man tell the woman to talk to Mr. Lukich?',
              options: {
                A: 'He can perform some construction work.',
                B: 'His sales record is excellent.',
                C: "His background is relevant to the woman's needs.",
                D: "He was assigned to the woman's project."
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 35–37 • Gợi ý',
              spokenText: "Why does the man tell the woman to talk to Mr. Lukich? His background is relevant to the woman's needs.",
              memoryTip: 'Câu 37 → (C) | Kinh nghiệm/nền tảng của ông ấy phù hợp với nhu cầu',
              translation: 'Câu hỏi: Tại sao người đàn ông bảo người phụ nữ nói chuyện với ông Lukich? → Đáp án (C): Kinh nghiệm/chuyên môn của ông ấy phù hợp với nhu cầu của cô ấy.',
              explanation: 'Đáp án khoanh trong đề là (C) His background is relevant to the woman\'s needs. Từ khóa: background (nền tảng/kinh nghiệm), relevant to (liên quan/phù hợp với).'
            },
            {
              id: 38,
              question: 'Who is the man?',
              options: {
                A: 'A marketing agent',
                B: 'A musician',
                C: 'An event organizer',
                D: 'A journalist'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 38–40 • Nghề nghiệp',
              spokenText: 'Who is the man? A musician.',
              memoryTip: 'Câu 38 → (B) | Người đàn ông là nhạc sĩ/nhạc công (A musician)',
              translation: 'Câu hỏi: Người đàn ông là ai? → Đáp án (B): Một nhạc sĩ / nhạc công.',
              explanation: 'Đáp án khoanh trong đề là (B) A musician. Phù hợp với câu 39 khi người phụ nữ muốn tổ chức một buổi hòa nhạc (concert).'
            },
            {
              id: 39,
              question: 'What does the woman want to do?',
              options: {
                A: 'Host an international fair',
                B: 'Create a new parking area',
                C: 'Organize a concert',
                D: 'Give an interview'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 38–40 • Mong muốn',
              spokenText: 'What does the woman want to do? Organize a concert.',
              memoryTip: 'Câu 39 → (C) | Tổ chức một buổi hòa nhạc (Organize a concert)',
              translation: 'Câu hỏi: Người phụ nữ muốn làm gì? → Đáp án (C): Tổ chức một buổi hòa nhạc.',
              explanation: 'Đáp án khoanh trong đề là (C) Organize a concert.'
            },
            {
              id: 40,
              question: 'What does the woman suggest the man do?',
              options: {
                A: 'View a map',
                B: 'Schedule a meeting',
                C: 'Provide references',
                D: 'Decorate a space'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 38–40 • Đề nghị',
              spokenText: 'What does the woman suggest the man do? View a map.',
              memoryTip: 'Câu 40 → (A) | Xem bản đồ (View a map)',
              translation: 'Câu hỏi: Người phụ nữ đề nghị người đàn ông làm gì? → Đáp án (A): Xem một tấm bản đồ.',
              explanation: 'Đáp án khoanh trong đề là (A) View a map.'
            },
            {
              id: 41,
              question: 'Where most likely are the speakers?',
              options: {
                A: 'At a cafe',
                B: 'At an art gallery',
                C: 'At a school',
                D: 'At an art supply store'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 41–43 • Địa điểm',
              spokenText: 'Where most likely are the speakers? At an art gallery.',
              memoryTip: 'Câu 41 → (B) | Tại phòng trưng bày nghệ thuật (At an art gallery)',
              translation: 'Câu hỏi: Người nói có khả năng đang ở đâu nhất? → Đáp án (B): Tại một phòng trưng bày nghệ thuật.',
              explanation: 'Đáp án khoanh trong đề là (B) At an art gallery. Liên kết với câu 42 (mua một bức tranh - Buy a painting).'
            },
            {
              id: 42,
              question: 'What does the man say he might do?',
              options: {
                A: 'Buy a painting',
                B: 'Speak to Jose',
                C: 'Invite friends to a show',
                D: 'Go home'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 41–43 • Dự định',
              spokenText: 'What does the man say he might do? Buy a painting.',
              memoryTip: 'Câu 42 → (A) | Có thể sẽ mua một bức tranh (Buy a painting)',
              translation: 'Câu hỏi: Người đàn ông nói anh ấy có thể sẽ làm gì? → Đáp án (A): Mua một bức tranh.',
              explanation: 'Đáp án khoanh trong đề là (A) Buy a painting.'
            },
            {
              id: 43,
              question: 'What plan do the speakers make?',
              options: {
                A: 'To visit some artists',
                B: 'To organize a show',
                C: 'To meet some sponsors',
                D: 'To go out to lunch'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 41–43 • Kế hoạch',
              spokenText: 'What plan do the speakers make? To go out to lunch.',
              memoryTip: 'Câu 43 → (D) | Đi ăn trưa cùng nhau (To go out to lunch)',
              translation: 'Câu hỏi: Hai người nói đã lên kế hoạch gì? → Đáp án (D): Đi ăn trưa bên ngoài.',
              explanation: 'Đáp án khoanh trong đề là (D) To go out to lunch.'
            },
            {
              id: 44,
              question: 'Where do the speakers most likely work?',
              options: {
                A: 'At a hospital',
                B: 'At a law firm',
                C: 'At a university',
                D: 'At a manufacturing company'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 44–46 • Nơi làm việc',
              spokenText: 'Where do the speakers most likely work? At a law firm.',
              memoryTip: 'Câu 44 → (B) | Tại một công ty luật (At a law firm)',
              translation: 'Câu hỏi: Những người nói có khả năng làm việc ở đâu nhất? → Đáp án (B): Tại một công ty luật.',
              explanation: 'Đáp án khoanh trong đề là (B) At a law firm. Ngữ cảnh phỏng vấn/tuyển dụng ứng viên (câu 45–46).'
            },
            {
              id: 45,
              question: 'Why does the man object to Mr. Smith?',
              options: {
                A: 'He does not have an extensive work history.',
                B: 'He was late for the interview.',
                C: 'He did not answer questions clearly.',
                D: 'He did not dress appropriately.'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 44–46 • Lý do phản đối',
              spokenText: 'Why does the man object to Mr. Smith? He did not answer questions clearly.',
              memoryTip: 'Câu 45 → (C) | Không trả lời câu hỏi rõ ràng (did not answer clearly)',
              translation: 'Câu hỏi: Tại sao người đàn ông phản đối ông Smith? → Đáp án (C): Ông ấy đã không trả lời các câu hỏi một cách rõ ràng.',
              explanation: 'Đáp án khoanh trong đề là (C) He did not answer questions clearly. Từ khóa: object to (phản đối), answer questions clearly (trả lời câu hỏi rõ ràng).'
            },
            {
              id: 46,
              question: 'What will the woman do next?',
              options: {
                A: "Double-check Ms. Wong's references",
                B: "Answer Ms. Wong's question",
                C: "Review Ms. Wong's employment history",
                D: 'Bring Ms. Wong in for another interview'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 44–46 • Hành động tiếp theo',
              spokenText: "What will the woman do next? Review Ms. Wong's employment history.",
              memoryTip: 'Câu 46 → (C) | Xem lại quá trình làm việc của cô Wong (employment history)',
              translation: 'Câu hỏi: Người phụ nữ sẽ làm gì tiếp theo? → Đáp án (C): Xem xét lại lịch sử công tác của cô Wong.',
              explanation: 'Đáp án khoanh trong đề là (C) Review Ms. Wong\'s employment history.'
            },
            {
              id: 47,
              question: 'Where most likely is the conversation taking place?',
              options: {
                A: 'In an office building',
                B: 'In a hotel',
                C: 'In an apartment complex',
                D: 'In a hospital'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 47–49 • Địa điểm',
              spokenText: 'Where most likely is the conversation taking place? In a hotel.',
              memoryTip: 'Câu 47 → (B) | Tại một khách sạn (In a hotel)',
              translation: 'Câu hỏi: Cuộc hội thoại có khả năng diễn ra ở đâu nhất? → Đáp án (B): Trong một khách sạn.',
              explanation: 'Đáp án khoanh trong đề là (B) In a hotel. Liên kết với câu 49 (tìm cho người phụ nữ một phòng khác).'
            },
            {
              id: 48,
              question: 'What does the woman imply when she says, "I have a conference call at 8 A.M."?',
              options: {
                A: 'She will not be able to meet the man.',
                B: 'She would like a faster Internet connection.',
                C: 'She would like to check out early.',
                D: 'She cannot work because of some noise.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 47–49 • Ngụ ý',
              spokenText: 'What does the woman imply? She cannot work because of some noise.',
              memoryTip: 'Câu 48 → (D) | Không thể làm việc vì tiếng ồn (because of some noise)',
              translation: 'Câu hỏi: Người phụ nữ ngụ ý gì khi nói "Tôi có cuộc họp trực tuyến lúc 8 giờ sáng"? → Đáp án (D): Cô ấy không thể làm việc được vì có tiếng ồn.',
              explanation: 'Đáp án khoanh trong đề là (D) She cannot work because of some noise (liên quan đến tiếng khoan/sửa chữa ở câu 49D).'
            },
            {
              id: 49,
              question: 'What does the man say he will do?',
              options: {
                A: 'Try to find the woman another room',
                B: 'Give the woman a refund',
                C: "Bring the notice to the woman's room",
                D: 'Ask that the drilling be stopped'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 47–49 • Giải pháp',
              spokenText: 'What does the man say he will do? Try to find the woman another room.',
              memoryTip: 'Câu 49 → (A) | Thử tìm cho cô ấy một phòng khác (another room)',
              translation: 'Câu hỏi: Người đàn ông nói anh ấy sẽ làm gì? → Đáp án (A): Cố gắng tìm cho người phụ nữ một phòng khác.',
              explanation: 'Đáp án khoanh trong đề là (A) Try to find the woman another room.'
            },
            {
              id: 50,
              question: 'What are the speakers mainly discussing?',
              options: {
                A: 'Employee responsibilities',
                B: 'An advertising campaign',
                C: 'Developing a new product',
                D: 'A type of phone'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 50–52 • Chủ đề chính',
              spokenText: 'What are the speakers mainly discussing? Developing a new product.',
              memoryTip: 'Câu 50 → (C) | Phát triển một sản phẩm mới (Developing a new product)',
              translation: 'Câu hỏi: Những người nói chủ yếu thảo luận về điều gì? → Đáp án (C): Việc phát triển một sản phẩm mới.',
              explanation: 'Đáp án khoanh trong đề là (C) Developing a new product.'
            },
            {
              id: 51,
              question: 'What do the women imply about hiring a new consultant?',
              options: {
                A: 'It would be expensive.',
                B: 'It might not solve their problem.',
                C: 'It will be challenging to find someone with the right skills.',
                D: 'It has already happened.'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 50–52 • Ngụ ý',
              spokenText: 'What do the women imply about hiring a new consultant? It would be expensive.',
              memoryTip: 'Câu 51 → (A) | Thuê chuyên gia tư vấn sẽ tốn kém (expensive)',
              translation: 'Câu hỏi: Những người phụ nữ ngụ ý gì về việc thuê một chuyên gia tư vấn mới? → Đáp án (A): Việc đó sẽ rất tốn kém.',
              explanation: 'Đáp án khoanh trong đề là (A) It would be expensive. Liên kết với câu 52 (cắt giảm chi tiêu quảng cáo để tiết kiệm chi phí).'
            },
            {
              id: 52,
              question: 'What does the man suggest they do?',
              options: {
                A: 'Stop production',
                B: 'Hire temporary employees',
                C: 'Review costs',
                D: 'Spend less on advertising'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 50–52 • Đề xuất',
              spokenText: 'What does the man suggest they do? Spend less on advertising.',
              memoryTip: 'Câu 52 → (D) | Chi tiêu ít hơn cho quảng cáo (Spend less on advertising)',
              translation: 'Câu hỏi: Người đàn ông đề xuất họ làm gì? → Đáp án (D): Giảm bớt chi phí cho quảng cáo.',
              explanation: 'Đáp án khoanh trong đề là (D) Spend less on advertising.'
            },
            {
              id: 53,
              question: 'Where most likely are the speakers?',
              options: {
                A: 'In a medical office',
                B: 'At a repair shop',
                C: 'At a department store',
                D: 'In a warehouse'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 53–55 • Địa điểm',
              spokenText: 'Where most likely are the speakers? In a medical office.',
              memoryTip: 'Câu 53 → (A) | Tại một phòng khám y tế (In a medical office)',
              translation: 'Câu hỏi: Những người nói có khả năng đang ở đâu nhất? → Đáp án (A): Trong một văn phòng/phòng khám y tế.',
              explanation: 'Đáp án khoanh trong đề là (A) In a medical office. Liên kết với câu 55 (Help a patient tomorrow).'
            },
            {
              id: 54,
              question: 'Who most likely is Barbara?',
              options: {
                A: 'A technician',
                B: 'A manager',
                C: 'A salesperson',
                D: 'A fitness instructor'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 53–55 • Nhân vật',
              spokenText: 'Who most likely is Barbara? A manager.',
              memoryTip: 'Câu 54 → (B) | Barbara là quản lý (A manager)',
              translation: 'Câu hỏi: Barbara có khả năng nhất là ai? → Đáp án (B): Một người quản lý.',
              explanation: 'Đáp án khoanh trong đề là (B) A manager.'
            },
            {
              id: 55,
              question: 'What does the man ask the woman to do?',
              options: {
                A: 'Order some supplies',
                B: 'Call Barbara',
                C: 'Reserve an exercise room',
                D: 'Help a patient tomorrow'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 53–55 • Yêu cầu',
              spokenText: 'What does the man ask the woman to do? Help a patient tomorrow.',
              memoryTip: 'Câu 55 → (D) | Hỗ trợ một bệnh nhân vào ngày mai (Help a patient)',
              translation: 'Câu hỏi: Người đàn ông nhờ người phụ nữ làm gì? → Đáp án (D): Hỗ trợ một bệnh nhân vào ngày mai.',
              explanation: 'Đáp án khoanh trong đề là (D) Help a patient tomorrow.'
            },
            {
              id: 56,
              question: 'What does the woman imply when she says, "they maintain the parking area and outdoor lighting"?',
              options: {
                A: 'Items were mistakenly added to a bill.',
                B: 'Some costs might be reasonable.',
                C: 'New rates went into effect.',
                D: 'A billing period is longer than one month.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 56–58 • Ngụ ý',
              spokenText: 'What does the woman imply? Some costs might be reasonable.',
              memoryTip: 'Câu 56 → (B) | Một số chi phí có thể là hợp lý (costs might be reasonable)',
              translation: 'Câu hỏi: Người phụ nữ ngụ ý gì khi nói "họ bảo trì khu vực đỗ xe và hệ thống đèn ngoài trời"? → Đáp án (B): Một số khoản chi phí có thể là hợp lý.',
              explanation: 'Đáp án khoanh trong đề là (B) Some costs might be reasonable.'
            },
            {
              id: 57,
              question: 'What does the man think a medical clinic should do?',
              options: {
                A: 'Hire more employees',
                B: 'Use fewer parking spaces',
                C: 'Pay a larger share of a bill',
                D: 'Move to a new building'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 56–58 • Quan điểm',
              spokenText: 'What does the man think a medical clinic should do? Pay a larger share of a bill.',
              memoryTip: 'Câu 57 → (C) | Trả phần lớn hơn trong hóa đơn (larger share of a bill)',
              translation: 'Câu hỏi: Người đàn ông nghĩ phòng khám y tế nên làm gì? → Đáp án (C): Chi trả phần lớn hơn trong một hóa đơn.',
              explanation: 'Đáp án khoanh trong đề là (C) Pay a larger share of a bill.'
            },
            {
              id: 58,
              question: 'What will the woman most likely do at the monthly meeting?',
              options: {
                A: 'Choose a new landscaping company',
                B: 'Discuss a payment arrangement',
                C: 'Suggest enlarging the parking lot',
                D: 'Review a plan for new outdoor lighting'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 56–58 • Hành động',
              spokenText: 'What will the woman most likely do at the monthly meeting? Discuss a payment arrangement.',
              memoryTip: 'Câu 58 → (B) | Thảo luận về thỏa thuận thanh toán (payment arrangement)',
              translation: 'Câu hỏi: Người phụ nữ nhiều khả năng sẽ làm gì tại cuộc họp hàng tháng? → Đáp án (B): Thảo luận về một thỏa thuận thanh toán.',
              explanation: 'Đáp án khoanh trong đề là (B) Discuss a payment arrangement.'
            },
            {
              id: 59,
              question: 'Why are the speakers celebrating?',
              options: {
                A: 'A new restaurant is opening.',
                B: 'Their companies will be working together.',
                C: 'They have received an important loan.',
                D: 'They have received an award.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 59–61 • Lý do',
              spokenText: 'Why are the speakers celebrating? Their companies will be working together.',
              memoryTip: 'Câu 59 → (B) | Công ty của họ sẽ hợp tác cùng nhau (working together)',
              translation: 'Câu hỏi: Tại sao những người nói đang ăn mừng? → Đáp án (B): Các công ty của họ sẽ hợp tác làm việc cùng nhau.',
              explanation: 'Đáp án khoanh trong đề là (B) Their companies will be working together.'
            },
            {
              id: 60,
              question: 'What does the man say he liked about a meeting today?',
              options: {
                A: 'Some unexpected news',
                B: 'Some photos from a presentation',
                C: 'A speech that was given',
                D: 'A change to the agenda'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 59–61 • Chi tiết',
              spokenText: 'What does the man say he liked about a meeting today? A speech that was given.',
              memoryTip: 'Câu 60 → (C) | Bài phát biểu đã được trình bày (A speech that was given)',
              translation: 'Câu hỏi: Người đàn ông nói anh ấy thích điều gì về cuộc họp hôm nay? → Đáp án (C): Một bài phát biểu đã được trình bày.',
              explanation: 'Đáp án khoanh trong đề là (C) A speech that was given.'
            },
            {
              id: 61,
              question: 'What will the women do tomorrow morning?',
              options: {
                A: 'Finalize some paperwork',
                B: 'Meet at the airport',
                C: 'Make sure the office is locked up',
                D: 'Compare some reports'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 59–61 • Kế hoạch',
              spokenText: 'What will the women do tomorrow morning? Finalize some paperwork.',
              memoryTip: 'Câu 61 → (A) | Hoàn tất một số giấy tờ (Finalize some paperwork)',
              translation: 'Câu hỏi: Những người phụ nữ sẽ làm gì vào sáng mai? → Đáp án (A): Hoàn tất một số giấy tờ/thủ tục.',
              explanation: 'Đáp án khoanh trong đề là (A) Finalize some paperwork.'
            },
            {
              id: 62,
              question: 'What industry do the speakers most likely work in?',
              options: {
                A: 'Shipping',
                B: 'Music recording',
                C: 'Catering',
                D: 'Tourism'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 62–64 (Bảng lịch trình)',
              graphicHtml: '<div class="q-graphic-title">Lịch trình sự kiện (62–64)</div><table class="q-graphic-table"><thead><tr><th>Time</th><th>Task</th></tr></thead><tbody><tr><td>5:00</td><td>Arrive</td></tr><tr><td>5:00–6:00</td><td>Set up</td></tr><tr><td>7:00–10:00</td><td>Reception</td></tr><tr><td>10:00–10:30</td><td>Entertainment</td></tr><tr><td>10:30–midnight</td><td>Clean up</td></tr></tbody></table>',
              spokenText: 'What industry do the speakers most likely work in? Catering.',
              memoryTip: 'Câu 62 → (C) | Ngành dịch vụ ăn uống / tiệc sự kiện (Catering)',
              translation: 'Câu hỏi: Những người nói có khả năng làm việc trong ngành nào nhất? → Đáp án (C): Ngành dịch vụ ăn uống / tổ chức tiệc (Catering).',
              explanation: 'Đáp án khoanh trong đề là (C) Catering. Phù hợp với lịch trình Reception (tiệc chiêu đãi) và câu 64 (chuẩn bị thức ăn / xe tải chở hàng đến sớm).'
            },
            {
              id: 63,
              question: 'Look at the graphic. What task in the schedule does the woman express concern about?',
              options: {
                A: 'Arrive',
                B: 'Set up',
                C: 'Entertainment',
                D: 'Clean up'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 62–64 (Bảng lịch trình)',
              graphicHtml: '<div class="q-graphic-title">Lịch trình sự kiện (62–64)</div><table class="q-graphic-table"><thead><tr><th>Time</th><th>Task</th></tr></thead><tbody><tr><td>5:00</td><td>Arrive</td></tr><tr><td>5:00–6:00</td><td>Set up</td></tr><tr><td>7:00–10:00</td><td>Reception</td></tr><tr><td>10:00–10:30</td><td>Entertainment</td></tr><tr><td>10:30–midnight</td><td>Clean up</td></tr></tbody></table>',
              spokenText: 'What task in the schedule does the woman express concern about? Set up.',
              memoryTip: 'Câu 63 → (B) | Lo lắng về khâu chuẩn bị/lắp đặt (Set up: 5:00–6:00)',
              translation: 'Câu hỏi: Nhìn vào bảng lịch trình. Người phụ nữ bày tỏ lo ngại về công việc nào? → Đáp án (B): Khâu chuẩn bị/bố trí (Set up).',
              explanation: 'Đáp án khoanh trong đề là (B) Set up (khung giờ 5:00–6:00 trên bảng).'
            },
            {
              id: 64,
              question: 'What does the woman ask the man to do?',
              options: {
                A: 'Check on a hotel delivery',
                B: 'Help to prepare some food',
                C: 'Help to load some supplies',
                D: 'Arrange for the truck to arrive early'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 62–64 (Bảng lịch trình)',
              graphicHtml: '<div class="q-graphic-title">Lịch trình sự kiện (62–64)</div><table class="q-graphic-table"><thead><tr><th>Time</th><th>Task</th></tr></thead><tbody><tr><td>5:00</td><td>Arrive</td></tr><tr><td>5:00–6:00</td><td>Set up</td></tr><tr><td>7:00–10:00</td><td>Reception</td></tr><tr><td>10:00–10:30</td><td>Entertainment</td></tr><tr><td>10:30–midnight</td><td>Clean up</td></tr></tbody></table>',
              spokenText: 'What does the woman ask the man to do? Arrange for the truck to arrive early.',
              memoryTip: 'Câu 64 → (D) | Thu xếp cho xe tải đến sớm (truck to arrive early)',
              translation: 'Câu hỏi: Người phụ nữ nhờ người đàn ông làm gì? → Đáp án (D): Sắp xếp để xe tải đến sớm hơn.',
              explanation: 'Đáp án khoanh trong đề là (D) Arrange for the truck to arrive early.'
            },
            {
              id: 65,
              question: 'What event will the speakers attend at the park this weekend?',
              options: {
                A: 'A picnic',
                B: 'An athletic event',
                C: 'An environmental fair',
                D: 'A volunteer trash cleanup'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 65–67 (Sơ đồ công viên)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ Park Pavilion (65–67)</div><div class="q-graphic-note">• Lối vào <strong>A</strong>: mặt đường Court Street (bên trái)<br>• Lối vào <strong>B</strong>: mặt đường Hawthorn Street (phía trên)<br>• Lối vào <strong>C</strong>: mặt đường Park Street (bên phải)<br>• Lối vào <strong>D</strong>: mặt đường Bailey Street (phía dưới)</div>',
              spokenText: 'What event will the speakers attend at the park this weekend? An environmental fair.',
              memoryTip: 'Câu 65 → (C) | Hội chợ môi trường (An environmental fair)',
              translation: 'Câu hỏi: Những người nói sẽ tham dự sự kiện nào tại công viên vào cuối tuần này? → Đáp án (C): Một hội chợ về môi trường.',
              explanation: 'Đáp án khoanh trong đề là (C) An environmental fair.'
            },
            {
              id: 66,
              question: 'What does the woman ask the man to do the day of the event?',
              options: {
                A: 'Hand out prizes',
                B: 'Direct people where to go',
                C: 'Decorate the park pavilion',
                D: 'Hang up signs'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 65–67 (Sơ đồ công viên)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ Park Pavilion (65–67)</div><div class="q-graphic-note">• Lối vào <strong>A</strong>: mặt đường Court Street (bên trái)<br>• Lối vào <strong>B</strong>: mặt đường Hawthorn Street (phía trên)<br>• Lối vào <strong>C</strong>: mặt đường Park Street (bên phải)<br>• Lối vào <strong>D</strong>: mặt đường Bailey Street (phía dưới)</div>',
              spokenText: 'What does the woman ask the man to do the day of the event? Direct people where to go.',
              memoryTip: 'Câu 66 → (B) | Chỉ dẫn mọi người đi đúng hướng (Direct people where to go)',
              translation: 'Câu hỏi: Người phụ nữ nhờ người đàn ông làm gì vào ngày diễn ra sự kiện? → Đáp án (B): Hướng dẫn mọi người đường đi.',
              explanation: 'Đáp án khoanh trong đề là (B) Direct people where to go.'
            },
            {
              id: 67,
              question: 'Look at the graphic. Which entrance will participants use for the event?',
              options: {
                A: 'Entrance A',
                B: 'Entrance B',
                C: 'Entrance C',
                D: 'Entrance D'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 65–67 (Sơ đồ công viên)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ Park Pavilion (65–67)</div><div class="q-graphic-note">• Lối vào <strong>A</strong>: mặt đường Court Street (bên trái)<br>• Lối vào <strong>B</strong>: mặt đường Hawthorn Street (phía trên)<br>• Lối vào <strong>C</strong>: mặt đường Park Street (bên phải)<br>• Lối vào <strong>D</strong>: mặt đường Bailey Street (phía dưới)</div>',
              spokenText: 'Which entrance will participants use for the event? Entrance A.',
              memoryTip: 'Câu 67 → (A) | Lối vào A - phía đường Court Street (Entrance A)',
              translation: 'Câu hỏi: Nhìn vào sơ đồ. Người tham gia sẽ sử dụng lối vào nào cho sự kiện? → Đáp án (A): Lối vào A (phía đường Court Street).',
              explanation: 'Đáp án khoanh trong đề là (A) Entrance A (nằm trên đường Court Street).'
            },
            {
              id: 68,
              question: 'What did the man do yesterday?',
              options: {
                A: 'Communicated with the woman about the schedule',
                B: 'Contacted an electrician',
                C: "Changed an aspect of the house's design",
                D: 'Ordered some supplies'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 68–70 (Bảng tiến độ)',
              graphicHtml: '<div class="q-graphic-title">Các giai đoạn thi công (68–70)</div><table class="q-graphic-table"><tbody><tr><td><strong>Stage 1</strong></td><td>Framing</td></tr><tr><td><strong>Stage 2</strong></td><td>Plumbing</td></tr><tr><td><strong>Stage 3</strong></td><td>Insulation</td></tr><tr><td><strong>Stage 4</strong></td><td>Drywall Installation</td></tr><tr><td><strong>Stage 5</strong></td><td>Finish Interior</td></tr></tbody></table>',
              spokenText: 'What did the man do yesterday? Communicated with the woman about the schedule.',
              memoryTip: 'Câu 68 → (A) | Trao đổi với người phụ nữ về lịch trình (about the schedule)',
              translation: 'Câu hỏi: Người đàn ông đã làm gì hôm qua? → Đáp án (A): Trao đổi với người phụ nữ về lịch trình.',
              explanation: 'Đáp án khoanh trong đề là (A) Communicated with the woman about the schedule.'
            },
            {
              id: 69,
              question: 'Look at the graphic. What stage has recently been completed?',
              options: {
                A: 'Framing',
                B: 'Plumbing',
                C: 'Insulation',
                D: 'Drywall installation'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 68–70 (Bảng tiến độ)',
              graphicHtml: '<div class="q-graphic-title">Các giai đoạn thi công (68–70)</div><table class="q-graphic-table"><tbody><tr><td><strong>Stage 1</strong></td><td>Framing</td></tr><tr><td><strong>Stage 2</strong></td><td>Plumbing</td></tr><tr><td><strong>Stage 3</strong></td><td>Insulation</td></tr><tr><td><strong>Stage 4</strong></td><td>Drywall Installation</td></tr><tr><td><strong>Stage 5</strong></td><td>Finish Interior</td></tr></tbody></table>',
              spokenText: 'What stage has recently been completed? Insulation.',
              memoryTip: 'Câu 69 → (C) | Giai đoạn 3: Cách nhiệt vừa hoàn thành (Insulation)',
              translation: 'Câu hỏi: Nhìn vào bảng. Giai đoạn nào vừa mới được hoàn thành gần đây? → Đáp án (C): Cách nhiệt (Insulation - Stage 3).',
              explanation: 'Đáp án khoanh trong đề là (C) Insulation (Stage 3 trong bảng các giai đoạn).'
            },
            {
              id: 70,
              question: 'What does the man suggest the woman do?',
              options: {
                A: 'Cancel an order',
                B: 'Make some design decisions',
                C: 'Pay a bill in advance',
                D: 'Change suppliers'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 68–70 (Bảng tiến độ)',
              graphicHtml: '<div class="q-graphic-title">Các giai đoạn thi công (68–70)</div><table class="q-graphic-table"><tbody><tr><td><strong>Stage 1</strong></td><td>Framing</td></tr><tr><td><strong>Stage 2</strong></td><td>Plumbing</td></tr><tr><td><strong>Stage 3</strong></td><td>Insulation</td></tr><tr><td><strong>Stage 4</strong></td><td>Drywall Installation</td></tr><tr><td><strong>Stage 5</strong></td><td>Finish Interior</td></tr></tbody></table>',
              spokenText: 'What does the man suggest the woman do? Make some design decisions.',
              memoryTip: 'Câu 70 → (B) | Đưa ra một số quyết định thiết kế (design decisions)',
              translation: 'Câu hỏi: Người đàn ông gợi ý người phụ nữ làm gì? → Đáp án (B): Đưa ra một số quyết định về thiết kế.',
              explanation: 'Đáp án khoanh trong đề là (B) Make some design decisions (chuẩn bị cho các giai đoạn hoàn thiện tiếp theo).'
            }
          ]
        },
        {
          id: 'part3-practice-2',
          title: 'Practice 2',
          rangeLabel: '32–70',
          isAvailable: true,
          questions: [
            {
              id: 32,
              question: 'Why is the woman calling?',
              options: {
                A: 'To request a ticket change',
                B: 'To make a dinner reservation',
                C: 'To order merchandise',
                D: 'To plan a vacation'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 32–34 • Mục đích',
              spokenText: 'Why is the woman calling? To request a ticket change.',
              memoryTip: 'Câu 32 → (A) | Gọi để yêu cầu đổi vé (request a ticket change)',
              translation: 'Câu hỏi: Tại sao người phụ nữ gọi điện? → Đáp án (A): Để yêu cầu đổi vé.',
              explanation: 'Đáp án khoanh trong đề là (A) To request a ticket change.'
            },
            {
              id: 33,
              question: 'Why does the man apologize?',
              options: {
                A: 'An event was canceled.',
                B: 'A line is very long.',
                C: 'A payment option is unavailable.',
                D: 'A computer program is not working.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 32–34 • Lý do xin lỗi',
              spokenText: 'Why does the man apologize? A computer program is not working.',
              memoryTip: 'Câu 33 → (D) | Chương trình máy tính gặp sự cố (computer program not working)',
              translation: 'Câu hỏi: Tại sao người đàn ông xin lỗi? → Đáp án (D): Một chương trình máy tính đang không hoạt động.',
              explanation: 'Đáp án khoanh trong đề là (D) A computer program is not working.'
            },
            {
              id: 34,
              question: 'What does the man remind the woman about?',
              options: {
                A: 'A meal voucher',
                B: 'Some free souvenirs',
                C: 'An increase in price',
                D: 'A refund policy'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 32–34 • Nhắc nhở',
              spokenText: 'What does the man remind the woman about? An increase in price.',
              memoryTip: 'Câu 34 → (C) | Nhắc về việc tăng giá vé (An increase in price)',
              translation: 'Câu hỏi: Người đàn ông nhắc nhở người phụ nữ về điều gì? → Đáp án (C): Một đợt tăng giá.',
              explanation: 'Đáp án khoanh trong đề là (C) An increase in price.'
            },
            {
              id: 35,
              question: 'What event will the speakers be attending later today?',
              options: {
                A: 'A job fair',
                B: 'A film screening',
                C: 'A lunch',
                D: 'A conference'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 35–37 • Sự kiện',
              spokenText: 'What event will the speakers be attending later today? A lunch.',
              memoryTip: 'Câu 35 → (C) | Tham dự một bữa trưa (A lunch)',
              translation: 'Câu hỏi: Những người nói sẽ tham dự sự kiện gì vào cuối ngày hôm nay? → Đáp án (C): Một bữa ăn trưa.',
              explanation: 'Đáp án khoanh trong đề là (C) A lunch.'
            },
            {
              id: 36,
              question: 'Why does the man say, "she has a van"?',
              options: {
                A: 'To suggest inquiring about a ride',
                B: "To express surprise at a coworker's choice of vehicle",
                C: 'To explain why a coworker was late',
                D: 'To clarify that a coworker helped him move'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 35–37 • Ngụ ý',
              spokenText: 'Why does the man say she has a van? To suggest inquiring about a ride.',
              memoryTip: 'Câu 36 → (A) | Gợi ý hỏi đi nhờ xe (inquiring about a ride)',
              translation: 'Câu hỏi: Tại sao người đàn ông nói "cô ấy có xe van"? → Đáp án (A): Để gợi ý hỏi xin đi nhờ xe.',
              explanation: 'Đáp án khoanh trong đề là (A) To suggest inquiring about a ride.'
            },
            {
              id: 37,
              question: 'What will the woman most likely do next?',
              options: {
                A: 'Reschedule an event',
                B: 'Talk to another coworker',
                C: 'Request time off',
                D: 'Make a phone call'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 35–37 • Hành động tiếp theo',
              spokenText: 'What will the woman most likely do next? Talk to another coworker.',
              memoryTip: 'Câu 37 → (B) | Nói chuyện với một đồng nghiệp khác (Talk to another coworker)',
              translation: 'Câu hỏi: Người phụ nữ nhiều khả năng sẽ làm gì tiếp theo? → Đáp án (B): Nói chuyện với một đồng nghiệp khác.',
              explanation: 'Đáp án khoanh trong đề là (B) Talk to another coworker.'
            },
            {
              id: 38,
              question: 'Where do the speakers work?',
              options: {
                A: 'At a grocery store',
                B: 'At a shipping facility',
                C: 'At a restaurant',
                D: "At a doctor's office"
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 38–40 • Nơi làm việc',
              spokenText: 'Where do the speakers work? At a grocery store.',
              memoryTip: 'Câu 38 → (A) | Làm việc tại cửa hàng tạp hóa/siêu thị (At a grocery store)',
              translation: 'Câu hỏi: Những người nói làm việc ở đâu? → Đáp án (A): Tại một cửa hàng tạp hóa/thực phẩm.',
              explanation: 'Đáp án khoanh trong đề là (A) At a grocery store.'
            },
            {
              id: 39,
              question: 'What does the woman say she is concerned about?',
              options: {
                A: 'Fuel prices',
                B: 'Her work hours',
                C: 'A staff shortage',
                D: 'An inventory process'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 38–40 • Mối quan tâm',
              spokenText: 'What does the woman say she is concerned about? Her work hours.',
              memoryTip: 'Câu 39 → (B) | Lo ngại về giờ làm việc của mình (Her work hours)',
              translation: 'Câu hỏi: Người phụ nữ nói cô ấy lo ngại về điều gì? → Đáp án (B): Giờ làm việc của cô ấy.',
              explanation: 'Đáp án khoanh trong đề là (B) Her work hours.'
            },
            {
              id: 40,
              question: 'What does the man suggest that the woman do?',
              options: {
                A: 'Complete a training program',
                B: 'Order extra equipment',
                C: 'Hire a consultant',
                D: 'Take time to make a decision'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 38–40 • Đề nghị',
              spokenText: 'What does the man suggest that the woman do? Take time to make a decision.',
              memoryTip: 'Câu 40 → (D) | Dành thời gian suy nghĩ trước khi quyết định',
              translation: 'Câu hỏi: Người đàn ông gợi ý người phụ nữ làm gì? → Đáp án (D): Cứ dành thời gian để đưa ra quyết định.',
              explanation: 'Đáp án khoanh trong đề là (D) Take time to make a decision.'
            },
            {
              id: 41,
              question: 'Why is the woman calling?',
              options: {
                A: 'Her taxi never arrived.',
                B: 'Her luggage is missing.',
                C: 'Her train was canceled.',
                D: 'Her ticket is lost.'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 41–43 • Mục đích',
              spokenText: 'Why is the woman calling? Her train was canceled.',
              memoryTip: 'Câu 41 → (C) | Chuyến tàu của cô ấy bị hủy (train was canceled)',
              translation: 'Câu hỏi: Tại sao người phụ nữ gọi điện? → Đáp án (C): Chuyến tàu của cô ấy đã bị hủy.',
              explanation: 'Đáp án khoanh trong đề là (C) Her train was canceled.'
            },
            {
              id: 42,
              question: 'What event is the woman planning to attend?',
              options: {
                A: 'An awards ceremony',
                B: 'A trade show',
                C: 'An art exhibit opening',
                D: 'A building inspection'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 41–43 • Sự kiện',
              spokenText: 'What event is the woman planning to attend? A trade show.',
              memoryTip: 'Câu 42 → (B) | Tham dự hội chợ thương mại (A trade show)',
              translation: 'Câu hỏi: Người phụ nữ dự định tham dự sự kiện gì? → Đáp án (B): Một hội chợ triển lãm thương mại.',
              explanation: 'Đáp án khoanh trong đề là (B) A trade show.'
            },
            {
              id: 43,
              question: 'What does the man give the woman as an apology?',
              options: {
                A: 'A partial discount',
                B: 'Vouchers for future travel',
                C: 'A full refund',
                D: 'A better seat'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 41–43 • Bồi thường/Xin lỗi',
              spokenText: 'What does the man give the woman as an apology? A better seat.',
              memoryTip: 'Câu 43 → (D) | Đổi cho một chỗ ngồi tốt hơn (A better seat)',
              translation: 'Câu hỏi: Người đàn ông tặng/cấp cho người phụ nữ gì để xin lỗi? → Đáp án (D): Một chỗ ngồi tốt hơn.',
              explanation: 'Đáp án khoanh trong đề là (D) A better seat.'
            },
            {
              id: 44,
              question: 'Where does the woman work?',
              options: {
                A: 'At a distribution center',
                B: 'At a conference center',
                C: 'At a car dealership',
                D: 'At a real estate agency'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 44–46 • Nơi làm việc',
              spokenText: 'Where does the woman work? At a car dealership.',
              memoryTip: 'Câu 44 → (C) | Tại đại lý bán ô tô (At a car dealership)',
              translation: 'Câu hỏi: Người phụ nữ làm việc ở đâu? → Đáp án (C): Tại một đại lý ô tô.',
              explanation: 'Đáp án khoanh trong đề là (C) At a car dealership.'
            },
            {
              id: 45,
              question: 'What problem with some e-mails does the man mention?',
              options: {
                A: 'Confusion about the intended recipients',
                B: 'A delay in message delivery',
                C: 'An incorrectly typed word',
                D: 'Lack of information'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 44–46 • Vấn đề',
              spokenText: 'What problem with some e-mails does the man mention? Lack of information.',
              memoryTip: 'Câu 45 → (D) | Email thiếu thông tin (Lack of information)',
              translation: 'Câu hỏi: Người đàn ông đề cập đến vấn đề gì với một số email? → Đáp án (D): Thiếu thông tin.',
              explanation: 'Đáp án khoanh trong đề là (D) Lack of information.'
            },
            {
              id: 46,
              question: 'What will the woman most likely do next?',
              options: {
                A: 'Arrange a meeting',
                B: 'Make a phone call',
                C: 'Speak to her employees',
                D: 'Review an invoice'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 44–46 • Hành động tiếp theo',
              spokenText: 'What will the woman most likely do next? Make a phone call.',
              memoryTip: 'Câu 46 → (B) | Gọi một cuộc điện thoại (Make a phone call)',
              translation: 'Câu hỏi: Người phụ nữ nhiều khả năng sẽ làm gì tiếp theo? → Đáp án (B): Gọi điện thoại.',
              explanation: 'Đáp án khoanh trong đề là (B) Make a phone call.'
            },
            {
              id: 47,
              question: 'What is the conversation mainly about?',
              options: {
                A: 'A policy change',
                B: 'A product launch',
                C: 'Some customer feedback',
                D: 'A scheduled maintenance visit'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 47–49 • Chủ đề chính',
              spokenText: 'What is the conversation mainly about? A product launch.',
              memoryTip: 'Câu 47 → (B) | Lễ ra mắt sản phẩm (A product launch)',
              translation: 'Câu hỏi: Cuộc hội thoại chủ yếu nói về điều gì? → Đáp án (B): Việc ra mắt một sản phẩm.',
              explanation: 'Đáp án khoanh trong đề là (B) A product launch.'
            },
            {
              id: 48,
              question: 'What does the woman say people at the company are currently working on?',
              options: {
                A: 'Exploring publicity options',
                B: 'Finding a new vendor',
                C: 'Assembling a sales team',
                D: 'Negotiating a monthly fee'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 47–49 • Tiến độ công việc',
              spokenText: 'What are people at the company working on? Exploring publicity options.',
              memoryTip: 'Câu 48 → (A) | Tìm hiểu các phương án quảng bá (Exploring publicity options)',
              translation: 'Câu hỏi: Người phụ nữ nói mọi người ở công ty hiện đang làm gì? → Đáp án (A): Tìm hiểu các phương án quảng bá/truyền thông.',
              explanation: 'Đáp án khoanh trong đề là (A) Exploring publicity options.'
            },
            {
              id: 49,
              question: 'Why is the man concerned?',
              options: {
                A: 'Customers have complained.',
                B: 'Price estimates are high.',
                C: 'Some changes require approval.',
                D: 'A plan may be delayed.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 47–49 • Lo ngại',
              spokenText: 'Why is the man concerned? A plan may be delayed.',
              memoryTip: 'Câu 49 → (D) | Kế hoạch có thể bị trì hoãn (plan may be delayed)',
              translation: 'Câu hỏi: Tại sao người đàn ông lo lắng? → Đáp án (D): Một kế hoạch có thể bị trì hoãn.',
              explanation: 'Đáp án khoanh trong đề là (D) A plan may be delayed.'
            },
            {
              id: 50,
              question: 'What are the speakers preparing for?',
              options: {
                A: 'An interview',
                B: 'A food delivery',
                C: 'A special event',
                D: 'An inspection'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 50–52 • Bối cảnh',
              spokenText: 'What are the speakers preparing for? A special event.',
              memoryTip: 'Câu 50 → (C) | Chuẩn bị cho một sự kiện đặc biệt (A special event)',
              translation: 'Câu hỏi: Những người nói đang chuẩn bị cho việc gì? → Đáp án (C): Một sự kiện đặc biệt.',
              explanation: 'Đáp án khoanh trong đề là (C) A special event.'
            },
            {
              id: 51,
              question: 'What does the woman say will be delivered in an hour?',
              options: {
                A: 'Some flower arrangements',
                B: 'Some gifts for attendees',
                C: 'Some audio equipment',
                D: 'Some tables and chairs'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 50–52 • Chi tiết',
              spokenText: 'What does the woman say will be delivered in an hour? Some tables and chairs.',
              memoryTip: 'Câu 51 → (D) | Bàn và ghế sẽ được giao trong 1 giờ nữa (tables and chairs)',
              translation: 'Câu hỏi: Người phụ nữ nói thứ gì sẽ được giao trong một giờ tới? → Đáp án (D): Một số bàn và ghế.',
              explanation: 'Đáp án khoanh trong đề là (D) Some tables and chairs.'
            },
            {
              id: 52,
              question: 'What will the speakers most likely do next?',
              options: {
                A: 'Review a guest list',
                B: 'Meet with a photographer',
                C: 'Take a break',
                D: 'Taste some food'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 50–52 • Hành động tiếp theo',
              spokenText: 'What will the speakers most likely do next? Review a guest list.',
              memoryTip: 'Câu 52 → (A) | Xem lại danh sách khách mời (Review a guest list)',
              translation: 'Câu hỏi: Những người nói nhiều khả năng sẽ làm gì tiếp theo? → Đáp án (A): Xem lại danh sách khách mời.',
              explanation: 'Đáp án khoanh trong đề là (A) Review a guest list.'
            },
            {
              id: 53,
              question: 'What event are the speakers discussing?',
              options: {
                A: 'A bank opening',
                B: 'A contest',
                C: 'A business conference',
                D: 'A company anniversary'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 53–55 • Sự kiện',
              spokenText: 'What event are the speakers discussing? A business conference.',
              memoryTip: 'Câu 53 → (C) | Hội nghị kinh doanh (A business conference)',
              translation: 'Câu hỏi: Những người nói đang thảo luận về sự kiện nào? → Đáp án (C): Một hội nghị kinh doanh.',
              explanation: 'Đáp án khoanh trong đề là (C) A business conference.'
            },
            {
              id: 54,
              question: 'What does the man mean when he says, "there\'s a lot of damage"?',
              options: {
                A: 'He finally understands a problem.',
                B: 'The woman should expect a bill in the mail.',
                C: "The woman's assumption is incorrect.",
                D: 'A schedule needs to be adjusted.'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 53–55 • Ngụ ý',
              spokenText: "What does the man mean? The woman's assumption is incorrect.",
              memoryTip: 'Câu 54 → (C) | Giả định của người phụ nữ không đúng (assumption is incorrect)',
              translation: 'Câu hỏi: Người đàn ông có ý gì khi nói "có rất nhiều hư hại"? → Đáp án (C): Giả định của người phụ nữ là không chính xác.',
              explanation: 'Đáp án khoanh trong đề là (C) The woman\'s assumption is incorrect.'
            },
            {
              id: 55,
              question: 'What does the woman recommend?',
              options: {
                A: 'Using an outdoor area',
                B: 'Arranging technical support',
                C: 'Confirming a catering menu',
                D: 'Interviewing some job applicants'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 53–55 • Gợi ý',
              spokenText: 'What does the woman recommend? Using an outdoor area.',
              memoryTip: 'Câu 55 → (A) | Sử dụng khu vực ngoài trời (Using an outdoor area)',
              translation: 'Câu hỏi: Người phụ nữ đề xuất điều gì? → Đáp án (A): Sử dụng một khu vực ngoài trời.',
              explanation: 'Đáp án khoanh trong đề là (A) Using an outdoor area.'
            },
            {
              id: 56,
              question: 'What industry do the speakers most likely work in?',
              options: {
                A: 'Medicine',
                B: 'Music',
                C: 'Publishing',
                D: 'Finance'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 56–58 • Ngành nghề',
              spokenText: 'What industry do the speakers most likely work in? Medicine.',
              memoryTip: 'Câu 56 → (A) | Ngành y tế / dược (Medicine)',
              translation: 'Câu hỏi: Những người nói nhiều khả năng làm việc trong ngành nào nhất? → Đáp án (A): Ngành y học/y tế.',
              explanation: 'Đáp án khoanh trong đề là (A) Medicine.'
            },
            {
              id: 57,
              question: 'According to the man, why has a software program become popular?',
              options: {
                A: 'It is less expensive than similar products.',
                B: 'It makes information more accessible.',
                C: 'It reduces environmental impact.',
                D: 'It comes with customer support.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 56–58 • Lý do',
              spokenText: 'Why has a software program become popular? It makes information more accessible.',
              memoryTip: 'Câu 57 → (B) | Giúp thông tin dễ tiếp cận hơn (information more accessible)',
              translation: 'Câu hỏi: Theo người đàn ông, tại sao một chương trình phần mềm trở nên phổ biến? → Đáp án (B): Nó giúp thông tin dễ tiếp cận hơn.',
              explanation: 'Đáp án khoanh trong đề là (B) It makes information more accessible.'
            },
            {
              id: 58,
              question: 'What might Marion still need to do?',
              options: {
                A: 'Contact some service providers',
                B: 'Sign a release form',
                C: 'Check some financial information',
                D: 'Repair some equipment'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 56–58 • Việc cần làm',
              spokenText: 'What might Marion still need to do? Contact some service providers.',
              memoryTip: 'Câu 58 → (A) | Liên hệ một số nhà cung cấp dịch vụ (service providers)',
              translation: 'Câu hỏi: Marion có thể vẫn cần làm gì? → Đáp án (A): Liên hệ với một số nhà cung cấp dịch vụ.',
              explanation: 'Đáp án khoanh trong đề là (A) Contact some service providers.'
            },
            {
              id: 59,
              question: 'What are the speakers discussing?',
              options: {
                A: 'Proposing a business merger',
                B: "Relocating a company's headquarters",
                C: 'Developing additional products',
                D: 'Hiring more employees'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 59–61 • Chủ đề',
              spokenText: 'What are the speakers discussing? Developing additional products.',
              memoryTip: 'Câu 59 → (C) | Phát triển thêm các sản phẩm mới (Developing additional products)',
              translation: 'Câu hỏi: Những người nói đang thảo luận về điều gì? → Đáp án (C): Phát triển thêm các sản phẩm mới.',
              explanation: 'Đáp án khoanh trong đề là (C) Developing additional products.'
            },
            {
              id: 60,
              question: 'What challenge does Stan mention?',
              options: {
                A: 'A profit margin will decrease.',
                B: 'Additional equipment will be needed.',
                C: 'There are not enough job applicants.',
                D: 'There are delays in production.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 59–61 • Thách thức',
              spokenText: 'What challenge does Stan mention? Additional equipment will be needed.',
              memoryTip: 'Câu 60 → (B) | Sẽ cần thêm thiết bị (Additional equipment will be needed)',
              translation: 'Câu hỏi: Stan đề cập đến thách thức gì? → Đáp án (B): Sẽ cần thêm trang thiết bị.',
              explanation: 'Đáp án khoanh trong đề là (B) Additional equipment will be needed.'
            },
            {
              id: 61,
              question: 'What does Pedro say he will do?',
              options: {
                A: 'Contact a facility manager',
                B: 'Adjust a budget',
                C: 'Change a work schedule',
                D: 'Research a product'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 59–61 • Hành động',
              spokenText: 'What does Pedro say he will do? Contact a facility manager.',
              memoryTip: 'Câu 61 → (A) | Liên hệ người quản lý cơ sở vật chất (facility manager)',
              translation: 'Câu hỏi: Pedro nói anh ấy sẽ làm gì? → Đáp án (A): Liên hệ với quản lý cơ sở vật chất.',
              explanation: 'Đáp án khoanh trong đề là (A) Contact a facility manager.'
            },
            {
              id: 62,
              question: "According to the man, why is today's Sea-Ride Special tour popular?",
              options: {
                A: 'It offers a chance to see migrating birds.',
                B: 'Water conditions are likely to be favorable.',
                C: 'A guest chef is preparing lunch.',
                D: 'Someone special will be guiding the tour.'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 62–64 (Bảng lịch Tour)',
              graphicHtml: '<div class="q-graphic-title">Lịch trình Tour (62–64)</div><table class="q-graphic-table"><thead><tr><th>Time</th><th>Tour</th></tr></thead><tbody><tr><td>9 A.M.</td><td>Fishing Expedition</td></tr><tr><td>10 A.M.</td><td>Whale Watching</td></tr><tr><td>11 A.M.</td><td>Sea-Ride Special</td></tr><tr><td>12 P.M.</td><td>Island Exploration</td></tr></tbody></table>',
              spokenText: "Why is today's Sea-Ride Special tour popular? It offers a chance to see migrating birds.",
              memoryTip: 'Câu 62 → (A) | Có cơ hội ngắm chim di cư (see migrating birds)',
              translation: 'Câu hỏi: Theo người đàn ông, tại sao tour Sea-Ride Special hôm nay lại được ưa chuộng? → Đáp án (A): Nó mang lại cơ hội ngắm các loài chim di cư.',
              explanation: 'Đáp án khoanh trong đề là (A) It offers a chance to see migrating birds.'
            },
            {
              id: 63,
              question: 'Look at the graphic. What time will the woman depart on a tour?',
              options: {
                A: 'At 9 A.M.',
                B: 'At 10 A.M.',
                C: 'At 11 A.M.',
                D: 'At 12 P.M.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 62–64 (Bảng lịch Tour)',
              graphicHtml: '<div class="q-graphic-title">Lịch trình Tour (62–64)</div><table class="q-graphic-table"><thead><tr><th>Time</th><th>Tour</th></tr></thead><tbody><tr><td>9 A.M.</td><td>Fishing Expedition</td></tr><tr><td>10 A.M.</td><td>Whale Watching</td></tr><tr><td>11 A.M.</td><td>Sea-Ride Special</td></tr><tr><td>12 P.M.</td><td>Island Exploration</td></tr></tbody></table>',
              spokenText: 'What time will the woman depart on a tour? At 12 P.M.',
              memoryTip: 'Câu 63 → (D) | Khởi hành lúc 12 P.M. (Island Exploration)',
              translation: 'Câu hỏi: Nhìn vào bảng. Người phụ nữ sẽ khởi hành chuyến tham quan lúc mấy giờ? → Đáp án (D): Lúc 12 giờ trưa (tour Island Exploration).',
              explanation: 'Đáp án khoanh trong đề là (D) At 12 P.M.'
            },
            {
              id: 64,
              question: 'What will the woman most likely do next?',
              options: {
                A: 'Return to her hotel',
                B: 'Visit a cafe',
                C: 'Call a friend',
                D: 'Store her bags in a locker'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 62–64 (Bảng lịch Tour)',
              graphicHtml: '<div class="q-graphic-title">Lịch trình Tour (62–64)</div><table class="q-graphic-table"><thead><tr><th>Time</th><th>Tour</th></tr></thead><tbody><tr><td>9 A.M.</td><td>Fishing Expedition</td></tr><tr><td>10 A.M.</td><td>Whale Watching</td></tr><tr><td>11 A.M.</td><td>Sea-Ride Special</td></tr><tr><td>12 P.M.</td><td>Island Exploration</td></tr></tbody></table>',
              spokenText: 'What will the woman most likely do next? Visit a cafe.',
              memoryTip: 'Câu 64 → (B) | Ghé quán cà phê (Visit a cafe)',
              translation: 'Câu hỏi: Người phụ nữ nhiều khả năng sẽ làm gì tiếp theo? → Đáp án (B): Ghé thăm một quán cà phê.',
              explanation: 'Đáp án khoanh trong đề là (B) Visit a cafe.'
            },
            {
              id: 65,
              question: 'Why does the woman apologize?',
              options: {
                A: 'A conference session is full.',
                B: 'An elevator is not working.',
                C: 'A workshop has changed locations.',
                D: 'Parking is not free.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 65–67 (Bản đồ khu vực)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ đường Seventh Avenue (65–67)</div><div class="q-graphic-note">• <strong>Area 1</strong>: Cạnh Event Center (phía trên bên trái đường Maple Street)<br>• <strong>Area 2</strong>: Góc trên đường Seventh Avenue, giữa Maple Street và Vine Street<br>• <strong>Area 3</strong>: Phía trên đường Seventh Avenue, bên phải đường Vine Street<br>• <strong>Area 4</strong>: Phía dưới đường Seventh Avenue, đối diện Area 2</div>',
              spokenText: 'Why does the woman apologize? Parking is not free.',
              memoryTip: 'Câu 65 → (D) | Bãi đỗ xe không miễn phí (Parking is not free)',
              translation: 'Câu hỏi: Tại sao người phụ nữ xin lỗi? → Đáp án (D): Việc đỗ xe không được miễn phí.',
              explanation: 'Đáp án khoanh trong đề là (D) Parking is not free.'
            },
            {
              id: 66,
              question: 'Look at the graphic. Which location does the woman recommend?',
              options: {
                A: 'Area 1',
                B: 'Area 2',
                C: 'Area 3',
                D: 'Area 4'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 65–67 (Bản đồ khu vực)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ đường Seventh Avenue (65–67)</div><div class="q-graphic-note">• <strong>Area 1</strong>: Cạnh Event Center (phía trên bên trái đường Maple Street)<br>• <strong>Area 2</strong>: Góc trên đường Seventh Avenue, giữa Maple Street và Vine Street<br>• <strong>Area 3</strong>: Phía trên đường Seventh Avenue, bên phải đường Vine Street<br>• <strong>Area 4</strong>: Phía dưới đường Seventh Avenue, đối diện Area 2</div>',
              spokenText: 'Which location does the woman recommend? Area 3.',
              memoryTip: 'Câu 66 → (C) | Gợi ý khu vực 3 - bên phải Vine Street (Area 3)',
              translation: 'Câu hỏi: Nhìn vào sơ đồ. Người phụ nữ gợi ý địa điểm nào? → Đáp án (C): Khu vực 3 (Area 3).',
              explanation: 'Đáp án khoanh trong đề là (C) Area 3 (nằm bên phải đường Vine Street dọc đại lộ Seventh).'
            },
            {
              id: 67,
              question: 'Why is the man in a hurry?',
              options: {
                A: 'A workshop is starting soon.',
                B: 'A parking pass is about to expire.',
                C: 'A shuttle is running late.',
                D: 'A friend is waiting outside.'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 65–67 (Bản đồ khu vực)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ đường Seventh Avenue (65–67)</div><div class="q-graphic-note">• <strong>Area 1</strong>: Cạnh Event Center (phía trên bên trái đường Maple Street)<br>• <strong>Area 2</strong>: Góc trên đường Seventh Avenue, giữa Maple Street và Vine Street<br>• <strong>Area 3</strong>: Phía trên đường Seventh Avenue, bên phải đường Vine Street<br>• <strong>Area 4</strong>: Phía dưới đường Seventh Avenue, đối diện Area 2</div>',
              spokenText: 'Why is the man in a hurry? A workshop is starting soon.',
              memoryTip: 'Câu 67 → (A) | Hội thảo sắp bắt đầu (workshop is starting soon)',
              translation: 'Câu hỏi: Tại sao người đàn ông lại vội? → Đáp án (A): Một buổi hội thảo sắp bắt đầu.',
              explanation: 'Đáp án khoanh trong đề là (A) A workshop is starting soon.'
            },
            {
              id: 68,
              question: 'Why does the woman call?',
              options: {
                A: 'She wants to request a refund.',
                B: 'She is unable to place an order online.',
                C: 'She wants to extend a deadline.',
                D: 'She is unhappy with a product purchased recently.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 68–70 (Bảng giá sản phẩm)',
              graphicHtml: '<div class="q-graphic-title">Danh mục sản phẩm (68–70)</div><table class="q-graphic-table"><tbody><tr><td><strong>1. Xena 300</strong></td><td>$169.99</td><td><strong>2. Rhenium 60</strong></td><td>$149.99</td></tr><tr><td><strong>3. Ares 250</strong></td><td>$129.99</td><td><strong>4. Enzo 5000</strong></td><td>$179.99</td></tr></tbody></table>',
              spokenText: 'Why does the woman call? She is unable to place an order online.',
              memoryTip: 'Câu 68 → (B) | Không thể đặt hàng trực tuyến (unable to place an order online)',
              translation: 'Câu hỏi: Tại sao người phụ nữ gọi điện? → Đáp án (B): Cô ấy không thể đặt hàng trực tuyến.',
              explanation: 'Đáp án khoanh trong đề là (B) She is unable to place an order online.'
            },
            {
              id: 69,
              question: 'Look at the graphic. What is the price of the item the woman wants to buy?',
              options: {
                A: '$169.99',
                B: '$149.99',
                C: '$129.99',
                D: '$179.99'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 68–70 (Bảng giá sản phẩm)',
              graphicHtml: '<div class="q-graphic-title">Danh mục sản phẩm (68–70)</div><table class="q-graphic-table"><tbody><tr><td><strong>1. Xena 300</strong></td><td>$169.99</td><td><strong>2. Rhenium 60</strong></td><td>$149.99</td></tr><tr><td><strong>3. Ares 250</strong></td><td>$129.99</td><td><strong>4. Enzo 5000</strong></td><td>$179.99</td></tr></tbody></table>',
              spokenText: 'What is the price of the item the woman wants to buy? 179 dollars and 99 cents.',
              memoryTip: 'Câu 69 → (D) | Mẫu Enzo 5000 giá $179.99',
              translation: 'Câu hỏi: Nhìn vào bảng sản phẩm. Giá của món hàng người phụ nữ muốn mua là bao nhiêu? → Đáp án (D): $179.99 (Enzo 5000).',
              explanation: 'Đáp án khoanh trong đề là (D) $179.99 (tương ứng sản phẩm số 4: Enzo 5000).'
            },
            {
              id: 70,
              question: 'What will the man most likely do tomorrow?',
              options: {
                A: 'Update a Web site',
                B: 'Search a storage area',
                C: 'Contact another store location',
                D: 'Check an incoming shipment'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 68–70 (Bảng giá sản phẩm)',
              graphicHtml: '<div class="q-graphic-title">Danh mục sản phẩm (68–70)</div><table class="q-graphic-table"><tbody><tr><td><strong>1. Xena 300</strong></td><td>$169.99</td><td><strong>2. Rhenium 60</strong></td><td>$149.99</td></tr><tr><td><strong>3. Ares 250</strong></td><td>$129.99</td><td><strong>4. Enzo 5000</strong></td><td>$179.99</td></tr></tbody></table>',
              spokenText: 'What will the man most likely do tomorrow? Check an incoming shipment.',
              memoryTip: 'Câu 70 → (D) | Kiểm tra lô hàng sắp về (incoming shipment)',
              translation: 'Câu hỏi: Người đàn ông nhiều khả năng sẽ làm gì vào ngày mai? → Đáp án (D): Kiểm tra một lô hàng sắp nhập về.',
              explanation: 'Đáp án khoanh trong đề là (D) Check an incoming shipment.'
            }
          ]
        },
        {
          id: 'part3-practice-3',
          title: 'Practice 3',
          rangeLabel: '32–70',
          isAvailable: true,
          questions: [
            {
              id: 32,
              question: 'Who most likely are the speakers?',
              options: {
                A: 'Chefs',
                B: 'Florists',
                C: 'Bank tellers',
                D: 'Fashion designers'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 32–34 • Nghề nghiệp',
              spokenText: 'Who most likely are the speakers? Florists.',
              memoryTip: 'Câu 32 → (B) | Người bán hoa (Florists)',
              translation: 'Câu hỏi: Những người nói nhiều khả năng làm nghề gì nhất? → Đáp án (B): Người bán hoa (Florists).',
              explanation: 'Đáp án khoanh trong đề là (B) Florists.'
            },
            {
              id: 33,
              question: 'What does the man say he will do?',
              options: {
                A: 'Send a payment',
                B: 'Arrange a meeting',
                C: 'Find another supplier',
                D: 'Review a checklist'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 32–34 • Hành động',
              spokenText: 'What does the man say he will do? Find another supplier.',
              memoryTip: 'Câu 33 → (C) | Tìm nhà cung cấp khác (Find another supplier)',
              translation: 'Câu hỏi: Người đàn ông nói anh ấy sẽ làm gì? → Đáp án (C): Tìm một nhà cung cấp khác.',
              explanation: 'Đáp án khoanh trong đề là (C) Find another supplier.'
            },
            {
              id: 34,
              question: 'Why does the woman say she will need to leave early?',
              options: {
                A: 'She is going on vacation.',
                B: 'She is having her car repaired.',
                C: 'She has a family event.',
                D: 'She has a medical appointment.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 32–34 • Lý do',
              spokenText: 'Why does the woman say she will need to leave early? She has a medical appointment.',
              memoryTip: 'Câu 34 → (D) | Có lịch hẹn khám bệnh (medical appointment)',
              translation: 'Câu hỏi: Tại sao người phụ nữ nói cô ấy cần về sớm? → Đáp án (D): Cô ấy có một cuộc hẹn khám bệnh.',
              explanation: 'Đáp án khoanh trong đề là (D) She has a medical appointment.'
            },
            {
              id: 35,
              question: 'Who most likely is the woman?',
              options: {
                A: 'A receptionist',
                B: 'A security guard',
                C: 'A laboratory assistant',
                D: 'A cashier'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 35–37 • Nghề nghiệp',
              spokenText: 'Who most likely is the woman? A receptionist.',
              memoryTip: 'Câu 35 → (A) | Nhân viên lễ tân (A receptionist)',
              translation: 'Câu hỏi: Người phụ nữ có khả năng nhất là ai? → Đáp án (A): Một nhân viên lễ tân.',
              explanation: 'Đáp án khoanh trong đề là (A) A receptionist.'
            },
            {
              id: 36,
              question: 'What problem does the man report?',
              options: {
                A: 'He has lost his identification card.',
                B: 'Some mail was not delivered.',
                C: 'He is going to arrive late.',
                D: 'Some equipment is broken.'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 35–37 • Vấn đề',
              spokenText: 'What problem does the man report? He is going to arrive late.',
              memoryTip: 'Câu 36 → (C) | Báo sẽ đến muộn (going to arrive late)',
              translation: 'Câu hỏi: Người đàn ông báo cáo vấn đề gì? → Đáp án (C): Anh ấy sẽ đến muộn.',
              explanation: 'Đáp án khoanh trong đề là (C) He is going to arrive late.'
            },
            {
              id: 37,
              question: 'What does the woman remind the man about?',
              options: {
                A: 'A payment option',
                B: 'A change in location',
                C: 'Some required paperwork',
                D: 'An online directory'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 35–37 • Nhắc nhở',
              spokenText: 'What does the woman remind the man about? A change in location.',
              memoryTip: 'Câu 37 → (B) | Thay đổi về địa điểm (change in location)',
              translation: 'Câu hỏi: Người phụ nữ nhắc người đàn ông về điều gì? → Đáp án (B): Một sự thay đổi về địa điểm.',
              explanation: 'Đáp án khoanh trong đề là (B) A change in location.'
            },
            {
              id: 38,
              question: 'What are the speakers mainly discussing?',
              options: {
                A: 'Hiring an actor',
                B: 'Recreating a scene',
                C: 'Replacing some cameras',
                D: 'Purchasing some costumes'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 38–40 • Chủ đề chính',
              spokenText: 'What are the speakers mainly discussing? Hiring an actor.',
              memoryTip: 'Câu 38 → (A) | Tuyển dụng một diễn viên (Hiring an actor)',
              translation: 'Câu hỏi: Những người nói chủ yếu thảo luận về việc gì? → Đáp án (A): Tuyển một diễn viên.',
              explanation: 'Đáp án khoanh trong đề là (A) Hiring an actor.'
            },
            {
              id: 39,
              question: 'How does the man intend to resolve a problem?',
              options: {
                A: 'By changing a start date',
                B: 'By doing some research',
                C: 'By revising a film script',
                D: 'By negotiating a salary'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 38–40 • Giải pháp',
              spokenText: 'How does the man intend to resolve a problem? By negotiating a salary.',
              memoryTip: 'Câu 39 → (D) | Thương lượng mức lương (negotiating a salary)',
              translation: 'Câu hỏi: Người đàn ông dự định giải quyết vấn đề bằng cách nào? → Đáp án (D): Bằng cách thương lượng mức lương.',
              explanation: 'Đáp án khoanh trong đề là (D) By negotiating a salary.'
            },
            {
              id: 40,
              question: 'What does the woman ask the man to look at?',
              options: {
                A: 'A catering contract',
                B: 'Some flight arrangements',
                C: 'An employment law',
                D: 'Some lodging possibilities'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 38–40 • Yêu cầu',
              spokenText: 'What does the woman ask the man to look at? Some lodging possibilities.',
              memoryTip: 'Câu 40 → (D) | Xem các phương án chỗ ở (lodging possibilities)',
              translation: 'Câu hỏi: Người phụ nữ nhờ người đàn ông xem qua điều gì? → Đáp án (D): Một số lựa chọn về chỗ ở.',
              explanation: 'Đáp án khoanh trong đề là (D) Some lodging possibilities.'
            },
            {
              id: 41,
              question: 'Who is the man?',
              options: {
                A: 'A farmer',
                B: 'A banker',
                C: 'A restaurant owner',
                D: 'A city official'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 41–43 • Nhân vật',
              spokenText: 'Who is the man? A city official.',
              memoryTip: 'Câu 41 → (D) | Quan chức thành phố (A city official)',
              translation: 'Câu hỏi: Người đàn ông là ai? → Đáp án (D): Một quan chức của thành phố.',
              explanation: 'Đáp án khoanh trong đề là (D) A city official.'
            },
            {
              id: 42,
              question: 'Why does the man call the woman?',
              options: {
                A: 'To ask her to volunteer',
                B: 'To hire her as a consultant',
                C: 'To inform her about an award',
                D: 'To collect some data'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 41–43 • Mục đích',
              spokenText: 'Why does the man call the woman? To inform her about an award.',
              memoryTip: 'Câu 42 → (C) | Báo tin về một giải thưởng (inform her about an award)',
              translation: 'Câu hỏi: Tại sao người đàn ông gọi cho người phụ nữ? → Đáp án (C): Để thông báo cho cô ấy về một giải thưởng.',
              explanation: 'Đáp án khoanh trong đề là (C) To inform her about an award.'
            },
            {
              id: 43,
              question: "What strategy does the woman's company use?",
              options: {
                A: 'It keeps inventory low.',
                B: 'It plants native species.',
                C: 'It reduces paper waste.',
                D: 'It maintains strong customer relations.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 41–43 • Chiến lược',
              spokenText: "What strategy does the woman's company use? It plants native species.",
              memoryTip: 'Câu 43 → (B) | Trồng các loài cây bản địa (plants native species)',
              translation: 'Câu hỏi: Công ty của người phụ nữ sử dụng chiến lược nào? → Đáp án (B): Trồng các loài cây bản địa.',
              explanation: 'Đáp án khoanh trong đề là (B) It plants native species.'
            },
            {
              id: 44,
              question: "What is causing a change in the speakers' plans?",
              options: {
                A: 'A scheduling conflict',
                B: 'A last-minute business trip',
                C: 'Budget reductions',
                D: 'Upcoming weather conditions'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 44–46 • Nguyên nhân',
              spokenText: "What is causing a change in the speakers' plans? Upcoming weather conditions.",
              memoryTip: 'Câu 44 → (D) | Điều kiện thời tiết sắp tới (weather conditions)',
              translation: 'Câu hỏi: Điều gì gây ra sự thay đổi trong kế hoạch của những người nói? → Đáp án (D): Điều kiện thời tiết sắp tới.',
              explanation: 'Đáp án khoanh trong đề là (D) Upcoming weather conditions.'
            },
            {
              id: 45,
              question: 'Which group is an event intended for?',
              options: {
                A: 'City officials',
                B: 'Valued customers',
                C: 'Potential investors',
                D: 'Company employees'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 44–46 • Đối tượng',
              spokenText: 'Which group is an event intended for? Company employees.',
              memoryTip: 'Câu 45 → (D) | Dành cho nhân viên công ty (Company employees)',
              translation: 'Câu hỏi: Sự kiện này hướng đến nhóm đối tượng nào? → Đáp án (D): Nhân viên của công ty.',
              explanation: 'Đáp án khoanh trong đề là (D) Company employees.'
            },
            {
              id: 46,
              question: 'What will the woman do next?',
              options: {
                A: 'Make a room reservation',
                B: 'Compose an e-mail',
                C: 'Book a music group',
                D: 'Request a refund'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 44–46 • Hành động tiếp theo',
              spokenText: 'What will the woman do next? Make a room reservation.',
              memoryTip: 'Câu 46 → (A) | Đặt phòng (Make a room reservation)',
              translation: 'Câu hỏi: Người phụ nữ sẽ làm gì tiếp theo? → Đáp án (A): Đặt phòng.',
              explanation: 'Đáp án khoanh trong đề là (A) Make a room reservation.'
            },
            {
              id: 47,
              question: 'What field does the woman most likely work in?',
              options: {
                A: 'Health care',
                B: 'Finance',
                C: 'Hospitality',
                D: 'Transportation'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 47–49 • Lĩnh vực',
              spokenText: 'What field does the woman most likely work in? Health care.',
              memoryTip: 'Câu 47 → (A) | Lĩnh vực chăm sóc sức khỏe (Health care)',
              translation: 'Câu hỏi: Người phụ nữ có khả năng làm việc trong lĩnh vực nào nhất? → Đáp án (A): Chăm sóc sức khỏe (Y tế).',
              explanation: 'Đáp án khoanh trong đề là (A) Health care.'
            },
            {
              id: 48,
              question: "What most likely is the man's job?",
              options: {
                A: 'Data analyst',
                B: 'Athlete',
                C: 'Journalist',
                D: 'Delivery driver'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 47–49 • Nghề nghiệp',
              spokenText: "What most likely is the man's job? Athlete.",
              memoryTip: 'Câu 48 → (B) | Vận động viên (Athlete)',
              translation: 'Câu hỏi: Công việc của người đàn ông có khả năng nhất là gì? → Đáp án (B): Vận động viên.',
              explanation: 'Đáp án khoanh trong đề là (B) Athlete.'
            },
            {
              id: 49,
              question: 'What does the woman say is necessary?',
              options: {
                A: 'A revised report',
                B: 'A bill payment',
                C: 'A return visit',
                D: 'A confidentiality agreement'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 47–49 • Chi tiết',
              spokenText: 'What does the woman say is necessary? A return visit.',
              memoryTip: 'Câu 49 → (C) | Cần tái khám / quay lại (A return visit)',
              translation: 'Câu hỏi: Người phụ nữ nói điều gì là cần thiết? → Đáp án (C): Một buổi tái khám / quay lại kiểm tra.',
              explanation: 'Đáp án khoanh trong đề là (C) A return visit.'
            },
            {
              id: 50,
              question: 'What is being celebrated next Tuesday?',
              options: {
                A: 'A birthday',
                B: 'A retirement',
                C: 'A work promotion',
                D: 'A grand opening'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 50–52 • Sự kiện',
              spokenText: 'What is being celebrated next Tuesday? A birthday.',
              memoryTip: 'Câu 50 → (A) | Tiệc sinh nhật (A birthday)',
              translation: 'Câu hỏi: Thứ Ba tuần tới sẽ tổ chức kỷ niệm dịp gì? → Đáp án (A): Một buổi sinh nhật.',
              explanation: 'Đáp án khoanh trong đề là (A) A birthday.'
            },
            {
              id: 51,
              question: 'Why does the man say, "our budget is limited"?',
              options: {
                A: 'To request more funding',
                B: 'To question a decision',
                C: 'To complain about a price',
                D: 'To decline an offer'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 50–52 • Ngụ ý',
              spokenText: 'Why does the man say our budget is limited? To decline an offer.',
              memoryTip: 'Câu 51 → (D) | Từ chối một đề nghị (To decline an offer)',
              translation: 'Câu hỏi: Tại sao người đàn ông nói "ngân sách của chúng tôi có hạn"? → Đáp án (D): Để từ chối một lời đề nghị.',
              explanation: 'Đáp án khoanh trong đề là (D) To decline an offer.'
            },
            {
              id: 52,
              question: 'What does the man ask the woman about?',
              options: {
                A: 'Some decorations',
                B: 'Some ingredients',
                C: 'A pickup location',
                D: 'The time a store opens'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 50–52 • Câu hỏi chi tiết',
              spokenText: 'What does the man ask the woman about? Some ingredients.',
              memoryTip: 'Câu 52 → (B) | Hỏi về một số nguyên liệu (Some ingredients)',
              translation: 'Câu hỏi: Người đàn ông hỏi người phụ nữ về điều gì? → Đáp án (B): Một số nguyên liệu/thành phần.',
              explanation: 'Đáp án khoanh trong đề là (B) Some ingredients.'
            },
            {
              id: 53,
              question: 'Where do the speakers most likely work?',
              options: {
                A: 'At a bank',
                B: 'At an advertising firm',
                C: 'At an employment agency',
                D: 'At a printing company'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 53–55 • Nơi làm việc',
              spokenText: 'Where do the speakers most likely work? At a printing company.',
              memoryTip: 'Câu 53 → (D) | Tại một công ty in ấn (At a printing company)',
              translation: 'Câu hỏi: Những người nói có khả năng làm việc ở đâu nhất? → Đáp án (D): Tại một công ty in ấn.',
              explanation: 'Đáp án khoanh trong đề là (D) At a printing company.'
            },
            {
              id: 54,
              question: 'Why does the woman say, "Four of our people are on vacation"?',
              options: {
                A: 'To apologize for an error',
                B: 'To express concern about an order',
                C: 'To suggest that a meeting be canceled',
                D: 'To explain a company policy'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 53–55 • Ngụ ý',
              spokenText: 'Why does the woman say four of our people are on vacation? To express concern about an order.',
              memoryTip: 'Câu 54 → (B) | Bày tỏ lo ngại về một đơn hàng (concern about an order)',
              translation: 'Câu hỏi: Tại sao người phụ nữ nói "Bốn nhân viên của chúng ta đang nghỉ phép"? → Đáp án (B): Để bày tỏ sự lo ngại về một đơn hàng.',
              explanation: 'Đáp án khoanh trong đề là (B) To express concern about an order.'
            },
            {
              id: 55,
              question: 'What does the man suggest offering to motivate employees?',
              options: {
                A: 'Increased time off',
                B: 'Free meals',
                C: 'Renovated work spaces',
                D: 'Extra pay'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 53–55 • Đề xuất',
              spokenText: 'What does the man suggest offering to motivate employees? Extra pay.',
              memoryTip: 'Câu 55 → (D) | Trả thêm lương thưởng (Extra pay)',
              translation: 'Câu hỏi: Người đàn ông đề xuất cung cấp gì để tạo động lực cho nhân viên? → Đáp án (D): Tiền lương thưởng thêm.',
              explanation: 'Đáp án khoanh trong đề là (D) Extra pay.'
            },
            {
              id: 56,
              question: 'What is the main topic of the conversation?',
              options: {
                A: 'A leadership reorganization plan',
                B: 'An office relocation project',
                C: 'An energy efficiency initiative',
                D: 'An employee retirement plan'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 56–58 • Chủ đề chính',
              spokenText: 'What is the main topic of the conversation? An energy efficiency initiative.',
              memoryTip: 'Câu 56 → (C) | Sáng kiến tiết kiệm năng lượng (energy efficiency initiative)',
              translation: 'Câu hỏi: Chủ đề chính của cuộc hội thoại là gì? → Đáp án (C): Một sáng kiến về sử dụng năng lượng hiệu quả.',
              explanation: 'Đáp án khoanh trong đề là (C) An energy efficiency initiative.'
            },
            {
              id: 57,
              question: 'According to the woman, what are employees responding positively to?',
              options: {
                A: 'An office relocation',
                B: 'A revised vacation policy',
                C: 'A monthly contest',
                D: 'An employee survey'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 56–58 • Chi tiết',
              spokenText: 'What are employees responding positively to? A monthly contest.',
              memoryTip: 'Câu 57 → (C) | Cuộc thi hàng tháng (A monthly contest)',
              translation: 'Câu hỏi: Theo người phụ nữ, nhân viên đang phản hồi tích cực với điều gì? → Đáp án (C): Một cuộc thi hàng tháng.',
              explanation: 'Đáp án khoanh trong đề là (C) A monthly contest.'
            },
            {
              id: 58,
              question: 'What does the woman plan to do?',
              options: {
                A: 'Lease some equipment',
                B: 'Hire a contractor',
                C: 'Pause item production',
                D: 'Research some competitors'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 56–58 • Kế hoạch',
              spokenText: 'What does the woman plan to do? Hire a contractor.',
              memoryTip: 'Câu 58 → (B) | Thuê một nhà thầu (Hire a contractor)',
              translation: 'Câu hỏi: Người phụ nữ dự định làm gì? → Đáp án (B): Thuê một nhà thầu.',
              explanation: 'Đáp án khoanh trong đề là (B) Hire a contractor.'
            },
            {
              id: 59,
              question: 'Where is the conversation most likely taking place?',
              options: {
                A: 'At a zoo',
                B: 'At a beach',
                C: 'At a park',
                D: 'At a farm'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 59–61 • Địa điểm',
              spokenText: 'Where is the conversation most likely taking place? At a farm.',
              memoryTip: 'Câu 59 → (D) | Tại một trang trại (At a farm)',
              translation: 'Câu hỏi: Cuộc hội thoại nhiều khả năng diễn ra ở đâu nhất? → Đáp án (D): Tại một trang trại.',
              explanation: 'Đáp án khoanh trong đề là (D) At a farm.'
            },
            {
              id: 60,
              question: 'What are the women going to do today?',
              options: {
                A: 'Take some measurements',
                B: 'Pour some concrete',
                C: 'Calculate a price estimate',
                D: 'Clear some trees'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 59–61 • Kế hoạch',
              spokenText: 'What are the women going to do today? Take some measurements.',
              memoryTip: 'Câu 60 → (A) | Đo đạc kích thước (Take some measurements)',
              translation: 'Câu hỏi: Những người phụ nữ sẽ làm gì hôm nay? → Đáp án (A): Thực hiện một số phép đo đạc.',
              explanation: 'Đáp án khoanh trong đề là (A) Take some measurements.'
            },
            {
              id: 61,
              question: 'What does Adriana point out about some land?',
              options: {
                A: 'It is dry.',
                B: 'It is flat.',
                C: 'It is sandy.',
                D: 'It is surrounded by a fence.'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 59–61 • Đặc điểm',
              spokenText: 'What does Adriana point out about some land? It is flat.',
              memoryTip: 'Câu 61 → (B) | Mảnh đất bằng phẳng (It is flat)',
              translation: 'Câu hỏi: Adriana chỉ ra điều gì về khu đất? → Đáp án (B): Nó bằng phẳng.',
              explanation: 'Đáp án khoanh trong đề là (B) It is flat.'
            },
            {
              id: 62,
              question: 'Why is the man traveling?',
              options: {
                A: 'To view a property',
                B: 'To participate in an interview',
                C: 'To give a talk',
                D: 'To visit family'
              },
              correctAnswer: 'C',
              grammarTag: 'Hội thoại 62–64 (Bảng chuyến bay)',
              graphicHtml: '<div class="q-graphic-title">Bảng trạng thái chuyến bay (62–64)</div><table class="q-graphic-table"><thead><tr><th>Flight</th><th>Status</th></tr></thead><tbody><tr><td>Flight 105</td><td>Delayed</td></tr><tr><td>Flight 451</td><td>On time</td></tr><tr><td>Flight 57</td><td>Canceled</td></tr><tr><td>Flight 23</td><td>Boarding</td></tr></tbody></table>',
              spokenText: 'Why is the man traveling? To give a talk.',
              memoryTip: 'Câu 62 → (C) | Đi để thuyết trình / nói chuyện (To give a talk)',
              translation: 'Câu hỏi: Tại sao người đàn ông đi công tác/du lịch? → Đáp án (C): Để có một bài phát biểu/thuyết trình.',
              explanation: 'Đáp án khoanh trong đề là (C) To give a talk.'
            },
            {
              id: 63,
              question: 'Look at the graphic. Which flight did the man book?',
              options: {
                A: 'Flight 105',
                B: 'Flight 451',
                C: 'Flight 57',
                D: 'Flight 23'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 62–64 (Bảng chuyến bay)',
              graphicHtml: '<div class="q-graphic-title">Bảng trạng thái chuyến bay (62–64)</div><table class="q-graphic-table"><thead><tr><th>Flight</th><th>Status</th></tr></thead><tbody><tr><td>Flight 105</td><td>Delayed</td></tr><tr><td>Flight 451</td><td>On time</td></tr><tr><td>Flight 57</td><td>Canceled</td></tr><tr><td>Flight 23</td><td>Boarding</td></tr></tbody></table>',
              spokenText: 'Which flight did the man book? Flight 105.',
              memoryTip: 'Câu 63 → (A) | Chuyến bay 105 - Delayed (Flight 105)',
              translation: 'Câu hỏi: Nhìn vào bảng. Người đàn ông đã đặt chuyến bay nào? → Đáp án (A): Chuyến bay 105 (đang bị hoãn - Delayed).',
              explanation: 'Đáp án khoanh trong đề là (A) Flight 105.'
            },
            {
              id: 64,
              question: 'Why is the man surprised?',
              options: {
                A: 'A refund will be issued.',
                B: 'A departure gate has changed.',
                C: 'A meal will not be served on a flight.',
                D: 'A voucher will be provided.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 62–64 (Bảng chuyến bay)',
              graphicHtml: '<div class="q-graphic-title">Bảng trạng thái chuyến bay (62–64)</div><table class="q-graphic-table"><thead><tr><th>Flight</th><th>Status</th></tr></thead><tbody><tr><td>Flight 105</td><td>Delayed</td></tr><tr><td>Flight 451</td><td>On time</td></tr><tr><td>Flight 57</td><td>Canceled</td></tr><tr><td>Flight 23</td><td>Boarding</td></tr></tbody></table>',
              spokenText: 'Why is the man surprised? A voucher will be provided.',
              memoryTip: 'Câu 64 → (D) | Sẽ được cấp phiếu giảm giá/ăn uống (voucher provided)',
              translation: 'Câu hỏi: Tại sao người đàn ông ngạc nhiên? → Đáp án (D): Một phiếu ưu đãi (voucher) sẽ được cung cấp.',
              explanation: 'Đáp án khoanh trong đề là (D) A voucher will be provided.'
            },
            {
              id: 65,
              question: 'Why does the woman want to change an advertising strategy?',
              options: {
                A: 'A competitor has revised a prototype.',
                B: 'Some costs are too high.',
                C: 'A project was delayed.',
                D: 'A product is not selling well.'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 65–67 (Biểu đồ chi phí)',
              graphicHtml: '<div class="q-graphic-title">Biểu đồ Cost per 1,000 People (65–67)</div><table class="q-graphic-table"><thead><tr><th>Media</th><th>Cost</th></tr></thead><tbody><tr><td>Television</td><td>$28</td></tr><tr><td>Newspaper</td><td>$16</td></tr><tr><td>Radio</td><td>$10</td></tr><tr><td>Social media</td><td>$2.50</td></tr></tbody></table>',
              spokenText: 'Why does the woman want to change an advertising strategy? A product is not selling well.',
              memoryTip: 'Câu 65 → (D) | Sản phẩm bán không chạy (not selling well)',
              translation: 'Câu hỏi: Tại sao người phụ nữ muốn thay đổi chiến lược quảng cáo? → Đáp án (D): Một sản phẩm đang bán không chạy.',
              explanation: 'Đáp án khoanh trong đề là (D) A product is not selling well.'
            },
            {
              id: 66,
              question: 'Look at the graphic. What type of media do the speakers decide to use for advertising?',
              options: {
                A: 'Television',
                B: 'Newspaper',
                C: 'Radio',
                D: 'Social media'
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 65–67 (Biểu đồ chi phí)',
              graphicHtml: '<div class="q-graphic-title">Biểu đồ Cost per 1,000 People (65–67)</div><table class="q-graphic-table"><thead><tr><th>Media</th><th>Cost</th></tr></thead><tbody><tr><td>Television</td><td>$28</td></tr><tr><td>Newspaper</td><td>$16</td></tr><tr><td>Radio</td><td>$10</td></tr><tr><td>Social media</td><td>$2.50</td></tr></tbody></table>',
              spokenText: 'What type of media do the speakers decide to use for advertising? Newspaper.',
              memoryTip: 'Câu 66 → (B) | Chọn báo giấy - $16/1.000 người (Newspaper)',
              translation: 'Câu hỏi: Nhìn vào biểu đồ. Những người nói quyết định sử dụng loại hình truyền thông nào để quảng cáo? → Đáp án (B): Báo chí (Newspaper - mức $16).',
              explanation: 'Đáp án khoanh trong đề là (B) Newspaper.'
            },
            {
              id: 67,
              question: 'What will the man most likely do?',
              options: {
                A: 'Hire an extra employee',
                B: 'Conduct a customer survey',
                C: 'Prepare a slideshow',
                D: 'Contact a colleague'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 65–67 (Biểu đồ chi phí)',
              graphicHtml: '<div class="q-graphic-title">Biểu đồ Cost per 1,000 People (65–67)</div><table class="q-graphic-table"><thead><tr><th>Media</th><th>Cost</th></tr></thead><tbody><tr><td>Television</td><td>$28</td></tr><tr><td>Newspaper</td><td>$16</td></tr><tr><td>Radio</td><td>$10</td></tr><tr><td>Social media</td><td>$2.50</td></tr></tbody></table>',
              spokenText: 'What will the man most likely do? Contact a colleague.',
              memoryTip: 'Câu 67 → (D) | Liên hệ một đồng nghiệp (Contact a colleague)',
              translation: 'Câu hỏi: Người đàn ông nhiều khả năng sẽ làm gì? → Đáp án (D): Liên hệ với một đồng nghiệp.',
              explanation: 'Đáp án khoanh trong đề là (D) Contact a colleague.'
            },
            {
              id: 68,
              question: 'Where do the speakers most likely work?',
              options: {
                A: 'At a television studio',
                B: 'At a cooking school',
                C: 'At a train station',
                D: 'At a tourism office'
              },
              correctAnswer: 'D',
              grammarTag: 'Hội thoại 68–70 (Bản đồ khu phố)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ nhà hàng &amp; quán ăn (68–70)</div><div class="q-graphic-note">• <strong>Tokyo Café</strong>: góc trên bên trái (cạnh Fielding St)<br>• <strong>Diaz Family Restaurant</strong>: góc trên bên phải (cạnh Fielding St)<br>• <strong>Yang Bistro</strong>: khu giữa bên trái (trên đường Hancock Blvd)<br>• <strong>Fontana\'s Desserts</strong>: góc dưới bên phải (trên đường Jones Ave)</div>',
              spokenText: 'Where do the speakers most likely work? At a tourism office.',
              memoryTip: 'Câu 68 → (D) | Tại văn phòng du lịch (At a tourism office)',
              translation: 'Câu hỏi: Những người nói có khả năng làm việc ở đâu nhất? → Đáp án (D): Tại một văn phòng du lịch.',
              explanation: 'Đáp án khoanh trong đề là (D) At a tourism office.'
            },
            {
              id: 69,
              question: 'According to the man, what happened last year?',
              options: {
                A: 'A television show premiered.',
                B: 'An advertising campaign was launched.',
                C: 'A community garden was started.',
                D: 'A local festival was canceled.'
              },
              correctAnswer: 'A',
              grammarTag: 'Hội thoại 68–70 (Bản đồ khu phố)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ nhà hàng &amp; quán ăn (68–70)</div><div class="q-graphic-note">• <strong>Tokyo Café</strong>: góc trên bên trái (cạnh Fielding St)<br>• <strong>Diaz Family Restaurant</strong>: góc trên bên phải (cạnh Fielding St)<br>• <strong>Yang Bistro</strong>: khu giữa bên trái (trên đường Hancock Blvd)<br>• <strong>Fontana\'s Desserts</strong>: góc dưới bên phải (trên đường Jones Ave)</div>',
              spokenText: 'According to the man, what happened last year? A television show premiered.',
              memoryTip: 'Câu 69 → (A) | Một chương trình truyền hình ra mắt (television show premiered)',
              translation: 'Câu hỏi: Theo người đàn ông, điều gì đã xảy ra vào năm ngoái? → Đáp án (A): Một chương trình truyền hình đã được phát sóng lần đầu.',
              explanation: 'Đáp án khoanh trong đề là (A) A television show premiered.'
            },
            {
              id: 70,
              question: 'Look at the graphic. Which business will be removed from the map?',
              options: {
                A: 'Tokyo Cafe',
                B: 'Diaz Family Restaurant',
                C: 'Yang Bistro',
                D: "Fontana's Desserts"
              },
              correctAnswer: 'B',
              grammarTag: 'Hội thoại 68–70 (Bản đồ khu phố)',
              graphicHtml: '<div class="q-graphic-title">Sơ đồ nhà hàng &amp; quán ăn (68–70)</div><div class="q-graphic-note">• <strong>Tokyo Café</strong>: góc trên bên trái (cạnh Fielding St)<br>• <strong>Diaz Family Restaurant</strong>: góc trên bên phải (cạnh Fielding St)<br>• <strong>Yang Bistro</strong>: khu giữa bên trái (trên đường Hancock Blvd)<br>• <strong>Fontana\'s Desserts</strong>: góc dưới bên phải (trên đường Jones Ave)</div>',
              spokenText: 'Which business will be removed from the map? Diaz Family Restaurant.',
              memoryTip: 'Câu 70 → (B) | Xóa Diaz Family Restaurant khỏi bản đồ',
              translation: 'Câu hỏi: Nhìn vào bản đồ. Cơ sở kinh doanh nào sẽ bị xóa khỏi bản đồ? → Đáp án (B): Diaz Family Restaurant.',
              explanation: 'Đáp án khoanh trong đề là (B) Diaz Family Restaurant.'
            }
          ]
        }
      ]
    },
    {
      partNumber: 4,
      category: 'listening',
      name: 'Part 4',
      vietnameseName: 'Talks (Bài nói chuyện ngắn)',
      questionRange: '71–100',
      description: 'Nghe các bài thông báo, quảng cáo, tin nhắn thoại và trả lời câu hỏi.',
      practices: [
        {
          id: 'part4-practice-1',
          title: 'Practice 1',
          rangeLabel: '71–100',
          isAvailable: true,
          questions: [
            {
              id: 71,
              question: 'What is being advertised?',
              options: {
                A: 'A trip to Mexico',
                B: 'A city tour',
                C: 'A farm visit',
                D: 'A botanical garden'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 71–73 • Quảng cáo',
              spokenText: 'What is being advertised? A botanical garden.',
              memoryTip: 'Câu 71 → (D) | Quảng cáo vườn thực vật (A botanical garden)',
              translation: 'Câu hỏi: Điều gì đang được quảng cáo? → Đáp án (D): Một khu vườn bách thảo / thực vật.',
              explanation: 'Đáp án khoanh trong đề là (D) A botanical garden.'
            },
            {
              id: 72,
              question: 'What event is happening this weekend?',
              options: {
                A: 'A competition will be held.',
                B: 'Special plants will be on display.',
                C: 'Crops will be planted.',
                D: 'A special sale will take place.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 71–73 • Sự kiện',
              spokenText: 'What event is happening this weekend? Special plants will be on display.',
              memoryTip: 'Câu 72 → (B) | Trưng bày các loài cây đặc biệt (Special plants on display)',
              translation: 'Câu hỏi: Sự kiện nào sẽ diễn ra vào cuối tuần này? → Đáp án (B): Các loài cây đặc biệt sẽ được trưng bày.',
              explanation: 'Đáp án khoanh trong đề là (B) Special plants will be on display.'
            },
            {
              id: 73,
              question: 'What does the speaker say about a cafe building?',
              options: {
                A: 'It will soon be repainted.',
                B: 'It was once a greenhouse.',
                C: 'It is located near public transportation.',
                D: 'It is closed this spring.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 71–73 • Chi tiết địa điểm',
              spokenText: 'What does the speaker say about a cafe building? It was once a greenhouse.',
              memoryTip: 'Câu 73 → (B) | Tòa nhà quán cà phê từng là nhà kính (once a greenhouse)',
              translation: 'Câu hỏi: Người nói cho biết điều gì về tòa nhà quán cà phê? → Đáp án (B): Nó từng là một nhà kính trồng cây.',
              explanation: 'Đáp án khoanh trong đề là (B) It was once a greenhouse.'
            },
            {
              id: 74,
              question: 'Who most likely is the speaker?',
              options: {
                A: 'A salesperson',
                B: 'A manager',
                C: 'A safety inspector',
                D: 'A software developer'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 74–76 • Nhân vật',
              spokenText: 'Who most likely is the speaker? A manager.',
              memoryTip: 'Câu 74 → (B) | Người nói là quản lý (A manager)',
              translation: 'Câu hỏi: Người nói có khả năng nhất là ai? → Đáp án (B): Một người quản lý.',
              explanation: 'Đáp án khoanh trong đề là (B) A manager.'
            },
            {
              id: 75,
              question: 'What is the main topic of the talk?',
              options: {
                A: 'A delivery route',
                B: 'A corporate merger',
                C: 'Performance reviews',
                D: 'Hiring procedures'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 74–76 • Chủ đề chính',
              spokenText: 'What is the main topic of the talk? Performance reviews.',
              memoryTip: 'Câu 75 → (C) | Đánh giá hiệu suất làm việc (Performance reviews)',
              translation: 'Câu hỏi: Chủ đề chính của bài nói là gì? → Đáp án (C): Các buổi đánh giá hiệu suất làm việc.',
              explanation: 'Đáp án khoanh trong đề là (C) Performance reviews.'
            },
            {
              id: 76,
              question: 'What does the speaker ask the listeners to do?',
              options: {
                A: 'Pass along some information to workers',
                B: 'Sign up for a training course',
                C: 'Get some information from customers',
                D: 'Talk with employees about their goals for the year'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 74–76 • Yêu cầu',
              spokenText: 'What does the speaker ask the listeners to do? Sign up for a training course.',
              memoryTip: 'Câu 76 → (B) | Đăng ký khóa đào tạo (Sign up for a training course)',
              translation: 'Câu hỏi: Người nói yêu cầu người nghe làm gì? → Đáp án (B): Đăng ký tham gia một khóa đào tạo.',
              explanation: 'Đáp án khoanh trong đề là (B) Sign up for a training course.'
            },
            {
              id: 77,
              question: 'Who is the speaker most likely calling?',
              options: {
                A: 'A real estate firm',
                B: 'A moving company',
                C: 'A travel agency',
                D: 'A furniture store'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 77–79 • Đối tượng cuộc gọi',
              spokenText: 'Who is the speaker most likely calling? A moving company.',
              memoryTip: 'Câu 77 → (B) | Gọi cho công ty chuyển nhà (A moving company)',
              translation: 'Câu hỏi: Người nói nhiều khả năng đang gọi cho ai? → Đáp án (B): Một công ty vận chuyển/chuyển nhà.',
              explanation: 'Đáp án khoanh trong đề là (B) A moving company.'
            },
            {
              id: 78,
              question: 'Why does the speaker say, "my apartment is on a very high floor"?',
              options: {
                A: 'To correct a misunderstanding',
                B: 'To negotiate a price',
                C: "To ask about a property's value",
                D: 'To warn about a situation'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 77–79 • Ngụ ý',
              spokenText: 'Why does the speaker say my apartment is on a very high floor? To warn about a situation.',
              memoryTip: 'Câu 78 → (D) | Cảnh báo trước về tình huống (warn about a situation)',
              translation: 'Câu hỏi: Tại sao người nói bảo "căn hộ của tôi ở tầng rất cao"? → Đáp án (D): Để lưu ý/cảnh báo trước về một tình huống.',
              explanation: 'Đáp án khoanh trong đề là (D) To warn about a situation.'
            },
            {
              id: 79,
              question: 'What will the speaker do next week?',
              options: {
                A: 'Host an event',
                B: 'Make a payment',
                C: 'Travel abroad',
                D: 'Begin a new job'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 77–79 • Kế hoạch',
              spokenText: 'What will the speaker do next week? Travel abroad.',
              memoryTip: 'Câu 79 → (C) | Đi nước ngoài (Travel abroad)',
              translation: 'Câu hỏi: Người nói sẽ làm gì vào tuần tới? → Đáp án (C): Đi du lịch/công tác nước ngoài.',
              explanation: 'Đáp án khoanh trong đề là (C) Travel abroad.'
            },
            {
              id: 80,
              question: 'Why might the listeners be disappointed?',
              options: {
                A: 'A performance has been canceled.',
                B: 'A performer will not be appearing.',
                C: 'A new production will be delayed.',
                D: 'A production is not new.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 80–82 • Thông báo',
              spokenText: 'Why might the listeners be disappointed? A performer will not be appearing.',
              memoryTip: 'Câu 80 → (B) | Một nghệ sĩ sẽ không xuất hiện (performer will not be appearing)',
              translation: 'Câu hỏi: Tại sao người nghe có thể thất vọng? → Đáp án (B): Một nghệ sĩ biểu diễn sẽ không xuất hiện.',
              explanation: 'Đáp án khoanh trong đề là (B) A performer will not be appearing.'
            },
            {
              id: 81,
              question: 'What does the speaker indicate about Rita Marks?',
              options: {
                A: 'She has flown in from Toronto.',
                B: 'She taught the speaker.',
                C: 'She has experience with a role.',
                D: "She is a good friend of the speaker's."
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 80–82 • Chi tiết nhân vật',
              spokenText: 'What does the speaker indicate about Rita Marks? She has experience with a role.',
              memoryTip: 'Câu 81 → (C) | Có kinh nghiệm với vai diễn (experience with a role)',
              translation: 'Câu hỏi: Người nói cho biết điều gì về Rita Marks? → Đáp án (C): Cô ấy đã có kinh nghiệm với vai diễn này.',
              explanation: 'Đáp án khoanh trong đề là (C) She has experience with a role.'
            },
            {
              id: 82,
              question: 'What does the speaker imply when he says, "I saw the reviews from Toronto"?',
              options: {
                A: 'He attended the opera in Toronto.',
                B: 'An audience disliked Lisa Gornicka.',
                C: "Critics disagree about Rita Marks's performance.",
                D: 'Rita Marks has been praised for her singing.'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 80–82 • Ngụ ý',
              spokenText: 'What does the speaker imply? Rita Marks has been praised for her singing.',
              memoryTip: 'Câu 82 → (D) | Rita Marks được khen ngợi về giọng hát (praised for her singing)',
              translation: 'Câu hỏi: Người nói ngụ ý gì khi nói "Tôi đã xem các bài đánh giá từ Toronto"? → Đáp án (D): Rita Marks được khen ngợi vì giọng hát của cô ấy.',
              explanation: 'Đáp án khoanh trong đề là (D) Rita Marks has been praised for her singing.'
            },
            {
              id: 83,
              question: 'Where does the speaker most likely work?',
              options: {
                A: 'At an automobile company',
                B: 'At a data analysis company',
                C: 'At a toy manufacturer',
                D: 'At a department store'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 83–85 • Nơi làm việc',
              spokenText: 'Where does the speaker most likely work? At a toy manufacturer.',
              memoryTip: 'Câu 83 → (C) | Tại công ty sản xuất đồ chơi (At a toy manufacturer)',
              translation: 'Câu hỏi: Người nói có khả năng làm việc ở đâu nhất? → Đáp án (C): Tại một nhà sản xuất đồ chơi.',
              explanation: 'Đáp án khoanh trong đề là (C) At a toy manufacturer.'
            },
            {
              id: 84,
              question: 'What does the speaker mean when she says, "It\'s been a mixed bag"?',
              options: {
                A: 'The product she is discussing cannot be returned for a refund.',
                B: 'Customers often purchase more than one of the product.',
                C: 'A competitor has developed a similar product.',
                D: 'A product has had both positive and negative reviews.'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 83–85 • Thành ngữ / Ngụ ý',
              spokenText: 'What does the speaker mean? A product has had both positive and negative reviews.',
              memoryTip: 'Câu 84 → (D) | "mixed bag" = có cả đánh giá tích cực và tiêu cực',
              translation: 'Câu hỏi: Người nói có ý gì khi nói "It\'s been a mixed bag"? → Đáp án (D): Sản phẩm nhận được cả đánh giá tích cực lẫn tiêu cực.',
              explanation: 'Đáp án khoanh trong đề là (D) A product has had both positive and negative reviews.'
            },
            {
              id: 85,
              question: 'What does the speaker ask the listeners to do?',
              options: {
                A: 'Try using the product she is discussing',
                B: 'Improve one part of the product',
                C: 'Get more information from customers',
                D: 'Collaborate with the marketing team'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 83–85 • Yêu cầu',
              spokenText: 'What does the speaker ask the listeners to do? Improve one part of the product.',
              memoryTip: 'Câu 85 → (B) | Cải thiện một bộ phận của sản phẩm (Improve one part)',
              translation: 'Câu hỏi: Người nói yêu cầu người nghe làm gì? → Đáp án (B): Cải thiện một phần của sản phẩm.',
              explanation: 'Đáp án khoanh trong đề là (B) Improve one part of the product.'
            },
            {
              id: 86,
              question: 'Where is the announcement most likely being made?',
              options: {
                A: 'At a supermarket',
                B: 'At a community center',
                C: 'At a restaurant',
                D: 'At a shopping mall'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 86–88 • Địa điểm thông báo',
              spokenText: 'Where is the announcement most likely being made? At a supermarket.',
              memoryTip: 'Câu 86 → (A) | Tại một siêu thị (At a supermarket)',
              translation: 'Câu hỏi: Thông báo nhiều khả năng được phát ở đâu? → Đáp án (A): Tại một siêu thị.',
              explanation: 'Đáp án khoanh trong đề là (A) At a supermarket.'
            },
            {
              id: 87,
              question: 'What is the main topic of the announcement?',
              options: {
                A: 'A discount offer',
                B: 'A new product',
                C: 'A giveaway',
                D: 'A volunteer opportunity'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 86–88 • Chủ đề',
              spokenText: 'What is the main topic of the announcement? A giveaway.',
              memoryTip: 'Câu 87 → (C) | Chương trình tặng quà (A giveaway)',
              translation: 'Câu hỏi: Chủ đề chính của thông báo là gì? → Đáp án (C): Một chương trình tặng quà miễn phí (giveaway).',
              explanation: 'Đáp án khoanh trong đề là (C) A giveaway.'
            },
            {
              id: 88,
              question: 'What does the speaker say about some Shopsmart products?',
              options: {
                A: 'They are not available at all Shopsmart locations.',
                B: 'They are acquired from overseas distributors.',
                C: 'They are currently on sale.',
                D: 'They are the only products that qualify for an event.'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 86–88 • Điều kiện',
              spokenText: 'What does the speaker say about Shopsmart products? They are the only products that qualify for an event.',
              memoryTip: 'Câu 88 → (D) | Là những sản phẩm duy nhất đủ điều kiện tham gia',
              translation: 'Câu hỏi: Người nói cho biết điều gì về một số sản phẩm Shopsmart? → Đáp án (D): Chúng là những sản phẩm duy nhất đủ điều kiện cho sự kiện.',
              explanation: 'Đáp án khoanh trong đề là (D) They are the only products that qualify for an event.'
            },
            {
              id: 89,
              question: 'What work was the speaker hired to do?',
              options: {
                A: 'Deliver firewood',
                B: 'Repair a roof',
                C: 'Install flooring',
                D: 'Complete a landscaping job'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 89–91 • Công việc',
              spokenText: 'What work was the speaker hired to do? Install flooring.',
              memoryTip: 'Câu 89 → (C) | Lắp đặt sàn nhà (Install flooring)',
              translation: 'Câu hỏi: Người nói được thuê làm công việc gì? → Đáp án (C): Lắp đặt sàn nhà.',
              explanation: 'Đáp án khoanh trong đề là (C) Install flooring.'
            },
            {
              id: 90,
              question: 'What does the speaker say about the distributor?',
              options: {
                A: 'It lowered a price.',
                B: 'It is no longer in business.',
                C: 'It expects a delay.',
                D: 'It has not responded to his request.'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 89–91 • Thông tin chi tiết',
              spokenText: 'What does the speaker say about the distributor? It lowered a price.',
              memoryTip: 'Câu 90 → (A) | Nhà phân phối đã giảm giá (lowered a price)',
              translation: 'Câu hỏi: Người nói cho biết gì về nhà phân phối? → Đáp án (A): Nhà phân phối đã giảm giá.',
              explanation: 'Đáp án khoanh trong đề là (A) It lowered a price.'
            },
            {
              id: 91,
              question: 'Why did the speaker wait to place an order?',
              options: {
                A: 'He is not sure what quantity is needed.',
                B: 'He wants a customer to reconsider a decision.',
                C: 'He forgot what the customer requested.',
                D: 'He learned that a product is no longer available.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 89–91 • Lý do',
              spokenText: 'Why did the speaker wait to place an order? He wants a customer to reconsider a decision.',
              memoryTip: 'Câu 91 → (B) | Muốn khách hàng cân nhắc lại quyết định (reconsider a decision)',
              translation: 'Câu hỏi: Tại sao người nói chần chừ chưa đặt hàng? → Đáp án (B): Anh ấy muốn khách hàng cân nhắc lại quyết định.',
              explanation: 'Đáp án khoanh trong đề là (B) He wants a customer to reconsider a decision.'
            },
            {
              id: 92,
              question: 'Who most likely is the speaker?',
              options: {
                A: 'A teacher in a classroom',
                B: 'A worker at an environmental center',
                C: 'A salesperson in a sporting goods store',
                D: 'A guide in a natural history museum'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 92–94 • Nhân vật',
              spokenText: 'Who most likely is the speaker? A worker at an environmental center.',
              memoryTip: 'Câu 92 → (B) | Nhân viên tại trung tâm môi trường (environmental center)',
              translation: 'Câu hỏi: Người nói có khả năng nhất là ai? → Đáp án (B): Một nhân viên tại trung tâm môi trường.',
              explanation: 'Đáp án khoanh trong đề là (B) A worker at an environmental center.'
            },
            {
              id: 93,
              question: 'What is the purpose of the project?',
              options: {
                A: 'To recruit volunteers',
                B: 'To release bluebirds into the wild',
                C: 'To provide shelter for bluebirds',
                D: 'To educate people about bluebirds'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 92–94 • Mục đích dự án',
              spokenText: 'What is the purpose of the project? To provide shelter for bluebirds.',
              memoryTip: 'Câu 93 → (C) | Tạo nơi trú ẩn cho chim sơn ca xanh (provide shelter for bluebirds)',
              translation: 'Câu hỏi: Mục đích của dự án là gì? → Đáp án (C): Cung cấp nơi trú ẩn cho loài chim bluebird.',
              explanation: 'Đáp án khoanh trong đề là (C) To provide shelter for bluebirds.'
            },
            {
              id: 94,
              question: 'What is marked on some maps?',
              options: {
                A: 'Locations where work can be done',
                B: 'Flight patterns of bluebirds',
                C: 'The location of nearby attractions',
                D: 'Directions to the environmental center'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 92–94 • Chi tiết bản đồ',
              spokenText: 'What is marked on some maps? Locations where work can be done.',
              memoryTip: 'Câu 94 → (A) | Các vị trí có thể thực hiện công việc',
              translation: 'Câu hỏi: Điều gì được đánh dấu trên một số bản đồ? → Đáp án (A): Những địa điểm có thể tiến hành công việc.',
              explanation: 'Đáp án khoanh trong đề là (A) Locations where work can be done.'
            },
            {
              id: 95,
              question: "What product does the speaker's company sell?",
              options: {
                A: 'Bath towels',
                B: 'Dishware',
                C: 'Tablecloths',
                D: 'Drinking glasses'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 95–97 (Bảng đơn hàng)',
              graphicHtml: '<div class="q-graphic-title">Bảng Wholesale Orders (95–97)</div><table class="q-graphic-table"><thead><tr><th>Pattern</th><th>Complete sets</th></tr></thead><tbody><tr><td>Everyday</td><td>7,000</td></tr><tr><td>Dawn</td><td>5,000</td></tr><tr><td>Café</td><td>2,000</td></tr><tr><td>Holiday</td><td>6,200</td></tr><tr><td>New Year</td><td>6,000</td></tr><tr><td>Harvest Festival</td><td>200</td></tr></tbody></table>',
              spokenText: "What product does the speaker's company sell? Dishware.",
              memoryTip: 'Câu 95 → (B) | Bộ đồ ăn / chén đĩa (Dishware)',
              translation: 'Câu hỏi: Công ty của người nói bán sản phẩm gì? → Đáp án (B): Bộ đồ ăn/chén đĩa (Dishware).',
              explanation: 'Trên đề đáp án (C) đã được gạch bỏ và khoanh chọn (B) Dishware — phù hợp với bảng mẫu hoa văn theo bộ ("Pattern / complete sets").'
            },
            {
              id: 96,
              question: 'Why will the CEO be pleased?',
              options: {
                A: 'The company bought a new warehouse.',
                B: 'Customer reviews have been positive.',
                C: 'Shipping costs have gone down.',
                D: 'An investment was successful.'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 95–97 (Bảng đơn hàng)',
              graphicHtml: '<div class="q-graphic-title">Bảng Wholesale Orders (95–97)</div><table class="q-graphic-table"><thead><tr><th>Pattern</th><th>Complete sets</th></tr></thead><tbody><tr><td>Everyday</td><td>7,000</td></tr><tr><td>Dawn</td><td>5,000</td></tr><tr><td>Café</td><td>2,000</td></tr><tr><td>Holiday</td><td>6,200</td></tr><tr><td>New Year</td><td>6,000</td></tr><tr><td>Harvest Festival</td><td>200</td></tr></tbody></table>',
              spokenText: 'Why will the CEO be pleased? An investment was successful.',
              memoryTip: 'Câu 96 → (D) | Một khoản đầu tư đã thành công (investment was successful)',
              translation: 'Câu hỏi: Tại sao CEO sẽ hài lòng? → Đáp án (D): Một khoản đầu tư đã thành công.',
              explanation: 'Đáp án khoanh trong đề là (D) An investment was successful.'
            },
            {
              id: 97,
              question: 'Look at the graphic. What number of orders does the speaker say the Harvest Festival pattern must reach?',
              options: {
                A: '5,000',
                B: '2,000',
                C: '6,000',
                D: '200'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 95–97 (Bảng đơn hàng)',
              graphicHtml: '<div class="q-graphic-title">Bảng Wholesale Orders (95–97)</div><table class="q-graphic-table"><thead><tr><th>Pattern</th><th>Complete sets</th></tr></thead><tbody><tr><td>Everyday</td><td>7,000</td></tr><tr><td>Dawn</td><td>5,000</td></tr><tr><td>Café</td><td>2,000</td></tr><tr><td>Holiday</td><td>6,200</td></tr><tr><td>New Year</td><td>6,000</td></tr><tr><td>Harvest Festival</td><td>200</td></tr></tbody></table>',
              spokenText: 'What number of orders must the Harvest Festival pattern reach? 2,000.',
              memoryTip: 'Câu 97 → (B) | Cần đạt mốc 2,000 bộ (như mẫu Café)',
              translation: 'Câu hỏi: Nhìn vào bảng. Người nói cho biết mẫu Harvest Festival cần đạt bao nhiêu đơn hàng? → Đáp án (B): 2,000.',
              explanation: 'Đáp án khoanh trong đề là (B) 2,000.'
            },
            {
              id: 98,
              question: 'Who most likely is the speaker?',
              options: {
                A: 'A baseball player',
                B: 'A travel agent',
                C: 'A new job applicant',
                D: 'A customer service trainer'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 98–100 (Bảng gói vé)',
              graphicHtml: '<div class="q-graphic-title">Bảng gói vé (98–100)</div><table class="q-graphic-table"><thead><tr><th>Package Name</th><th>Number of Games</th></tr></thead><tbody><tr><td>Holiday package</td><td>6</td></tr><tr><td>Sunday package</td><td>16</td></tr><tr><td>Friday night package</td><td>19</td></tr><tr><td>Discount package</td><td>36</td></tr></tbody></table>',
              spokenText: 'Who most likely is the speaker? A customer service trainer.',
              memoryTip: 'Câu 98 → (D) | Chuyên viên đào tạo CSKH (customer service trainer)',
              translation: 'Câu hỏi: Người nói có khả năng nhất là ai? → Đáp án (D): Một người đào tạo dịch vụ khách hàng.',
              explanation: 'Đáp án khoanh trong đề là (D) A customer service trainer.'
            },
            {
              id: 99,
              question: 'Why are ticket sales expected to be good?',
              options: {
                A: 'The prices have been reduced.',
                B: "The team's previous season was successful.",
                C: 'There is a new advertising campaign.',
                D: 'The team has many new players.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 98–100 (Bảng gói vé)',
              graphicHtml: '<div class="q-graphic-title">Bảng gói vé (98–100)</div><table class="q-graphic-table"><thead><tr><th>Package Name</th><th>Number of Games</th></tr></thead><tbody><tr><td>Holiday package</td><td>6</td></tr><tr><td>Sunday package</td><td>16</td></tr><tr><td>Friday night package</td><td>19</td></tr><tr><td>Discount package</td><td>36</td></tr></tbody></table>',
              spokenText: "Why are ticket sales expected to be good? The team's previous season was successful.",
              memoryTip: 'Câu 99 → (B) | Mùa giải trước của đội thành công (previous season was successful)',
              translation: 'Câu hỏi: Tại sao doanh số bán vé được kỳ vọng sẽ tốt? → Đáp án (B): Mùa giải trước của đội đã diễn ra thành công.',
              explanation: 'Đáp án khoanh trong đề là (B) The team\'s previous season was successful.'
            },
            {
              id: 100,
              question: 'Look at the graphic. How many games are included in the new ticket package that the speaker describes?',
              options: {
                A: '6',
                B: '16',
                C: '19',
                D: '36'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 98–100 (Bảng gói vé)',
              graphicHtml: '<div class="q-graphic-title">Bảng gói vé (98–100)</div><table class="q-graphic-table"><thead><tr><th>Package Name</th><th>Number of Games</th></tr></thead><tbody><tr><td>Holiday package</td><td>6</td></tr><tr><td>Sunday package</td><td>16</td></tr><tr><td>Friday night package</td><td>19</td></tr><tr><td>Discount package</td><td>36</td></tr></tbody></table>',
              spokenText: 'How many games are included in the new ticket package? 16.',
              memoryTip: 'Câu 100 → (B) | 16 trận - Sunday package (16 games)',
              translation: 'Câu hỏi: Nhìn vào bảng. Gói vé mới mà người nói mô tả bao gồm bao nhiêu trận đấu? → Đáp án (B): 16 trận.',
              explanation: 'Đáp án khoanh trong đề là (B) 16 (tương ứng gói Sunday package trên bảng).'
            }
          ]
        },
        {
          id: 'part4-practice-2',
          title: 'Practice 2',
          rangeLabel: '71–100',
          isAvailable: true,
          questions: [
            {
              id: 71,
              question: 'Who most likely is the listener?',
              options: {
                A: 'A school secretary',
                B: 'A farmer',
                C: 'A delivery driver',
                D: 'A restaurant manager'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 71–73 • Người nghe',
              spokenText: 'Who most likely is the listener? A restaurant manager.',
              memoryTip: 'Câu 71 → (D) | Quản lý nhà hàng (A restaurant manager)',
              translation: 'Câu hỏi: Người nghe có khả năng nhất là ai? → Đáp án (D): Một quản lý nhà hàng.',
              explanation: 'Đáp án khoanh trong đề là (D) A restaurant manager.'
            },
            {
              id: 72,
              question: 'What problem does the speaker mention?',
              options: {
                A: 'An employee is on vacation.',
                B: 'An item is not available.',
                C: 'The cost of an item has changed.',
                D: 'An order was processed incorrectly.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 71–73 • Vấn đề',
              spokenText: 'What problem does the speaker mention? An item is not available.',
              memoryTip: 'Câu 72 → (B) | Một mặt hàng hiện hết hàng / không có sẵn',
              translation: 'Câu hỏi: Người nói đề cập đến vấn đề gì? → Đáp án (B): Một mặt hàng không có sẵn.',
              explanation: 'Đáp án khoanh trong đề là (B) An item is not available.'
            },
            {
              id: 73,
              question: 'What does the speaker ask the listener to do?',
              options: {
                A: 'Confirm a flower choice',
                B: 'Approve a new delivery time',
                C: 'Submit a receipt',
                D: 'Call a different store'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 71–73 • Yêu cầu',
              spokenText: 'What does the speaker ask the listener to do? Confirm a flower choice.',
              memoryTip: 'Câu 73 → (A) | Xác nhận lựa chọn hoa (Confirm a flower choice)',
              translation: 'Câu hỏi: Người nói yêu cầu người nghe làm gì? → Đáp án (A): Xác nhận một lựa chọn hoa.',
              explanation: 'Đáp án khoanh trong đề là (A) Confirm a flower choice.'
            },
            {
              id: 74,
              question: 'What service does Prospective provide?',
              options: {
                A: 'Employee recruiting',
                B: 'Technology support',
                C: 'Digital marketing',
                D: 'Customized printing'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 74–76 • Dịch vụ',
              spokenText: 'What service does Prospective provide? Employee recruiting.',
              memoryTip: 'Câu 74 → (A) | Tuyển dụng nhân sự (Employee recruiting)',
              translation: 'Câu hỏi: Prospective cung cấp dịch vụ gì? → Đáp án (A): Tuyển dụng nhân viên.',
              explanation: 'Đáp án khoanh trong đề là (A) Employee recruiting.'
            },
            {
              id: 75,
              question: 'What recent improvement did Prospective make?',
              options: {
                A: 'It matches competitor prices.',
                B: 'It sends updates regularly.',
                C: 'It offers personalized consultations.',
                D: 'It provides international service.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 74–76 • Cải tiến',
              spokenText: 'What recent improvement did Prospective make? It sends updates regularly.',
              memoryTip: 'Câu 75 → (B) | Gửi cập nhật thường xuyên (sends updates regularly)',
              translation: 'Câu hỏi: Prospective gần đây đã có cải tiến gì? → Đáp án (B): Gửi các bản cập nhật thường xuyên.',
              explanation: 'Đáp án khoanh trong đề là (B) It sends updates regularly.'
            },
            {
              id: 76,
              question: 'How can the listeners try Prospective for free?',
              options: {
                A: 'By entering a contest',
                B: 'By calling a radio station',
                C: 'By visiting a business',
                D: 'By completing a survey'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 74–76 • Cách dùng thử',
              spokenText: 'How can the listeners try Prospective for free? By completing a survey.',
              memoryTip: 'Câu 76 → (D) | Hoàn thành khảo sát (completing a survey)',
              translation: 'Câu hỏi: Người nghe có thể dùng thử Prospective miễn phí bằng cách nào? → Đáp án (D): Bằng cách hoàn thành một khảo sát.',
              explanation: 'Đáp án khoanh trong đề là (D) By completing a survey.'
            },
            {
              id: 77,
              question: 'Who most likely is the speaker?',
              options: {
                A: 'A property inspector',
                B: 'A real estate agent',
                C: 'An electrician',
                D: 'An architect'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 77–79 • Nhân vật',
              spokenText: 'Who most likely is the speaker? A real estate agent.',
              memoryTip: 'Câu 77 → (B) | Nhân viên môi giới bất động sản (real estate agent)',
              translation: 'Câu hỏi: Người nói có khả năng nhất là ai? → Đáp án (B): Một nhân viên môi giới bất động sản.',
              explanation: 'Đáp án khoanh trong đề là (B) A real estate agent.'
            },
            {
              id: 78,
              question: 'What is the problem with a property?',
              options: {
                A: 'A roof is leaking.',
                B: 'A wall needs to be reinforced.',
                C: 'Some wiring needs to be updated.',
                D: 'Some windows need to be replaced.'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 77–79 • Vấn đề',
              spokenText: 'What is the problem with a property? Some wiring needs to be updated.',
              memoryTip: 'Câu 78 → (C) | Hệ thống dây điện cần nâng cấp (wiring needs to be updated)',
              translation: 'Câu hỏi: Bất động sản gặp vấn đề gì? → Đáp án (C): Một số đường dây điện cần được nâng cấp.',
              explanation: 'Đáp án khoanh trong đề là (C) Some wiring needs to be updated.'
            },
            {
              id: 79,
              question: 'What does the speaker imply when she says, "the process normally takes a long time"?',
              options: {
                A: 'This case may be an exception.',
                B: 'Hiring more workers is advisable.',
                C: 'A store opening may be delayed.',
                D: 'The listener should submit a form soon.'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 77–79 • Ngụ ý (Cần xác nhận)',
              spokenText: 'What does the speaker imply? A store opening may be delayed.',
              memoryTip: 'Câu 79 → (C) | Việc khai trương cửa hàng có thể bị trì hoãn (chờ xác nhận B/C)',
              translation: 'Câu hỏi: Người nói ngụ ý gì khi nói "quy trình thường mất nhiều thời gian"? → Đáp án tạm đặt (C): Việc mở cửa hàng có thể bị trì hoãn.',
              explanation: 'Lưu ý: Trên ảnh trang 51 cả (B) và (C) đều đang có vòng khoanh. Tạm ghi nhận (C) A store opening may be delayed — hãy xác nhận lại nếu đáp án đúng của bạn là (B).'
            },
            {
              id: 80,
              question: 'What type of work are the listeners training for?',
              options: {
                A: 'Construction',
                B: 'Real estate',
                C: 'Manufacturing',
                D: 'Truck driving'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 80–82 • Ngành nghề',
              spokenText: 'What type of work are the listeners training for? Truck driving.',
              memoryTip: 'Câu 80 → (D) | Lái xe tải (Truck driving)',
              translation: 'Câu hỏi: Người nghe đang được đào tạo cho công việc gì? → Đáp án (D): Lái xe tải.',
              explanation: 'Đáp án khoanh trong đề là (D) Truck driving.'
            },
            {
              id: 81,
              question: 'What recent change does the speaker mention?',
              options: {
                A: 'Inspections are taking place more frequently.',
                B: 'Information must be entered electronically.',
                C: 'A training course has been shortened.',
                D: 'Membership fees have decreased.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 80–82 • Thay đổi gần đây',
              spokenText: 'What recent change does the speaker mention? Information must be entered electronically.',
              memoryTip: 'Câu 81 → (B) | Thông tin phải nhập điện tử (entered electronically)',
              translation: 'Câu hỏi: Người nói đề cập đến thay đổi gần đây nào? → Đáp án (B): Thông tin phải được nhập bằng phương thức điện tử.',
              explanation: 'Đáp án khoanh trong đề là (B) Information must be entered electronically.'
            },
            {
              id: 82,
              question: 'According to the speaker, why is it a good time to enter a profession?',
              options: {
                A: 'Pay is high.',
                B: 'Schedules are flexible.',
                C: 'Certification requirements are not strict.',
                D: 'Technological innovations are expected.'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 80–82 • Lý do',
              spokenText: 'Why is it a good time to enter a profession? Pay is high.',
              memoryTip: 'Câu 82 → (A) | Mức lương cao (Pay is high)',
              translation: 'Câu hỏi: Theo người nói, tại sao đây là thời điểm tốt để bước vào nghề này? → Đáp án (A): Mức lương cao.',
              explanation: 'Đáp án khoanh trong đề là (A) Pay is high.'
            },
            {
              id: 83,
              question: 'What event is the speaker reporting on?',
              options: {
                A: 'A holiday parade',
                B: 'A speech by the city mayor',
                C: 'An opening ceremony',
                D: 'A building demolition'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 83–85 • Sự kiện',
              spokenText: 'What event is the speaker reporting on? An opening ceremony.',
              memoryTip: 'Câu 83 → (C) | Lễ khánh thành / khai trương (An opening ceremony)',
              translation: 'Câu hỏi: Người nói đang đưa tin về sự kiện gì? → Đáp án (C): Một buổi lễ khai trương/khánh thành.',
              explanation: 'Đáp án khoanh trong đề là (C) An opening ceremony.'
            },
            {
              id: 84,
              question: 'What news did officials share earlier in the year?',
              options: {
                A: 'Traffic was lighter than projected.',
                B: 'Work was being done faster than expected.',
                C: 'Additional workers would be hired.',
                D: 'A project budget was being revised.'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 83–85 • Tin tức',
              spokenText: 'What news did officials share earlier in the year? Work was being done faster than expected.',
              memoryTip: 'Câu 84 → (B) | Tiến độ nhanh hơn dự kiến (faster than expected)',
              translation: 'Câu hỏi: Các quan chức đã chia sẻ tin gì hồi đầu năm? → Đáp án (B): Công việc được thực hiện nhanh hơn dự kiến.',
              explanation: 'Đáp án khoanh trong đề là (B) Work was being done faster than expected.'
            },
            {
              id: 85,
              question: 'Who did the speaker interview?',
              options: {
                A: 'Some construction engineers',
                B: 'A local store owner',
                C: 'A government official',
                D: 'Some delivery drivers'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 83–85 • Nhân vật',
              spokenText: 'Who did the speaker interview? Some delivery drivers.',
              memoryTip: 'Câu 85 → (D) | Một số tài xế giao hàng (Some delivery drivers)',
              translation: 'Câu hỏi: Người nói đã phỏng vấn ai? → Đáp án (D): Một số tài xế giao hàng.',
              explanation: 'Đáp án khoanh trong đề là (D) Some delivery drivers.'
            },
            {
              id: 86,
              question: 'What industry does the speaker most likely work in?',
              options: {
                A: 'Finance',
                B: 'Advertising',
                C: 'Architecture',
                D: 'Technology'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 86–88 • Ngành nghề',
              spokenText: 'What industry does the speaker most likely work in? Technology.',
              memoryTip: 'Câu 86 → (D) | Ngành công nghệ (Technology)',
              translation: 'Câu hỏi: Người nói nhiều khả năng làm việc trong ngành nào nhất? → Đáp án (D): Công nghệ.',
              explanation: 'Đáp án khoanh trong đề là (D) Technology.'
            },
            {
              id: 87,
              question: 'What did the speaker learn yesterday?',
              options: {
                A: 'He will be promoted to a management position.',
                B: 'The funding for a project has increased.',
                C: 'A client asked for work to be completed early.',
                D: "A client complained about a company's service."
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 86–88 • Thông tin mới',
              spokenText: 'What did the speaker learn yesterday? A client asked for work to be completed early.',
              memoryTip: 'Câu 87 → (C) | Khách hàng yêu cầu hoàn thành sớm (completed early)',
              translation: 'Câu hỏi: Người nói biết được tin gì hôm qua? → Đáp án (C): Một khách hàng yêu cầu công việc được hoàn thành sớm.',
              explanation: 'Đáp án khoanh trong đề là (C) A client asked for work to be completed early.'
            },
            {
              id: 88,
              question: 'What does the speaker imply when he says, "you usually do excellent work"?',
              options: {
                A: 'He wants the listener to work on his team.',
                B: 'He is surprised that the listener made an error.',
                C: 'The listener is likely to receive a raise.',
                D: 'The listener should replace him as project manager.'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 86–88 • Ngụ ý',
              spokenText: 'What does the speaker imply? He wants the listener to work on his team.',
              memoryTip: 'Câu 88 → (A) | Muốn người nghe tham gia nhóm của mình (work on his team)',
              translation: 'Câu hỏi: Người nói ngụ ý gì khi nói "bạn thường làm việc rất xuất sắc"? → Đáp án (A): Anh ấy muốn người nghe làm việc trong nhóm của mình.',
              explanation: 'Đáp án khoanh trong đề là (A) He wants the listener to work on his team.'
            },
            {
              id: 89,
              question: 'What news does the speaker report?',
              options: {
                A: 'The company is planning to expand.',
                B: 'The company exceeded its sales target.',
                C: 'New computers will be distributed.',
                D: 'A business trip has been organized.'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 89–91 • Thông báo',
              spokenText: 'What news does the speaker report? The company is planning to expand.',
              memoryTip: 'Câu 89 → (A) | Công ty dự kiến mở rộng (planning to expand)',
              translation: 'Câu hỏi: Người nói thông báo tin tức gì? → Đáp án (A): Công ty đang có kế hoạch mở rộng.',
              explanation: 'Đáp án khoanh trong đề là (A) The company is planning to expand.'
            },
            {
              id: 90,
              question: 'What department do the listeners work in?',
              options: {
                A: 'Quality Control',
                B: 'Human Resources',
                C: 'Data Analytics',
                D: 'Customer Service'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 89–91 • Phòng ban',
              spokenText: 'What department do the listeners work in? Data Analytics.',
              memoryTip: 'Câu 90 → (C) | Phòng Phân tích Dữ liệu (Data Analytics)',
              translation: 'Câu hỏi: Người nghe làm việc ở phòng ban nào? → Đáp án (C): Phòng Phân tích Dữ liệu.',
              explanation: 'Đáp án khoanh trong đề là (C) Data Analytics.'
            },
            {
              id: 91,
              question: 'What does the speaker say he will do?',
              options: {
                A: 'Order some supplies',
                B: 'E-mail an agenda',
                C: 'Fix some software',
                D: 'Upload some files'
              },
              correctAnswer: 'D',
              grammarTag: 'Bài nói 89–91 • Hành động',
              spokenText: 'What does the speaker say he will do? Upload some files.',
              memoryTip: 'Câu 91 → (D) | Tải lên một số tệp tin (Upload some files)',
              translation: 'Câu hỏi: Người nói cho biết anh ấy sẽ làm gì? → Đáp án (D): Tải lên một số tập tin.',
              explanation: 'Trên đề đáp án (C) đã được gạch bỏ và khoanh chọn (D) Upload some files.'
            },
            {
              id: 92,
              question: 'What is being reported on?',
              options: {
                A: 'The purchase of a baseball team',
                B: 'The signing of a baseball player',
                C: 'The construction of a baseball stadium',
                D: 'The retirement of a baseball coach'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 92–94 • Chủ đề bản tin',
              spokenText: 'What is being reported on? The purchase of a baseball team.',
              memoryTip: 'Câu 92 → (A) | Việc mua lại đội bóng chày (purchase of a baseball team)',
              translation: 'Câu hỏi: Bản tin đang đưa tin về việc gì? → Đáp án (A): Thương vụ mua lại một đội bóng chày.',
              explanation: 'Đáp án khoanh trong đề là (A) The purchase of a baseball team.'
            },
            {
              id: 93,
              question: 'What does the speaker say Mr. Abalora is passionate about?',
              options: {
                A: 'Job creation',
                B: 'Community building',
                C: 'Local news reporting',
                D: 'Innovative thinking'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 92–94 • Chi tiết nhân vật',
              spokenText: 'What does the speaker say Mr. Abalora is passionate about? Community building.',
              memoryTip: 'Câu 93 → (B) | Đam mê xây dựng cộng đồng (Community building)',
              translation: 'Câu hỏi: Người nói cho biết ông Abalora đam mê điều gì? → Đáp án (B): Xây dựng cộng đồng.',
              explanation: 'Đáp án khoanh trong đề là (B) Community building.'
            },
            {
              id: 94,
              question: 'Why does the speaker say, "we\'ve been told that before"?',
              options: {
                A: 'To express doubt',
                B: 'To support a decision',
                C: 'To correct a colleague',
                D: 'To reinforce an instruction'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 92–94 • Ngụ ý',
              spokenText: "Why does the speaker say we've been told that before? To express doubt.",
              memoryTip: 'Câu 94 → (A) | Bày tỏ sự nghi ngờ (To express doubt)',
              translation: 'Câu hỏi: Tại sao người nói bảo "chúng ta từng nghe điều đó trước đây rồi"? → Đáp án (A): Để bày tỏ sự hoài nghi.',
              explanation: 'Đáp án khoanh trong đề là (A) To express doubt.'
            },
            {
              id: 95,
              question: 'Who are the listeners?',
              options: {
                A: 'Investors',
                B: 'Sales staff',
                C: 'Fitness trainers',
                D: 'Manufacturing executives'
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 95–97 (Biểu đồ doanh số)',
              graphicHtml: '<div class="q-graphic-title">Kolee Exercise Equipment Sales (95–97)</div><table class="q-graphic-table"><thead><tr><th>Equipment</th><th>Share</th></tr></thead><tbody><tr><td>Weight Lifting Benches</td><td>35%</td></tr><tr><td>Treadmills</td><td>30%</td></tr><tr><td>Exercise Bicycles</td><td>20%</td></tr><tr><td>Rowing Machines</td><td>15%</td></tr></tbody></table>',
              spokenText: 'Who are the listeners? Sales staff.',
              memoryTip: 'Câu 95 → (B) | Đội ngũ nhân viên bán hàng (Sales staff)',
              translation: 'Câu hỏi: Người nghe là ai? → Đáp án (B): Nhân viên bán hàng.',
              explanation: 'Đáp án khoanh trong đề là (B) Sales staff.'
            },
            {
              id: 96,
              question: 'What does the speaker hope will happen?',
              options: {
                A: 'The assembly process will be completed more efficiently.',
                B: "Customers will be told about Kolee's high-quality products.",
                C: 'Customers will use exercise bicycles rather than treadmills.',
                D: "Kolee's manufacturing will be done at a different plant."
              },
              correctAnswer: 'B',
              grammarTag: 'Bài nói 95–97 (Biểu đồ doanh số)',
              graphicHtml: '<div class="q-graphic-title">Kolee Exercise Equipment Sales (95–97)</div><table class="q-graphic-table"><thead><tr><th>Equipment</th><th>Share</th></tr></thead><tbody><tr><td>Weight Lifting Benches</td><td>35%</td></tr><tr><td>Treadmills</td><td>30%</td></tr><tr><td>Exercise Bicycles</td><td>20%</td></tr><tr><td>Rowing Machines</td><td>15%</td></tr></tbody></table>',
              spokenText: "What does the speaker hope will happen? Customers will be told about Kolee's high-quality products.",
              memoryTip: 'Câu 96 → (B) | Khách hàng biết đến sản phẩm chất lượng cao của Kolee',
              translation: 'Câu hỏi: Người nói hy vọng điều gì sẽ xảy ra? → Đáp án (B): Khách hàng sẽ được giới thiệu về các sản phẩm chất lượng cao của Kolee.',
              explanation: 'Đáp án khoanh trong đề là (B) Customers will be told about Kolee\'s high-quality products.'
            },
            {
              id: 97,
              question: 'Look at the graphic. What type of exercise equipment does the speaker say is new to the company?',
              options: {
                A: 'Rowing machines',
                B: 'Exercise bicycles',
                C: 'Treadmills',
                D: 'Weight lifting benches'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 95–97 (Biểu đồ doanh số)',
              graphicHtml: '<div class="q-graphic-title">Kolee Exercise Equipment Sales (95–97)</div><table class="q-graphic-table"><thead><tr><th>Equipment</th><th>Share</th></tr></thead><tbody><tr><td>Weight Lifting Benches</td><td>35%</td></tr><tr><td>Treadmills</td><td>30%</td></tr><tr><td>Exercise Bicycles</td><td>20%</td></tr><tr><td>Rowing Machines</td><td>15%</td></tr></tbody></table>',
              spokenText: 'What type of exercise equipment is new to the company? Rowing machines.',
              memoryTip: 'Câu 97 → (A) | Máy chèo thuyền - chiếm 15% (Rowing machines)',
              translation: 'Câu hỏi: Nhìn vào biểu đồ. Người nói cho biết loại thiết bị tập nào là mới đối với công ty? → Đáp án (A): Máy tập chèo thuyền (Rowing machines).',
              explanation: 'Đáp án khoanh trong đề là (A) Rowing machines.'
            },
            {
              id: 98,
              question: 'What is the speaker pleased to announce?',
              options: {
                A: 'A special exhibit',
                B: 'A new education director',
                C: 'Learning activities for teens',
                D: 'Discounted museum tickets'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 98–100 (Danh bạ nhân sự)',
              graphicHtml: '<div class="q-graphic-title">Education Office Staff Directory (98–100)</div><table class="q-graphic-table"><thead><tr><th>Department / Role</th><th>Name</th></tr></thead><tbody><tr><td>Online Activities</td><td>Sabine Klein</td></tr><tr><td>Camp Director</td><td>Ji-Soo Jeong</td></tr><tr><td>School Liaison</td><td>Carmen Ruiz</td></tr><tr><td>Adult Education</td><td>Brian Hughes</td></tr></tbody></table>',
              spokenText: 'What is the speaker pleased to announce? Learning activities for teens.',
              memoryTip: 'Câu 98 → (C) | Các hoạt động học tập cho thanh thiếu niên (teens)',
              translation: 'Câu hỏi: Người nói vui mừng thông báo điều gì? → Đáp án (C): Các hoạt động học tập dành cho thanh thiếu niên.',
              explanation: 'Đáp án khoanh trong đề là (C) Learning activities for teens.'
            },
            {
              id: 99,
              question: 'What does the speaker say about science camps?',
              options: {
                A: 'A registration deadline has changed.',
                B: 'No more spaces are available.',
                C: 'A payment plan has been added.',
                D: 'Some classes will be held in a different location.'
              },
              correctAnswer: 'A',
              grammarTag: 'Bài nói 98–100 (Danh bạ nhân sự)',
              graphicHtml: '<div class="q-graphic-title">Education Office Staff Directory (98–100)</div><table class="q-graphic-table"><thead><tr><th>Department / Role</th><th>Name</th></tr></thead><tbody><tr><td>Online Activities</td><td>Sabine Klein</td></tr><tr><td>Camp Director</td><td>Ji-Soo Jeong</td></tr><tr><td>School Liaison</td><td>Carmen Ruiz</td></tr><tr><td>Adult Education</td><td>Brian Hughes</td></tr></tbody></table>',
              spokenText: 'What does the speaker say about science camps? A registration deadline has changed.',
              memoryTip: 'Câu 99 → (A) | Hạn đăng ký đã thay đổi (registration deadline changed)',
              translation: 'Câu hỏi: Người nói cho biết gì về các trại khoa học? → Đáp án (A): Hạn chót đăng ký đã được thay đổi.',
              explanation: 'Đáp án khoanh trong đề là (A) A registration deadline has changed.'
            },
            {
              id: 100,
              question: 'Look at the graphic. Who can the listeners speak to by pressing seven?',
              options: {
                A: 'Sabine Klein',
                B: 'Ji-Soo Jeong',
                C: 'Carmen Ruiz',
                D: 'Brian Hughes'
              },
              correctAnswer: 'C',
              grammarTag: 'Bài nói 98–100 (Danh bạ nhân sự)',
              graphicHtml: '<div class="q-graphic-title">Education Office Staff Directory (98–100)</div><table class="q-graphic-table"><thead><tr><th>Department / Role</th><th>Name</th></tr></thead><tbody><tr><td>Online Activities</td><td>Sabine Klein</td></tr><tr><td>Camp Director</td><td>Ji-Soo Jeong</td></tr><tr><td>School Liaison</td><td>Carmen Ruiz</td></tr><tr><td>Adult Education</td><td>Brian Hughes</td></tr></tbody></table>',
              spokenText: 'Who can the listeners speak to by pressing seven? Carmen Ruiz.',
              memoryTip: 'Câu 100 → (C) | Carmen Ruiz - School Liaison',
              translation: 'Câu hỏi: Nhìn vào danh bạ. Người nghe có thể nói chuyện với ai bằng cách nhấn phím 7? → Đáp án (C): Carmen Ruiz (School Liaison).',
              explanation: 'Đáp án khoanh trong đề là (C) Carmen Ruiz.'
            }
          ]
        }
      ]
    },
    {
      partNumber: 5,
      category: 'reading',
      name: 'Part 5',
      vietnameseName: 'Incomplete Sentences (Hoàn thành câu)',
      questionRange: '101–130',
      description: 'Chọn từ hoặc cụm từ thích hợp nhất (A, B, C, D) để hoàn thành câu về ngữ pháp và từ vựng.',
      practices: [
        {
          id: 'part5-practice-1',
          title: 'Practice 1',
          rangeLabel: '101–130',
          isAvailable: true,
          questions: [
            {
              id: 101,
              question: 'When she held her last meeting, Ms. Toba ------- her sales staff to perform even better next quarter.',
              options: { A: 'encourage', B: 'is encouraging', C: 'encouraged', D: 'was encouraged' },
              correctAnswer: 'C',
              grammarTag: 'Thì quá khứ đơn (Chủ động)',
              memoryTip: 'held (QKĐ) + S chủ động → encouraged',
              translation: 'Khi tổ chức cuộc họp gần nhất, bà Toba đã khuyến khích đội ngũ bán hàng của mình đạt thành tích tốt hơn nữa trong quý tới.',
              explanation: 'Mệnh đề thời gian "When she held her last meeting" chia ở thì quá khứ đơn (held), nên mệnh đề chính cũng chia quá khứ đơn. Chủ ngữ "Ms. Toba" thực hiện hành động khuyến khích ("her sales staff" là tân ngữ), vì vậy dùng dạng chủ động "encouraged" (C), không dùng bị động (D).'
            },
            {
              id: 102,
              question: 'All staff have been informed ------- the proposed partnership with ERi Finance.',
              options: { A: 'for', B: 'about', C: 'to', D: 'at' },
              correctAnswer: 'B',
              grammarTag: 'Giới từ cố định',
              memoryTip: 'be informed about + N (được thông báo về)',
              translation: 'Toàn bộ nhân viên đã được thông báo về mối quan hệ đối tác được đề xuất với ERi Finance.',
              explanation: 'Cấu trúc cố định: "inform someone about/of something" (thông báo cho ai về điều gì). Ở dạng bị động là "be informed about...". Do đó chọn (B) about.'
            },
            {
              id: 103,
              question: 'On Friday, Mr. Nakamura will discuss ------- ideas for supporting busy waiters.',
              options: { A: 'his', B: 'him', C: 'himself', D: 'he' },
              correctAnswer: 'A',
              grammarTag: 'Tính từ sở hữu',
              memoryTip: 'his + ideas (Tính từ sở hữu + Danh từ)',
              translation: 'Vào thứ Sáu, ông Nakamura sẽ thảo luận về những ý tưởng của ông ấy nhằm hỗ trợ các nhân viên phục vụ bận rộn.',
              explanation: 'Phía sau chỗ trống là danh từ số nhiều "ideas", nên cần một tính từ sở hữu đứng trước để bổ nghĩa. "his" (của ông ấy) là đáp án đúng. (B) tân ngữ, (C) đại từ phản thân, (D) đại từ chủ ngữ đều sai.'
            },
            {
              id: 104,
              question: "The Forestry Commission was created to ------- the state's natural resources and wildlife.",
              options: { A: 'allow', B: 'manage', C: 'succeed', D: 'finish' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Động từ)',
              memoryTip: 'manage natural resources (quản lý tài nguyên)',
              translation: 'Ủy ban Lâm nghiệp được thành lập để quản lý tài nguyên thiên nhiên và động vật hoang dã của bang.',
              explanation: 'Xét nghĩa các động từ: (A) allow (cho phép), (B) manage (quản lý), (C) succeed (thành công), (D) finish (hoàn thành). "manage natural resources and wildlife" (quản lý tài nguyên thiên nhiên và động vật hoang dã) là hợp nghĩa nhất.'
            },
            {
              id: 105,
              question: 'By following established guidelines, construction workers will be able to complete their tasks -------.',
              options: { A: 'safety', B: 'safe', C: 'safeness', D: 'safely' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'complete their tasks + safely (V + O + Adv)',
              translation: 'Bằng cách tuân thủ các hướng dẫn đã đề ra, công nhân xây dựng sẽ có thể hoàn thành nhiệm vụ của mình một cách an toàn.',
              explanation: 'Cụm động từ "complete their tasks" đã đủ thành phần V + O, vị trí cuối câu cần một trạng từ để bổ nghĩa cho động từ "complete". Chọn (D) safely (một cách an toàn). (A) và (C) là danh từ, (B) là tính từ.'
            },
            {
              id: 106,
              question: 'With her numerous credentials, Dr. Kwan is highly ------- to teach medieval history at Maston University.',
              options: { A: 'arranged', B: 'ready', C: 'available', D: 'qualified' },
              correctAnswer: 'D',
              grammarTag: 'Cụm từ cố định',
              memoryTip: 'highly qualified to do (đủ trình độ cao để làm gì)',
              translation: 'Với nhiều bằng cấp và chứng chỉ, Tiến sĩ Kwan hoàn toàn đủ trình độ để giảng dạy lịch sử thời trung cổ tại Đại học Maston.',
              explanation: 'Cụm "be highly qualified to do something" nghĩa là có trình độ chuyên môn cao / đủ năng lực để làm gì, rất khớp với ngữ cảnh "numerous credentials" (nhiều bằng cấp).'
            },
            {
              id: 107,
              question: '------- at the annual technology conference is mandatory for all engineers at the Treemont Corporation.',
              options: { A: 'Attendance', B: 'Attend', C: 'Attends', D: 'Attended' },
              correctAnswer: 'A',
              grammarTag: 'Từ loại (Danh từ)',
              memoryTip: 'Attendance at + sự kiện + is mandatory',
              translation: 'Việc tham dự hội nghị công nghệ thường niên là bắt buộc đối với tất cả các kỹ sư tại Tập đoàn Treemont.',
              explanation: 'Chỗ trống đứng đầu câu làm chủ ngữ cho động từ "is mandatory", và phía sau có giới từ "at" nên phải dùng danh từ "Attendance" (sự tham dự).'
            },
            {
              id: 108,
              question: 'The café ------- features poets, folk singers, and drama groups on its stage.',
              options: { A: 'tightly', B: 'occasionally', C: 'vaguely', D: 'realistically' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'occasionally features (thỉnh thoảng có tiết mục)',
              translation: 'Quán cà phê thỉnh thoảng có sự góp mặt của các nhà thơ, ca sĩ dân gian và nhóm kịch trên sân khấu của mình.',
              explanation: 'Xét nghĩa trạng từ: (A) tightly (chặt chẽ), (B) occasionally (thỉnh thoảng), (C) vaguely (mơ hồ), (D) realistically (một cách thực tế). Chỉ (B) hợp ngữ cảnh chỉ tần suất hoạt động.'
            },
            {
              id: 109,
              question: 'Before the seminar began, attendees were assured ------- all scheduled presenters would appear.',
              options: { A: 'who', B: 'around', C: 'that', D: 'therefore' },
              correctAnswer: 'C',
              grammarTag: 'Liên từ mệnh đề',
              memoryTip: 'be assured that + S + V (được đảm bảo rằng)',
              translation: 'Trước khi hội thảo bắt đầu, những người tham dự đã được đảm bảo rằng tất cả các diễn giả theo lịch trình đều sẽ xuất hiện.',
              explanation: 'Cấu trúc "be assured that + S + V" (được đảm bảo rằng...). Phía sau là một mệnh đề hoàn chỉnh nên dùng liên từ "that" (C).'
            },
            {
              id: 110,
              question: 'Forever Pet has been a leader in bringing new products, ------- Fun Bone and Chew Right, to the market.',
              options: { A: 'however', B: 'furthermore', C: 'as if', D: 'such as' },
              correctAnswer: 'D',
              grammarTag: 'Cụm từ liệt kê',
              memoryTip: 'new products, such as A and B (như là...)',
              translation: 'Forever Pet luôn đi đầu trong việc đưa các sản phẩm mới, chẳng hạn như Fun Bone và Chew Right, ra thị trường.',
              explanation: '"Fun Bone and Chew Right" là hai ví dụ cụ thể cho "new products". Cụm "such as" (như là, chẳng hạn như) dùng để đưa ra ví dụ liệt kê.'
            },
            {
              id: 111,
              question: 'Ms. Turner is in charge of ------- the organization of records in the human services department.',
              options: { A: 'improve', B: 'improved', C: 'improving', D: 'improvement' },
              correctAnswer: 'C',
              grammarTag: 'Danh động từ (V-ing)',
              memoryTip: 'in charge of + V-ing + O (improving the organization)',
              translation: 'Bà Turner chịu trách nhiệm cải thiện việc sắp xếp hồ sơ tại phòng dịch vụ nhân sự.',
              explanation: 'Sau giới từ "of" phải là danh từ hoặc V-ing. Vì phía sau có tân ngữ trực tiếp ("the organization of records") không có giới từ nối, nên phải chọn danh động từ "improving" (C).'
            },
            {
              id: 112,
              question: 'Sheefon Bank clients always receive an e-mail or text ------- following any change to their account password.',
              options: { A: 'issue', B: 'alert', C: 'claim', D: 'member' },
              correctAnswer: 'B',
              grammarTag: 'Cụm danh từ (Collocation)',
              memoryTip: 'e-mail or text alert (cảnh báo qua email/tin nhắn)',
              translation: 'Khách hàng của Ngân hàng Sheefon luôn nhận được thông báo cảnh báo qua email hoặc tin nhắn sau bất kỳ thay đổi nào đối với mật khẩu tài khoản của họ.',
              explanation: 'Cụm danh từ thông dụng: "e-mail or text alert" (cảnh báo/thông báo qua email hoặc tin nhắn). Các đáp án khác: issue (vấn đề), claim (khiếu nại), member (thành viên) không hợp nghĩa.'
            },
            {
              id: 113,
              question: 'A drop in consumer demand has led to a ------- decrease in the production of large pickup trucks.',
              options: { A: 'remark', B: 'remarked', C: 'remarking', D: 'remarkable' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Tính từ)',
              memoryTip: 'a + remarkable + decrease (một mức giảm đáng kể)',
              translation: 'Sự sụt giảm nhu cầu của người tiêu dùng đã dẫn đến mức giảm đáng kể trong sản lượng xe bán tải cỡ lớn.',
              explanation: 'Giữa mạo từ "a" và danh từ "decrease" cần một tính từ bổ nghĩa cho danh từ. "remarkable" (đáng kể, rõ rệt) là tính từ duy nhất phù hợp.'
            },
            {
              id: 114,
              question: 'After coating the potatoes in flour and spices, chefs should place them ------- into the deep fryer.',
              options: { A: 'rarely', B: 'honestly', C: 'doubtfully', D: 'directly' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'place them directly into... (đặt trực tiếp vào)',
              translation: 'Sau khi tẩm khoai tây với bột và gia vị, đầu bếp nên cho chúng trực tiếp vào nồi chiên ngập dầu.',
              explanation: 'Xét nghĩa trạng từ: (A) rarely (hiếm khi), (B) honestly (thành thật), (C) doubtfully (nghi ngờ), (D) directly (trực tiếp). "place them directly into..." hợp nghĩa nhất.'
            },
            {
              id: 115,
              question: 'Several banks have released applications that allow ------- customers to pay bills easily by phone.',
              options: { A: 'their', B: 'they', C: 'them', D: 'themselves' },
              correctAnswer: 'A',
              grammarTag: 'Tính từ sở hữu',
              memoryTip: 'Several banks → their customers',
              translation: 'Một số ngân hàng đã phát hành các ứng dụng cho phép khách hàng của họ thanh toán hóa đơn dễ dàng qua điện thoại.',
              explanation: 'Trước danh từ "customers" cần tính từ sở hữu "their" (quy chiếu về chủ ngữ số nhiều "Several banks").'
            },
            {
              id: 116,
              question: 'The personnel department will ------- only those applicants who have five or more years of experience for the position.',
              options: { A: 'participate', B: 'consider', C: 'grant', D: 'make' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Động từ)',
              memoryTip: 'consider applicants (xem xét ứng viên)',
              translation: 'Phòng nhân sự sẽ chỉ xem xét những ứng viên có từ năm năm kinh nghiệm trở lên cho vị trí này.',
              explanation: 'Xét nghĩa: (A) participate (tham gia - đi với in), (B) consider (xem xét, cân nhắc), (C) grant (cấp, ban cho), (D) make (làm). "consider applicants" là cụm chuẩn.'
            },
            {
              id: 117,
              question: 'Employees of Belfore Electronics Ltd. are ------- involved in community-assistance programs.',
              options: { A: 'active', B: 'actively', C: 'activate', D: 'activity' },
              correctAnswer: 'B',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'are actively involved in (tích cực tham gia)',
              translation: 'Nhân viên của Công ty TNHH Điện tử Belfore tích cực tham gia vào các chương trình hỗ trợ cộng đồng.',
              explanation: 'Cấu trúc "be + adv + involved in..." (tích cực tham gia vào...). Cần trạng từ "actively" (B) đứng trước để bổ nghĩa cho tính từ/phân từ "involved".'
            },
            {
              id: 118,
              question: 'The executives at Macalter Equipment decided they would not ------- the contract without major changes.',
              options: { A: 'renew', B: 'consume', C: 'identify', D: 'resemble' },
              correctAnswer: 'A',
              grammarTag: 'Collocation kinh doanh',
              memoryTip: 'renew the contract (gia hạn hợp đồng)',
              translation: 'Các giám đốc điều hành tại Macalter Equipment đã quyết định họ sẽ không gia hạn hợp đồng nếu không có những thay đổi lớn.',
              explanation: 'Cụm từ quen thuộc trong TOEIC: "renew the contract" (gia hạn hợp đồng). Các lựa chọn khác không hợp nghĩa.'
            },
            {
              id: 119,
              question: 'Wet suits are made with a ------- layer of rubber that traps heat and keeps divers warm.',
              options: { A: 'protect', B: 'protects', C: 'protective', D: 'protectively' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Tính từ)',
              memoryTip: 'a + protective + layer (lớp bảo vệ)',
              translation: 'Đồ lặn được làm với một lớp cao su bảo vệ giúp giữ nhiệt và giữ ấm cho thợ lặn.',
              explanation: 'Giữa mạo từ "a" và danh từ "layer" cần một tính từ bổ nghĩa -> chọn (C) protective (có tính bảo vệ).'
            },
            {
              id: 120,
              question: 'Newcamp Services managers will meet to discuss the proposed ------- of three smaller branches into one large branch.',
              options: { A: 'security', B: 'bracket', C: 'connector', D: 'merger' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng kinh doanh',
              memoryTip: 'merger of 3 branches into 1 (sự sáp nhập)',
              translation: 'Các quản lý của Newcamp Services sẽ họp để thảo luận về việc sáp nhập ba chi nhánh nhỏ thành một chi nhánh lớn theo đề xuất.',
              explanation: 'Dựa vào cụm "three smaller branches into one large branch" (3 chi nhánh nhỏ thành 1 chi nhánh lớn), danh từ phù hợp nhất là "merger" (sự sáp nhập).'
            },
            {
              id: 121,
              question: "At Yarzen Technology, clients' records are ------- and can only be accessed by a small group of fund managers.",
              options: { A: 'confide', B: 'confidential', C: 'confidentially', D: 'confidentiality' },
              correctAnswer: 'B',
              grammarTag: 'Từ loại (Tính từ sau to-be)',
              memoryTip: 'records are confidential (hồ sơ được bảo mật)',
              translation: 'Tại Yarzen Technology, hồ sơ của khách hàng được bảo mật và chỉ một nhóm nhỏ các nhà quản lý quỹ mới có thể truy cập.',
              explanation: 'Sau động từ "are" cần một tính từ để miêu tả tính chất của "clients\' records" -> chọn (B) confidential (bảo mật, tuyệt mật).'
            },
            {
              id: 122,
              question: 'The featured panel at the NHJ Medical Conference will discuss recent ------- in online health-care services.',
              options: { A: 'memories', B: 'varieties', C: 'trends', D: 'rehearsals' },
              correctAnswer: 'C',
              grammarTag: 'Collocation danh từ',
              memoryTip: 'recent trends in... (xu hướng gần đây trong...)',
              translation: 'Hội đồng thảo luận chính tại Hội nghị Y khoa NHJ sẽ bàn về những xu hướng gần đây trong các dịch vụ chăm sóc sức khỏe trực tuyến.',
              explanation: 'Cụm "recent trends in..." (những xu hướng gần đây trong lĩnh vực...) rất tự nhiên và chính xác về nghĩa.'
            },
            {
              id: 123,
              question: "All of Millville's restaurants ------- several times a year by the city health department.",
              options: { A: 'inspect', B: 'inspected', C: 'are inspecting', D: 'are inspected' },
              correctAnswer: 'D',
              grammarTag: 'Bị động hiện tại đơn',
              memoryTip: 'restaurants + several times a year + by → are inspected',
              translation: 'Tất cả các nhà hàng ở Millville đều được sở y tế thành phố kiểm tra nhiều lần mỗi năm.',
              explanation: 'Chủ ngữ là vật ("restaurants") và có cụm "by the city health department" nên phải chia bị động. Trạng ngữ tần suất "several times a year" chỉ sự việc lặp lại định kỳ -> dùng bị động thì hiện tại đơn: "are inspected" (D).'
            },
            {
              id: 124,
              question: 'Sweet Sunlight Bakery has steadily built a ------- base of customers with its delicious cookies and cakes.',
              options: { A: 'brief', B: 'loyal', C: 'strict', D: 'careful' },
              correctAnswer: 'B',
              grammarTag: 'Collocation kinh doanh',
              memoryTip: 'a loyal base of customers (khách hàng trung thành)',
              translation: 'Tiệm bánh Sweet Sunlight đã từng bước xây dựng được một lượng khách hàng trung thành nhờ những chiếc bánh quy và bánh ngọt thơm ngon.',
              explanation: 'Cụm cố định trong kinh doanh: "a loyal base of customers" (lượng khách hàng trung thành).'
            },
            {
              id: 125,
              question: 'According to financial analysts, ------- in medical technology companies are expected to increase in value.',
              options: { A: 'invest', B: 'investing', C: 'invested', D: 'investments' },
              correctAnswer: 'D',
              grammarTag: 'Hòa hợp Chủ ngữ - Động từ',
              memoryTip: 'S số nhiều + are expected → investments',
              translation: 'Theo các nhà phân tích tài chính, các khoản đầu tư vào những công ty công nghệ y tế được kỳ vọng sẽ tăng giá trị.',
              explanation: 'Động từ chính của câu là "are expected" (chia số nhiều), nên chủ ngữ cũng phải là danh từ số nhiều -> chọn (D) investments (các khoản đầu tư).'
            },
            {
              id: 126,
              question: "The city's harbor is ------- to container ships and fishing vessels of all sizes.",
              options: { A: 'accessible', B: 'formal', C: 'reasonable', D: 'likely' },
              correctAnswer: 'A',
              grammarTag: 'Cấu trúc tính từ + giới từ',
              memoryTip: 'be accessible to + N (có thể tiếp cận / ra vào)',
              translation: 'Cảng của thành phố cho phép các tàu container và tàu đánh cá thuộc mọi kích cỡ ra vào dễ dàng.',
              explanation: 'Cấu trúc "be accessible to..." (có thể tiếp cận được / mở cửa cho...). Các tính từ formal, reasonable, likely không hợp ngữ cảnh.'
            },
            {
              id: 127,
              question: "Maya's Dancewear expanded its advertising markets, and sales have ------- increased.",
              options: { A: 'controlling', B: 'consequently', C: 'beneath', D: 'even though' },
              correctAnswer: 'B',
              grammarTag: 'Trạng từ liên kết',
              memoryTip: 'have + consequently + increased (kết quả là đã tăng)',
              translation: "Maya's Dancewear đã mở rộng các thị trường quảng cáo của mình, và kết quả là doanh số bán hàng đã tăng lên.",
              explanation: 'Giữa trợ động từ "have" và phân từ "increased" cần một trạng từ. "consequently" (do đó, kết quả là) vừa đúng từ loại vừa diễn tả đúng quan hệ nguyên nhân - kết quả.'
            },
            {
              id: 128,
              question: 'Dobson Ice Cream will not introduce any new flavors ------- the customer survey results are analyzed.',
              options: { A: 'around', B: 'until', C: 'despite', D: 'past' },
              correctAnswer: 'B',
              grammarTag: 'Liên từ thời gian',
              memoryTip: 'not ... until + mệnh đề (không ... cho đến khi)',
              translation: 'Dobson Ice Cream sẽ không giới thiệu bất kỳ hương vị mới nào cho đến khi kết quả khảo sát khách hàng được phân tích.',
              explanation: 'Phía sau chỗ trống là một mệnh đề hoàn chỉnh ("the customer survey results are analyzed") nên cần một liên từ. "until" (cho đến khi) phù hợp cả về ngữ pháp lẫn cấu trúc "not ... until ...".'
            },
            {
              id: 129,
              question: 'The renovated company gym ------- with free weights and exercise machines.',
              options: { A: 'will equip', B: 'to equip', C: 'has been equipped', D: 'is equipping' },
              correctAnswer: 'C',
              grammarTag: 'Bị động hiện tại hoàn thành',
              memoryTip: 'gym (vật) + with → has been equipped',
              translation: 'Phòng tập thể dục mới được cải tạo của công ty đã được trang bị tạ tay và máy tập thể dục.',
              explanation: 'Chủ ngữ "The renovated company gym" là vật không thể tự trang bị, mà phải "được trang bị" -> dùng câu bị động. Chỉ có (C) has been equipped là dạng bị động.'
            },
            {
              id: 130,
              question: '------- driving their cars, workers who travel to the town center should use the bus lines.',
              options: { A: 'Because of', B: 'Instead of', C: 'Whenever', D: 'Although' },
              correctAnswer: 'B',
              grammarTag: 'Cụm giới từ',
              memoryTip: 'Instead of + V-ing (thay vì làm gì)',
              translation: 'Thay vì tự lái ô tô, những nhân viên đi vào trung tâm thị trấn nên sử dụng các tuyến xe buýt.',
              explanation: 'Sau chỗ trống là cụm danh động từ "driving their cars", nên cần một giới từ hoặc cụm giới từ (loại C, D). Về nghĩa: "Instead of" (thay vì) phù hợp với lời khuyên chuyển từ lái xe riêng sang đi xe buýt.'
            }
          ]
        },
        {
          id: 'part5-practice-2',
          title: 'Practice 2',
          rangeLabel: '101–130',
          isAvailable: true,
          questions: [
            {
              id: 101,
              question: "Last week, three staff members ------- at the local library's book sale.",
              options: { A: 'volunteer', B: 'voluntary', C: 'volunteered', D: 'volunteering' },
              correctAnswer: 'C',
              grammarTag: 'Thì quá khứ đơn',
              memoryTip: 'Last week (QKĐ) → volunteered',
              translation: 'Tuần trước, ba nhân viên đã làm tình nguyện tại buổi bán sách của thư viện địa phương.',
              explanation: 'Trạng ngữ chỉ thời gian "Last week" (tuần trước) cho biết hành động đã xảy ra và kết thúc trong quá khứ. Chỗ trống cần một động từ chính chia thì quá khứ đơn, nên chọn (C) volunteered.'
            },
            {
              id: 102,
              question: 'In April, prices are expected to drop ------- 20 percent.',
              options: { A: 'with', B: 'on', C: 'since', D: 'by' },
              correctAnswer: 'D',
              grammarTag: 'Giới từ chỉ mức độ tăng/giảm',
              memoryTip: 'drop by + 20 percent (giảm đi bao nhiêu %)',
              translation: 'Vào tháng Tư, giá cả dự kiến sẽ giảm xuống 20 phần trăm.',
              explanation: 'Khi diễn tả mức độ tăng hoặc giảm bao nhiêu (số lượng hoặc phần trăm) sau các động từ như drop, decrease, increase, rise, ta dùng giới từ "by" (drop by 20 percent = giảm đi 20%).'
            },
            {
              id: 103,
              question: 'The project management software allows staff to handle many tasks by -------.',
              options: { A: 'themselves', B: 'them', C: 'they', D: 'theirs' },
              correctAnswer: 'A',
              grammarTag: 'Đại từ phản thân',
              memoryTip: 'by themselves (tự họ làm)',
              translation: 'Phần mềm quản lý dự án cho phép nhân viên tự mình xử lý nhiều đầu việc.',
              explanation: 'Cụm "by + đại từ phản thân" mang nghĩa "tự mình làm, không cần ai giúp". Vì "staff" ở đây chỉ tập thể nhân viên (số nhiều), ta chọn (A) themselves.'
            },
            {
              id: 104,
              question: 'Local manufacturers have ------- shipping times by hiring external shipping companies.',
              options: { A: 'attempted', B: 'reduced', C: 'weakened', D: 'finished' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Động từ)',
              memoryTip: 'reduced shipping times (rút ngắn thời gian giao hàng)',
              translation: 'Các nhà sản xuất địa phương đã cắt giảm thời gian vận chuyển bằng cách thuê các công ty giao nhận bên ngoài.',
              explanation: 'Xét nghĩa: (A) attempted (nỗ lực), (B) reduced (giảm bớt, rút ngắn), (C) weakened (làm suy yếu), (D) finished (hoàn thành). "reduced shipping times" (giảm thời gian vận chuyển) phù hợp nhất.'
            },
            {
              id: 105,
              question: "Gramwell Corporation may charge an ------- fee for last month's work.",
              options: { A: 'add', B: 'adding', C: 'additionally', D: 'additional' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Tính từ)',
              memoryTip: 'an + additional + fee (một khoản phí phụ thu)',
              translation: 'Tập đoàn Gramwell có thể tính thêm một khoản phí bổ sung cho công việc của tháng trước.',
              explanation: 'Giữa mạo từ "an" và danh từ "fee" cần một tính từ bổ nghĩa cho danh từ -> chọn (D) additional (bổ sung, thêm).'
            },
            {
              id: 106,
              question: 'Ms. Kang prefers to complete ------- current project before transferring to the finance department.',
              options: { A: 'herself', B: 'she', C: 'her', D: 'hers' },
              correctAnswer: 'C',
              grammarTag: 'Tính từ sở hữu',
              memoryTip: 'her + current project (dự án hiện tại của cô ấy)',
              translation: 'Cô Kang muốn hoàn thành dự án hiện tại của mình trước khi chuyển sang phòng tài chính.',
              explanation: 'Trước cụm danh từ "current project" cần một tính từ sở hữu quy chiếu về "Ms. Kang" -> chọn (C) her.'
            },
            {
              id: 107,
              question: 'There are ------- criteria that must be met for a password to be changed successfully.',
              options: { A: 'specific', B: 'to specify', C: 'specify', D: 'specifies' },
              correctAnswer: 'A',
              grammarTag: 'Từ loại (Tính từ)',
              memoryTip: 'specific + criteria (các tiêu chí cụ thể)',
              translation: 'Có những tiêu chí cụ thể cần phải đáp ứng để mật khẩu được thay đổi thành công.',
              explanation: 'Sau "There are" và đứng trước danh từ số nhiều "criteria" (các tiêu chí), ta cần một tính từ để bổ nghĩa -> chọn (A) specific (cụ thể).'
            },
            {
              id: 108,
              question: 'To assist the costume designers in preparing for the film, fabric samples can be sent to the ------- designer.',
              options: { A: 'leader', B: 'leads', C: 'led', D: 'lead' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng & Danh từ ghép',
              memoryTip: 'lead designer (nhà thiết kế chính)',
              translation: 'Để hỗ trợ các nhà thiết kế trang phục chuẩn bị cho bộ phim, các mẫu vải có thể được gửi đến nhà thiết kế trưởng.',
              explanation: 'Trước danh từ chỉ nghề nghiệp "designer" cần từ bổ nghĩa tạo cụm "lead designer" (nhà thiết kế chính / trưởng nhóm thiết kế). Không dùng "leader designer".'
            },
            {
              id: 109,
              question: 'The product presentation has been fully rehearsed, so it can be ------- any day next week.',
              options: { A: 'film', B: 'filmed', C: 'films', D: 'to film' },
              correctAnswer: 'B',
              grammarTag: 'Câu bị động với động từ khuyết thiếu',
              memoryTip: 'can be + filmed (có thể được quay hình)',
              translation: 'Buổi thuyết trình sản phẩm đã được diễn tập đầy đủ, nên nó có thể được ghi hình vào bất kỳ ngày nào trong tuần tới.',
              explanation: 'Chủ ngữ "it" (thay thế cho product presentation) không thể tự quay mà phải "được quay/ghi hình". Cấu trúc bị động với modal verb: "can be + V3/ed" -> chọn (B) filmed.'
            },
            {
              id: 110,
              question: "The new logo is part of a comprehensive effort to ------- the brand's identity and appeal to younger consumers.",
              options: { A: 'remind', B: 'refer', C: 'refresh', D: 'repeat' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng (Động từ)',
              memoryTip: "refresh the brand's identity (làm mới nhận diện thương hiệu)",
              translation: 'Logo mới là một phần trong nỗ lực toàn diện nhằm làm mới bản sắc thương hiệu và thu hút người tiêu dùng trẻ tuổi.',
              explanation: 'Xét nghĩa: (A) remind (nhắc nhở), (B) refer (tham khảo/đề cập), (C) refresh (làm mới), (D) repeat (lặp lại). "refresh the brand\'s identity" hợp nghĩa nhất với việc ra mắt logo mới.'
            },
            {
              id: 111,
              question: 'The latest sport utility vehicle from Bondon Automotive can carry eight people -------.',
              options: { A: 'comfortable', B: 'comfort', C: 'comfortably', D: 'comforting' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'carry eight people + comfortably (V + O + Adv)',
              translation: 'Mẫu xe thể thao đa dụng mới nhất của Bondon Automotive có thể chở tám người một cách thoải mái.',
              explanation: 'Cụm "can carry eight people" đã đầy đủ V + O, cuối câu cần một trạng từ bổ nghĩa cho động từ "carry" -> chọn (C) comfortably (một cách thoải mái).'
            },
            {
              id: 112,
              question: '------- deciding to replace the food-service provider, the management team conducted a survey of all employees.',
              options: { A: 'Before', B: 'Unless', C: 'Whether', D: 'Except' },
              correctAnswer: 'A',
              grammarTag: 'Giới từ / Liên từ + V-ing',
              memoryTip: 'Before + deciding (Trước khi quyết định...)',
              translation: 'Trước khi quyết định thay thế nhà cung cấp dịch vụ ăn uống, ban quản lý đã thực hiện một cuộc khảo sát toàn thể nhân viên.',
              explanation: 'Phía sau chỗ trống là V-ing ("deciding"). Xét nghĩa và ngữ pháp: "Before deciding..." (trước khi quyết định...) là hợp lý nhất về trình tự hành động.'
            },
            {
              id: 113,
              question: 'Although Mr. Cho was ------- about transferring to the Houston office, he is now working there confidently and productively.',
              options: { A: 'hesitate', B: 'hesitant', C: 'hesitation', D: 'hesitated' },
              correctAnswer: 'B',
              grammarTag: 'Từ loại (Tính từ sau to-be)',
              memoryTip: 'was + hesitant + about (do dự về việc gì)',
              translation: 'Mặc dù ông Cho từng do dự về việc chuyển đến văn phòng Houston, nhưng hiện tại ông đang làm việc ở đó một cách tự tin và hiệu quả.',
              explanation: 'Sau động từ "was" và trước giới từ "about" cần một tính từ -> cấu trúc "be hesitant about + V-ing/N" (lưỡng lự, do dự về...). Chọn (B) hesitant.'
            },
            {
              id: 114,
              question: 'The personnel office should be contacted about unpaid leave ------- supervisors cannot approve it.',
              options: { A: 'as', B: 'either', C: 'like', D: 'instead' },
              correctAnswer: 'A',
              grammarTag: 'Liên từ chỉ nguyên nhân',
              memoryTip: 'as + S + V (bởi vì)',
              translation: 'Cần liên hệ với phòng nhân sự về việc nghỉ phép không lương vì các giám sát viên không thể phê duyệt vấn đề này.',
              explanation: 'Chỗ trống nối hai mệnh đề hoàn chỉnh nên cần một liên từ. "as" (bởi vì) vừa đúng ngữ pháp vừa hợp nghĩa giải thích lý do phải liên hệ phòng nhân sự. (B) either, (C) like, (D) instead không nối hai mệnh đề theo nghĩa này.'
            },
            {
              id: 115,
              question: 'Yesterday the board voted to ------- with discussions about acquiring Atlasburg Financial.',
              options: { A: 'proceed', B: 'proceeded', C: 'proceeding', D: 'proceeds' },
              correctAnswer: 'A',
              grammarTag: 'Động từ nguyên mẫu sau to',
              memoryTip: 'voted to + proceed with (biểu quyết tiếp tục tiến hành)',
              translation: 'Hôm qua, hội đồng quản trị đã biểu quyết tiếp tục các cuộc thảo luận về việc mua lại Atlasburg Financial.',
              explanation: 'Sau "voted to" cần một động từ nguyên mẫu không chia (to + V-inf) -> chọn (A) proceed. Cụm "proceed with..." nghĩa là tiếp tục tiến hành.'
            },
            {
              id: 116,
              question: 'Robles Corporation encourages employees to work toward a ------- goal, rather than pursuing individual interests.',
              options: { A: 'common', B: 'regular', C: 'usual', D: 'plain' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng & Collocation',
              memoryTip: 'a common goal (một mục tiêu chung)',
              translation: 'Tập đoàn Robles khuyến khích nhân viên hướng tới một mục tiêu chung, thay vì theo đuổi lợi ích cá nhân.',
              explanation: 'Đối lập với "individual interests" (lợi ích cá nhân) là "a common goal" (một mục tiêu chung). Các đáp án regular (đều đặn), usual (thông thường), plain (đơn giản) không hợp nghĩa.'
            },
            {
              id: 117,
              question: 'The ------- in the brochure are an accurate representation of what guests staying at the resort can expect to find.',
              options: { A: 'image', B: 'images', C: 'imaged', D: 'imaging' },
              correctAnswer: 'B',
              grammarTag: 'Danh từ số nhiều & Hòa hợp S-V',
              memoryTip: 'The + images + are (Danh từ số nhiều đi với are)',
              translation: 'Những hình ảnh trong cuốn giới thiệu là sự mô tả chính xác về những gì khách lưu trú tại khu nghỉ dưỡng có thể kỳ vọng tìm thấy.',
              explanation: 'Sau mạo từ "The" cần danh từ làm chủ ngữ. Động từ chính chia số nhiều là "are", nên chủ ngữ cũng phải là danh từ số nhiều -> chọn (B) images.'
            },
            {
              id: 118,
              question: 'Current employees interested in the new managerial position should ------- about the internal hiring process.',
              options: { A: 'provide', B: 'inquire', C: 'evaluate', D: 'control' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng & Giới từ đi kèm',
              memoryTip: 'inquire about (hỏi thăm / tìm hiểu về)',
              translation: 'Các nhân viên hiện tại quan tâm đến vị trí quản lý mới nên hỏi tìm hiểu về quy trình tuyển dụng nội bộ.',
              explanation: 'Cụm "inquire about something" (hỏi thông tin về điều gì). Các động từ provide (cung cấp), evaluate (đánh giá), control (kiểm soát) là ngoại động từ không đi với "about" ở đây.'
            },
            {
              id: 119,
              question: 'Colleagues in the accounting department consider the matter closed and ------- cannot provide more input.',
              options: { A: 'large', B: 'consequently', C: 'very', D: 'anyone' },
              correctAnswer: 'B',
              grammarTag: 'Trạng từ liên kết',
              memoryTip: 'and consequently cannot... (và do đó không thể...)',
              translation: 'Các đồng nghiệp ở phòng kế toán coi vấn đề này đã khép lại và do đó không thể đóng góp thêm ý kiến.',
              explanation: 'Chỗ trống đứng giữa liên từ "and" và động từ khuyết thiếu "cannot" để nối kết quả từ vế trước -> cần trạng từ liên kết "consequently" (do đó, kết quả là).'
            },
            {
              id: 120,
              question: "The CEO hopes that the consultant's advice will ultimately ------- higher profits for the company.",
              options: { A: 'yield', B: 'submit', C: 'invent', D: 'resolve' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng (Động từ)',
              memoryTip: 'yield higher profits (mang lại lợi nhuận cao hơn)',
              translation: 'Giám đốc điều hành hy vọng rằng lời khuyên của chuyên gia tư vấn cuối cùng sẽ mang lại lợi nhuận cao hơn cho công ty.',
              explanation: 'Động từ "yield" trong ngữ cảnh kinh doanh nghĩa là mang lại, tạo ra (lợi nhuận, kết quả). Các từ submit (nộp), invent (phát minh), resolve (giải quyết) không hợp nghĩa.'
            },
            {
              id: 121,
              question: 'A team of experts is reviewing the contract from a financial ------- so please do not share it with the client yet.',
              options: { A: 'perspective', B: 'belief', C: 'movement', D: 'proportion' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng & Cụm cố định',
              memoryTip: 'from a financial perspective (dưới góc độ tài chính)',
              translation: 'Một nhóm chuyên gia đang xem xét hợp đồng dưới góc độ tài chính, vì vậy vui lòng chưa chia sẻ nó với khách hàng.',
              explanation: 'Cụm cố định rất phổ biến trong TOEIC: "from a ... perspective" (từ góc độ / khía cạnh ...). Chọn (A) perspective.'
            },
            {
              id: 122,
              question: 'To prevent noise that is distracting to performers, the lobby gift shop is ------- open during performances.',
              options: { A: 'almost', B: 'even', C: 'never', D: 'soon' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'is never open during performances (không bao giờ mở cửa)',
              translation: 'Để tránh tiếng ồn gây mất tập trung cho các nghệ sĩ biểu diễn, cửa hàng quà tặng ở sảnh không bao giờ mở cửa trong suốt các buổi diễn.',
              explanation: 'Dựa vào vế đầu "To prevent noise that is distracting to performers" (để ngăn tiếng ồn), cửa hàng phải đóng cửa / không mở cửa -> chọn (C) never.'
            },
            {
              id: 123,
              question: 'Zuper Brite lightbulbs ------- reduce energy consumption when compared with standard incandescent lightbulbs.',
              options: { A: 'great', B: 'greater', C: 'greatest', D: 'greatly' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'greatly + reduce (giảm đáng kể)',
              translation: 'Bóng đèn Zuper Brite giúp giảm đáng kể mức tiêu thụ năng lượng khi so sánh với bóng đèn sợi đốt thông thường.',
              explanation: 'Đứng giữa chủ ngữ "lightbulbs" và động từ thường "reduce", ta cần một trạng từ bổ nghĩa cho động từ -> chọn (D) greatly (rất nhiều, đáng kể).'
            },
            {
              id: 124,
              question: "The airport's proposed ------- project will include two remodeled terminals and an updated transportation system.",
              options: { A: 'encouragement', B: 'modernization', C: 'assistant', D: 'importance' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Danh từ ghép)',
              memoryTip: 'modernization project (dự án hiện đại hóa)',
              translation: 'Dự án hiện đại hóa được đề xuất của sân bay sẽ bao gồm hai nhà ga được cải tạo và một hệ thống giao thông được nâng cấp.',
              explanation: 'Các chi tiết "two remodeled terminals" và "updated transportation system" cho thấy đây là dự án nâng cấp, hiện đại hóa -> chọn (B) modernization.'
            },
            {
              id: 125,
              question: "Market Research is the ------- of the company concerned with better understanding our clients' needs.",
              options: { A: 'divisional', B: 'divisible', C: 'division', D: 'divide' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Danh từ)',
              memoryTip: 'the division of the company (bộ phận của công ty)',
              translation: 'Nghiên cứu thị trường là bộ phận của công ty phụ trách việc hiểu rõ hơn nhu cầu của khách hàng.',
              explanation: 'Giữa mạo từ "the" và giới từ "of" cần một danh từ. "division" (bộ phận, phòng ban) là đáp án đúng (C).'
            },
            {
              id: 126,
              question: 'Mr. Tanaka was so pleased by the quarterly performance report ------- he canceled the weekly updates.',
              options: { A: 'in case', B: 'which', C: 'that', D: 'seldom' },
              correctAnswer: 'C',
              grammarTag: 'Cấu trúc so ... that',
              memoryTip: 'so + pleased + that + S + V (hài lòng đến nỗi mà)',
              translation: 'Ông Tanaka hài lòng với báo cáo hiệu suất hàng quý đến nỗi ông đã hủy các buổi cập nhật hàng tuần.',
              explanation: 'Cấu trúc quen thuộc: "so + tính từ + that + mệnh đề" (quá ... đến nỗi mà...). Do đó chọn (C) that.'
            },
            {
              id: 127,
              question: "Quincycom's price increase is justifiable ------- there is an improvement in the quality of the Internet service we receive.",
              options: { A: 'whereas', B: 'likewise', C: 'because of', D: 'only if' },
              correctAnswer: 'D',
              grammarTag: 'Liên từ điều kiện',
              memoryTip: 'only if + S + V (chỉ khi / với điều kiện là)',
              translation: 'Việc tăng giá của Quincycom chỉ có thể chấp nhận được nếu có sự cải thiện về chất lượng dịch vụ Internet mà chúng ta nhận được.',
              explanation: 'Phía sau chỗ trống là một mệnh đề ("there is an improvement..."), loại (C) because of (giới từ) và (B) likewise (trạng từ). Giữa (A) whereas (trong khi) và (D) only if (chỉ khi / miễn là), (D) đúng về logic điều kiện.'
            },
            {
              id: 128,
              question: "The chart attached to this e-mail presents a ------- of Vivasyco's latest smartphone with a model from Eustace Tech.",
              options: { A: 'comparison', B: 'pronouncement', C: 'guideline', D: 'publicity' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng (Danh từ)',
              memoryTip: 'a comparison of A with B (sự so sánh A với B)',
              translation: 'Biểu đồ đính kèm trong email này trình bày sự so sánh giữa mẫu điện thoại thông minh mới nhất của Vivasyco với một mẫu của Eustace Tech.',
              explanation: 'Dựa vào cấu trúc "a ------- of [sản phẩm A] with [sản phẩm B]", danh từ phù hợp nhất là "comparison" (sự so sánh).'
            },
            {
              id: 129,
              question: "It is the catering director's ------- to inform the chef of the intended menu well in advance of the event.",
              options: { A: 'obliged', B: 'obligated', C: 'obligatory', D: 'obligation' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Danh từ sau sở hữu cách)',
              memoryTip: "director's + obligation (nghĩa vụ / trách nhiệm của giám đốc)",
              translation: 'Thông báo cho đầu bếp về thực đơn dự kiến từ rất sớm trước sự kiện là trách nhiệm của giám đốc dịch vụ ăn uống.',
              explanation: 'Sau sở hữu cách "catering director\'s" phải là một danh từ -> chọn (D) obligation (nghĩa vụ, trách nhiệm).'
            },
            {
              id: 130,
              question: "Given her experience in health care, Ms. Chung is ------- well suited to manage the company's wellness program.",
              options: { A: 'formerly', B: 'expectantly', C: 'particularly', D: 'avoidably' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'particularly well suited (đặc biệt phù hợp)',
              translation: 'Với kinh nghiệm trong lĩnh vực chăm sóc sức khỏe, cô Chung đặc biệt phù hợp để quản lý chương trình chăm sóc sức khỏe của công ty.',
              explanation: 'Xét nghĩa: (A) formerly (trước đây), (B) expectantly (đầy mong đợi), (C) particularly (đặc biệt là), (D) avoidably (có thể tránh được). "particularly well suited" (đặc biệt phù hợp) là cụm tự nhiên nhất.'
            }
          ]
        },
        {
          id: 'part5-practice-3',
          title: 'Practice 3',
          rangeLabel: '101–130',
          isAvailable: true,
          questions: [
            {
              id: 101,
              question: 'Mougey Fine Gifts is known for its large range of ------- goods.',
              options: { A: 'regional', B: 'regionally', C: 'region', D: 'regions' },
              correctAnswer: 'A',
              grammarTag: 'Từ loại (Tính từ)',
              memoryTip: 'regional + goods (hàng hóa địa phương / vùng miền)',
              translation: 'Mougey Fine Gifts nổi tiếng với nhiều loại mặt hàng đặc sản vùng miền phong phú.',
              explanation: 'Phía trước danh từ số nhiều "goods" (hàng hóa) cần một tính từ bổ nghĩa -> chọn (A) regional (thuộc vùng miền, địa phương).'
            },
            {
              id: 102,
              question: 'Income levels are rising in the ------- and surrounding areas.',
              options: { A: 'family', B: 'world', C: 'company', D: 'city' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng (Danh từ)',
              memoryTip: 'in the city and surrounding areas (trong thành phố và vùng lân cận)',
              translation: 'Mức thu nhập đang tăng lên trong thành phố và các khu vực lân cận.',
              explanation: 'Cụm địa lý tự nhiên đi kèm "and surrounding areas" (và các khu vực xung quanh) là "in the city" (trong thành phố) -> chọn (D) city.'
            },
            {
              id: 103,
              question: 'Since we had a recent rate change, expect ------- next electricity bill to be slightly lower.',
              options: { A: 'you', B: 'yours', C: 'yourself', D: 'your' },
              correctAnswer: 'D',
              grammarTag: 'Tính từ sở hữu',
              memoryTip: 'your + next electricity bill (hóa đơn tiền điện tiếp theo của bạn)',
              translation: 'Vì chúng tôi vừa có sự điều chỉnh giá gần đây, hãy kỳ vọng hóa đơn tiền điện tiếp theo của bạn sẽ thấp hơn một chút.',
              explanation: 'Trước cụm danh từ "next electricity bill" cần một tính từ sở hữu -> chọn (D) your.'
            },
            {
              id: 104,
              question: 'Hotel guests have a lovely view of the ocean ------- the south-facing windows.',
              options: { A: 'up', B: 'except', C: 'onto', D: 'through' },
              correctAnswer: 'D',
              grammarTag: 'Giới từ chỉ phương hướng/không gian',
              memoryTip: 'view of the ocean through the windows (nhìn ra biển qua cửa sổ)',
              translation: 'Khách lưu trú tại khách sạn có tầm nhìn tuyệt đẹp ra đại dương qua các ô cửa sổ hướng nam.',
              explanation: 'Nhìn xuyên qua khung cửa sổ dùng giới từ "through" (qua, xuyên qua) -> chọn (D) through.'
            },
            {
              id: 105,
              question: 'Mr. Kim would like ------- a meeting about the Jasper account as soon as possible.',
              options: { A: 'to arrange', B: 'arranging', C: 'having arranged', D: 'arrangement' },
              correctAnswer: 'A',
              grammarTag: 'Cấu trúc would like + to V',
              memoryTip: 'would like + to arrange (muốn sắp xếp)',
              translation: 'Ông Kim muốn sắp xếp một cuộc họp về khách hàng Jasper càng sớm càng tốt.',
              explanation: 'Cấu trúc cố định: "would like + to V-inf" (muốn làm gì) -> chọn (A) to arrange.'
            },
            {
              id: 106,
              question: 'The factory is ------- located near the train station.',
              options: { A: 'regularly', B: 'conveniently', C: 'brightly', D: 'collectively' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng & Collocation (Trạng từ)',
              memoryTip: 'conveniently located near... (tọa lạc thuận tiện gần...)',
              translation: 'Nhà máy nằm ở vị trí thuận tiện gần ga tàu.',
              explanation: 'Cụm từ quen thuộc trong mô tả địa điểm TOEIC: "conveniently located" (nằm ở vị trí thuận tiện). Các từ regularly (thường xuyên), brightly (tươi sáng), collectively (tập thể) không hợp nghĩa.'
            },
            {
              id: 107,
              question: 'Because of transportation ------- due to winter weather, some conference participants may arrive late.',
              options: { A: 'are delayed', B: 'to delay', C: 'delays', D: 'had delayed' },
              correctAnswer: 'C',
              grammarTag: 'Danh từ sau giới từ kép',
              memoryTip: 'Because of + transportation delays (vì sự chậm trễ giao thông)',
              translation: 'Do sự chậm trễ về giao thông vì thời tiết mùa đông, một số người tham dự hội nghị có thể đến muộn.',
              explanation: 'Sau cụm giới từ "Because of" phải là danh từ hoặc cụm danh từ, không thể dùng động từ chia thì hay to-V -> chọn danh từ số nhiều (C) delays tạo cụm "transportation delays".'
            },
            {
              id: 108,
              question: 'Proper maintenance of your heating equipment ensures that small issues can be fixed ------- they become big ones.',
              options: { A: 'as a result', B: 'in addition', C: 'although', D: 'before' },
              correctAnswer: 'D',
              grammarTag: 'Liên từ chỉ thời gian',
              memoryTip: 'fixed before they become big ones (sửa trước khi trở nên nghiêm trọng)',
              translation: 'Việc bảo dưỡng đúng cách thiết bị sưởi đảm bảo rằng các sự cố nhỏ có thể được khắc phục trước khi chúng trở thành vấn đề lớn.',
              explanation: 'Chỗ trống nối hai mệnh đề và diễn tả trình tự thời gian: sửa sự cố nhỏ TRƯỚC KHI chúng biến thành sự cố lớn -> chọn liên từ (D) before.'
            },
            {
              id: 109,
              question: 'The information on the Web site of Croyell Decorators is ------- organized.',
              options: { A: 'clear', B: 'clearing', C: 'clearest', D: 'clearly' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'is + clearly + organized (được sắp xếp một cách rõ ràng)',
              translation: 'Thông tin trên trang web của Croyell Decorators được sắp xếp một cách rõ ràng.',
              explanation: 'Giữa động từ to-be "is" và phân từ/tính từ "organized" cần một trạng từ bổ nghĩa -> chọn (D) clearly.'
            },
            {
              id: 110,
              question: 'The Copley Corporation is frequently ------- as a company that employs workers from all over the world.',
              options: { A: 'recognized', B: 'permitted', C: 'prepared', D: 'controlled' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng & Cấu trúc bị động',
              memoryTip: 'be recognized as... (được công nhận / biết đến là...)',
              translation: 'Tập đoàn Copley thường được biết đến như một công ty tuyển dụng nhân sự từ khắp nơi trên thế giới.',
              explanation: 'Cấu trúc "be recognized as..." mang nghĩa "được công nhận / được biết đến như là...". Các động từ permitted (cho phép), prepared (chuẩn bị), controlled (kiểm soát) không hợp nghĩa.'
            },
            {
              id: 111,
              question: 'Payments made ------- 4:00 P.M. will be processed on the following business day.',
              options: { A: 'later', B: 'after', C: 'than', D: 'often' },
              correctAnswer: 'B',
              grammarTag: 'Giới từ chỉ thời gian',
              memoryTip: 'after 4:00 P.M. (sau 4 giờ chiều)',
              translation: 'Các khoản thanh toán được thực hiện sau 4:00 chiều sẽ được xử lý vào ngày làm việc tiếp theo.',
              explanation: 'Trước mốc thời gian cụ thể "4:00 P.M." cần một giới từ chỉ thời gian -> chọn (B) after (sau).'
            },
            {
              id: 112,
              question: 'Greenfiddle Water Treatment hires engineers who have ------- mathematics skills.',
              options: { A: 'adjusted', B: 'advanced', C: 'eager', D: 'faithful' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng & Collocation',
              memoryTip: 'advanced mathematics skills (kỹ năng toán học nâng cao)',
              translation: 'Công ty Xử lý Nước Greenfiddle tuyển dụng các kỹ sư có kỹ năng toán học chuyên sâu.',
              explanation: 'Xét nghĩa tính từ: (A) adjusted (được điều chỉnh), (B) advanced (nâng cao, trình độ cao), (C) eager (háo hức), (D) faithful (trung thành). "advanced skills" là cụm chuẩn.'
            },
            {
              id: 113,
              question: 'After ------- the neighborhood, Mr. Park decided not to move his cafe to Thomasville.',
              options: { A: 'evaluation', B: 'evaluate', C: 'evaluating', D: 'evaluated' },
              correctAnswer: 'C',
              grammarTag: 'Danh động từ sau giới từ',
              memoryTip: 'After + evaluating + O (Sau khi đánh giá khu vực)',
              translation: 'Sau khi đánh giá khu vực lân cận, ông Park đã quyết định không chuyển quán cà phê của mình tới Thomasville.',
              explanation: 'Sau giới từ "After" cần V-ing hoặc danh từ. Vì phía sau có tân ngữ trực tiếp "the neighborhood" (không có giới từ of), phải chọn danh động từ (C) evaluating.'
            },
            {
              id: 114,
              question: 'The average precipitation in Campos ------- the past three years has been 22.7 centimeters.',
              options: { A: 'on', B: 'for', C: 'to', D: 'under' },
              correctAnswer: 'B',
              grammarTag: 'Giới từ với thì hiện tại hoàn thành',
              memoryTip: 'for the past three years (trong suốt 3 năm qua)',
              translation: 'Lượng mưa trung bình ở Campos trong ba năm qua là 22,7 cm.',
              explanation: 'Với khoảng thời gian đi kèm thì hiện tại hoàn thành ("has been"), ta dùng giới từ "for" (trong khoảng...): "for the past three years".'
            },
            {
              id: 115,
              question: 'Improving efficiency at Perwon Manufacturing will require a ------- revision of existing processes.',
              options: { A: 'create', B: 'creativity', C: 'creation', D: 'creative' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Tính từ)',
              memoryTip: 'a + creative + revision (sự sửa đổi sáng tạo)',
              translation: 'Việc cải thiện hiệu suất tại Perwon Manufacturing sẽ đòi hỏi một sự chỉnh sửa mang tính sáng tạo đối với các quy trình hiện có.',
              explanation: 'Giữa mạo từ "a" và danh từ "revision" cần một tính từ bổ nghĩa -> chọn (D) creative (sáng tạo).'
            },
            {
              id: 116,
              question: 'Conference attendees will share accommodations ------- they submit a special request for a single room.',
              options: { A: 'even', B: 'unless', C: 'similarly', D: 'also' },
              correctAnswer: 'B',
              grammarTag: 'Liên từ điều kiện phủ định',
              memoryTip: 'unless + S + V (trừ khi...)',
              translation: 'Những người tham dự hội nghị sẽ ở ghép phòng trừ khi họ gửi yêu cầu đặc biệt xin phòng đơn.',
              explanation: 'Chỗ trống nối hai mệnh đề hoàn chỉnh nên cần liên từ. "unless" (trừ khi / nếu không) diễn đạt đúng điều kiện ngoại lệ.'
            },
            {
              id: 117,
              question: 'To receive -------, please be sure the appropriate box is checked on the magazine order form.',
              options: { A: 'renew', B: 'renewed', C: 'renewals', D: 'to renew' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Danh từ làm tân ngữ)',
              memoryTip: 'To receive + renewals (để nhận các đợt gia hạn)',
              translation: 'Để nhận được gia hạn tự động, vui lòng đảm bảo ô thích hợp đã được đánh dấu trên mẫu đặt mua tạp chí.',
              explanation: 'Sau ngoại động từ "receive" cần một danh từ làm tân ngữ -> chọn danh từ số nhiều (C) renewals (sự gia hạn / các bản gia hạn).'
            },
            {
              id: 118,
              question: 'Donations to the Natusi Wildlife Reserve rise when consumers feel ------- about the economy.',
              options: { A: 'careful', B: 'helpful', C: 'confident', D: 'durable' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng & Giới từ đi kèm',
              memoryTip: 'feel confident about... (cảm thấy tin tưởng / lạc quan về)',
              translation: 'Các khoản đóng góp cho Khu bảo tồn Động vật Hoang dã Natusi tăng lên khi người tiêu dùng cảm thấy lạc quan về nền kinh tế.',
              explanation: 'Tính từ "confident" đi với giới từ "about" (tin tưởng, lạc quan về điều gì). Các tính từ careful, helpful, durable không hợp nghĩa kinh tế.'
            },
            {
              id: 119,
              question: "When ------- applied, Tilda's Restorative Cream reduces the appearance of fine lines and wrinkles.",
              options: { A: 'consistent', B: 'consist', C: 'consistently', D: 'consisting' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'When + consistently + applied (khi được thoa đều đặn)',
              translation: 'Khi được sử dụng đều đặn, kem phục hồi Tilda giúp làm giảm sự xuất hiện của các nếp nhăn mảnh và nếp nhăn sâu.',
              explanation: 'Trong mệnh đề rút gọn "When ------- applied", trước quá khứ phân từ "applied" cần trạng từ bổ nghĩa -> chọn (C) consistently (một cách đều đặn, nhất quán).'
            },
            {
              id: 120,
              question: 'The marketing director confirmed that the new software program would be ready to ------- by November 1.',
              options: { A: 'launch', B: 'facilitate', C: 'arise', D: 'exert' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng (Động từ)',
              memoryTip: 'ready to launch (sẵn sàng ra mắt/phát hành)',
              translation: 'Giám đốc tiếp thị xác nhận rằng chương trình phần mềm mới sẽ sẵn sàng ra mắt trước ngày 1 tháng 11.',
              explanation: 'Xét nghĩa: (A) launch (ra mắt, tung ra thị trường), (B) facilitate (tạo điều kiện - cần tân ngữ), (C) arise (nảy sinh), (D) exert (nỗ lực/tác động). "ready to launch" chuẩn ngữ cảnh phần mềm.'
            },
            {
              id: 121,
              question: 'Satinesse Seat Covers will refund your order ------- you are not completely satisfied.',
              options: { A: 'if', B: 'yet', C: 'until', D: 'neither' },
              correctAnswer: 'A',
              grammarTag: 'Liên từ điều kiện',
              memoryTip: 'refund your order if... (hoàn tiền đơn hàng nếu...)',
              translation: 'Satinesse Seat Covers sẽ hoàn tiền đơn hàng của bạn nếu bạn không hoàn toàn hài lòng.',
              explanation: 'Diễn tả điều kiện hoàn tiền dùng liên từ (A) if (nếu).'
            },
            {
              id: 122,
              question: 'In the last five years, production at the Harris facility has almost doubled in -------.',
              options: { A: 'majority', B: 'edition', C: 'volume', D: 'economy' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng & Cụm cố định',
              memoryTip: 'doubled in volume (tăng gấp đôi về sản lượng)',
              translation: 'Trong năm năm qua, sản lượng tại cơ sở Harris đã tăng gần gấp đôi về khối lượng.',
              explanation: 'Cụm cố định trong sản xuất kinh doanh: "double in volume" (tăng gấp đôi về sản lượng/khối lượng).'
            },
            {
              id: 123,
              question: 'Ms. Tsai will ------- the installation of the new workstations with the vendor.',
              options: { A: 'coordinated', B: 'to coordinate', C: 'coordination', D: 'be coordinating' },
              correctAnswer: 'D',
              grammarTag: 'Thì Tương lai tiếp diễn',
              memoryTip: 'will + be coordinating (sẽ phụ trách điều phối)',
              translation: 'Cô Tsai sẽ điều phối việc lắp đặt các trạm làm việc mới cùng với nhà cung cấp.',
              explanation: 'Sau động từ khuyết thiếu "will" phải là động từ nguyên mẫu (V-inf). Trong 4 đáp án chỉ có (D) be coordinating là đúng cấu trúc sau "will" (thì tương lai tiếp diễn).'
            },
            {
              id: 124,
              question: 'An upgrade in software would ------- increase the productivity of our administrative staff.',
              options: { A: 'significantly', B: 'persuasively', C: 'proficiently', D: 'gladly' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'significantly increase (tăng lên đáng kể)',
              translation: 'Việc nâng cấp phần mềm sẽ làm tăng đáng kể năng suất của đội ngũ nhân viên hành chính.',
              explanation: 'Trạng từ thường đi với "increase" để chỉ mức độ lớn là "significantly" (một cách đáng kể) -> chọn (A).'
            },
            {
              id: 125,
              question: "The Rustic Diner's chef does allow patrons to make menu -------.",
              options: { A: 'substituted', B: 'substituting', C: 'substitutions', D: 'substitute' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Danh từ số nhiều)',
              memoryTip: 'make menu substitutions (thay đổi món trong thực đơn)',
              translation: 'Đầu bếp của Rustic Diner cho phép thực khách thay đổi các món trong thực đơn.',
              explanation: 'Sau động từ "make" và danh từ bổ nghĩa "menu", cần một danh từ đếm được số nhiều làm tân ngữ (vì không có mạo từ a/an) -> chọn (C) substitutions (sự thay thế).'
            },
            {
              id: 126,
              question: 'Ms. Rodriguez noted that it is important to ------- explicit policies regarding the use of company computers.',
              options: { A: 'inform', B: 'succeed', C: 'estimate', D: 'establish' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng & Collocation',
              memoryTip: 'establish explicit policies (ban hành/thiết lập chính sách rõ ràng)',
              translation: 'Bà Rodriguez lưu ý rằng điều quan trọng là phải thiết lập các chính sách rõ ràng liên quan đến việc sử dụng máy tính công ty.',
              explanation: 'Collocation chuẩn: "establish policies" (thiết lập / ban hành chính sách). Các từ inform (thông báo), succeed (thành công), estimate (ước tính) không hợp.'
            },
            {
              id: 127,
              question: '------- Peura Insurance has located a larger office space, it will begin negotiating the rental agreement.',
              options: { A: 'Happily', B: 'Now that', C: 'Despite', D: 'In fact' },
              correctAnswer: 'B',
              grammarTag: 'Liên từ chỉ nguyên nhân/thời điểm',
              memoryTip: 'Now that + S + V (Vì giờ đây đã...)',
              translation: 'Vì giờ đây Peura Insurance đã tìm được không gian văn phòng lớn hơn, công ty sẽ bắt đầu đàm phán hợp đồng thuê.',
              explanation: 'Phía sau là một mệnh đề hoàn chỉnh ("Peura Insurance has located..."), nên cần liên từ. "Now that" mang nghĩa "vì giờ đây, xét thấy rằng" nối hai mệnh đề hoàn hảo.'
            },
            {
              id: 128,
              question: "Mr. Tanaka's team worked ------- for months to secure a lucrative government contract.",
              options: { A: 'readily', B: 'diligently', C: 'curiously', D: 'extremely' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'worked diligently (làm việc chăm chỉ, cần mẫn)',
              translation: 'Nhóm của ông Tanaka đã làm việc chăm chỉ suốt nhiều tháng để giành được một hợp đồng chính phủ béo bở.',
              explanation: 'Xét nghĩa trạng từ đi với "worked": (A) readily (sẵn sàng), (B) diligently (chăm chỉ, siêng năng), (C) curiously (tò mò), (D) extremely (cực kỳ). Chọn (B).'
            },
            {
              id: 129,
              question: "Though Sendark Agency's travel insurance can be purchased over the phone, most of ------- plans are bought online.",
              options: { A: 'whose', B: 'his', C: 'its', D: 'this' },
              correctAnswer: 'C',
              grammarTag: 'Tính từ sở hữu',
              memoryTip: 'Sendark Agency → its plans (các gói bảo hiểm của nó)',
              translation: 'Mặc dù bảo hiểm du lịch của Sendark Agency có thể được mua qua điện thoại, nhưng phần lớn các gói bảo hiểm của công ty này được mua trực tuyến.',
              explanation: 'Quy chiếu về danh từ tổ chức số ít "Sendark Agency", trước danh từ số nhiều "plans" cần tính từ sở hữu "its" (của công ty đó) -> chọn (C).'
            },
            {
              id: 130,
              question: 'Garstein Furniture specializes in functional products that are inexpensive ------- beautifully crafted.',
              options: { A: 'thus', B: 'as well as', C: 'at last', D: 'accordingly' },
              correctAnswer: 'B',
              grammarTag: 'Liên từ đẳng lập / Cụm nối',
              memoryTip: 'inexpensive as well as beautifully crafted (rẻ cũng như chế tác đẹp)',
              translation: 'Garstein Furniture chuyên về các sản phẩm tiện dụng có giá cả phải chăng cũng như được chế tác tinh xảo.',
              explanation: 'Cần cụm từ nối song song hai tính chất tích cực "inexpensive" và "beautifully crafted" -> dùng "as well as" (cũng như là).'
            }
          ]
        },
        {
          id: 'part5-practice-4',
          title: 'Practice 4',
          rangeLabel: '101–130',
          isAvailable: true,
          questions: [
            {
              id: 101,
              question: "Edison Delivery's trucks leave the warehouse promptly ------- 6:00 A.M. each morning.",
              options: { A: 'at', B: 'on', C: 'for', D: 'with' },
              correctAnswer: 'A',
              grammarTag: 'Giới từ chỉ thời gian',
              memoryTip: 'at 6:00 A.M. (at + giờ cụ thể)',
              translation: 'Các xe tải của Edison Delivery rời kho đúng 6:00 sáng mỗi ngày.',
              explanation: 'Trước mốc giờ cụ thể ("6:00 A.M."), ta luôn dùng giới từ "at" -> chọn (A) at.'
            },
            {
              id: 102,
              question: 'A ------- copy of the rental agreement for the apartment has been delivered to the main office.',
              options: { A: 'signature', B: 'sign', C: 'signs', D: 'signed' },
              correctAnswer: 'D',
              grammarTag: 'Phân từ làm tính từ',
              memoryTip: 'A signed copy (một bản sao đã được ký)',
              translation: 'Một bản sao đã ký của hợp đồng thuê căn hộ đã được chuyển đến văn phòng chính.',
              explanation: 'Giữa mạo từ "A" và danh từ "copy" cần một tính từ / quá khứ phân từ mang nghĩa bị động ("bản sao đã được ký") -> chọn (D) signed.'
            },
            {
              id: 103,
              question: '------- can be made online or by calling customer service between 6:30 A.M. and 5:30 P.M.',
              options: { A: 'Reserve', B: 'Reserved', C: 'Reservations', D: 'Reservable' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Danh từ làm chủ ngữ)',
              memoryTip: 'Reservations can be made (Việc đặt chỗ có thể được thực hiện)',
              translation: 'Việc đặt chỗ có thể được thực hiện trực tuyến hoặc bằng cách gọi cho bộ phận chăm sóc khách hàng từ 6:30 sáng đến 5:30 chiều.',
              explanation: 'Chỗ trống đứng đầu câu làm chủ ngữ cho cụm động từ "can be made", và theo cụm cố định "make reservations" (đặt chỗ) -> chọn danh từ số nhiều (C) Reservations.'
            },
            {
              id: 104,
              question: 'Ms. Shimabukuro rose through the ranks ------- and became the manager in less than two years.',
              options: { A: 'quick', B: 'quicken', C: 'quickly', D: 'quickening' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'rose through the ranks + quickly (thăng tiến nhanh chóng)',
              translation: 'Cô Shimabukuro đã thăng tiến qua các cấp bậc một cách nhanh chóng và trở thành quản lý trong chưa đầy hai năm.',
              explanation: 'Bổ nghĩa cho cụm động từ "rose through the ranks" (thăng tiến) cần một trạng từ -> chọn (C) quickly (một cách nhanh chóng).'
            },
            {
              id: 105,
              question: 'The Highland Museum of Robotics will be ------- for renovations until further notice.',
              options: { A: 'bought', B: 'closed', C: 'stopped', D: 'held' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng & Cụm thông báo',
              memoryTip: 'be closed for renovations (đóng cửa để tu sửa)',
              translation: 'Bảo tàng Robot Highland sẽ đóng cửa để cải tạo cho đến khi có thông báo mới.',
              explanation: 'Cụm thông báo quen thuộc trong TOEIC: "be closed for renovations" (đóng cửa để sửa chữa/cải tạo) -> chọn (B) closed.'
            },
            {
              id: 106,
              question: 'The Hollytown Arena designates an area where fans can meet their ------- athletes after each game.',
              options: { A: 'favorite', B: 'favoritism', C: 'favorites', D: 'favoring' },
              correctAnswer: 'A',
              grammarTag: 'Từ loại (Tính từ)',
              memoryTip: 'their favorite athletes (các vận động viên yêu thích của họ)',
              translation: 'Nhà thi đấu Hollytown bố trí một khu vực nơi người hâm mộ có thể gặp gỡ các vận động viên yêu thích của mình sau mỗi trận đấu.',
              explanation: 'Giữa tính từ sở hữu "their" và danh từ "athletes" cần một tính từ bổ nghĩa -> chọn (A) favorite (yêu thích).'
            },
            {
              id: 107,
              question: 'Billboards that advertise legal services are most effective when placed ------- business districts.',
              options: { A: 'from', B: 'down', C: 'of', D: 'in' },
              correctAnswer: 'D',
              grammarTag: 'Giới từ chỉ nơi chốn',
              memoryTip: 'placed in business districts (đặt trong các khu thương mại)',
              translation: 'Các biển quảng cáo dịch vụ pháp lý đạt hiệu quả cao nhất khi được đặt tại các khu vực kinh doanh.',
              explanation: 'Chỉ vị trí bên trong một khu vực/quận dùng giới từ "in" (in business districts) -> chọn (D) in.'
            },
            {
              id: 108,
              question: "Ms. Ueda was quite ------- with the wholesale prices offered by Rea's International Restaurant Suppliers.",
              options: { A: 'advised', B: 'true', C: 'pleased', D: 'strong' },
              correctAnswer: 'C',
              grammarTag: 'Cấu trúc tính từ + giới từ',
              memoryTip: 'be pleased with (hài lòng với)',
              translation: "Bà Ueda khá hài lòng với mức giá bán buôn do Rea's International Restaurant Suppliers đưa ra.",
              explanation: 'Cụm tính từ đi với giới từ "with" diễn tả sự hài lòng: "be pleased with..." -> chọn (C) pleased.'
            },
            {
              id: 109,
              question: 'Geology Monthly is a professional journal with articles written ------- for experts in the field.',
              options: { A: 'specify', B: 'had specified', C: 'specifics', D: 'specifically' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'written specifically for... (được viết dành riêng cho...)',
              translation: 'Geology Monthly là một tạp chí chuyên ngành với các bài viết được biên soạn dành riêng cho các chuyên gia trong lĩnh vực này.',
              explanation: 'Đứng sau quá khứ phân từ "written" và trước cụm giới từ "for experts" cần một trạng từ bổ nghĩa -> chọn (D) specifically (một cách chuyên biệt / dành riêng).'
            },
            {
              id: 110,
              question: "------- the year-end sale at Arthur's Camping Supplies, all winter items are discounted by 25 percent.",
              options: { A: 'During', B: 'Although', C: 'As long as', D: 'In addition' },
              correctAnswer: 'A',
              grammarTag: 'Giới từ chỉ thời gian',
              memoryTip: 'During + the year-end sale (Trong suốt đợt giảm giá cuối năm)',
              translation: "Trong suốt đợt giảm giá cuối năm tại Arthur's Camping Supplies, tất cả các mặt hàng mùa đông đều được giảm 25 phần trăm.",
              explanation: 'Phía sau chỗ trống là một cụm danh từ ("the year-end sale..."), không phải mệnh đề, nên loại (B) Although và (C) As long as (là liên từ). Chọn giới từ (A) During (trong suốt).'
            },
            {
              id: 111,
              question: 'In the ------- future, a hardware store will open on the corner of Oak Boulevard and Primrose Avenue.',
              options: { A: 'nears', B: 'nearly', C: 'nearness', D: 'near' },
              correctAnswer: 'D',
              grammarTag: 'Cụm từ cố định',
              memoryTip: 'in the near future (trong tương lai gần)',
              translation: 'Trong tương lai gần, một cửa hàng đồ kim khí sẽ khai trương tại góc đại lộ Oak và đường Primrose.',
              explanation: 'Cụm thành ngữ cố định: "in the near future" (trong tương lai gần). "near" ở đây đóng vai trò tính từ bổ nghĩa cho danh từ "future" -> chọn (D) near.'
            },
            {
              id: 112,
              question: 'Mr. Careni requested that ------- from the technical support team come immediately to the Harrisburg office.',
              options: { A: 'who', B: 'someone', C: 'which', D: 'themselves' },
              correctAnswer: 'B',
              grammarTag: 'Đại từ bất định',
              memoryTip: 'someone from the team (một ai đó trong nhóm)',
              translation: 'Ông Careni đã yêu cầu một người nào đó từ nhóm hỗ trợ kỹ thuật đến ngay văn phòng Harrisburg.',
              explanation: 'Trong mệnh đề danh ngữ sau "requested that...", chỗ trống làm chủ ngữ chỉ một cá nhân bất kỳ thuộc nhóm hỗ trợ kỹ thuật -> chọn đại từ bất định (B) someone (một ai đó).'
            },
            {
              id: 113,
              question: 'The time-entry system was ------- unavailable this afternoon, but it is functioning normally now.',
              options: { A: 'directly', B: 'urgently', C: 'precisely', D: 'briefly' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'briefly unavailable (tạm thời gián đoạn trong chốc lát)',
              translation: 'Hệ thống chấm công đã tạm thời không khả dụng vào chiều nay, nhưng hiện tại nó đang hoạt động bình thường trở lại.',
              explanation: 'Vế sau nói "nhưng giờ đã hoạt động bình thường", nên sự cố chỉ xảy ra ngắn ngủi -> chọn (D) briefly (trong chốc lát, ngắn gọn).'
            },
            {
              id: 114,
              question: 'The upcoming career fair ------- by more than 100 employers and job-recruiting agencies.',
              options: { A: 'attend', B: 'were attended', C: 'was attending', D: 'will be attended' },
              correctAnswer: 'D',
              grammarTag: 'Câu bị động (Tương lai đơn)',
              memoryTip: 'upcoming career fair + by → will be attended',
              translation: 'Hội chợ việc làm sắp tới sẽ có sự tham gia của hơn 100 nhà tuyển dụng và công ty tuyển dụng nhân sự.',
              explanation: 'Chủ ngữ "The upcoming career fair" (hội chợ sắp diễn ra - tương lai, số ít) và có cụm "by more than 100 employers..." nên phải chia bị động thì tương lai đơn -> chọn (D) will be attended.'
            },
            {
              id: 115,
              question: '------- theater at Landon Cinema is decorated with a different theme.',
              options: { A: 'Even', B: 'Much', C: 'Each', D: 'All' },
              correctAnswer: 'C',
              grammarTag: 'Lượng từ / Từ hạn định',
              memoryTip: 'Each + N số ít + is (Mỗi phòng chiếu)',
              translation: 'Mỗi phòng chiếu tại rạp Landon Cinema được trang trí theo một chủ đề khác nhau.',
              explanation: 'Danh từ "theater" và động từ "is decorated" đều ở dạng số ít, nên từ hạn định đứng trước phải đi với danh từ đếm được số ít -> chọn (C) Each (mỗi).'
            },
            {
              id: 116,
              question: 'Changes to course content have been halted ------- the Salinas Academy transitions to a new online platform.',
              options: { A: 'while', B: 'though', C: 'regarding', D: 'whether' },
              correctAnswer: 'A',
              grammarTag: 'Liên từ chỉ thời gian',
              memoryTip: 'while + S + V (trong khi đang chuyển đổi)',
              translation: 'Các thay đổi đối với nội dung khóa học đã tạm dừng trong khi Học viện Salinas chuyển đổi sang một nền tảng trực tuyến mới.',
              explanation: 'Chỗ trống nối hai mệnh đề để chỉ hai việc diễn ra song song trong khoảng thời gian chuyển đổi -> chọn liên từ (A) while (trong khi).'
            },
            {
              id: 117,
              question: 'Bricktown Mayor Julian Trent will ------- help plant flowers in Evans Park this weekend.',
              options: { A: 'personal', B: 'personalize', C: 'personally', D: 'personality' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'will + personally + help (sẽ đích thân giúp đỡ)',
              translation: 'Thị trưởng Bricktown, ông Julian Trent, sẽ đích thân tham gia trồng hoa tại công viên Evans vào cuối tuần này.',
              explanation: 'Giữa trợ động từ "will" và động từ chính "help" cần một trạng từ bổ nghĩa -> chọn (C) personally (đích thân, tự mình).'
            },
            {
              id: 118,
              question: 'Please replace pages 28 to 35 in the employee handbook with the ------- pages.',
              options: { A: 'careful', B: 'updated', C: 'consistent', D: 'sizable' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Tính từ / Phân từ)',
              memoryTip: 'the updated pages (các trang đã được cập nhật)',
              translation: 'Vui lòng thay thế các trang từ 28 đến 35 trong sổ tay nhân viên bằng các trang đã được cập nhật.',
              explanation: 'Thay thế các trang cũ bằng các trang mới đã chỉnh sửa -> chọn (B) updated (đã cập nhật).'
            },
            {
              id: 119,
              question: '------- we increased our Internet speed, we can download large documents much faster.',
              options: { A: 'Since', B: 'Provided', C: 'Yet', D: 'Instead' },
              correctAnswer: 'A',
              grammarTag: 'Liên từ chỉ nguyên nhân',
              memoryTip: 'Since + S + V (Bởi vì / Kể từ khi...)',
              translation: 'Vì chúng tôi đã tăng tốc độ Internet, nên chúng tôi có thể tải xuống các tài liệu lớn nhanh hơn nhiều.',
              explanation: 'Vế đầu nêu nguyên nhân (tăng tốc độ mạng) dẫn tới kết quả ở vế sau (tải tài liệu nhanh hơn) -> dùng liên từ (A) Since (bởi vì / từ khi).'
            },
            {
              id: 120,
              question: 'The lead graphic artist decides which photographs submitted by freelancers ------- to the creative director.',
              options: { A: 'are sending', B: 'sender', C: 'should be sent', D: 'send' },
              correctAnswer: 'C',
              grammarTag: 'Câu bị động với modal verb',
              memoryTip: 'photographs ... should be sent to... (những bức ảnh nên được gửi tới)',
              translation: 'Trưởng nhóm thiết kế đồ họa quyết định những bức ảnh nào do cộng tác viên tự do gửi đến sẽ được chuyển tiếp tới giám đốc sáng tạo.',
              explanation: 'Chủ ngữ của mệnh đề danh ngữ là "photographs" (vật) nên động từ phải chia dạng bị động ("được gửi tới") -> chọn (C) should be sent.'
            },
            {
              id: 121,
              question: '------- you visit the Star Hotel, the cheerful staff makes you feel welcome.',
              options: { A: 'Whenever', B: 'Whichever', C: 'Nevertheless', D: 'Altogether' },
              correctAnswer: 'A',
              grammarTag: 'Liên từ chỉ thời gian',
              memoryTip: 'Whenever you visit... (Bất cứ khi nào bạn ghé thăm...)',
              translation: 'Bất cứ khi nào bạn ghé thăm Khách sạn Star, đội ngũ nhân viên vui vẻ đều khiến bạn cảm thấy được chào đón.',
              explanation: 'Cần liên từ nối hai mệnh đề mang nghĩa "bất cứ khi nào" -> chọn (A) Whenever.'
            },
            {
              id: 122,
              question: 'Ms. Matlou considered a legal career before ------- deciding to go to business school.',
              options: { A: 'strictly', B: 'politely', C: 'ultimately', D: 'slightly' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'before ultimately deciding (trước khi cuối cùng quyết định)',
              translation: 'Cô Matlou từng cân nhắc theo đuổi sự nghiệp luật trước khi cuối cùng quyết định theo học trường kinh doanh.',
              explanation: 'Diễn tả quyết định sau cùng sau khi cân nhắc -> chọn (C) ultimately (cuối cùng, rốt cuộc).'
            },
            {
              id: 123,
              question: "Patrons of the festival enjoying picnic lunches on the concert hall's lawn is a ------- dating back almost a century.",
              options: { A: 'traditional', B: 'tradition', C: 'traditionalist', D: 'traditions' },
              correctAnswer: 'B',
              grammarTag: 'Từ loại (Danh từ)',
              memoryTip: 'is a tradition dating back... (là một truyền thống có từ...)',
              translation: 'Việc khán giả dự lễ hội thưởng thức bữa trưa dã ngoại trên bãi cỏ của phòng hòa nhạc là một truyền thống có từ gần một thế kỷ trước.',
              explanation: 'Sau mạo từ "a" cần một danh từ đếm được số ít chỉ sự việc/tập tục -> chọn (B) tradition (truyền thống).'
            },
            {
              id: 124,
              question: 'Many people ------- their online shopping carts when they discover what the shipping charge will be.',
              options: { A: 'eject', B: 'abandon', C: 'resign', D: 'discourage' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng & Collocation thương mại điện tử',
              memoryTip: 'abandon shopping carts (bỏ ngang giỏ hàng)',
              translation: 'Nhiều người bỏ dở giỏ hàng trực tuyến của họ khi phát hiện ra phí vận chuyển sẽ cao đến mức nào.',
              explanation: 'Thuật ngữ chuẩn trong mua sắm online: "abandon shopping carts" (bỏ lại / từ bỏ giỏ hàng mà không thanh toán) -> chọn (B) abandon.'
            },
            {
              id: 125,
              question: "The state's tourism Web site provides information on many of the area's popular -------.",
              options: { A: 'situations', B: 'appeals', C: 'demands', D: 'attractions' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng du lịch',
              memoryTip: 'popular attractions (các điểm tham quan nổi tiếng)',
              translation: 'Trang web du lịch của bang cung cấp thông tin về nhiều điểm tham quan nổi tiếng trong khu vực.',
              explanation: 'Cụm từ chuyên ngành du lịch: "popular attractions" / "tourist attractions" (các địa điểm thu hút khách du lịch) -> chọn (D) attractions.'
            },
            {
              id: 126,
              question: "------- interested in learning more about Shana Fabian's sculptures should attend her talk at Deana Gallery on May 2.",
              options: { A: 'Enough', B: 'Whoever', C: 'Each other', D: 'Those' },
              correctAnswer: 'D',
              grammarTag: 'Đại từ chỉ định',
              memoryTip: 'Those interested in... (Những ai quan tâm đến...)',
              translation: 'Những ai quan tâm đến việc tìm hiểu thêm về các tác phẩm điêu khắc của Shana Fabian nên tham dự buổi nói chuyện của bà tại Phòng trưng bày Deana vào ngày 2 tháng 5.',
              explanation: 'Cấu trúc rút gọn mệnh đề quan hệ phổ biến: "Those (who are) interested in..." (những người quan tâm đến...) -> chọn (D) Those. (B) Whoever nếu dùng phải đi với động từ chia thì "Whoever is interested...".'
            },
            {
              id: 127,
              question: 'The merger between the Oznaze and Tellurisq companies was ------- settled following months of tough negotiations.',
              options: { A: 'exactly', B: 'instantly', C: 'finally', D: 'easily' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'was finally settled following months... (cuối cùng đã được giải quyết)',
              translation: 'Thương vụ sáp nhập giữa hai công ty Oznaze và Tellurisq cuối cùng đã được chốt xong sau nhiều tháng đàm phán căng thẳng.',
              explanation: 'Cụm "following months of tough negotiations" (sau nhiều tháng đàm phán cam go) cho thấy kết quả đạt được ở thời điểm cuối cùng -> chọn (C) finally (cuối cùng).'
            },
            {
              id: 128,
              question: 'Auto parts are shipped ------- two to three days unless the customer requests expedited delivery.',
              options: { A: 'within', B: 'here', C: 'afterward', D: 'perhaps' },
              correctAnswer: 'A',
              grammarTag: 'Giới từ chỉ khoảng thời gian',
              memoryTip: 'within two to three days (trong vòng 2 đến 3 ngày)',
              translation: 'Phụ tùng ô tô được giao trong vòng hai đến ba ngày trừ khi khách hàng yêu cầu giao hàng hỏa tốc.',
              explanation: 'Trước khoảng thời gian "two to three days" để chỉ giới hạn thời gian giao hàng dùng giới từ (A) within (trong vòng).'
            },
            {
              id: 129,
              question: 'The interior designer selected some very ------- colors for the lobby walls.',
              options: { A: 'massive', B: 'intense', C: 'direct', D: 'sudden' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Tính từ)',
              memoryTip: 'intense colors (những tông màu đậm / rực rỡ)',
              translation: 'Nhà thiết kế nội thất đã lựa chọn một số gam màu rất đậm nét cho các bức tường ở sảnh.',
              explanation: 'Xét nghĩa tính từ mô tả màu sắc ("colors"): (A) massive (to lớn), (B) intense (đậm, rực, mạnh mẽ), (C) direct (trực tiếp), (D) sudden (đột ngột) -> chọn (B) intense.'
            },
            {
              id: 130,
              question: 'Experts recommend that the cooling system be checked by a service technician at regular -------.',
              options: { A: 'expanses', B: 'intervals', C: 'classifications', D: 'detachments' },
              correctAnswer: 'B',
              grammarTag: 'Cụm từ cố định',
              memoryTip: 'at regular intervals (theo định kỳ đều đặn)',
              translation: 'Các chuyên gia khuyến nghị hệ thống làm mát nên được kỹ thuật viên bảo trì kiểm tra theo định kỳ đều đặn.',
              explanation: 'Cụm cố định: "at regular intervals" (theo định kỳ, đều đặn mỗi khoảng thời gian nhất định) -> chọn (B) intervals.'
            }
          ]
        },
        {
          id: 'part5-practice-5',
          title: 'Practice 5',
          rangeLabel: '101–130',
          isAvailable: true,
          questions: [
            {
              id: 101,
              question: 'Aberdeen Bank offers a range of financial services ------- the needs of its customers.',
              options: { A: 'meet', B: 'to meet', C: 'is meeting', D: 'meetings' },
              correctAnswer: 'B',
              grammarTag: 'Động từ nguyên mẫu chỉ mục đích',
              memoryTip: 'services + to meet the needs of... (để đáp ứng nhu cầu)',
              translation: 'Ngân hàng Aberdeen cung cấp đa dạng các dịch vụ tài chính để đáp ứng nhu cầu của khách hàng.',
              explanation: 'Cụm "financial services" cần một động từ nguyên mẫu có "to" đứng sau để chỉ mục đích ("nhằm / để đáp ứng nhu cầu") -> chọn (B) to meet.'
            },
            {
              id: 102,
              question: '------- staff are asked to provide a backup cell phone number and e-mail address.',
              options: { A: 'Every', B: 'All', C: 'Each', D: 'Any' },
              correctAnswer: 'B',
              grammarTag: 'Từ hạn định & Hòa hợp S-V',
              memoryTip: 'All staff + are asked (Tất cả nhân viên)',
              translation: 'Tất cả nhân viên được yêu cầu cung cấp một số điện thoại di động dự phòng và địa chỉ email.',
              explanation: '"staff" là danh từ tập hợp mang nghĩa số nhiều và động từ đi kèm là "are asked" (số nhiều), nên phải dùng lượng từ đi với số nhiều -> chọn (B) All. (Every và Each đi với động từ số ít).'
            },
            {
              id: 103,
              question: "Today, Mr. Rahn will present ------- ideas to improve the company's accounting software.",
              options: { A: 'he', B: 'him', C: 'his', D: 'himself' },
              correctAnswer: 'C',
              grammarTag: 'Tính từ sở hữu',
              memoryTip: 'his + ideas (những ý tưởng của ông ấy)',
              translation: 'Hôm nay, ông Rahn sẽ trình bày những ý tưởng của mình để cải thiện phần mềm kế toán của công ty.',
              explanation: 'Trước danh từ số nhiều "ideas" cần một tính từ sở hữu bổ nghĩa -> chọn (C) his.'
            },
            {
              id: 104,
              question: "The firm's one-hour lunch policy is ------- enforced, so do not return late.",
              options: { A: 'strictly', B: 'hungrily', C: 'punctually', D: 'bravely' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng & Collocation (Trạng từ)',
              memoryTip: 'strictly enforced (được thực thi nghiêm ngặt)',
              translation: 'Chính sách nghỉ trưa một giờ của công ty được thực thi nghiêm ngặt, vì vậy đừng quay lại muộn.',
              explanation: 'Collocation chuẩn: "strictly enforced" (được thi hành / áp dụng nghiêm ngặt). Các từ hungrily (đói khát), punctually (đúng giờ), bravely (dũng cảm) không đi với "enforced".'
            },
            {
              id: 105,
              question: "Ms. Martinova's promotion to chief financial officer is contingent ------- approval by our board of executives.",
              options: { A: 'within', B: 'on', C: 'around', D: 'beside' },
              correctAnswer: 'B',
              grammarTag: 'Giới từ đi với tính từ',
              memoryTip: 'be contingent on (tùy thuộc vào)',
              translation: 'Việc thăng chức của bà Martinova lên giám đốc tài chính phụ thuộc vào sự phê duyệt của ban điều hành chúng tôi.',
              explanation: 'Cụm cố định: "be contingent on/upon something" (tùy thuộc vào điều gì) -> chọn (B) on.'
            },
            {
              id: 106,
              question: "The peninsula's southernmost portion is rarely visited because it is not ------- accessible to travelers.",
              options: { A: 'easy', B: 'easily', C: 'easier', D: 'easiest' },
              correctAnswer: 'B',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'not easily accessible (không dễ dàng tiếp cận)',
              translation: 'Phần cực nam của bán đảo hiếm khi có người ghé thăm vì du khách không dễ tiếp cận khu vực này.',
              explanation: 'Trước tính từ "accessible" cần một trạng từ bổ nghĩa -> chọn (B) easily (một cách dễ dàng).'
            },
            {
              id: 107,
              question: 'The Vaknis Group ------- all clients a flat consultation fee, to be paid in advance.',
              options: { A: 'informs', B: 'considers', C: 'charges', D: 'suggests' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng (Động từ)',
              memoryTip: 'charges clients a fee (tính phí khách hàng)',
              translation: 'Tập đoàn Vaknis tính tất cả khách hàng một mức phí tư vấn cố định, thanh toán trước.',
              explanation: 'Cấu trúc "charge someone a fee" (tính phí ai đó bao nhiêu) -> chọn (C) charges.'
            },
            {
              id: 108,
              question: 'On August 19, employees will not be able to access their e-mail account ------- time sheet.',
              options: { A: 'like', B: 'so', C: 'or', D: 'first' },
              correctAnswer: 'C',
              grammarTag: 'Liên từ đẳng lập',
              memoryTip: 'will not ... e-mail account or time sheet (không ... cũng không)',
              translation: 'Vào ngày 19 tháng 8, nhân viên sẽ không thể truy cập tài khoản email hoặc bảng chấm công của mình.',
              explanation: 'Trong câu phủ định ("will not be able to access..."), để nối hai đối tượng song song ("e-mail account" và "time sheet") ta dùng liên từ (C) or.'
            },
            {
              id: 109,
              question: 'Walk-in clients are ------- a reliable source of business for the Auburn Hair Salon.',
              options: { A: 'typically', B: 'fairly', C: 'sharply', D: 'evenly' },
              correctAnswer: 'A',
              grammarTag: 'Từ vựng (Trạng từ)',
              memoryTip: 'are typically a reliable source (thường là nguồn khách ổn định)',
              translation: 'Khách vãng lai thường là một nguồn khách hàng đáng tin cậy đối với Tiệm tóc Auburn.',
              explanation: 'Xét nghĩa: (A) typically (thường thì, thông thường), (B) fairly (khá - đi với tính từ), (C) sharply (mạnh, sắc nét), (D) evenly (đồng đều). Chỉ (A) hợp nghĩa đặt trước cụm danh từ "a reliable source".'
            },
            {
              id: 110,
              question: "By the end of the year, all packaging used for Schaefer's food products will be ------- recyclable.",
              options: { A: 'critically', B: 'initially', C: 'freshly', D: 'fully' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng (Trạng từ mức độ)',
              memoryTip: 'fully recyclable (có thể tái chế hoàn toàn)',
              translation: 'Vào cuối năm nay, toàn bộ bao bì dùng cho các sản phẩm thực phẩm của Schaefer sẽ có thể tái chế hoàn toàn.',
              explanation: 'Cụm tự nhiên trong môi trường/sản xuất: "fully recyclable" (có thể tái chế 100% / hoàn toàn) -> chọn (D) fully.'
            },
            {
              id: 111,
              question: 'Highbrook Hotel staff are trained to provide each guest with an exceptional -------.',
              options: { A: 'experiencing', B: 'is experienced', C: 'experience', D: 'to experience' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Danh từ)',
              memoryTip: 'an exceptional experience (một trải nghiệm xuất sắc)',
              translation: 'Nhân viên khách sạn Highbrook được đào tạo để mang đến cho mỗi vị khách một trải nghiệm tuyệt vời.',
              explanation: 'Sau mạo từ "an" và tính từ "exceptional" cần một danh từ đếm được số ít -> chọn (C) experience (trải nghiệm).'
            },
            {
              id: 112,
              question: "In ------- for their help, volunteers at the library's book sale were given personalized tea mugs.",
              options: { A: 'appreciate', B: 'appreciative', C: 'appreciation', D: 'appreciates' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại & Cụm cố định',
              memoryTip: 'In appreciation for... (Để bày tỏ lòng biết ơn đối với)',
              translation: 'Để cảm ơn sự giúp đỡ của họ, các tình nguyện viên tại buổi bán sách của thư viện đã được tặng những chiếc cốc uống trà khắc tên riêng.',
              explanation: 'Cụm cố định: "in appreciation for/of..." (để bày tỏ sự cảm kích / trân trọng đối với...). Sau giới từ "In" cần danh từ -> chọn (C) appreciation.'
            },
            {
              id: 113,
              question: 'Because employees must learn to use the new software, several training sessions will take place ------- the next two weeks.',
              options: { A: 'by', B: 'over', C: 'against', D: 'at' },
              correctAnswer: 'B',
              grammarTag: 'Giới từ chỉ khoảng thời gian',
              memoryTip: 'over the next two weeks (trong suốt 2 tuần tới)',
              translation: 'Vì nhân viên phải học cách sử dụng phần mềm mới, một số buổi đào tạo sẽ diễn ra trong suốt hai tuần tới.',
              explanation: 'Diễn tả các sự kiện rải đều trong một khoảng thời gian tương lai dùng giới từ "over" ("over the next two weeks") -> chọn (B) over.'
            },
            {
              id: 114,
              question: 'Flight attendants asked passengers to take their seats ------- upon boarding the plane.',
              options: { A: 'quicken', B: 'quickened', C: 'quickly', D: 'quickest' },
              correctAnswer: 'C',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'take their seats quickly (nhanh chóng ổn định chỗ ngồi)',
              translation: 'Các tiếp viên hàng không yêu cầu hành khách nhanh chóng ngồi vào chỗ ngay khi lên máy bay.',
              explanation: 'Bổ nghĩa cho cụm động từ "take their seats" cần một trạng từ -> chọn (C) quickly (một cách nhanh chóng).'
            },
            {
              id: 115,
              question: 'Last July, Rojas Rieper LLC ------- a grand opening celebration.',
              options: { A: 'hosts', B: 'hosted', C: 'will host', D: 'is hosting' },
              correctAnswer: 'B',
              grammarTag: 'Thì quá khứ đơn',
              memoryTip: 'Last July (QKĐ) → hosted',
              translation: 'Tháng 7 năm ngoái, Công ty TNHH Rojas Rieper đã tổ chức một buổi lễ khai trương hoành tráng.',
              explanation: 'Dấu hiệu thời gian quá khứ xác định "Last July" (tháng 7 năm ngoái) -> chia thì quá khứ đơn (B) hosted.'
            },
            {
              id: 116,
              question: "Mr. Kim was one ------- three people who received the firm's Competitive Edge award.",
              options: { A: 'by', B: 'of', C: 'for', D: 'to' },
              correctAnswer: 'B',
              grammarTag: 'Cấu trúc one of...',
              memoryTip: 'one of three people (một trong ba người)',
              translation: 'Ông Kim là một trong ba người đã nhận được giải thưởng Competitive Edge của công ty.',
              explanation: 'Cấu trúc chỉ số lượng: "one of + danh từ số nhiều" (một trong số...) -> chọn (B) of.'
            },
            {
              id: 117,
              question: 'Interviews begin today for the production manager ------- at Zhu Pharmaceuticals.',
              options: { A: 'participation', B: 'outline', C: 'arrangement', D: 'position' },
              correctAnswer: 'D',
              grammarTag: 'Từ vựng (Tuyển dụng)',
              memoryTip: 'the production manager position (vị trí quản lý sản xuất)',
              translation: 'Các buổi phỏng vấn bắt đầu từ hôm nay cho vị trí quản lý sản xuất tại Zhu Pharmaceuticals.',
              explanation: 'Ngữ cảnh phỏng vấn xin việc cho chức danh "production manager" -> danh từ phù hợp nhất là (D) position (vị trí công việc).'
            },
            {
              id: 118,
              question: 'Tours of the historic courthouse are offered twice a week ------- the summer.',
              options: { A: 'onto', B: 'during', C: 'about', D: 'at' },
              correctAnswer: 'B',
              grammarTag: 'Giới từ chỉ thời gian',
              memoryTip: 'during the summer (trong suốt mùa hè)',
              translation: 'Các chuyến tham quan tòa án lịch sử được tổ chức hai lần một tuần trong suốt mùa hè.',
              explanation: 'Chỉ một khoảng thời gian/mùa ("the summer") dùng giới từ (B) during (trong suốt).'
            },
            {
              id: 119,
              question: '------- the next few months, Abundi Ltd. will open its fourth pharmaceutical laboratory in New Zealand.',
              options: { A: 'Within', B: 'Soon', C: 'Even', D: 'When' },
              correctAnswer: 'A',
              grammarTag: 'Giới từ chỉ thời gian',
              memoryTip: 'Within the next few months (Trong vòng vài tháng tới)',
              translation: 'Trong vòng vài tháng tới, Công ty TNHH Abundi sẽ mở phòng thí nghiệm dược phẩm thứ tư tại New Zealand.',
              explanation: 'Trước cụm danh từ chỉ khoảng thời gian "the next few months" cần một giới từ -> chọn (A) Within (trong vòng).'
            },
            {
              id: 120,
              question: 'The ------- at Yohanan Company organizes the delivery of supplies to all conference locations.',
              options: { A: 'coordinating', B: 'coordinates', C: 'coordinated', D: 'coordinator' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Danh từ chỉ người)',
              memoryTip: 'The coordinator + organizes (Điều phối viên phụ trách...)',
              translation: 'Điều phối viên tại Công ty Yohanan phụ trách việc tổ chức giao vật tư đến tất cả các địa điểm hội nghị.',
              explanation: 'Sau mạo từ "The" và đứng trước động từ chia ngôi thứ 3 số ít "organizes" cần một danh từ chỉ người số ít làm chủ ngữ -> chọn (D) coordinator (điều phối viên).'
            },
            {
              id: 121,
              question: 'The owners of Rowecroft Porcelain ------- to begin production of casual dinnerware sets next month.',
              options: { A: 'intend', B: 'intending', C: 'intentional', D: 'intentionally' },
              correctAnswer: 'A',
              grammarTag: 'Động từ chính của câu',
              memoryTip: 'owners + intend to begin (dự định bắt đầu)',
              translation: 'Các chủ sở hữu của Rowecroft Porcelain dự định bắt đầu sản xuất các bộ đồ ăn thường ngày vào tháng tới.',
              explanation: 'Câu chưa có động từ chính cho chủ ngữ số nhiều "The owners of Rowecroft Porcelain" -> chọn động từ nguyên mẫu chia số nhiều (A) intend ("intend to V" = dự định làm gì).'
            },
            {
              id: 122,
              question: 'Mykos Auto Makers agreed to grant long-term factory employees ------- vacation time.',
              options: { A: 'exhausted', B: 'every', C: 'extended', D: 'any' },
              correctAnswer: 'C',
              grammarTag: 'Từ vựng (Tính từ)',
              memoryTip: 'extended vacation time (thời gian nghỉ phép được kéo dài)',
              translation: 'Mykos Auto Makers đã đồng ý cấp thêm thời gian nghỉ phép kéo dài cho các công nhân nhà máy làm việc lâu năm.',
              explanation: 'Xét nghĩa: (A) exhausted (kiệt sức), (B) every (mỗi - đi với N đếm được số ít), (C) extended (kéo dài, mở rộng), (D) any (bất kỳ - thường dùng trong phủ định/nghi vấn). Chọn (C) extended.'
            },
            {
              id: 123,
              question: 'The customer ------- believed that the coat he had purchased was waterproof.',
              options: { A: 'mistakenly', B: 'mistaken', C: 'mistook', D: 'mistake' },
              correctAnswer: 'A',
              grammarTag: 'Từ loại (Trạng từ)',
              memoryTip: 'mistakenly believed (nhầm tưởng rằng)',
              translation: 'Vị khách hàng đã lầm tưởng rằng chiếc áo khoác anh ta mua có khả năng chống thấm nước.',
              explanation: 'Giữa chủ ngữ "The customer" và động từ chính "believed" cần một trạng từ bổ nghĩa -> chọn (A) mistakenly (một cách nhầm lẫn).'
            },
            {
              id: 124,
              question: 'All cars built by Roadway Motors come ------- with an alarm reminding drivers to buckle their seat belts.',
              options: { A: 'equips', B: 'equipped', C: 'equipping', D: 'equipment' },
              correctAnswer: 'B',
              grammarTag: 'Cấu trúc come + phân từ',
              memoryTip: 'come equipped with (được trang bị sẵn với)',
              translation: 'Tất cả các xe hơi do Roadway Motors sản xuất đều được trang bị sẵn chuông báo nhắc nhở tài xế thắt dây an toàn.',
              explanation: 'Cụm cố định trong mô tả sản phẩm: "come equipped with..." (được trang bị sẵn kèm theo...) -> chọn quá khứ phân từ (B) equipped.'
            },
            {
              id: 125,
              question: 'The components of the CT640 dishwasher are largely the same as ------- of earlier models.',
              options: { A: 'they', B: 'them', C: 'those', D: 'themselves' },
              correctAnswer: 'C',
              grammarTag: 'Đại từ thay thế trong so sánh',
              memoryTip: 'the same as those of earlier models (giống với các bộ phận của mẫu cũ)',
              translation: 'Các linh kiện của máy rửa bát CT640 phần lớn giống với linh kiện của các mẫu trước đó.',
              explanation: 'Để thay thế cho danh từ số nhiều đã nhắc trước đó ("The components") trong cấu trúc so sánh với "of", ta dùng đại từ chỉ định (C) those (tương đương "the components of...").'
            },
            {
              id: 126,
              question: 'The Nakata Group has won several industry awards for its innovative marketing -------.',
              options: { A: 'strategize', B: 'strategic', C: 'strategically', D: 'strategies' },
              correctAnswer: 'D',
              grammarTag: 'Từ loại (Danh từ số nhiều)',
              memoryTip: 'innovative marketing strategies (các chiến lược tiếp thị sáng tạo)',
              translation: 'Tập đoàn Nakata đã giành được nhiều giải thưởng trong ngành nhờ các chiến lược tiếp thị sáng tạo của mình.',
              explanation: 'Sau cụm "its innovative marketing" cần một danh từ làm tân ngữ cho giới từ "for" -> chọn (D) strategies (các chiến lược).'
            },
            {
              id: 127,
              question: "Krit Pinthong's new mystery novel is the most widely ------- book of the year.",
              options: { A: 'estimated', B: 'anticipated', C: 'assumed', D: 'predicted' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng & Collocation',
              memoryTip: 'the most widely anticipated book (cuốn sách được mong chờ nhất)',
              translation: 'Cuốn tiểu thuyết trinh thám mới của Krit Pinthong là cuốn sách được mong đợi rộng rãi nhất trong năm.',
              explanation: 'Cụm từ quen thuộc trong truyền thông/xuất bản: "widely anticipated" (được đông đảo công chúng mong đợi). Các từ estimated (ước tính), assumed (giả định), predicted (dự đoán) không hợp.'
            },
            {
              id: 128,
              question: 'The leadership team was quite relieved ------- the Tovyar building project was completed under budget.',
              options: { A: 'especially', B: 'following', C: 'when', D: 'than' },
              correctAnswer: 'C',
              grammarTag: 'Liên từ chỉ thời gian',
              memoryTip: 'relieved when + S + V (nhẹ nhõm khi...)',
              translation: 'Ban lãnh đạo đã khá nhẹ nhõm khi dự án xây dựng Tovyar hoàn thành dưới mức ngân sách dự kiến.',
              explanation: 'Phía sau chỗ trống là một mệnh đề hoàn chỉnh ("the Tovyar building project was completed..."), cần liên từ nối chỉ thời điểm -> chọn (C) when (khi).'
            },
            {
              id: 129,
              question: '------- two floors of offices, the building offers several retail spaces.',
              options: { A: 'In addition to', B: 'Fortunately', C: 'In order that', D: 'Especially' },
              correctAnswer: 'A',
              grammarTag: 'Cụm giới từ',
              memoryTip: 'In addition to + cụm danh từ (Ngoài / Bên cạnh...)',
              translation: 'Bên cạnh hai tầng văn phòng, tòa nhà còn cung cấp một số mặt bằng bán lẻ.',
              explanation: 'Phía sau là cụm danh từ "two floors of offices", nên cần một giới từ hoặc cụm giới từ -> chọn (A) In addition to (ngoài ra, bên cạnh).'
            },
            {
              id: 130,
              question: '------- regarding construction noise and traffic delays should be directed to Mr. Jasdi, the project manager.',
              options: { A: 'Materials', B: 'Concerns', C: 'Expansions', D: 'Selections' },
              correctAnswer: 'B',
              grammarTag: 'Từ vựng (Danh từ)',
              memoryTip: 'Concerns regarding... should be directed to... (Các thắc mắc/quan ngại nên gửi tới)',
              translation: 'Những quan ngại liên quan đến tiếng ồn xây dựng và sự chậm trễ giao thông nên được chuyển trực tiếp tới ông Jasdi, quản lý dự án.',
              explanation: 'Cụm hành chính chuẩn: "Concerns regarding..." (những lo ngại/thắc mắc về...) + "be directed to..." (được gửi tới ai). Các từ Materials (vật liệu), Expansions (sự mở rộng), Selections (sự lựa chọn) không hợp nghĩa.'
            }
          ]
        }
      ]
    },
    {
      partNumber: 6,
      category: 'reading',
      name: 'Part 6',
      vietnameseName: 'Text Completion (Hoàn thành đoạn văn)',
      questionRange: '131–146',
      description: 'Điền từ, cụm từ hoặc câu phù hợp vào chỗ trống trong email, thư tín, thông báo.',
      practices: [
        { id: 'part6-practice-1', title: 'Practice 1', rangeLabel: '131–146', isAvailable: false, questions: [] },
        { id: 'part6-practice-2', title: 'Practice 2', rangeLabel: '131–146', isAvailable: false, questions: [] },
        { id: 'part6-practice-3', title: 'Practice 3', rangeLabel: '131–146', isAvailable: false, questions: [] },
        { id: 'part6-practice-4', title: 'Practice 4', rangeLabel: '131–146', isAvailable: false, questions: [] }
      ]
    },
    {
      partNumber: 7,
      category: 'reading',
      name: 'Part 7',
      vietnameseName: 'Reading Comprehension (Đọc hiểu)',
      questionRange: '147–200',
      description: 'Đọc hiểu đơn đoạn, đa đoạn (bài báo, biểu mẫu, chat, email) và trả lời câu hỏi.',
      practices: [
        { id: 'part7-practice-1', title: 'Practice 1', rangeLabel: '147–200', isAvailable: false, questions: [] },
        { id: 'part7-practice-2', title: 'Practice 2', rangeLabel: '147–200', isAvailable: false, questions: [] },
        { id: 'part7-practice-3', title: 'Practice 3', rangeLabel: '147–200', isAvailable: false, questions: [] },
        { id: 'part7-practice-4', title: 'Practice 4', rangeLabel: '147–200', isAvailable: false, questions: [] },
        { id: 'part7-practice-5', title: 'Practice 5', rangeLabel: '147–200', isAvailable: false, questions: [] }
      ]
    }
  ]
};
