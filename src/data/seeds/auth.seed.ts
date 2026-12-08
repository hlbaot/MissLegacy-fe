import type { AuthSeedData } from "@/src/types/auth.type";

export const authSeed: AuthSeedData = {
  brandPanel: {
    logoSrc: "/logo_gold.png",
    logoAlt: "Miss Legacy – Đại sứ Tinh hoa Sắc Việt",
    logoWidth: 468,
    logoHeight: 936,
    title: "Miss Legacy",
    tagline: "Đại sứ Tinh hoa Sắc Việt",
    highlights: [
      "Tài khoản thống nhất cho thí sinh, người dùng bình chọn và đối tác.",
      "Giao diện thử nghiệm (UI Preview) — chưa kết nối hệ thống xác thực thực tế.",
    ],
    previewDisclaimer:
      "Lưu ý: Hệ thống đang ở giai đoạn hoàn thiện giao diện. Dữ liệu nhập chỉ xử lý ở trạng thái giao diện cục bộ, không lưu mật khẩu hay gửi thông tin ra máy chủ.",
  },
  login: {
    eyebrow: "Tài khoản Miss Legacy",
    title: "Đăng nhập",
    description:
      "Đăng nhập để theo dõi hồ sơ và các hoạt động khi cổng thông tin chính thức mở.",
    submitLabel: "Đăng nhập",
    submittingLabel: "Đang xử lý giao diện...",
    previewSuccessMessage:
      "Kiểm tra hợp lệ thành công trên giao diện thử nghiệm (chưa tích hợp API đăng nhập).",
  },
  register: {
    eyebrow: "Tài khoản mới",
    title: "Đăng ký tài khoản",
    description:
      "Tạo tài khoản người dùng hoặc thí sinh để chuẩn bị tham gia các hoạt động của Miss Legacy.",
    submitLabel: "Đăng ký tài khoản",
    submittingLabel: "Đang xử lý giao diện...",
    previewSuccessMessage:
      "Biểu mẫu đăng ký hợp lệ trên giao diện thử nghiệm (chưa tạo tài khoản thật hoặc lưu mật khẩu).",
  },
  verify: {
    eyebrow: "Xác minh danh tính",
    title: "Xác thực tài khoản",
    description:
      "Giao diện xác thực linh hoạt theo phương thức mà Ban Tổ Chức sẽ công bố chính thức.",
    submitLabel: "Xác nhận xác thực",
    submittingLabel: "Đang kiểm tra...",
    previewSuccessMessage:
      "Đã mô phỏng trạng thái xác thực thành công trên giao diện thử nghiệm.",
    methodNotice:
      "Phương thức xác thực chính thức (liên kết email, mã xác minh hoặc hình thức khác) đang chờ Ban Tổ Chức chốt quy chế.",
    channelOptions: [
      { id: "email-link", label: "Liên kết xác thực qua Email (Dự kiến)" },
      { id: "verification-code", label: "Mã xác thực do hệ thống cấp (Dự kiến)" },
    ],
  },
  forgotPassword: {
    eyebrow: "Hỗ trợ truy cập",
    title: "Quên mật khẩu",
    description:
      "Nhập địa chỉ email đã đăng ký để nhận hướng dẫn khôi phục quyền truy cập khi hệ thống chính thức hoạt động.",
    submitLabel: "Gửi yêu cầu khôi phục",
    submittingLabel: "Đang xử lý giao diện...",
    previewSuccessMessage:
      "Yêu cầu hợp lệ trên giao diện thử nghiệm (chưa gửi email thực tế).",
  },
  resetPassword: {
    eyebrow: "Bảo mật tài khoản",
    title: "Khôi phục mật khẩu",
    description:
      "Thiết lập mật khẩu mới đủ độ mạnh để bảo vệ tài khoản của bạn.",
    submitLabel: "Cập nhật mật khẩu",
    submittingLabel: "Đang cập nhật...",
    previewSuccessMessage:
      "Kiểm tra mật khẩu mới hợp lệ trên giao diện thử nghiệm (chưa lưu mật khẩu).",
  },
};
