import { assetsManifest } from "@/src/data/assets.manifest";
import type { EpisodeRecord } from "@/src/types/episode.type";
import type { RealityShowData } from "@/src/types/media.type";
import type { BroadcastChannelItem } from "@/src/types/partner.type";

/**
 * Verbatim 5 Reality Show episodes directly from Proposal PDF Pages 21-27.
 */
export const realityShowEpisodesDetail: EpisodeRecord[] = [
  {
    id: "ep-01",
    episodeNumber: "Tập 1",
    title: "Hành trình Tinh hoa",
    synopsis:
      "Hành trình mở đầu tại Ninh Bình với những trải nghiệm khám phá Tràng An, Cố đô Hoa Lư và các làng nghề truyền thống. Các thí sinh tìm hiểu lịch sử, gặp gỡ nghệ nhân và thực hiện thử thách.",
    details: [
      {
        label: "Hành trình khám phá",
        content:
          "Các đội nhận bản đồ khám phá Đền Vua Đinh, Đền Vua Lê, Tràng An, Phố cổ Hoa Lư. Thực hiện thử thách tìm hiểu lịch sử, giải mật thư, phỏng vấn người dân và ghi lại câu chuyện đặc sắc đã khám phá được.",
      },
      {
        label: "Trải nghiệm nghề truyền thống",
        content:
          "Chia đội theo các nghệ nhân thêu ren, đá mỹ nghệ, cơm cháy, trống thủ công để học nghề và lắng nghe câu chuyện giữ nghề.",
      },
      {
        label: 'Thử thách chính - "Tinh hoa trong góc nhìn của tôi"',
        content:
          "Sản xuất video 90 giây giới thiệu Ninh Bình bằng ngôn ngữ trẻ trung, truyền tải sâu sắc giá trị văn hóa.",
      },
      {
        label: "Kết thúc tập",
        content:
          "Ban giám khảo chấm điểm và công bố Top xuất sắc nhận lợi thế cho tập tiếp theo.",
      },
    ],
    airDateLabel: "24/06/2027",
    normalizedAirDate: "2027-06-24",
    thumbnailUrl: assetsManifest.episodes.ep01.src,
    thumbnailAlt: assetsManifest.episodes.ep01.alt,
    status: "upcoming",
    statusLabel: "Chưa phát sóng (Dự kiến)",
    videoUrl: null,
    sourcePage: 23,
    provenance: "planned",
  },
  {
    id: "ep-02",
    episodeNumber: "Tập 2",
    title: "Người kể chuyện Di sản",
    synopsis:
      "Đồng hành cùng các nghệ nhân tại Nam Định, trực tiếp trải nghiệm quy trình chế tác, học nghề và tìm hiểu những giá trị văn hóa, lịch sử ẩn sau mỗi sản phẩm thủ công truyền thống. Biến câu chuyện văn hóa thành nội dung số hấp dẫn.",
    details: [
      {
        label: "Khởi động",
        content:
          "Bốc thăm chủ đề (Phở Nam Định, Lụa Cổ Chất, Chèo, Nhà cổ, Làng nghề).",
      },
      {
        label: "Một ngày làm nghệ nhân",
        content:
          "Sinh sống, học nghề cùng nghệ nhân và thấu hiểu giá trị di sản.",
      },
      {
        label: "Workshop Storytelling",
        content:
          "Chuyên gia truyền thông hướng dẫn kỹ năng kể chuyện, quay video, tạo cảm xúc và nội dung lan tỏa.",
      },
      {
        label: "Thử thách chính",
        content:
          "Trong 4 giờ hoàn thành 01 Reel, 01 TikTok, 01 Video 3 phút giới thiệu giá trị văn hóa.",
      },
      {
        label: "Công chiếu & Đánh giá",
        content:
          "Ban giám khảo cùng nghệ nhân lựa chọn sản phẩm yêu thích nhất.",
      },
    ],
    airDateLabel: "01/07/2027",
    normalizedAirDate: "2027-07-01",
    thumbnailUrl: assetsManifest.episodes.ep02.src,
    thumbnailAlt: assetsManifest.episodes.ep02.alt,
    status: "upcoming",
    statusLabel: "Chưa phát sóng (Dự kiến)",
    videoUrl: null,
    sourcePage: 24,
    provenance: "planned",
  },
  {
    id: "ep-03",
    episodeNumber: "Tập 3",
    title: "Tinh hoa Việt - Giá trị Việt",
    synopsis:
      "Đưa sản phẩm OCOP trở thành thương hiệu. Đây là mắt xích thay thế tư duy khởi nghiệp lối mòn. Mỗi đội đồng hành cùng một làng nghề thủ công mỹ nghệ, một hợp tác xã tiêu biểu hoặc một doanh nghiệp OCOP cốt lõi thuộc tỉnh Hà Nam tìm hiểu quá trình xây dựng thương hiệu từ giá trị bản địa đến phát triển thị trường.",
    details: [
      {
        label: "Khám phá doanh nghiệp",
        content:
          "Đồng hành cùng các doanh nghiệp tiêu biểu (Trà, Lụa, Cá kho, Nông sản) để tham quan quy trình sản xuất.",
      },
      {
        label: "Workshop Thương hiệu",
        content:
          "Chuyên gia chia sẻ định vị thương hiệu, khách hàng mục tiêu, thương mại điện tử và ứng dụng AI trong truyền thông.",
      },
      {
        label: "Thử thách thực chiến",
        content:
          "Trong 6 giờ xây dựng câu chuyện thương hiệu, concept quà tặng, video quảng bá và kế hoạch truyền thông 30 ngày. Thuyết trình trước doanh nghiệp để chọn phương án khả thi nhất.",
      },
    ],
    airDateLabel: "08/07/2027",
    normalizedAirDate: "2027-07-08",
    thumbnailUrl: assetsManifest.episodes.ep03.src,
    thumbnailAlt: assetsManifest.episodes.ep03.alt,
    status: "upcoming",
    statusLabel: "Chưa phát sóng (Dự kiến)",
    videoUrl: null,
    sourcePage: 25,
    provenance: "planned",
  },
  {
    id: "ep-04",
    episodeNumber: "Tập 4",
    title: "Đại sứ Thương mại Văn hóa",
    synopsis:
      "Đưa văn hóa đến gần người tiêu dùng – Tối ưu hóa trải nghiệm thực tế và Thương mại số. Tham gia Ngày hội Tinh hoa Việt; trực tiếp livestream xúc tiến thương mại, quảng bá sản phẩm.",
    details: [
      {
        label: "Ngày hội Tinh hoa Việt",
        content:
          "Thiết lập không gian quy mô gồm Khu OCOP, Không gian nghề truyền thống, Khu trải nghiệm văn hóa và Không gian ẩm thực. Người dân và du khách trực tiếp tham gia tương tác.",
      },
      {
        label: "Thử thách Livestream Thực chiến",
        content:
          "Mỗi đội vận hành một gian hàng trực tuyến. Yêu cầu bắt buộc: Kể câu chuyện sản phẩm, nghệ nhân, quy trình sản xuất và giá trị văn hóa trước khi giới thiệu bán hàng.",
      },
      {
        label: "Hội đồng Đánh giá & Chấm điểm",
        content:
          "Lượng người xem, Tỷ lệ tương tác, Doanh số thực tế, Đánh giá từ Doanh nghiệp & Nghệ nhân về cách truyền tải văn hóa.",
      },
      {
        label: "Tổng kết & Công bố Top",
        content:
          "Đánh giá chặng đường 4 tập, gọi tên các thí sinh xuất sắc nhất chính thức bước vào Đêm Chung kết Đội hình Đại sứ Tinh hoa Sắc Việt.",
      },
    ],
    airDateLabel: "15/07/2027",
    normalizedAirDate: "2027-07-15",
    thumbnailUrl: assetsManifest.episodes.ep04.src,
    thumbnailAlt: assetsManifest.episodes.ep04.alt,
    status: "upcoming",
    statusLabel: "Chưa phát sóng (Dự kiến)",
    videoUrl: null,
    sourcePage: 26,
    provenance: "planned",
  },
  {
    id: "ep-05",
    episodeNumber: "Tập 5",
    title: "Đêm Chung kết & Lễ Vinh danh Phụ nữ Kiến tạo Di sản",
    theme: "DI SẢN TIẾP NỐI – TINH HOA LAN TỎA",
    themeMeaning:
      "Tôn vinh nhịp cầu kết nối giữa di sản ngàn năm của dân tộc, trí tuệ - bản lĩnh của các thế hệ phụ nữ đi trước (Legacy Women) với tư duy hiện đại, sứ mệnh lan tỏa giá trị Việt ra thế giới của thế hệ Đại sứ trẻ.",
    synopsis:
      "Chủ đề: DI SẢN TIẾP NỐI – TINH HOA LAN TỎA. Tôn vinh nhịp cầu kết nối giữa di sản ngàn năm của dân tộc, trí tuệ - bản lĩnh của các thế hệ phụ nữ đi trước (Legacy Women) với tư duy hiện đại, sứ mệnh lan tỏa giá trị Việt ra thế giới của thế hệ Đại sứ trẻ.",
    details: [
      {
        label: "Phần 1: Lễ Vinh danh Phụ nữ Kiến tạo Di sản - Legacy Women Awards",
        content:
          "Tôn vinh những biểu tượng truyền cảm hứng, các nữ doanh nhân, nghệ nhân, nhà giáo, nhà khoa học, cán bộ và phụ nữ tiêu biểu có đóng góp xuất sắc cho văn hóa - xã hội.",
      },
      {
        label: "Phần 2: Chung kết Đại sứ Tinh hoa Sắc Việt - Miss Legacy",
        content:
          "Trình diễn Bộ sưu tập Di sản; Thuyết trình Đề án Mạng số & Văn hóa (Song ngữ Việt – Anh); Tranh biện cùng Hội đồng Chuyên gia; Tầm nhìn Kế thừa; Trao danh vị & Lễ xướng tên Đại sứ.",
      },
    ],
    airDateLabel: "18/07/2027",
    normalizedAirDate: "2027-07-18",
    thumbnailUrl: assetsManifest.episodes.ep05.src,
    thumbnailAlt: assetsManifest.episodes.ep05.alt,
    status: "upcoming",
    statusLabel: "Chưa phát sóng (Dự kiến)",
    videoUrl: null,
    sourcePage: 27,
    provenance: "planned",
  },
];

/**
 * Broadcast channels from Proposal PDF Page 22 (Kênh phát sóng chính thức).
 */
export const broadcastChannelsSeed: BroadcastChannelItem[] = [
  {
    id: "ch-pnvn-yt",
    name: "YouTube – Báo Phụ nữ Việt Nam",
    group: "primary",
    sourcePage: 22,
  },
  {
    id: "ch-anm",
    name: "Fanpage & TikTok – Tạp chí điện tử An ninh Mạng Việt Nam",
    group: "primary",
    sourcePage: 22,
  },
  {
    id: "ch-fanpage",
    name: "Fanpage chính thức – Đại sứ Tinh hoa Sắc Việt",
    group: "primary",
    sourcePage: 22,
  },
  {
    id: "ch-web",
    name: "Kênh Website misslegacy.vn",
    group: "parallel",
    sourcePage: 22,
  },
  {
    id: "ch-yt",
    name: "Kênh YouTube chính thống",
    group: "parallel",
    sourcePage: 22,
  },
  {
    id: "ch-fb",
    name: "Các Kênh Fanpage liên kết khác",
    group: "parallel",
    sourcePage: 22,
  },
  {
    id: "ch-tt",
    name: "Kênh TikTok chính thống và các kênh liên kết khác",
    group: "parallel",
    sourcePage: 22,
  },
  {
    id: "ch-ig",
    name: "Kênh Instagram chính thống",
    group: "parallel",
    sourcePage: 22,
  },
  {
    id: "ch-partner",
    name: "Nền tảng khác, truyền thông đối tác",
    group: "parallel",
    sourcePage: 22,
  },
  {
    id: "ch-vtv",
    name: "Đài Truyền hình Việt Nam",
    group: "parallel",
    sourcePage: 22,
  },
];

export const realityShowSeed: RealityShowData = {
  eyebrow: "Nội dung 5 tập truyền hình thực tế",
  heading: "Truyền hình thực tế Miss Legacy",
  description:
    "Phát sóng trực tiếp trên các nền tảng số: Phát sóng đa nền tảng - lan tỏa đa chiều - Kết nối cộng đồng - đưa Tinh hoa Việt vươn xa.",
  episodes: realityShowEpisodesDetail,
};
