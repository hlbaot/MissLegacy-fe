"use client";

import { useState, type FormEvent } from "react";
import { FormField, FormMessage, Input } from "@/src/components/auth";
import { Button } from "@/src/components/common";
import { StepIndicator } from "@/src/components/portal/stepIndicator";
import type {
  Application,
  RegistrationStepMeta,
} from "@/src/types/portal.type";

interface ApplicationFormProps {
  steps: RegistrationStepMeta[];
  initialApplication: Application;
}

type FieldErrors = Record<string, string>;

/**
 * Six-step contestant registration form operating purely on local UI state.
 */
export function ApplicationForm({
  steps,
  initialApplication,
}: ApplicationFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Application>({
    ...initialApplication,
    personal: {
      fullName: "",
      dateOfBirth: "",
      hometown: "",
      heightCm: "",
    },
    contact: {
      phone: "",
      email: "",
      address: "",
    },
    eligibility: {
      education: "",
      languages: "",
      culturalExperience: "",
    },
    media: {
      socialOrPortfolioUrl: "",
      mediaNote: "",
    },
    entry: {
      personalStory: "",
      ambassadorProject: "",
    },
    terms: {
      confirmedAccuracy: false,
      agreedToRules: false,
    },
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmittedPreview, setIsSubmittedPreview] = useState(false);

  const activeStepMeta = steps[currentStep - 1] ?? steps[0];

  function validateStep(step: number): FieldErrors {
    const nextErrors: FieldErrors = {};

    if (step === 1) {
      if (!formData.personal.fullName.trim()) {
        nextErrors.fullName = "Vui lòng nhập họ và tên.";
      }
      if (!formData.personal.dateOfBirth) {
        nextErrors.dateOfBirth = "Vui lòng chọn ngày sinh.";
      }
      if (!formData.personal.hometown.trim()) {
        nextErrors.hometown = "Vui lòng nhập quê quán hoặc nơi sinh sống.";
      }
    }

    if (step === 2) {
      if (formData.contact.phone.trim().length < 9) {
        nextErrors.phone = "Vui lòng nhập số điện thoại hợp lệ.";
      }
      if (!formData.contact.email.includes("@")) {
        nextErrors.email = "Vui lòng nhập địa chỉ email hợp lệ.";
      }
      if (!formData.contact.address.trim()) {
        nextErrors.address = "Vui lòng nhập địa chỉ liên hệ.";
      }
    }

    if (step === 3) {
      if (!formData.eligibility.education.trim()) {
        nextErrors.education = "Vui lòng nhập trình độ học vấn.";
      }
    }

    if (step === 6) {
      if (!formData.terms.confirmedAccuracy) {
        nextErrors.confirmedAccuracy =
          "Vui lòng xác nhận thông tin kê khai là trung thực.";
      }
      if (!formData.terms.agreedToRules) {
        nextErrors.agreedToRules =
          "Vui lòng đồng ý tuân thủ quy chế khi Ban Tổ Chức ban hành.";
      }
    }

    return nextErrors;
  }

  function handleNext() {
    const stepErrors = validateStep(currentStep);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  }

  function handleBack() {
    setErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const stepErrors = validateStep(6);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      return;
    }
    setIsSubmittedPreview(true);
  }

  return (
    <>
      <StepIndicator steps={steps} currentStep={currentStep} />

      <form className="ml-portal-card" onSubmit={handleSubmit} noValidate>
        <div className="ml-portal-card__header">
          <h2 className="ml-portal-card__title">
            Bước {activeStepMeta.step}/{steps.length}: {activeStepMeta.title}
          </h2>
          <p className="ml-portal-card__subtitle">{activeStepMeta.subtitle}</p>
        </div>

        <FormMessage
          tone="info"
          message="Giao diện đăng ký dự thi đang ở chế độ xem trước (UI Preview): chưa kích hoạt tải tệp, gửi email hay lưu hồ sơ về máy chủ."
        />

        {isSubmittedPreview ? (
          <FormMessage
            tone="success"
            message="Biểu mẫu 6 bước đã được kiểm tra hợp lệ trên giao diện cục bộ (chưa nộp hồ sơ thật vì cổng tuyển sinh chưa mở chính thức)."
          />
        ) : null}

        {currentStep === 1 ? (
          <div className="ml-portal-fields ml-portal-fields--two">
            <FormField
              id="app-fullname"
              label="Họ và tên"
              required
              error={errors.fullName}
            >
              <Input
                id="app-fullname"
                value={formData.personal.fullName}
                hasError={Boolean(errors.fullName)}
                placeholder="Nguyễn Thị A"
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, fullName: event.target.value },
                  }))
                }
              />
            </FormField>

            <FormField
              id="app-dob"
              label="Ngày sinh"
              required
              error={errors.dateOfBirth}
            >
              <Input
                id="app-dob"
                type="date"
                value={formData.personal.dateOfBirth}
                hasError={Boolean(errors.dateOfBirth)}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    personal: {
                      ...prev.personal,
                      dateOfBirth: event.target.value,
                    },
                  }))
                }
              />
            </FormField>

            <FormField
              id="app-hometown"
              label="Quê quán / Nơi sinh sống"
              required
              error={errors.hometown}
            >
              <Input
                id="app-hometown"
                value={formData.personal.hometown}
                hasError={Boolean(errors.hometown)}
                placeholder="Tỉnh / Thành phố"
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, hometown: event.target.value },
                  }))
                }
              />
            </FormField>

            <FormField id="app-height" label="Chiều cao (cm - dự kiến)">
              <Input
                id="app-height"
                value={formData.personal.heightCm}
                placeholder="Ví dụ: 170"
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, heightCm: event.target.value },
                  }))
                }
              />
            </FormField>
          </div>
        ) : null}

        {currentStep === 2 ? (
          <div className="ml-portal-fields ml-portal-fields--two">
            <FormField
              id="app-phone"
              label="Số điện thoại"
              required
              error={errors.phone}
            >
              <Input
                id="app-phone"
                type="tel"
                value={formData.contact.phone}
                hasError={Boolean(errors.phone)}
                placeholder="09xxxxxxxx"
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, phone: event.target.value },
                  }))
                }
              />
            </FormField>

            <FormField
              id="app-email"
              label="Email"
              required
              error={errors.email}
            >
              <Input
                id="app-email"
                type="email"
                value={formData.contact.email}
                hasError={Boolean(errors.email)}
                placeholder="name@example.com"
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, email: event.target.value },
                  }))
                }
              />
            </FormField>

            <FormField
              id="app-address"
              label="Địa chỉ liên hệ"
              required
              error={errors.address}
            >
              <Input
                id="app-address"
                value={formData.contact.address}
                hasError={Boolean(errors.address)}
                placeholder="Số nhà, đường, phường/xã, tỉnh/thành phố"
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, address: event.target.value },
                  }))
                }
              />
            </FormField>
          </div>
        ) : null}

        {currentStep === 3 ? (
          <div className="ml-portal-fields">
            <FormField
              id="app-education"
              label="Trình độ học vấn"
              required
              error={errors.education}
            >
              <Input
                id="app-education"
                value={formData.eligibility.education}
                hasError={Boolean(errors.education)}
                placeholder="Đại học / Cao đẳng / Ngành học"
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    eligibility: {
                      ...prev.eligibility,
                      education: event.target.value,
                    },
                  }))
                }
              />
            </FormField>

            <FormField id="app-languages" label="Ngoại ngữ">
              <Input
                id="app-languages"
                value={formData.eligibility.languages}
                placeholder="Tiếng Anh, ..."
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    eligibility: {
                      ...prev.eligibility,
                      languages: event.target.value,
                    },
                  }))
                }
              />
            </FormField>

            <FormField
              id="app-experience"
              label="Kinh nghiệm hoạt động văn hóa, xã hội"
            >
              <textarea
                id="app-experience"
                className="ml-portal-textarea"
                value={formData.eligibility.culturalExperience}
                placeholder="Mô tả ngắn gọn các hoạt động văn hóa, cộng đồng đã tham gia..."
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    eligibility: {
                      ...prev.eligibility,
                      culturalExperience: event.target.value,
                    },
                  }))
                }
              />
            </FormField>
          </div>
        ) : null}

        {currentStep === 4 ? (
          <div className="ml-portal-fields">
            <FormField
              id="app-social"
              label="Liên kết hồ sơ truyền thông / Mạng xã hội (nếu có)"
            >
              <Input
                id="app-social"
                type="url"
                value={formData.media.socialOrPortfolioUrl}
                placeholder="https://..."
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    media: {
                      ...prev.media,
                      socialOrPortfolioUrl: event.target.value,
                    },
                  }))
                }
              />
            </FormField>

            <FormField
              id="app-media-note"
              label="Ghi chú ảnh chân dung / toàn thân / video giới thiệu"
              hint="Tính năng tải tệp ảnh và video sẽ được mở khi tích hợp Backend."
            >
              <textarea
                id="app-media-note"
                className="ml-portal-textarea"
                value={formData.media.mediaNote}
                placeholder="Ghi chú bổ sung về tư liệu truyền thông..."
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    media: { ...prev.media, mediaNote: event.target.value },
                  }))
                }
              />
            </FormField>
          </div>
        ) : null}

        {currentStep === 5 ? (
          <div className="ml-portal-fields">
            <FormField
              id="app-story"
              label="Giới thiệu bản thân & Câu chuyện văn hóa (nếu có)"
            >
              <textarea
                id="app-story"
                className="ml-portal-textarea"
                value={formData.entry.personalStory}
                placeholder="Chia sẻ câu chuyện và động lực tham gia Miss Legacy..."
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    entry: { ...prev.entry, personalStory: event.target.value },
                  }))
                }
              />
            </FormField>

            <FormField
              id="app-project"
              label="Ý tưởng dự án Đại sứ Tinh hoa Sắc Việt (nếu có)"
            >
              <textarea
                id="app-project"
                className="ml-portal-textarea"
                value={formData.entry.ambassadorProject}
                placeholder="Mô tả định hướng dự án văn hóa, cộng đồng hoặc xúc tiến thương mại..."
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    entry: {
                      ...prev.entry,
                      ambassadorProject: event.target.value,
                    },
                  }))
                }
              />
            </FormField>
          </div>
        ) : null}

        {currentStep === 6 ? (
          <div className="ml-portal-fields">
            <FormField
              id="app-confirm-accuracy"
              label="Xác nhận thông tin"
              required
              error={errors.confirmedAccuracy}
            >
              <label className="ml-portal-checkbox">
                <input
                  id="app-confirm-accuracy"
                  type="checkbox"
                  checked={formData.terms.confirmedAccuracy}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      terms: {
                        ...prev.terms,
                        confirmedAccuracy: event.target.checked,
                      },
                    }))
                  }
                />
                <span>
                  Tôi cam kết toàn bộ thông tin đã kê khai là trung thực và
                  thuộc quyền sử dụng hợp pháp của tôi.
                </span>
              </label>
            </FormField>

            <FormField
              id="app-agree-rules"
              label="Điều khoản & Quy chế"
              required
              error={errors.agreedToRules}
            >
              <label className="ml-portal-checkbox">
                <input
                  id="app-agree-rules"
                  type="checkbox"
                  checked={formData.terms.agreedToRules}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      terms: {
                        ...prev.terms,
                        agreedToRules: event.target.checked,
                      },
                    }))
                  }
                />
                <span>
                  Tôi đồng ý tuân thủ thể lệ và quy chế chính thức do Ban Tổ
                  Chức Miss Legacy ban hành.
                </span>
              </label>
            </FormField>
          </div>
        ) : null}

        <div className="ml-portal-nav">
          <Button
            type="button"
            variant="secondary"
            size="md"
            tone="on-light"
            disabled={currentStep === 1}
            onClick={handleBack}
          >
            Quay lại
          </Button>

          {currentStep < steps.length ? (
            <Button
              type="button"
              variant="primary"
              size="md"
              tone="on-light"
              onClick={handleNext}
            >
              Tiếp tục
            </Button>
          ) : (
            <Button type="submit" variant="primary" size="md" tone="on-light">
              Hoàn tất kiểm tra (Preview)
            </Button>
          )}
        </div>
      </form>
    </>
  );
}
