export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Theo chủ nghĩa duy vật biện chứng, mối quan hệ giữa vật chất và ý thức là gì?",
    options: [
      "Ý thức quyết định vật chất",
      "Vật chất và ý thức tồn tại độc lập",
      "Vật chất quyết định ý thức, ý thức tác động trở lại vật chất",
      "Vật chất và ý thức là một",
    ],
    correctIndex: 2,
    explanation:
      "Theo chủ nghĩa duy vật biện chứng, vật chất có trước, quyết định ý thức. Tuy nhiên, ý thức không thụ động mà có tính năng động, tác động trở lại vật chất thông qua hoạt động thực tiễn của con người.",
    topic: "Duy vật biện chứng",
  },
  {
    id: 2,
    question: "Quy luật mâu thuẫn (thống nhất và đấu tranh của các mặt đối lập) chỉ ra điều gì?",
    options: [
      "Cách thức vận động của sự vật",
      "Nguồn gốc và động lực của sự vận động, phát triển",
      "Khuynh hướng phát triển của sự vật",
      "Sự liên hệ giữa các sự vật",
    ],
    correctIndex: 1,
    explanation:
      "Quy luật mâu thuẫn chỉ ra nguồn gốc và động lực của sự vận động, phát triển. Mâu thuẫn là nguồn gốc của vận động, đấu tranh giữa các mặt đối lập là động lực thúc đẩy sự phát triển.",
    topic: "Quy luật mâu thuẫn",
  },
  {
    id: 3,
    question: "Trong quy luật lượng-chất, 'điểm nút' là gì?",
    options: [
      "Là giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi về chất",
      "Là điểm giới hạn mà tại đó sự thay đổi về lượng dẫn đến thay đổi về chất (bước nhảy)",
      "Là sự thay đổi dần dần về lượng",
      "Là tổng hợp các thuộc tính của sự vật",
    ],
    correctIndex: 1,
    explanation:
      "Điểm nút là giới hạn mà tại đó sự tích lũy về lượng đạt đến mức đủ để tạo ra bước nhảy - sự thay đổi căn bản về chất. Ví dụ: nhiệt độ 100°C là điểm nút khiến nước chuyển từ lỏng sang hơi.",
    topic: "Quy luật lượng-chất",
  },
  {
    id: 4,
    question: "Quy luật phủ định của phủ định cho thấy sự phát triển diễn ra theo hình thức nào?",
    options: [
      "Đường thẳng tiến lên",
      "Vòng tròn khép kín",
      "Đường xoắn ốc đi lên",
      "Đường ngang bằng",
    ],
    correctIndex: 2,
    explanation:
      "Theo quy luật phủ định của phủ định, sự phát triển diễn ra theo hình xoắn ốc đi lên. Cái mới phủ định cái cũ, nhưng kế thừa những yếu tố tích cực, và sau nhiều lần phủ định sự vật dường như quay lại điểm xuất phát nhưng ở trình độ cao hơn.",
    topic: "Quy luật phủ định",
  },
  {
    id: 5,
    question: "Theo quan điểm duy vật lịch sử, yếu tố nào quyết định sự phát triển của xã hội?",
    options: [
      "Tư tưởng của các lãnh tụ",
      "Phương thức sản xuất (LLSX và QHSX)",
      "Tôn giáo và văn hóa",
      "Điều kiện tự nhiên",
    ],
    correctIndex: 1,
    explanation:
      "Theo duy vật lịch sử, phương thức sản xuất (bao gồm lực lượng sản xuất và quan hệ sản xuất) là yếu tố quyết định sự phát triển của xã hội. Mâu thuẫn giữa LLSX và QHSX thúc đẩy sự chuyển đổi hình thái kinh tế-xã hội.",
    topic: "Duy vật lịch sử",
  },
  {
    id: 6,
    question: "Theo Marx và Engels, 'Lịch sử tất cả các xã hội... là lịch sử đấu tranh giai cấp'. Câu này có nghĩa gì?",
    options: [
      "Mọi sự kiện lịch sử đều do chiến tranh gây ra",
      "Đấu tranh giai cấp là động lực phát triển của xã hội có giai cấp",
      "Giai cấp tồn tại từ khi có loài người",
      "Lịch sử chỉ ghi nhận các cuộc đấu tranh vũ trang",
    ],
    correctIndex: 1,
    explanation:
      "Câu nói này khẳng định đấu tranh giai cấp là động lực thúc đẩy sự phát triển của các xã hội có giai cấp (từ xã hội nô lệ đến nay). Mâu thuẫn về lợi ích kinh tế giữa các giai cấp dẫn đến đấu tranh và thay đổi xã hội.",
    topic: "Giai cấp và đấu tranh",
  },
  {
    id: 7,
    question: "Phủ định biện chứng khác với phủ định siêu hình ở điểm nào?",
    options: [
      "Phủ định biện chứng xóa bỏ hoàn toàn cái cũ",
      "Phủ định biện chứng kế thừa những yếu tố tích cực của cái cũ",
      "Phủ định biện chứng không tạo ra cái mới",
      "Phủ định biện chứng là sự phủ định từ bên ngoài",
    ],
    correctIndex: 1,
    explanation:
      "Phủ định biện chứng là sự phủ định tự thân, mang tính kế thừa - giữ lại những yếu tố tích cực của cái cũ trong cái mới. Khác với phủ định siêu hình xóa bỏ hoàn toàn, phủ định biện chứng tạo tiền đề cho sự phát triển.",
    topic: "Quy luật phủ định",
  },
  {
    id: 8,
    question: "Theo phép biện chứng, mối liên hệ phổ biến có nghĩa là gì?",
    options: [
      "Chỉ những sự vật giống nhau mới có mối liên hệ",
      "Các sự vật tồn tại biệt lập, không liên quan",
      "Mọi sự vật, hiện tượng đều tồn tại trong mối liên hệ, tác động qua lại",
      "Mối liên hệ chỉ tồn tại trong xã hội loài người",
    ],
    correctIndex: 2,
    explanation:
      "Nguyên lý về mối liên hệ phổ biến khẳng định mọi sự vật, hiện tượng trong thế giới đều tồn tại trong mối liên hệ, ràng buộc, tác động qua lại lẫn nhau. Không có sự vật nào tồn tại biệt lập hoàn toàn.",
    topic: "Duy vật biện chứng",
  },
  {
    id: 9,
    question: "Ví dụ nào sau đây minh họa đúng quy luật lượng-chất?",
    options: [
      "Mâu thuẫn giữa tư sản và vô sản",
      "Nước đun nóng đến 100°C thì sôi (chuyển từ lỏng sang hơi)",
      "Hạt lúa nảy mầm thành cây",
      "Các quốc gia có quan hệ ngoại giao",
    ],
    correctIndex: 1,
    explanation:
      "Nước được đun nóng dần (tích lũy về lượng - nhiệt độ) đến 100°C (điểm nút) thì xảy ra bước nhảy - chuyển từ thể lỏng sang thể khí (thay đổi về chất). Đây là ví dụ kinh điển của quy luật lượng-chất.",
    topic: "Quy luật lượng-chất",
  },
  {
    id: 10,
    question: "Theo chủ nghĩa Mác-Lênin, giai cấp xuất hiện do nguyên nhân nào?",
    options: [
      "Do sự khác biệt về trí tuệ giữa con người",
      "Do ý chí của các nhà lãnh đạo",
      "Do sự phát triển của LLSX, xuất hiện sản phẩm dư thừa và chế độ tư hữu",
      "Do các cuộc chiến tranh chinh phạt",
    ],
    correctIndex: 2,
    explanation:
      "Giai cấp ra đời do nguyên nhân kinh tế: khi lực lượng sản xuất phát triển đến mức tạo ra sản phẩm dư thừa, xuất hiện chế độ tư hữu về tư liệu sản xuất, dẫn đến sự phân chia xã hội thành các giai cấp.",
    topic: "Giai cấp và đấu tranh",
  },
];
