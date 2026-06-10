/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  BLOGGER = "BLOGGER",
  ADVERTISER = "ADVERTISER",
  ADMIN = "ADMIN"
}

export interface UserSession {
  isLoggedIn: boolean;
  role: UserRole;
  username: string;
  email: string;
  phone?: string;
  blogUrl?: string;
  instagramUrl?: string;
  region?: string;
  interests?: string[];
  visitors?: number;
}

export type CampaignCategory = 
  | "맛집" 
  | "카페" 
  | "뷰티" 
  | "숙박" 
  | "제품" 
  | "문화/전시" 
  | "헬스/운동" 
  | "지역 체험";

export type CampaignStatus = "모집중" | "마감임박" | "선정완료" | "리뷰작성중" | "진행완료";

export interface Campaign {
  id: string;
  title: string;
  companyName: string;
  category: CampaignCategory;
  region: string; // 예: "청주 상당구", "청주 흥덕구", "전국 택배"
  benefit: string; // 제공 혜택: "식사권 3만원 상당", "네일아트 프리패스"
  thumbnail: string; // 썸네일 이미지 링크
  recruitsCount: number; // 모집 희망 인원
  appliedCount: number; // 신청 인원
  startDate: string; // 신청 시작
  endDate: string; // 신청 마감일
  reviewDeadline: string; // 리뷰 작성 기한
  visitPeriod: string; // 방문 가능 기간 (예: "2026.06.15 ~ 2026.06.30")
  blogCondition: string; // 블로그 조건 (예: "방문자 100명 이상")
  reviewMission: string[]; // 리뷰 미션 (예: ["사진 10장 이상", "지도 필수"])
  status: CampaignStatus;
  description: string;
}

// 체험 신청 상태 파이프라인:
// 신청완료(APPLIED) -> 선정대기(UNDER_REVIEW) -> 선정완료(SELECTED) -> 체험진행(EXPERIENCING) -> 리뷰제출(SUBMITTED) -> 검수중(INSPECTING) -> 완료(COMPLETED)
export type ApplicationState = 
  | "신청완료" 
  | "선정대기" 
  | "선정완료" 
  | "체험진행" 
  | "리뷰제출" 
  | "검수중" 
  | "완료"
  | "반려";

export interface CampaignApplication {
  id: string;
  campaignId: string;
  campaignTitle: string;
  campaignBenefit: string;
  campaignCategory: CampaignCategory;
  campaignThumbnail: string;
  bloggerName: string;
  bloggerPhone: string;
  bloggerEmail: string;
  blogUrl: string;
  instagramUrl?: string;
  region: string;
  interests: string[];
  visitors: number;
  reason: string;
  p_agreement: boolean;
  status: ApplicationState;
  reviewUrl?: string;
  visitDate?: string;
}

export interface TarotCard {
  id: string;
  name: string;
  koreanName: string;
  image: string; // placeholder description word
  uprightKeywords: string[];
  reversedKeywords: string[];
}

export interface PersonalDiagnosis {
  skinColor: string;
  skinSun: string;
  eyeColor: string;
  hairColor: string;
  veinColor: string;
  jewelry: string;
  lipstick: string;
}

export interface StylingRequest {
  gender: "male" | "female";
  bodyShape: string;
  concerns: string;
  desiredStyle: string;
}

export interface ReviewPost {
  id: string;
  campaignTitle: string;
  bloggerName: string;
  benefit: string;
  title: string;
  excerpt: string;
  reviewUrl: string;
  rating: number;
  imageUrl: string;
}

export interface CpaCampaign {
  id: string;
  title: string;
  advertiser: string;
  payout: string; // 예: "신청 건당 20,000원"
  category: string;
  trackingLink: string;
  guide: string;
  totalStats: string;
}
