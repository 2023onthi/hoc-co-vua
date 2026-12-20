// Câu đố Step 2 do máy tự sinh và kiểm tra bằng Stockfish (tests/gen-puzzles.mjs). Không lấy từ sách.
export const STEP2 = [
  {
    "id": "s2-1",
    "title": "Ăn quân không được bảo vệ",
    "icon": "🎯",
    "intro": [
      {
        "text": "Quân không được bảo vệ gọi là quân treo. Nếu ăn được quân treo, mình được quân miễn phí."
      },
      {
        "text": "Trước khi ăn, bạn kiểm tra xem quân đó có quân đen nào bảo vệ không. Nếu không, ăn ngay!"
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Có một quân đen đang bị treo. Bạn ăn nó đi!",
        "hint": "Tìm quân đen không có quân nào đứng bảo vệ.",
        "fen": "3k2K1/8/p1R5/8/8/8/2r4N/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c6c2"
        ]
      },
      {
        "type": "move",
        "prompt": "Có một quân đen đang bị treo. Bạn ăn nó đi!",
        "hint": "Tìm quân đen không có quân nào đứng bảo vệ.",
        "fen": "8/4R2r/4b3/2B5/5K2/8/4k3/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e7h7"
        ]
      },
      {
        "type": "move",
        "prompt": "Có một quân đen đang bị treo. Bạn ăn nó đi!",
        "hint": "Tìm quân đen không có quân nào đứng bảo vệ.",
        "fen": "8/8/4k3/8/6r1/8/3b2R1/2NK4 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g2g4"
        ]
      },
      {
        "type": "move",
        "prompt": "Có một quân đen đang bị treo. Bạn ăn nó đi!",
        "hint": "Tìm quân đen không có quân nào đứng bảo vệ.",
        "fen": "8/4K3/3B4/3k3P/5n2/1n6/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d6f4"
        ]
      },
      {
        "type": "move",
        "prompt": "Có một quân đen đang bị treo. Bạn ăn nó đi!",
        "hint": "Tìm quân đen không có quân nào đứng bảo vệ.",
        "fen": "8/6R1/2K5/5k2/8/8/2P5/b5b1 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g7g1"
        ]
      },
      {
        "type": "move",
        "prompt": "Có một quân đen đang bị treo. Bạn ăn nó đi!",
        "hint": "Tìm quân đen không có quân nào đứng bảo vệ.",
        "fen": "R2N2r1/7K/4p3/8/8/8/7k/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h7g8"
        ]
      }
    ]
  },
  {
    "id": "s2-2",
    "title": "Mã bắt đôi",
    "icon": "🐴",
    "intro": [
      {
        "text": "Bắt đôi là một nước tấn công hai quân đối phương cùng lúc. Đối phương chỉ cứu được một quân."
      },
      {
        "text": "Mã rất giỏi bắt đôi vì Mã nhảy hình chữ L, khó bị phát hiện."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Dùng Mã bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Mã nhảy tới sẽ đánh được cả hai quân đen.",
        "fen": "8/8/8/k6P/7p/8/1N1q4/1K6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b2c4"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Mã bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Mã nhảy tới sẽ đánh được cả hai quân đen.",
        "fen": "3k4/8/2P4r/2K1N3/5p2/8/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e5f7"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Mã bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Mã nhảy tới sẽ đánh được cả hai quân đen.",
        "fen": "8/k7/3q1P2/2p2K2/8/N7/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "a3b5"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Mã bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Mã nhảy tới sẽ đánh được cả hai quân đen.",
        "fen": "8/7p/7K/5k2/4N3/8/1P2q3/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e4g3"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Mã bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Mã nhảy tới sẽ đánh được cả hai quân đen.",
        "fen": "8/6kp/5N2/8/8/6q1/1PK5/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f6h5"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Mã bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Mã nhảy tới sẽ đánh được cả hai quân đen.",
        "fen": "8/6Pq/8/2K1p3/4N3/5k2/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e4g5"
        ]
      }
    ]
  },
  {
    "id": "s2-3",
    "title": "Ghim quân",
    "icon": "📌",
    "intro": [
      {
        "text": "Ghim là khi quân đen không dám chạy, vì chạy thì Vua đứng sau sẽ bị chiếu."
      },
      {
        "text": "Xe, Tượng và Hậu ghim được quân. Quân bị ghim thường bị ăn ngay sau đó."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Ghim một quân đen vào Vua của nó.",
        "hint": "Đặt quân của bạn lên đường thẳng nối quân đen với Vua đen.",
        "fen": "8/8/1n2k1p1/8/8/R7/5P2/K7 w - - 0 1",
        "goal": "exact",
        "moves": [
          "a3a6"
        ]
      },
      {
        "type": "move",
        "prompt": "Ghim một quân đen vào Vua của nó.",
        "hint": "Đặt quân của bạn lên đường thẳng nối quân đen với Vua đen.",
        "fen": "7R/5b1K/8/8/P3p3/5k2/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h8f8"
        ]
      },
      {
        "type": "move",
        "prompt": "Ghim một quân đen vào Vua của nó.",
        "hint": "Đặt quân của bạn lên đường thẳng nối quân đen với Vua đen.",
        "fen": "6R1/4n3/1K6/8/4k3/1Pp5/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g8e8"
        ]
      },
      {
        "type": "move",
        "prompt": "Ghim một quân đen vào Vua của nó.",
        "hint": "Đặt quân của bạn lên đường thẳng nối quân đen với Vua đen.",
        "fen": "5B2/8/P7/3p4/5r2/8/8/2k1K3 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f8h6"
        ]
      },
      {
        "type": "move",
        "prompt": "Ghim một quân đen vào Vua của nó.",
        "hint": "Đặt quân của bạn lên đường thẳng nối quân đen với Vua đen.",
        "fen": "8/2p5/8/8/3P4/4k1b1/7R/K7 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h2h3"
        ]
      },
      {
        "type": "move",
        "prompt": "Ghim một quân đen vào Vua của nó.",
        "hint": "Đặt quân của bạn lên đường thẳng nối quân đen với Vua đen.",
        "fen": "8/2Pp4/6B1/3K4/6r1/8/4k3/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g6h5"
        ]
      }
    ]
  },
  {
    "id": "s2-4",
    "title": "Chiếu hết ở hàng cuối",
    "icon": "🧱",
    "intro": [
      {
        "text": "Khi Vua đen đứng ở hàng cuối, sau lưng là bờ bàn cờ, trước mặt là chính các Tốt của mình, Vua rất dễ bị chiếu hết."
      },
      {
        "text": "Xe hoặc Hậu chỉ cần lên hàng cuối là chiếu hết. Đó gọi là chiếu hết hàng cuối."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen ở hàng cuối.",
        "hint": "Đưa Xe hoặc Hậu lên hàng trên cùng, nơi Vua đen đang đứng.",
        "fen": "6k1/5ppp/6p1/1Q6/8/7K/8/1r4N1 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen ở hàng cuối.",
        "hint": "Đưa Xe hoặc Hậu lên hàng trên cùng, nơi Vua đen đang đứng.",
        "fen": "6k1/5ppp/8/3n1p2/8/8/1R5P/4K3 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen ở hàng cuối.",
        "hint": "Đưa Xe hoặc Hậu lên hàng trên cùng, nơi Vua đen đang đứng.",
        "fen": "5k2/4ppp1/3Q4/8/p6P/8/2n5/3K4 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen ở hàng cuối.",
        "hint": "Đưa Xe hoặc Hậu lên hàng trên cùng, nơi Vua đen đang đứng.",
        "fen": "7k/6pp/P3R3/3p4/3p4/8/5K2/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen ở hàng cuối.",
        "hint": "Đưa Xe hoặc Hậu lên hàng trên cùng, nơi Vua đen đang đứng.",
        "fen": "5k2/4ppp1/4P3/6p1/8/2Rp4/7K/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen ở hàng cuối.",
        "hint": "Đưa Xe hoặc Hậu lên hàng trên cùng, nơi Vua đen đang đứng.",
        "fen": "5k2/4ppp1/8/3p4/4n3/2P4K/8/R7 w - - 0 1",
        "goal": "mate"
      }
    ]
  },
  {
    "id": "s2-5",
    "title": "Chiếu hết 2 nước",
    "icon": "🏁",
    "intro": [
      {
        "text": "Có lúc chưa chiếu hết ngay được, nhưng một nước khéo sẽ dẫn tới chiếu hết ở nước sau."
      },
      {
        "text": "Bạn đi nước đầu, máy đi một nước cho bên đen, rồi bạn chiếu hết."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu tiên dồn Vua đen vào chỗ hẹp hơn.",
        "fen": "5k2/8/8/3Q4/5p2/6p1/1K6/7R w - - 0 1",
        "goal": "line",
        "moves": [
          "h1h7"
        ],
        "reply": "g3g2"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu tiên dồn Vua đen vào chỗ hẹp hơn.",
        "fen": "1k6/4P3/8/8/Q6p/3p4/3K4/8 w - - 0 1",
        "goal": "line",
        "moves": [
          "a4d7"
        ],
        "reply": "b8a8"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu tiên dồn Vua đen vào chỗ hẹp hơn.",
        "fen": "6B1/6k1/8/6pQ/8/6Kp/8/8 w - - 0 1",
        "goal": "line",
        "moves": [
          "h5f7"
        ],
        "reply": "g7h8"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu tiên dồn Vua đen vào chỗ hẹp hơn.",
        "fen": "1k6/5p2/1p6/8/4R2R/8/8/1K6 w - - 0 1",
        "goal": "line",
        "moves": [
          "e4e7"
        ],
        "reply": "b6b5"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu tiên dồn Vua đen vào chỗ hẹp hơn.",
        "fen": "5k2/8/8/4Q3/1K6/1B4p1/5p2/8 w - - 0 1",
        "goal": "line",
        "moves": [
          "e5f6"
        ],
        "reply": "f8e8"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu tiên dồn Vua đen vào chỗ hẹp hơn.",
        "fen": "k7/3Qp1B1/8/8/7K/5p2/8/8 w - - 0 1",
        "goal": "line",
        "moves": [
          "d7c8"
        ],
        "reply": "a8a7"
      }
    ]
  },
  {
    "id": "s2-6",
    "title": "Cứu quân bị tấn công",
    "icon": "🛡️",
    "intro": [
      {
        "text": "Khi quân của mình bị tấn công, bạn hỏi: quân đó có ai bảo vệ chưa? Nếu chưa thì phải cứu."
      },
      {
        "text": "Có thể cứu bằng cách chạy sang ô an toàn, hoặc đưa quân khác tới bảo vệ."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Một quân trắng đang bị tấn công. Bạn cứu nó nhé!",
        "hint": "Tìm quân trắng đang bị đánh, rồi đưa nó tới ô không bị quân đen nào đánh.",
        "fen": "7K/3N2r1/5n2/8/8/1k6/7B/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d7c5",
          "h8g7",
          "d7f6"
        ]
      },
      {
        "type": "move",
        "prompt": "Một quân trắng đang bị tấn công. Bạn cứu nó nhé!",
        "hint": "Tìm quân trắng đang bị đánh, rồi đưa nó tới ô không bị quân đen nào đánh.",
        "fen": "8/p4N2/8/4K3/8/p7/8/6Bk w - - 0 1",
        "goal": "exact",
        "moves": [
          "g1c5",
          "g1e3",
          "g1d4",
          "g1f2",
          "g1a7"
        ]
      },
      {
        "type": "move",
        "prompt": "Một quân trắng đang bị tấn công. Bạn cứu nó nhé!",
        "hint": "Tìm quân trắng đang bị đánh, rồi đưa nó tới ô không bị quân đen nào đánh.",
        "fen": "3k4/7B/8/8/1r1N4/8/2K1n3/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d4c6",
          "d4e2",
          "d4f5",
          "d4e6",
          "d4f3",
          "d4b3"
        ]
      },
      {
        "type": "move",
        "prompt": "Một quân trắng đang bị tấn công. Bạn cứu nó nhé!",
        "hint": "Tìm quân trắng đang bị đánh, rồi đưa nó tới ô không bị quân đen nào đánh.",
        "fen": "8/8/k7/8/8/7K/2NN3p/4n3 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c2b4",
          "h3h2"
        ]
      },
      {
        "type": "move",
        "prompt": "Một quân trắng đang bị tấn công. Bạn cứu nó nhé!",
        "hint": "Tìm quân trắng đang bị đánh, rồi đưa nó tới ô không bị quân đen nào đánh.",
        "fen": "8/K7/8/5k2/5B2/p7/P3p3/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f4g3",
          "f4d2"
        ]
      },
      {
        "type": "move",
        "prompt": "Một quân trắng đang bị tấn công. Bạn cứu nó nhé!",
        "hint": "Tìm quân trắng đang bị đánh, rồi đưa nó tới ô không bị quân đen nào đánh.",
        "fen": "2B5/7r/8/8/k1n5/4B3/8/5K2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e3d4",
          "e3f2",
          "e3g1",
          "e3g5"
        ]
      }
    ]
  },
  {
    "id": "s2-7",
    "title": "Đua Tốt lên phong cấp",
    "icon": "🏃",
    "intro": [
      {
        "text": "Tốt không còn Tốt đen nào chặn phía trước gọi là Tốt thông. Đẩy Tốt thông lên phong Hậu là thắng."
      },
      {
        "text": "Bạn đếm xem Vua đen có đuổi kịp Tốt không. Nếu Vua đen ở ngoài hình vuông của Tốt, cứ đẩy Tốt!"
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đẩy Tốt lên. Vua đen ở quá xa, không đuổi kịp.",
        "fen": "8/8/1k6/5P2/8/8/8/4K3 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f5f6"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đẩy Tốt lên. Vua đen ở quá xa, không đuổi kịp.",
        "fen": "8/8/8/8/7P/3K2k1/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h4h5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đẩy Tốt lên. Vua đen ở quá xa, không đuổi kịp.",
        "fen": "2k5/8/8/8/7P/8/5K2/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h4h5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đẩy Tốt lên. Vua đen ở quá xa, không đuổi kịp.",
        "fen": "8/8/8/8/7P/7k/4K3/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h4h5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đẩy Tốt lên. Vua đen ở quá xa, không đuổi kịp.",
        "fen": "8/8/8/8/4P3/1K1k4/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e4e5"
        ]
      }
    ]
  }
];
