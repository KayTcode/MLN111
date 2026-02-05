export interface TopicContent {
  id: string;
  title: string;
  subtitle: string;
  definition: string;
  keyPoints: {
    title: string;
    content: string;
  }[];
  laws: {
    name: string;
    definition: string;
    example: string;
  }[];
  examples: {
    title: string;
    description: string;
  }[];
  quotes: {
    text: string;
    author: string;
    source: string;
  }[];
}

export const topicsData: Record<string, TopicContent> = {
  "duy-vat-bien-chung": {
    id: "duy-vat-bien-chung",
    title: "Duy vật biện chứng",
    subtitle: "Dialectical Materialism",
    definition:
      "Duy vật biện chứng là nền tảng triết học của chủ nghĩa Mác-Lênin, kết hợp chủ nghĩa duy vật với phương pháp biện chứng để giải thích thế giới một cách khoa học và cách mạng.",
    keyPoints: [
      {
        title: "Vật chất là cơ sở",
        content:
          "Vật chất có trước, ý thức có sau. Vật chất quyết định ý thức, ý thức phản ánh vật chất.",
      },
      {
        title: "Mọi sự vật đều vận động",
        content:
          "Vận động là phương thức tồn tại của vật chất. Mọi sự vật đều trong quá trình biến đổi không ngừng.",
      },
      {
        title: "Mối liên hệ phổ biến",
        content:
          "Các sự vật, hiện tượng trong thế giới tồn tại trong mối liên hệ, tác động qua lại lẫn nhau.",
      },
    ],
    laws: [
      {
        name: "Quy luật mâu thuẫn",
        definition:
          "Mọi sự vật, hiện tượng đều chứa đựng những mặt, những khuynh hướng đối lập nhau.",
        example:
          "Trong xã hội tư bản: mâu thuẫn giữa tư sản và vô sản là động lực phát triển xã hội.",
      },
      {
        name: "Quy luật lượng-chất",
        definition:
          "Những thay đổi về lượng tích lũy đến một mức độ nhất định sẽ dẫn đến sự thay đổi về chất.",
        example:
          "Nước đun nóng đến 100°C sẽ chuyển từ thể lỏng sang thể khí (sôi).",
      },
      {
        name: "Quy luật phủ định của phủ định",
        definition:
          "Sự phát triển diễn ra theo hình xoắn ốc, cái mới phủ định cái cũ nhưng kế thừa những yếu tố tích cực.",
        example:
          "Hạt lúa → cây lúa (phủ định 1) → hạt lúa mới (phủ định 2, nhưng ở trình độ cao hơn).",
      },
    ],
    examples: [
      {
        title: "Đổi mới ở Việt Nam",
        description:
          "Công cuộc đổi mới từ 1986 là ví dụ sinh động về sự vận dụng phép biện chứng: chuyển từ kinh tế tập trung sang kinh tế thị trường định hướng XHCN.",
      },
      {
        title: "Phát triển khoa học công nghệ",
        description:
          "Sự tích lũy kiến thức (lượng) dẫn đến các cuộc cách mạng khoa học (chất) như Cách mạng 4.0.",
      },
    ],
    quotes: [
      {
        text: "Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau; vấn đề là cải tạo thế giới.",
        author: "Karl Marx",
        source: "Luận cương về Feuerbach, 1845",
      },
      {
        text: "Không có lý luận cách mạng thì không có phong trào cách mạng.",
        author: "V.I. Lenin",
        source: "Làm gì?, 1902",
      },
    ],
  },
  "duy-vat-lich-su": {
    id: "duy-vat-lich-su",
    title: "Duy vật lịch sử",
    subtitle: "Historical Materialism",
    definition:
      "Duy vật lịch sử là sự vận dụng những nguyên lý của chủ nghĩa duy vật biện chứng vào nghiên cứu xã hội và lịch sử loài người.",
    keyPoints: [
      {
        title: "Tồn tại xã hội quyết định ý thức xã hội",
        content:
          "Điều kiện vật chất, kinh tế của xã hội quyết định tư tưởng, văn hóa, chính trị của xã hội đó.",
      },
      {
        title: "Lực lượng sản xuất và quan hệ sản xuất",
        content:
          "Mâu thuẫn giữa LLSX và QHSX là động lực của sự phát triển xã hội.",
      },
      {
        title: "Hình thái kinh tế-xã hội",
        content:
          "Lịch sử loài người là sự thay thế các hình thái KT-XH từ thấp đến cao.",
      },
    ],
    laws: [],
    examples: [
      {
        title: "Cách mạng tư sản",
        description:
          "Sự phát triển của LLSX tư bản chủ nghĩa mâu thuẫn với QHSX phong kiến, dẫn đến các cuộc cách mạng tư sản.",
      },
    ],
    quotes: [
      {
        text: "Không phải ý thức của con người quyết định tồn tại của họ, mà trái lại, tồn tại xã hội của họ quyết định ý thức của họ.",
        author: "Karl Marx",
        source: "Góp phần phê phán kinh tế chính trị học, 1859",
      },
    ],
  },
  "quy-luat-mau-thuan": {
    id: "quy-luat-mau-thuan",
    title: "Quy luật mâu thuẫn",
    subtitle: "Law of Contradiction",
    definition:
      "Quy luật mâu thuẫn (thống nhất và đấu tranh của các mặt đối lập) là quy luật cơ bản nhất của phép biện chứng, chỉ ra nguồn gốc và động lực của sự vận động và phát triển.",
    keyPoints: [
      {
        title: "Mặt đối lập",
        content:
          "Là những mặt có khuynh hướng, tính chất trái ngược nhau tồn tại trong cùng một sự vật.",
      },
      {
        title: "Thống nhất của các mặt đối lập",
        content:
          "Các mặt đối lập nương tựa, ràng buộc lẫn nhau, làm tiền đề cho nhau tồn tại.",
      },
      {
        title: "Đấu tranh của các mặt đối lập",
        content:
          "Các mặt đối lập bài trừ, phủ định lẫn nhau, dẫn đến sự chuyển hóa và phát triển.",
      },
    ],
    laws: [],
    examples: [
      {
        title: "Mâu thuẫn trong sản xuất",
        description:
          "Mâu thuẫn giữa lợi nhuận (chủ sở hữu) và tiền lương (người lao động) thúc đẩy đấu tranh giai cấp.",
      },
      {
        title: "Mâu thuẫn trong nhận thức",
        description:
          "Mâu thuẫn giữa kiến thức cũ và thực tiễn mới thúc đẩy sự phát triển khoa học.",
      },
    ],
    quotes: [
      {
        text: "Mâu thuẫn là quy luật phổ biến của sự phát triển. Không có mâu thuẫn thì không có thế giới.",
        author: "Mao Trạch Đông",
        source: "Bàn về mâu thuẫn, 1937",
      },
    ],
  },
  "quy-luat-luong-chat": {
    id: "quy-luat-luong-chat",
    title: "Quy luật lượng-chất",
    subtitle: "Law of Quantity-Quality",
    definition:
      "Quy luật từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại, chỉ ra cách thức của sự vận động và phát triển.",
    keyPoints: [
      {
        title: "Chất",
        content:
          "Là tổng hợp những thuộc tính khách quan vốn có của sự vật, phân biệt nó với sự vật khác.",
      },
      {
        title: "Lượng",
        content:
          "Là tính quy định khách quan của sự vật về mặt số lượng, quy mô, trình độ, nhịp điệu.",
      },
      {
        title: "Độ và điểm nút",
        content:
          "Độ là giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi về chất. Điểm nút là điểm giới hạn mà tại đó xảy ra bước nhảy.",
      },
    ],
    laws: [],
    examples: [
      {
        title: "Nước sôi",
        description:
          "Nhiệt độ tăng dần (lượng) đến 100°C (điểm nút) thì nước chuyển từ lỏng sang khí (thay đổi chất).",
      },
      {
        title: "Học tập",
        description:
          "Tích lũy kiến thức, kỹ năng (lượng) dần dần dẫn đến thay đổi về trình độ, nhận thức (chất).",
      },
    ],
    quotes: [
      {
        text: "Sự phát triển không phải là một đường thẳng đều đặn mà diễn ra theo bước nhảy.",
        author: "F. Engels",
        source: "Biện chứng của tự nhiên",
      },
    ],
  },
  "quy-luat-phu-dinh": {
    id: "quy-luat-phu-dinh",
    title: "Quy luật phủ định của phủ định",
    subtitle: "Law of Negation of Negation",
    definition:
      "Quy luật phủ định của phủ định chỉ ra khuynh hướng của sự phát triển: đi lên theo hình xoắn ốc, kế thừa những yếu tố tích cực của cái cũ trong cái mới.",
    keyPoints: [
      {
        title: "Phủ định biện chứng",
        content:
          "Là sự phủ định tự thân, tạo điều kiện cho sự phát triển, kế thừa những yếu tố tích cực.",
      },
      {
        title: "Phủ định của phủ định",
        content:
          "Sau hai lần phủ định, sự vật dường như quay lại điểm xuất phát nhưng ở trình độ cao hơn.",
      },
      {
        title: "Phát triển hình xoắn ốc",
        content:
          "Sự phát triển không đi theo đường thẳng mà theo đường xoắn ốc đi lên.",
      },
    ],
    laws: [],
    examples: [
      {
        title: "Hạt lúa",
        description:
          "Hạt → Cây (phủ định 1) → Bông lúa mới với nhiều hạt (phủ định 2) - quay lại hạt nhưng số lượng nhiều hơn.",
      },
      {
        title: "Hình thái xã hội",
        description:
          "Công xã nguyên thủy (sở hữu chung) → Xã hội có giai cấp (sở hữu tư nhân) → CNCS (sở hữu xã hội ở trình độ cao).",
      },
    ],
    quotes: [
      {
        text: "Cái mới bao giờ cũng chiến thắng cái cũ, đó là quy luật của sự phát triển.",
        author: "V.I. Lenin",
        source: "Bút ký triết học",
      },
    ],
  },
  "giai-cap-va-dau-tranh": {
    id: "giai-cap-va-dau-tranh",
    title: "Giai cấp và đấu tranh giai cấp",
    subtitle: "Class and Class Struggle",
    definition:
      "Giai cấp là những tập đoàn người khác nhau về địa vị trong hệ thống sản xuất xã hội, về quan hệ với tư liệu sản xuất, về vai trò trong tổ chức lao động và về cách thức, quy mô thu nhập.",
    keyPoints: [
      {
        title: "Nguồn gốc giai cấp",
        content:
          "Giai cấp ra đời do sự phát triển của lực lượng sản xuất, xuất hiện sản phẩm dư thừa và chế độ tư hữu.",
      },
      {
        title: "Đấu tranh giai cấp",
        content:
          "Là cuộc đấu tranh giữa các giai cấp có lợi ích đối lập nhau trong xã hội có giai cấp.",
      },
      {
        title: "Vai trò lịch sử",
        content:
          "Đấu tranh giai cấp là động lực phát triển của xã hội có giai cấp.",
      },
    ],
    laws: [],
    examples: [
      {
        title: "Cách mạng tháng Tám",
        description:
          "Giai cấp công nhân và nhân dân lao động Việt Nam đánh đổ ách thống trị của thực dân, phong kiến.",
      },
    ],
    quotes: [
      {
        text: "Lịch sử tất cả các xã hội tồn tại từ trước đến nay chỉ là lịch sử đấu tranh giai cấp.",
        author: "Marx và Engels",
        source: "Tuyên ngôn của Đảng Cộng sản, 1848",
      },
    ],
  },
};
