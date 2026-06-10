/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CampaignCategory, Campaign } from "../types";
import { Landmark, FileText, Check, Save, Layers, HelpCircle, Phone, Sparkles } from "lucide-react";

interface AdvertiserRegisterPageProps {
  onRegisterCampaign: (newCamp: Omit<Campaign, "id" | "appliedCount" | "status" | "startDate">) => void;
  onNavigateToCampaigns: () => void;
}

const CATEGORY_OPTIONS: CampaignCategory[] = [
  "맛집", "카페", "뷰티", "숙박", "제품", "문화/전시", "헬스/운동", "지역 체험"
];

export default function AdvertiserRegisterPage({
  onRegisterCampaign,
  onNavigateToCampaigns,
}: AdvertiserRegisterPageProps) {
  const [companyName, setCompanyName] = useState("");
  const [managerName, setManagerName] = useState("");
  const [managerPhone, setManagerPhone] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [category, setCategory] = useState<CampaignCategory>("맛집");
  const [benefit, setBenefit] = useState("");
  const [recruitsCount, setRecruitsCount] = useState<number>(5);
  const [channels, setChannels] = useState<string[]>(["네이버 블로그"]);
  const [description, setDescription] = useState("");
  const [endDate, setEndDate] = useState("2026.06.30");
  const [visitPeriod, setVisitPeriod] = useState("2026.07.01 ~ 2026.07.15");
  const [blogCondition, setBlogCondition] = useState("네이버 블로그 일 방문자수 100명 이상 및 성실 리뷰 작성자");
  const [isBusinessRegistered, setIsBusinessRegistered] = useState("yes");

  const [registerSuccess, setRegisterSuccess] = useState(false);

  const handleChannelToggle = (channel: string) => {
    if (channels.includes(channel)) {
      setChannels(channels.filter((c) => c !== channel));
    } else {
      setChannels([...channels, channel]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!companyName || !managerName || !managerPhone || !benefit) {
      alert("모든 필수 기재 필수 기재 란(*표시)을 완선히 완성해 주세요.");
      return;
    }

    onRegisterCampaign({
      title: `${companyAddress.split(" ")[1] || "청주"} ${companyName} ${category} 체험단 블로거 모집`,
      companyName,
      category,
      region: companyAddress.substring(0, 8) || "청주 상당구",
      benefit,
      thumbnail: getFallbackCategoryThumbnail(category),
      recruitsCount,
      endDate,
      reviewDeadline: "방문 후 7일 이내 작성",
      visitPeriod,
      blogCondition,
      reviewMission: [
        "네이버 지도 등록 및 솔직 담백 사진 10장 첨부 필수",
        `네이버 블로그 및 채널에 매장 상위 키워드 (${companyName}, ${category} 추천) 필수 3회 기재`,
        "매장의 인테리어 특징 및 제공받은 식사 서비스 우수성 하이라이트"
      ],
      description: description || `${companyName} 매장의 특색을 담은 정성 가득한 공간 리뷰 모집글입니다.`
    });

    setRegisterSuccess(true);
  };

  // Helper thumbnail generators to make it dynamic and real
  const getFallbackCategoryThumbnail = (cat: CampaignCategory) => {
    if (cat === "맛집") return "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop";
    if (cat === "카페") return "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop";
    if (cat === "뷰티") return "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop";
    if (cat === "숙박") return "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=600&auto=format&fit=crop";
    if (cat === "제품") return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop";
    if (cat === "문화/전시") return "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=600&auto=format&fit=crop";
    if (cat === "헬스/운동") return "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop";
    return "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600&auto=format&fit=crop";
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6" id="advertiser-form-container">
      {/* Visual top banner */}
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
          가맹점 / 광고주 체험단 모집 신청
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          신규 브랜드 홍보, 동네 맛집 오픈 유입 증가, 혹은 신제품 런칭 리뷰 확보를 위한 캠페인을 설계하세요.
        </p>
      </div>

      {registerSuccess ? (
        <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-3xl p-8 text-center shadow-lg" id="register-success-card">
          <Check className="h-14 w-14 bg-indigo-500 text-white rounded-full p-3.5 mx-auto mb-4" />
          <h3 className="font-sans text-xl font-extrabold text-indigo-900 mb-2">
            캠페인 등록 신청이 접수되었습니다!
          </h3>
          <p className="text-xs sm:text-sm text-indigo-700 leading-relaxed max-w-md mx-auto mb-8 font-medium">
            등록하신 정보는 리블리 운영팀 검토 후 영업일 기준 4시간 내에 모집 공고가 정상 발행됩니다. 
            상황은 메인 시뮬레이터 상의 <strong className="text-rose-600 font-extrabold">"관리자"</strong> 로 변환 시 즉시 심사 통과를 수동으로 승인해 보실 수 있습니다.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => {
                setRegisterSuccess(false);
                setCompanyName("");
                setManagerName("");
                setManagerPhone("");
                setCompanyAddress("");
                setBenefit("");
                setDescription("");
              }}
              className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-xs font-bold text-gray-700 hover:bg-gray-50 shadow-sm"
              id="register-another-campaign"
            >
              추가 캠페인 의뢰
            </button>
            <button
              onClick={onNavigateToCampaigns}
              className="rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 px-5 py-3 text-xs font-bold text-white shadow-md shadow-rose-200"
              id="success-go-campaigns"
            >
              캠페인 리스트 구경하기
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
          
          {/* Section 1: Business Identifiers */}
          <div>
            <h3 className="font-sans text-base font-extrabold text-gray-900 flex items-center space-x-2 border-b border-gray-100 pb-3 mb-4">
              <Landmark className="h-4.5 w-4.5 text-rose-500" />
              <span>업체 기본 정보</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  업체명 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="예: 성안길 초밥전문 도마"
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none placeholder-gray-300 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  담당자명 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  placeholder="이름 기재"
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none placeholder-gray-300 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  연락처 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={managerPhone}
                  onChange={(e) => setManagerPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none placeholder-gray-300 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  업체 주소 및 필터 지역 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyAddress}
                  onChange={(e) => setCompanyAddress(e.target.value)}
                  placeholder="예: 청주시 상당구 북문로1가 12-3"
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none placeholder-gray-300 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Campaign Target Details */}
          <div>
            <h3 className="font-sans text-base font-extrabold text-gray-900 flex items-center space-x-2 border-b border-gray-100 pb-3 mb-4">
              <FileText className="h-4.5 w-4.5 text-rose-500" />
              <span>체험 마케팅 모집 상세구조 설계</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  업종 분류 <span className="text-rose-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CampaignCategory)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none font-medium"
                  id="category-advisor-select"
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Recruits count */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  모집 희망 인원수 (명) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={recruitsCount}
                  onChange={(e) => setRecruitsCount(Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none font-medium"
                />
              </div>

              {/* Benefits */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  블로거에게 제공 가능한 혜택 내역 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={benefit}
                  onChange={(e) => setBenefit(e.target.value)}
                  placeholder="예: 2인 모듬 초밥 스페셜 세트 무료 시식 및 사이드 우동 서비스"
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none placeholder-gray-300 font-medium"
                />
              </div>

              {/* Conditions */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  희망 블로그 및 인플루언서 지침 조건
                </label>
                <input
                  type="text"
                  value={blogCondition}
                  onChange={(e) => setBlogCondition(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none font-medium"
                />
              </div>

              {/* Multi deadlines configs */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  모집 만료일선택
                </label>
                <input
                  type="text"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">
                  체험 매장 장소 방문 가능 기간
                </label>
                <input
                  type="text"
                  value={visitPeriod}
                  onChange={(e) => setVisitPeriod(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Channels checkboxes */}
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">
              의뢰 및 노출 희망 마케팅 채널 (중복 선택)
            </label>
            <div className="flex flex-wrap gap-2.5">
              {["네이버 블로그", "인스타그램", "유튜브", "틱톡"].map((chan) => {
                const isChecked = channels.includes(chan);
                return (
                  <button
                    type="button"
                    key={chan}
                    onClick={() => handleChannelToggle(chan)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1.5 ${
                      isChecked
                        ? "bg-rose-50 border-rose-500 text-rose-700 font-extrabold"
                        : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    <span>{chan}</span>
                    {isChecked && <Check className="h-3 w-3 text-rose-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Business License Selector */}
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">
              유효한 사업자등록 여부
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-700 cursor-pointer select-none">
                <input
                  type="radio"
                  name="business_registered"
                  value="yes"
                  checked={isBusinessRegistered === "yes"}
                  onChange={() => setIsBusinessRegistered("yes")}
                  className="text-rose-500 focus:ring-rose-450"
                />
                <span>예 (사업자 등록 가맹점)</span>
              </label>
              <label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-700 cursor-pointer select-none">
                <input
                  type="radio"
                  name="business_registered"
                  value="no"
                  checked={isBusinessRegistered === "no"}
                  onChange={() => setIsBusinessRegistered("no")}
                  className="text-rose-500 focus:ring-rose-450"
                />
                <span>아니오 (개인 프리랜서 위탁 / 비사업자 유통)</span>
              </label>
            </div>
          </div>

          {/* Custom Description Text */}
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">
              업장 추가 요청 사항 및 희망 세부 내역 기재
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="예: 새로 런칭하는 메뉴의 정취를 잘 살려주고 매장의 아늑하고 빈티지한 우드 톤 분위기를 전경 사진 구도로 담아내줄 감각적 인플루언서를 원합니다."
              className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm focus:border-rose-500 focus:outline-none placeholder-gray-300 resize-none font-medium text-gray-700"
            />
          </div>

          {/* Action Trigger */}
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-rose-200 transition-all hover:brightness-105 active:scale-95 flex items-center justify-center space-x-2"
            id="adv-register-submit-btn"
          >
            <Save className="h-4 w-4" />
            <span>신규 캠페인 등록 및 심사 의뢰</span>
          </button>
        </form>
      )}
    </div>
  );
}
