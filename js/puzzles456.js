// Câu đố Step 4 đến 6 do máy tự sinh và kiểm tra bằng Stockfish (tests/gen-step456.mjs). Không lấy từ sách.
export const STEP4 = [
  {
    "id": "s4-1",
    "title": "Hậu bắt đôi",
    "icon": "👸",
    "intro": [
      {
        "text": "Hậu đi được cả đường thẳng lẫn đường chéo, nên Hậu rất giỏi bắt đôi."
      },
      {
        "text": "Hay nhất là Hậu vừa chiếu Vua vừa đánh một quân khác không được bảo vệ."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Dùng Hậu bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Hậu đứng vào sẽ đánh được hai quân đen cùng lúc.",
        "fen": "8/6n1/P7/6n1/1kp1P3/4Kp2/4Q3/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e2b2"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Hậu bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Hậu đứng vào sẽ đánh được hai quân đen cùng lúc.",
        "fen": "6k1/3r4/2r4p/6P1/6P1/4Q2p/8/1K6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e3e8"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Hậu bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Hậu đứng vào sẽ đánh được hai quân đen cùng lúc.",
        "fen": "1k2r3/8/3P4/3p4/3rp1P1/8/8/1K3Q2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f1b5"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Hậu bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Hậu đứng vào sẽ đánh được hai quân đen cùng lúc.",
        "fen": "3Q4/8/P7/1b6/8/6p1/1nP3p1/1K3k2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d8f6"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Hậu bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Hậu đứng vào sẽ đánh được hai quân đen cùng lúc.",
        "fen": "8/2p5/5rp1/2K5/1P3k2/5P2/8/3n3Q w - - 0 1",
        "goal": "exact",
        "moves": [
          "h1h4"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Hậu bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Hậu đứng vào sẽ đánh được hai quân đen cùng lúc.",
        "fen": "8/8/1kP3p1/7p/1K4P1/3Q4/4n3/1b6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d3b5"
        ]
      }
    ]
  },
  {
    "id": "s4-2",
    "title": "Chiếu hết 2 nước khi còn nhiều quân",
    "icon": "🏁",
    "intro": [
      {
        "text": "Khi bàn cờ còn nhiều quân, đường chiếu hết khó thấy hơn."
      },
      {
        "text": "Bạn nhìn Vua đen trước: những ô nào nó còn chạy được? Rồi tìm nước lấy mất các ô đó."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Tìm nước chiếu hoặc nước ép Vua đen vào chỗ không còn đường chạy.",
        "fen": "3Q4/k7/pp6/p7/5P2/P3B3/5r2/K7 w - - 0 1",
        "goal": "seq",
        "moves": [
          "d8b6"
        ],
        "replies": [
          "a7a8"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Tìm nước chiếu hoặc nước ép Vua đen vào chỗ không còn đường chạy.",
        "fen": "5Q2/7k/1n4p1/p7/2Rp2PP/8/5K2/8 w - - 0 1",
        "goal": "seq",
        "moves": [
          "c4c7"
        ],
        "replies": [
          "b6d7"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Tìm nước chiếu hoặc nước ép Vua đen vào chỗ không còn đường chạy.",
        "fen": "k7/4nQ2/2p2p2/4R3/6Pp/1P6/8/3K4 w - - 0 1",
        "goal": "seq",
        "moves": [
          "e5e7"
        ],
        "replies": [
          "h4h3"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Tìm nước chiếu hoặc nước ép Vua đen vào chỗ không còn đường chạy.",
        "fen": "8/1k6/p1R5/4pp2/1P3P2/2n5/5Q2/2K5 w - - 0 1",
        "goal": "seq",
        "moves": [
          "f2b6"
        ],
        "replies": [
          "b7a8"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Tìm nước chiếu hoặc nước ép Vua đen vào chỗ không còn đường chạy.",
        "fen": "8/2p4k/2p1b3/8/p2P1P2/8/5KQ1/1R6 w - - 0 1",
        "goal": "seq",
        "moves": [
          "b1h1"
        ],
        "replies": [
          "e6h3"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 2 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Tìm nước chiếu hoặc nước ép Vua đen vào chỗ không còn đường chạy.",
        "fen": "k7/3p3p/7Q/2pN4/8/2P4P/2n5/7K w - - 0 1",
        "goal": "seq",
        "moves": [
          "h6b6"
        ],
        "replies": [
          "c5c4"
        ]
      }
    ]
  },
  {
    "id": "s4-3",
    "title": "Ăn quân có lời",
    "icon": "⚖️",
    "intro": [
      {
        "text": "Không phải nước ăn quân nào cũng tốt. Có khi ăn xong lại bị ăn mất quân to hơn."
      },
      {
        "text": "Trước khi ăn, bạn đếm: mình được quân gì, có bị ăn lại không, mất quân gì."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Có vài nước ăn quân. Bạn chọn nước ăn có lời nhất.",
        "hint": "Đếm xem sau khi ăn, đen có ăn lại được không. Chọn nước ăn mà mình được nhiều hơn mất.",
        "fen": "4k3/4n2n/2NP2p1/4P3/8/6QK/p7/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d6e7"
        ]
      },
      {
        "type": "move",
        "prompt": "Có vài nước ăn quân. Bạn chọn nước ăn có lời nhất.",
        "hint": "Đếm xem sau khi ăn, đen có ăn lại được không. Chọn nước ăn mà mình được nhiều hơn mất.",
        "fen": "8/4r3/k2P4/2P4p/5Kp1/4N1R1/6p1/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d6e7"
        ]
      },
      {
        "type": "move",
        "prompt": "Có vài nước ăn quân. Bạn chọn nước ăn có lời nhất.",
        "hint": "Đếm xem sau khi ăn, đen có ăn lại được không. Chọn nước ăn mà mình được nhiều hơn mất.",
        "fen": "4n1B1/1K1Q4/8/8/8/2pb3p/1k4PP/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d7d3"
        ]
      },
      {
        "type": "move",
        "prompt": "Có vài nước ăn quân. Bạn chọn nước ăn có lời nhất.",
        "hint": "Đếm xem sau khi ăn, đen có ăn lại được không. Chọn nước ăn mà mình được nhiều hơn mất.",
        "fen": "B7/8/8/1P6/3K3k/p3n1p1/1P1R3r/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d2h2"
        ]
      },
      {
        "type": "move",
        "prompt": "Có vài nước ăn quân. Bạn chọn nước ăn có lời nhất.",
        "hint": "Đếm xem sau khi ăn, đen có ăn lại được không. Chọn nước ăn mà mình được nhiều hơn mất.",
        "fen": "8/4BK2/4Q3/2p3p1/2P5/1k5P/p7/4b3 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e6e1"
        ]
      },
      {
        "type": "move",
        "prompt": "Có vài nước ăn quân. Bạn chọn nước ăn có lời nhất.",
        "hint": "Đếm xem sau khi ăn, đen có ăn lại được không. Chọn nước ăn mà mình được nhiều hơn mất.",
        "fen": "8/6P1/8/7B/2P1bKp1/8/1k1n1p1R/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h2f2"
        ]
      }
    ]
  },
  {
    "id": "s4-4",
    "title": "Vua dẫn Tốt đi phong cấp",
    "icon": "🤴",
    "intro": [
      {
        "text": "Khi chỉ còn Vua và Tốt, Vua trắng phải đi trước dẫn đường cho Tốt."
      },
      {
        "text": "Hai Vua đứng đối mặt cách một ô gọi là đối mặt. Bên nào phải đi trước thì phải lùi, đó là bí quyết thắng."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đưa Vua trắng lên trước Tốt, đứng đối mặt chặn Vua đen.",
        "fen": "3k4/8/8/2K5/6P1/8/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c5d6"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đưa Vua trắng lên trước Tốt, đứng đối mặt chặn Vua đen.",
        "fen": "8/8/2k5/8/8/2PK4/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d3c4"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đưa Vua trắng lên trước Tốt, đứng đối mặt chặn Vua đen.",
        "fen": "8/8/8/3k4/1K6/8/P7/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b4b5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đưa Vua trắng lên trước Tốt, đứng đối mặt chặn Vua đen.",
        "fen": "8/4k3/8/8/5K2/1P6/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f4e5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đưa Vua trắng lên trước Tốt, đứng đối mặt chặn Vua đen.",
        "fen": "8/1k6/8/8/1K2P3/8/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b4b5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chọn nước đi để Tốt trắng chắc chắn được phong Hậu.",
        "hint": "Đưa Vua trắng lên trước Tốt, đứng đối mặt chặn Vua đen.",
        "fen": "8/8/8/k7/2P5/2K5/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c3d4"
        ]
      }
    ]
  }
];
export const STEP5 = [
  {
    "id": "s5-1",
    "title": "Chiếu hết 3 nước",
    "icon": "🎯",
    "intro": [
      {
        "text": "Chiếu hết 3 nước cần nhìn xa hơn: bạn đi, đen đi, bạn đi, đen đi, rồi bạn chiếu hết."
      },
      {
        "text": "Mỗi nước của bạn nên là nước chiếu hoặc nước dồn Vua đen. Máy sẽ đi thay bên đen."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu thường là chiếu để Vua đen không kịp thở.",
        "fen": "3Q4/k7/8/2p5/5Bp1/2p5/4P3/5K2 w - - 0 1",
        "goal": "seq",
        "moves": [
          "d8b8",
          "f4c7"
        ],
        "replies": [
          "a7a6",
          "c3c2"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu thường là chiếu để Vua đen không kịp thở.",
        "fen": "8/1pPk4/7B/8/7Q/2K5/4p3/4n3 w - - 0 1",
        "goal": "seq",
        "moves": [
          "h4d8",
          "c7c8q"
        ],
        "replies": [
          "d7e6",
          "e6e5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu thường là chiếu để Vua đen không kịp thở.",
        "fen": "1Q6/5k2/8/5p1P/3R1p2/1p6/8/6K1 w - - 0 1",
        "goal": "seq",
        "moves": [
          "d4d7",
          "b8d8"
        ],
        "replies": [
          "f7f6",
          "f6e5"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu thường là chiếu để Vua đen không kịp thở.",
        "fen": "7k/8/8/8/3p1nQ1/4R3/p5P1/K7 w - - 0 1",
        "goal": "seq",
        "moves": [
          "e3g3",
          "g4g6"
        ],
        "replies": [
          "f4g6",
          "d4d3"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu thường là chiếu để Vua đen không kịp thở.",
        "fen": "5k2/8/4R2p/3p4/8/1K2p3/6P1/7Q w - - 0 1",
        "goal": "seq",
        "moves": [
          "h1h6",
          "h6g6"
        ],
        "replies": [
          "f8f7",
          "f7f8"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nước đầu thường là chiếu để Vua đen không kịp thở.",
        "fen": "8/7k/2Q3p1/5p2/8/p5P1/1B1K4/8 w - - 0 1",
        "goal": "seq",
        "moves": [
          "c6b7",
          "b7h1"
        ],
        "replies": [
          "h7h6",
          "h6g5"
        ]
      }
    ]
  },
  {
    "id": "s5-2",
    "title": "Xe và Tượng bắt đôi",
    "icon": "✌️",
    "intro": [
      {
        "text": "Không chỉ Mã và Hậu, Xe và Tượng cũng bắt đôi được."
      },
      {
        "text": "Xe đánh theo hàng và cột, Tượng đánh theo đường chéo. Bạn tìm đường thẳng đi qua hai quân đen."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Dùng Xe hoặc Tượng bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Xe hoặc Tượng đứng vào sẽ đánh được hai quân đen.",
        "fen": "4n3/1p4P1/1PB5/5k2/1p6/5b1K/8/5B2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c6d7"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Xe hoặc Tượng bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Xe hoặc Tượng đứng vào sẽ đánh được hai quân đen.",
        "fen": "1q6/p7/8/4Pp2/3R3P/1k2K3/8/3Rb3 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d1b1"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Xe hoặc Tượng bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Xe hoặc Tượng đứng vào sẽ đánh được hai quân đen.",
        "fen": "3R4/1n5k/5r2/6P1/2pp4/8/4P3/2B3K1 w - - 0 1",
        "goal": "exact",
        "moves": [
          "d8d7"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Xe hoặc Tượng bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Xe hoặc Tượng đứng vào sẽ đánh được hai quân đen.",
        "fen": "8/3p4/8/2n2Rp1/3kP3/R4P2/1K6/3q4 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f5d5"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Xe hoặc Tượng bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Xe hoặc Tượng đứng vào sẽ đánh được hai quân đen.",
        "fen": "6K1/6P1/4n1k1/5RPp/8/4Rp2/8/1n6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f5f6"
        ]
      },
      {
        "type": "move",
        "prompt": "Dùng Xe hoặc Tượng bắt đôi hai quân đen.",
        "hint": "Tìm ô mà Xe hoặc Tượng đứng vào sẽ đánh được hai quân đen.",
        "fen": "8/2Kp4/5n2/1P5P/5r2/6k1/1B1p4/1R6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b2e5"
        ]
      }
    ]
  },
  {
    "id": "s5-3",
    "title": "Chặn Tốt thông của đen",
    "icon": "🚧",
    "intro": [
      {
        "text": "Tốt đen chạy gần tới hàng 1 là rất nguy hiểm, vì nó sắp thành Hậu."
      },
      {
        "text": "Bạn phải chặn ngay: đặt quân lên ô trước mặt Tốt, đánh vào ô phong cấp, hoặc ăn Tốt."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Tốt đen sắp phong Hậu. Bạn chặn nó lại nhé!",
        "hint": "Tốt đen sắp phong Hậu. Đưa quân tới ô phía trước Tốt hoặc ăn nó ngay.",
        "fen": "5K2/8/8/7B/2k5/2p5/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h5e2",
          "h5d1",
          "h5f7",
          "h5g6"
        ]
      },
      {
        "type": "move",
        "prompt": "Tốt đen sắp phong Hậu. Bạn chặn nó lại nhé!",
        "hint": "Tốt đen sắp phong Hậu. Đưa quân tới ô phía trước Tốt hoặc ăn nó ngay.",
        "fen": "2K5/8/8/6N1/1k6/3p4/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g5h3",
          "g5e4",
          "g5f3"
        ]
      },
      {
        "type": "move",
        "prompt": "Tốt đen sắp phong Hậu. Bạn chặn nó lại nhé!",
        "hint": "Tốt đen sắp phong Hậu. Đưa quân tới ô phía trước Tốt hoặc ăn nó ngay.",
        "fen": "8/6K1/8/8/4k3/2p4B/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g7f6",
          "g7g6"
        ]
      },
      {
        "type": "move",
        "prompt": "Tốt đen sắp phong Hậu. Bạn chặn nó lại nhé!",
        "hint": "Tốt đen sắp phong Hậu. Đưa quân tới ô phía trước Tốt hoặc ăn nó ngay.",
        "fen": "8/8/3K4/8/4k3/8/2p5/1N6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b1d2",
          "b1c3"
        ]
      },
      {
        "type": "move",
        "prompt": "Tốt đen sắp phong Hậu. Bạn chặn nó lại nhé!",
        "hint": "Tốt đen sắp phong Hậu. Đưa quân tới ô phía trước Tốt hoặc ăn nó ngay.",
        "fen": "5k2/8/8/7K/8/2B5/1p6/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c3b2"
        ]
      },
      {
        "type": "move",
        "prompt": "Tốt đen sắp phong Hậu. Bạn chặn nó lại nhé!",
        "hint": "Tốt đen sắp phong Hậu. Đưa quân tới ô phía trước Tốt hoặc ăn nó ngay.",
        "fen": "2k5/7K/8/8/2B5/2p5/8/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c4d3",
          "c4a6",
          "c4b3",
          "c4e6"
        ]
      }
    ]
  },
  {
    "id": "s5-4",
    "title": "Phòng thủ: chặn chiếu hết",
    "icon": "🛡️",
    "intro": [
      {
        "text": "Chơi cờ không chỉ tấn công. Có lúc đen dọa chiếu hết, bạn phải phòng thủ trước."
      },
      {
        "text": "Bạn tự hỏi: nếu mình đi bừa, đen có nước nào chiếu hết không? Rồi chặn nước đó."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Đen đang dọa chiếu hết. Bạn tìm nước phòng thủ nhé.",
        "hint": "Đen dọa chiếu hết. Bạn tìm ô đen định chiếu, rồi chặn hoặc cho Vua chạy.",
        "fen": "3k4/6pr/8/8/8/b5P1/P1pP1R2/1K6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b1c2"
        ]
      },
      {
        "type": "move",
        "prompt": "Đen đang dọa chiếu hết. Bạn tìm nước phòng thủ nhé.",
        "hint": "Đen dọa chiếu hết. Bạn tìm ô đen định chiếu, rồi chặn hoặc cho Vua chạy.",
        "fen": "4k3/2p5/7R/4p3/8/b2PP3/1P6/1Kq5 w - - 0 1",
        "goal": "exact",
        "moves": [
          "b1c1"
        ]
      },
      {
        "type": "move",
        "prompt": "Đen đang dọa chiếu hết. Bạn tìm nước phòng thủ nhé.",
        "hint": "Đen dọa chiếu hết. Bạn tìm ô đen định chiếu, rồi chặn hoặc cho Vua chạy.",
        "fen": "7k/8/1R6/6p1/8/1PP5/1rpnP3/K7 w - - 0 1",
        "goal": "exact",
        "moves": [
          "a1b2",
          "b6b8"
        ]
      },
      {
        "type": "move",
        "prompt": "Đen đang dọa chiếu hết. Bạn tìm nước phòng thủ nhé.",
        "hint": "Đen dọa chiếu hết. Bạn tìm ô đen định chiếu, rồi chặn hoặc cho Vua chạy.",
        "fen": "5k2/4n3/8/6R1/3q3p/2P1p3/PP6/1K6 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c3d4"
        ]
      },
      {
        "type": "move",
        "prompt": "Đen đang dọa chiếu hết. Bạn tìm nước phòng thủ nhé.",
        "hint": "Đen dọa chiếu hết. Bạn tìm ô đen định chiếu, rồi chặn hoặc cho Vua chạy.",
        "fen": "1k6/8/2b5/8/8/P1p4P/p2P1R2/K4r2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f2f1"
        ]
      },
      {
        "type": "move",
        "prompt": "Đen đang dọa chiếu hết. Bạn tìm nước phòng thủ nhé.",
        "hint": "Đen dọa chiếu hết. Bạn tìm ô đen định chiếu, rồi chặn hoặc cho Vua chạy.",
        "fen": "2R5/1p4pk/8/8/8/1qP5/1PP5/K1b5 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c2b3"
        ]
      }
    ]
  }
];
export const STEP6 = [
  {
    "id": "s6-1",
    "title": "Tìm nước thắng quân",
    "icon": "🔍",
    "intro": [
      {
        "text": "Bây giờ câu đố không nói trước chủ đề. Bạn phải tự tìm."
      },
      {
        "text": "Mẹo của người chơi giỏi: xem hết các nước chiếu, nước ăn quân, nước đe dọa trước rồi mới chọn."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Trắng đi. Bạn tìm nước thắng quân của đen.",
        "hint": "Tìm nước chiếu, nước ăn và nước đe dọa trước. Một trong số đó thắng quân.",
        "fen": "6r1/5kP1/1Np5/4P3/6R1/2ppKP2/n5Q1/5r2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g2a2"
        ]
      },
      {
        "type": "move",
        "prompt": "Trắng đi. Bạn tìm nước thắng quân của đen.",
        "hint": "Tìm nước chiếu, nước ăn và nước đe dọa trước. Một trong số đó thắng quân.",
        "fen": "k7/P5P1/1p2n1P1/3KB3/8/7p/2B1b1pQ/5r2 w - - 0 1",
        "goal": "exact",
        "moves": [
          "g7g8q"
        ]
      },
      {
        "type": "move",
        "prompt": "Trắng đi. Bạn tìm nước thắng quân của đen.",
        "hint": "Tìm nước chiếu, nước ăn và nước đe dọa trước. Một trong số đó thắng quân.",
        "fen": "4B3/1Bp1rQ2/8/8/pP2K1P1/2kr3p/b6P/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "f7e7"
        ]
      },
      {
        "type": "move",
        "prompt": "Trắng đi. Bạn tìm nước thắng quân của đen.",
        "hint": "Tìm nước chiếu, nước ăn và nước đe dọa trước. Một trong số đó thắng quân.",
        "fen": "8/2P1N2K/1p2pnq1/2P5/8/1n1Q1pP1/5k2/N7 w - - 0 1",
        "goal": "exact",
        "moves": [
          "h7g6"
        ]
      },
      {
        "type": "move",
        "prompt": "Trắng đi. Bạn tìm nước thắng quân của đen.",
        "hint": "Tìm nước chiếu, nước ăn và nước đe dọa trước. Một trong số đó thắng quân.",
        "fen": "8/rkP1K2B/4R3/8/1r5b/1N2P2p/4P1pp/8 w - - 0 1",
        "goal": "exact",
        "moves": [
          "e7d7"
        ]
      },
      {
        "type": "move",
        "prompt": "Trắng đi. Bạn tìm nước thắng quân của đen.",
        "hint": "Tìm nước chiếu, nước ăn và nước đe dọa trước. Một trong số đó thắng quân.",
        "fen": "1n6/1P5p/Q7/3p4/2K5/pN1P1rk1/P5B1/6n1 w - - 0 1",
        "goal": "exact",
        "moves": [
          "c4b5"
        ]
      }
    ]
  },
  {
    "id": "s6-2",
    "title": "Tìm nước chiếu hết",
    "icon": "⚡",
    "intro": [
      {
        "text": "Câu đố này có thế cờ đông quân hơn. Ở đâu đó có nước chiếu hết ngay."
      },
      {
        "text": "Bạn nhìn quanh Vua đen, đếm ô trống nó chạy được, rồi tìm quân trắng khóa hết các ô đó."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Trắng đi và chiếu hết ngay.",
        "hint": "Thử từng nước chiếu. Nước nào để Vua đen không còn ô chạy?",
        "fen": "8/4b1P1/2K3pP/2R5/1k1pp3/1P5Q/3p3n/4N3 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Trắng đi và chiếu hết ngay.",
        "hint": "Thử từng nước chiếu. Nước nào để Vua đen không còn ô chạy?",
        "fen": "4b3/4B3/1PbBpp1k/3p1Q2/2P5/7P/6pK/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Trắng đi và chiếu hết ngay.",
        "hint": "Thử từng nước chiếu. Nước nào để Vua đen không còn ô chạy?",
        "fen": "2k1N3/1N6/pQ3pPp/2K2b2/P7/3p4/b4P2/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Trắng đi và chiếu hết ngay.",
        "hint": "Thử từng nước chiếu. Nước nào để Vua đen không còn ô chạy?",
        "fen": "3Bk3/1pQ5/4P3/p2p3K/4r3/1n6/1P2P1p1/7B w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Trắng đi và chiếu hết ngay.",
        "hint": "Thử từng nước chiếu. Nước nào để Vua đen không còn ô chạy?",
        "fen": "3R2Q1/3n3P/5p2/2P2k2/3p1Bp1/5P2/1Kb4p/8 w - - 0 1",
        "goal": "mate"
      },
      {
        "type": "move",
        "prompt": "Trắng đi và chiếu hết ngay.",
        "hint": "Thử từng nước chiếu. Nước nào để Vua đen không còn ô chạy?",
        "fen": "8/1pK1p3/1p5P/3B1P1P/1p4n1/4k3/Q7/4B1b1 w - - 0 1",
        "goal": "mate"
      }
    ]
  },
  {
    "id": "s6-3",
    "title": "Chiếu hết 3 nước nâng cao",
    "icon": "🏆",
    "intro": [
      {
        "text": "Đây là câu đố khó nhất. Có khi phải bỏ một quân để mở đường chiếu hết."
      },
      {
        "text": "Bình tĩnh, bạn nhìn kỹ rồi hãy đi. Sai thì thử lại, không sao cả."
      }
    ],
    "levels": [
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nghĩ xem sau nước của bạn, đen chỉ còn nước nào. Hy sinh quân cũng được, miễn là chiếu hết.",
        "fen": "8/k2p4/5b2/p3P1P1/3R4/7Q/2p1Bp1K/8 w - - 0 1",
        "goal": "seq",
        "moves": [
          "d4d7",
          "h3g2"
        ],
        "replies": [
          "a7a8",
          "a8b8"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nghĩ xem sau nước của bạn, đen chỉ còn nước nào. Hy sinh quân cũng được, miễn là chiếu hết.",
        "fen": "3k1N2/8/1P3b2/4Pp2/5p2/p5B1/p2KQ3/8 w - - 0 1",
        "goal": "seq",
        "moves": [
          "e5f6",
          "e2a6"
        ],
        "replies": [
          "d8c8",
          "c8d8"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nghĩ xem sau nước của bạn, đen chỉ còn nước nào. Hy sinh quân cũng được, miễn là chiếu hết.",
        "fen": "4k3/7p/r2B4/8/5p2/1Q4Pp/p1K2P1R/8 w - - 0 1",
        "goal": "seq",
        "moves": [
          "b3e6",
          "e6e7"
        ],
        "replies": [
          "e8d8",
          "d8c8"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nghĩ xem sau nước của bạn, đen chỉ còn nước nào. Hy sinh quân cũng được, miễn là chiếu hết.",
        "fen": "5k2/8/2R2P2/B4P2/6p1/8/p2pp1Q1/2b3K1 w - - 0 1",
        "goal": "seq",
        "moves": [
          "a5b4",
          "c6c8"
        ],
        "replies": [
          "f8e8",
          "e8f7"
        ]
      },
      {
        "type": "move",
        "prompt": "Chiếu hết trong 3 nước. Bạn đi nước đầu tiên nhé.",
        "hint": "Nghĩ xem sau nước của bạn, đen chỉ còn nước nào. Hy sinh quân cũng được, miễn là chiếu hết.",
        "fen": "8/1b3k1B/1P6/p3R3/1pP2p2/7p/5Q2/6K1 w - - 0 1",
        "goal": "seq",
        "moves": [
          "f2f4",
          "e5e7"
        ],
        "replies": [
          "f7g7",
          "g7h8"
        ]
      }
    ]
  }
];
