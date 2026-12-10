export interface JudgeMentorItem {
  id: string;
  name: string;
  role: string;
  imageSrc: string;
}

export interface JudgesMentorsData {
  eyebrow: string;
  heading: string;
  backgroundSrc: string;
  members: readonly JudgeMentorItem[];
}

export interface JudgesMentorsProps {
  data: JudgesMentorsData;
}
