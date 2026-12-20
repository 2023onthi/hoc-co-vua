// Câu đố Step 3 do máy tự sinh và kiểm tra bằng Stockfish (tests/gen-step3.mjs). Không lấy từ sách.
export const STEP3 = [
  {
    "id": "s3-1",
    "title": "Xiên",
    "icon": "🍢",
    "intro": [
      {
        "text": "Xiên giống như xâu que: bạn tấn công một quân lớn, sau lưng nó còn một quân khác."
      },
      {
        "text": "Hay gặp nhất là chiếu Vua. Vua phải chạy, thế là quân đứng sau Vua bị ăn."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Dùng nước xiên để ăn quân lớn của đen.",
        "hint": "Chiếu Vua đen theo một đường thẳng có quân lớn đứng phía sau Vua.",
        "fen": "K7/8/3k2r1/8/Q6P/4p3/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "a4a6"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng nước xiên để ăn quân lớn của đen.",
        "hint": "Chiếu Vua đen theo một đường thẳng có quân lớn đứng phía sau Vua.",
        "fen": "8/2p5/P2q4/8/K2k4/8/8/1R6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b1d1"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng nước xiên để ăn quân lớn của đen.",
        "hint": "Chiếu Vua đen theo một đường thẳng có quân lớn đứng phía sau Vua.",
        "fen": "8/r3k3/1p6/8/1KP3R1/8/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g4g7"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng nước xiên để ăn quân lớn của đen.",
        "hint": "Chiếu Vua đen theo một đường thẳng có quân lớn đứng phía sau Vua.",
        "fen": "3q4/8/3k4/1Kp5/8/2P3R1/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g3d3"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng nước xiên để ăn quân lớn của đen.",
        "hint": "Chiếu Vua đen theo một đường thẳng có quân lớn đứng phía sau Vua.",
        "fen": "8/q7/6P1/k7/8/3p4/8/3R1K2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d1a1"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng nước xiên để ăn quân lớn của đen.",
        "hint": "Chiếu Vua đen theo một đường thẳng có quân lớn đứng phía sau Vua.",
        "fen": "8/3P4/3KR3/8/6p1/8/8/r1k5 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e6e1"
        ]
      }
    ]
  },
  {
    "id": "s3-2",
    "title": "Tấn công mở",
    "icon": "🚪",
    "intro": [
      {
        "text": "Tấn công mở là khi một quân đi ra chỗ khác, mở đường cho quân đứng phía sau tấn công."
      },
      {
        "text": "Nếu quân phía sau chiếu Vua, đen phải lo cứu Vua, còn quân vừa đi được tự do ăn quân."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Đi con Mã để mở đường chiếu Vua, rồi ăn quân của đen.",
        "hint": "Nhảy con Mã đang chắn đường, để quân phía sau chiếu Vua, còn Mã thì đánh quân khác.",
        "fen": "8/3p3k/7N/4p3/K7/6q1/8/7Q w - - 0 1",
        "goal": "exact",
        "moves": [
          "h6f5"
        ]
      },
      {
        "type": "move",
        "prompt": "Đi con Mã để mở đường chiếu Vua, rồi ăn quân của đen.",
        "hint": "Nhảy con Mã đang chắn đường, để quân phía sau chiếu Vua, còn Mã thì đánh quân khác.",
        "fen": "3K4/8/5p2/5p2/2R2N1k/8/5r2/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f4d3"
        ]
      },
      {
        "type": "move",
        "prompt": "Đi con Mã để mở đường chiếu Vua, rồi ăn quân của đen.",
        "hint": "Nhảy con Mã đang chắn đường, để quân phía sau chiếu Vua, còn Mã thì đánh quân khác.",
        "fen": "8/3k4/8/8/3N4/K7/2pQp3/6r1 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d4e2"
        ]
      },
      {
        "type": "move",
        "prompt": "Đi con Mã để mở đường chiếu Vua, rồi ăn quân của đen.",
        "hint": "Nhảy con Mã đang chắn đường, để quân phía sau chiếu Vua, còn Mã thì đánh quân khác.",
        "fen": "8/6p1/p7/8/KRNk4/5r2/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c4d2"
        ]
      },
      {
        "type": "move",
        "prompt": "Đi con Mã để mở đường chiếu Vua, rồi ăn quân của đen.",
        "hint": "Nhảy con Mã đang chắn đường, để quân phía sau chiếu Vua, còn Mã thì đánh quân khác.",
        "fen": "1Q6/4q3/3N1p2/4k3/6p1/4K3/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d6c8"
        ]
      },
      {
        "type": "move",
        "prompt": "Đi con Mã để mở đường chiếu Vua, rồi ăn quân của đen.",
        "hint": "Nhảy con Mã đang chắn đường, để quân phía sau chiếu Vua, còn Mã thì đánh quân khác.",
        "fen": "8/3Kp2R/8/4p2N/6rk/8/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h5f6"
        ]
      }
    ]
  },
  {
    "id": "s3-3",
    "title": "Tốt bắt đôi",
    "icon": "🍴",
    "intro": [
      {
        "text": "Tốt là quân nhỏ nhất nhưng cũng bắt đôi được. Tốt ăn chéo, nên một Tốt đánh được hai ô chéo phía trước."
      },
      {
        "text": "Nếu hai quân lớn của đen đứng ở hai ô đó, đen chỉ cứu được một quân."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Đẩy Tốt để bắt đôi hai quân đen.",
        "hint": "Đẩy Tốt lên một ô, để Tốt đánh chéo được cả hai quân đen.",
        "fen": "1K6/r1n5/2p2N2/1PP5/8/8/3k4/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b5b6"
        ]
      },
      {
        "type": "move",
        "prompt": "Đẩy Tốt để bắt đôi hai quân đen.",
        "hint": "Đẩy Tốt lên một ô, để Tốt đánh chéo được cả hai quân đen.",
        "fen": "8/n1b1p3/4K3/PP6/8/3N4/8/5k2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b5b6"
        ]
      },
      {
        "type": "move",
        "prompt": "Đẩy Tốt để bắt đôi hai quân đen.",
        "hint": "Đẩy Tốt lên một ô, để Tốt đánh chéo được cả hai quân đen.",
        "fen": "8/6p1/n1nB3k/8/PP6/1K6/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b4b5"
        ]
      },
      {
        "type": "move",
        "prompt": "Đẩy Tốt để bắt đôi hai quân đen.",
        "hint": "Đẩy Tốt lên một ô, để Tốt đánh chéo được cả hai quân đen.",
        "fen": "5K2/2p2b1b/8/6PP/8/8/8/1Bk5 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g5g6"
        ]
      },
      {
        "type": "move",
        "prompt": "Đẩy Tốt để bắt đôi hai quân đen.",
        "hint": "Đẩy Tốt lên một ô, để Tốt đánh chéo được cả hai quân đen.",
        "fen": "8/n1n5/3p4/PP6/6B1/3K4/8/1k6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b5b6"
        ]
      },
      {
        "type": "move",
        "prompt": "Đẩy Tốt để bắt đôi hai quân đen.",
        "hint": "Đẩy Tốt lên một ô, để Tốt đánh chéo được cả hai quân đen.",
        "fen": "8/2n1n1p1/1K6/3PP3/4N3/8/6k1/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d5d6"
        ]
      }
    ]
  },
  {
    "id": "s3-4",
    "title": "Chiếu hết bằng Hậu và Vua",
    "icon": "👑",
    "intro": [
      {
        "text": "Khi chỉ còn Hậu và Vua, bạn vẫn chiếu hết được Vua đen."
      },
      {
        "text": "Hậu chiếu, còn Vua trắng đứng gần để bảo vệ Hậu và chặn ô chạy của Vua đen."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Hậu.",
        "hint": "Hậu chiếu ở sát Vua đen, Vua trắng đứng gần để bảo vệ Hậu.",
        "fen": "4k3/8/4K3/8/8/1Q6/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Hậu.",
        "hint": "Hậu chiếu ở sát Vua đen, Vua trắng đứng gần để bảo vệ Hậu.",
        "fen": "k7/8/K2Q4/8/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Hậu.",
        "hint": "Hậu chiếu ở sát Vua đen, Vua trắng đứng gần để bảo vệ Hậu.",
        "fen": "4k3/8/5K2/8/8/8/2Q5/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Hậu.",
        "hint": "Hậu chiếu ở sát Vua đen, Vua trắng đứng gần để bảo vệ Hậu.",
        "fen": "4k3/8/4K3/8/7Q/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Hậu.",
        "hint": "Hậu chiếu ở sát Vua đen, Vua trắng đứng gần để bảo vệ Hậu.",
        "fen": "4k3/8/5K2/8/8/Q7/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Hậu.",
        "hint": "Hậu chiếu ở sát Vua đen, Vua trắng đứng gần để bảo vệ Hậu.",
        "fen": "3k4/8/2Q1K3/8/8/8/8/8 w - - 0 1",
        "goal": "mate"
      }
    ]
  },
  {
    "id": "s3-5",
    "title": "Chiếu hết bằng Xe và Vua",
    "icon": "🏰",
    "intro": [
      {
        "text": "Xe và Vua cũng chiếu hết được, nhưng phải đẩy Vua đen ra sát mép bàn cờ."
      },
      {
        "text": "Khi hai Vua đứng đối diện nhau, Xe chiếu dọc hàng cuối là chiếu hết."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Xe.",
        "hint": "Xe chiếu dọc hàng cuối, Vua trắng đứng đối diện Vua đen để chặn đường lên.",
        "fen": "7k/1R6/7K/8/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Xe.",
        "hint": "Xe chiếu dọc hàng cuối, Vua trắng đứng đối diện Vua đen để chặn đường lên.",
        "fen": "3k4/6R1/3K4/8/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Xe.",
        "hint": "Xe chiếu dọc hàng cuối, Vua trắng đứng đối diện Vua đen để chặn đường lên.",
        "fen": "k7/8/1K6/3R4/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Xe.",
        "hint": "Xe chiếu dọc hàng cuối, Vua trắng đứng đối diện Vua đen để chặn đường lên.",
        "fen": "6k1/8/6K1/3R4/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Xe.",
        "hint": "Xe chiếu dọc hàng cuối, Vua trắng đứng đối diện Vua đen để chặn đường lên.",
        "fen": "7k/8/4R2K/8/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen bằng Xe.",
        "hint": "Xe chiếu dọc hàng cuối, Vua trắng đứng đối diện Vua đen để chặn đường lên.",
        "fen": "1k6/8/1K6/7R/8/8/8/8 w - - 0 1",
        "goal": "mate"
      }
    ]
  },
  {
    "id": "s3-6",
    "title": "Cẩn thận hòa pat",
    "icon": "⚠️",
    "intro": [
      {
        "text": "Hòa pat là khi đến lượt đen, Vua đen không bị chiếu nhưng không còn nước nào đi được. Ván cờ hòa!"
      },
      {
        "text": "Đang thắng mà để hòa pat thì rất tiếc. Trước khi đi, bạn kiểm tra: nước này có chiếu Vua không?"
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen, cẩn thận đừng để hòa pat!",
        "hint": "Nước chiếu hết phải là nước chiếu Vua. Vua đen không bị chiếu mà hết đường đi là hòa pat.",
        "fen": "5K1k/4Q3/8/8/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen, cẩn thận đừng để hòa pat!",
        "hint": "Nước chiếu hết phải là nước chiếu Vua. Vua đen không bị chiếu mà hết đường đi là hòa pat.",
        "fen": "k7/8/K7/8/8/8/8/4Q3 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen, cẩn thận đừng để hòa pat!",
        "hint": "Nước chiếu hết phải là nước chiếu Vua. Vua đen không bị chiếu mà hết đường đi là hòa pat.",
        "fen": "k1K5/8/8/8/8/8/2Q5/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen, cẩn thận đừng để hòa pat!",
        "hint": "Nước chiếu hết phải là nước chiếu Vua. Vua đen không bị chiếu mà hết đường đi là hòa pat.",
        "fen": "7k/8/6K1/8/8/8/3Q4/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen, cẩn thận đừng để hòa pat!",
        "hint": "Nước chiếu hết phải là nước chiếu Vua. Vua đen không bị chiếu mà hết đường đi là hòa pat.",
        "fen": "2Q5/k7/2K5/8/8/8/8/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Chiếu hết Vua đen, cẩn thận đừng để hòa pat!",
        "hint": "Nước chiếu hết phải là nước chiếu Vua. Vua đen không bị chiếu mà hết đường đi là hòa pat.",
        "fen": "7k/8/7K/8/8/8/Q7/8 w - - 0 1",
        "goal": "mate"
      }
    ]
  }
];
