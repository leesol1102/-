/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Campaign, CampaignApplication, UserSession, UserRole } from "../types";
import { Calendar, Gift, CheckSquare, ShieldCheck, MapPin, ListPlus, ArrowLeft, Send, Sparkles, CheckCircle2 } from "lucide-react";

interface CampaignDetailPageProps {
  campaign: Campaign;
  session: UserSession;
  onApply: (app: Omit<CampaignApplication, "id" | "status" | "campaignTitle" | "campaignBenefit" | "campaignCategory" | "campaignThumbnail">) => void;
  onBack: () => void;
  onOpenLoginModal: () => void;
  alreadyApplied: boolean;
}

export default function CampaignDetailPage({
  campaign,
  session,
  onApply,
  onBack,
  onOpenLoginModal,
  alreadyApplied,
}: CampaignDetailPageProps) {
  // Application Form States
  const [bloggerName, setBloggerName] = useState(session.username || "");
  const [bloggerPhone, setBloggerPhone] = useState(session.phone || "");
  const [bloggerEmail, setBloggerEmail] = useState(session.email || "");
  const [blogUrl, setBlogUrl] = useState(session.blogUrl || "");
  const [instagramUrl, setInstagramUrl] = useState(session.instagramUrl || "");
  const [region, setRegion] = useState(session.region || "");
  const [interests, setInterests] = useState<string[]>(session.interests || [campaign.category]);
  const [visitors, setVisitors] = useState<number>(session.visitors || 150);
  const [reason, setReason] = useState("");
  const [p_agreement, setPAgreement] = useState(false);

  const [applySuccess, setApplySuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const handleInterestToggle = (category: string) => {
    if (interests.includes(category)) {
      setInterests(interests.filter((i) => i !== category));
    } else {
      setInterests([...interests, category]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!session.isLoggedIn) {
      onOpenLoginModal();
      return;
    }

    if (!bloggerName || !bloggerPhone || !bloggerEmail || !blogUrl) {
      setFormError("필수 항목(*표시)을 모두 정확히 입력해 주세요.");
      return;
    }

    if (!p_agreement) {
      setFormError("신청을 완료하려면 개인정보 동의에 체크해 주셔야 합니다.");
      return;
    }

    // Process Apply
    onApply({
      campaignId: campaign.id,
      bloggerName,
      bloggerPhone,
      bloggerEmail,
      blogUrl,
      instagramUrl,
      region,
      interests,
      visitors,
      reason,
      p_agreement,
    });

    setApplySuccess(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6" id={`detail-view-${campaign.id}`}>
      {/* Back to list arrow */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-xs font-bold text-gray-500 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-xl transition-colors mb-6"
        id="detail-back-button"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>캠페인 목록으로 돌아가기</span>
      </button>

      {/* Main Campaign Hero Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 border border-gray-150/60 bg-white rounded-3xl p-6 sm:p-8" id="detail-hero-section">
        {/* Left Thumbnail with labels */}
        <div className="md:col-span-5 aspect-video md:aspect-square rounded-2xl w-full relative overflow-hidden bg-gray-100">
          <img 
            src={campaign.thumbnail} 
            alt={campaign.title} 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
          <span className="absolute left-4 top-4 rounded-xl bg-slate-900/80 backdrop-blur-sm px-2.5 py-1 text-xs font-extrabold text-white uppercase tracking-wider">
            {campaign.category}
          </span>
          <span className={`absolute right-4 top-4 rounded-xl px-2.5 py-1 text-xs font-extrabold text-white shadow-sm ${
            campaign.status === "모집중" ? "bg-emerald-500" : "bg-rose-500"
          }`}>
            {campaign.status}
          </span>
        </div>

        {/* Right Quick Info panel */}
        <div className="md:col-span-7 flex flex-col justify-between" id="detail-quick-info">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-rose-500 mb-2.5">
              <span className="bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">{campaign.region}</span>
              <span>{campaign.companyName}</span>
            </div>
            
            <h1 className="font-sans text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug mb-4">
              {campaign.title}
            </h1>

            <div className="bg-rose-50/40 rounded-2xl p-4 border border-rose-100/35 mb-6 text-sm">
              <div className="flex items-start space-x-2 text-slate-700">
                <Gift className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800">제공 혜택:</span>
                  <p className="mt-1 font-semibold text-rose-700 text-xs sm:text-sm">{campaign.benefit}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 text-xs text-gray-500">
            <div>
              <span>모집 정원</span>
              <p className="font-bold text-gray-800 mt-1">{campaign.recruitsCount}명</p>
            </div>
            <div>
              <span>현재 신청</span>
              <p className="font-bold text-rose-600 mt-1">{campaign.appliedCount}명</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Instructions & Application flow */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Campaign Description & Missions */}
        <div className="md:col-span-7 space-y-6">
          {/* Section: Overview */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
            <h3 className="font-sans text-base font-extrabold text-gray-900 flex items-center space-x-1.5 border-b border-gray-100 pb-3 mb-4">
              <span className="w-1.5 h-4 bg-rose-500 rounded-full" />
              <span>체험단 캠페인 소개</span>
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-medium">
              {campaign.description}
            </p>
          </div>

          {/* Section: Detailed Mission Info */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
            <h3 className="font-sans text-base font-extrabold text-gray-900 flex items-center space-x-1.5 border-b border-gray-100 pb-3 mb-4">
              <CheckSquare className="h-4.5 w-4.5 text-rose-500" />
              <span>체험단 리뷰 미션 가이드</span>
            </h3>
            <ul className="space-y-3">
              {campaign.reviewMission.map((mis, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-gray-600 font-medium">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-50 text-[10px] font-bold text-rose-600 border border-rose-100 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{mis}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section: Conditions */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
            <h3 className="font-sans text-base font-extrabold text-gray-900 flex items-center space-x-1.5 border-b border-gray-100 pb-3 mb-4">
              <ShieldCheck className="h-4.5 w-4.5 text-rose-500" />
              <span>신청 및 패널티 조건</span>
            </h3>
            <div className="space-y-4 text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              <div className="flex items-start space-x-2.5">
                <span className="text-rose-500 font-bold shrink-0">✔ 블로그 조건:</span>
                <span>{campaign.blogCondition}</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <span className="text-rose-500 font-bold shrink-0">✔ 방문 기간:</span>
                <span className="font-mono">{campaign.visitPeriod}</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <span className="text-rose-500 font-bold shrink-0">✔ 유의 사항:</span>
                <span>체험 후 성실한 인지도 리뷰 가능자에 한해 선발되며, 무단 노쇼 시 패널티(30일간 재신청 제한 및 삼진아웃제)가 부여됩니다.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side Application Form */}
        <div className="md:col-span-5">
          {applySuccess ? (
            <div className="sticky top-24 bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-3xl p-6 text-center shadow-lg" id="apply-success-card">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-4 animate-bounce" />
              <h3 className="font-sans text-lg font-extrabold text-emerald-900 mb-2">신청이 완료되었습니다!</h3>
              <p className="text-xs text-emerald-700 leading-relaxed max-w-xs mx-auto mb-6">
                선정 결과는 문자 연락 또는 마이페이지 대시보드 상태판에서 쉽게 즉시 확인할 수 있습니다.
              </p>
              <div className="space-y-2">
                <button
                  onClick={onBack}
                  className="w-full rounded-xl bg-slate-900 py-3 text-xs font-bold text-white shadow-sm hover:bg-slate-800 transition"
                  id="success-back-btn"
                >
                  다른 캠페인 관람
                </button>
              </div>
            </div>
          ) : (
            <div className="sticky top-24 bg-white border border-gray-150 rounded-3xl p-6 shadow-md" id="apply-form-card">
              <h3 className="font-sans text-base font-extrabold text-gray-900 flex items-center space-x-2 border-b border-gray-100 pb-3 mb-4">
                <ListPlus className="h-4.5 w-4.5 text-rose-500" />
                <span>체험단 실시간 신청 폼</span>
              </h3>

              {alreadyApplied ? (
                <div className="text-center py-8">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-500 border border-rose-100 mb-3">
                    ✔
                  </span>
                  <h4 className="font-bold text-sm text-gray-800">이미 신청한 캠페인입니다.</h4>
                  <p className="text-xs text-gray-400 mt-1">심사 여부 및 진행사항은 마이페이지에서 확인하실 수 있습니다.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      이름 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={bloggerName}
                      onChange={(e) => setBloggerName(e.target.value)}
                      placeholder="신청자 실명"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm inline-block focus:border-rose-500 focus:outline-none placeholder-gray-300"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      연락처 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={bloggerPhone}
                      onChange={(e) => setBloggerPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm inline-block focus:border-rose-500 focus:outline-none placeholder-gray-300"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      이메일 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={bloggerEmail}
                      onChange={(e) => setBloggerEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm inline-block focus:border-rose-500 focus:outline-none placeholder-gray-300"
                    />
                  </div>

                  {/* Blog URL compulsory */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      네이버 블로그 주소 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="url"
                      required
                      value={blogUrl}
                      onChange={(e) => setBlogUrl(e.target.value)}
                      placeholder="https://blog.naver.com/userId"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm inline-block focus:border-rose-500 focus:outline-none placeholder-gray-300 font-mono"
                    />
                  </div>

                  {/* Insta URL optional */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      인스타그램 주소 (선택)
                    </label>
                    <input
                      type="url"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder="https://instagram.com/userId"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm inline-block focus:border-rose-500 focus:outline-none placeholder-gray-300 font-mono"
                    />
                  </div>

                  {/* Daily visit count */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      일 방문자 수 (예상) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={visitors}
                      onChange={(e) => setVisitors(Number(e.target.value))}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm inline-block focus:border-rose-500 focus:outline-none"
                    />
                  </div>

                  {/* Apply reason */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      신청 사유 및 각오
                    </label>
                    <textarea
                      rows={3}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="꼼꼼하고 성실한 후기를 작성하겠다는 어필을 입력해 주세요."
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs sm:text-sm inline-block focus:border-rose-500 focus:outline-none placeholder-gray-300 resize-none font-medium text-gray-700"
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div className="flex items-start space-x-2 pt-2 border-t border-gray-100">
                    <input
                      type="checkbox"
                      id="p_agreement_check"
                      checked={p_agreement}
                      onChange={(e) => setPAgreement(e.target.checked)}
                      className="mt-0.5 rounded border-gray-300 text-rose-500 focus:ring-rose-400"
                    />
                    <label htmlFor="p_agreement_check" className="text-[11px] font-medium text-gray-500 select-none cursor-pointer leading-tight">
                      [필수] 개인정보 수집 및 제3자 제공 동의, 무단 미제출 관련 삼진아웃 패널티 부여 지침에 동의합니다.
                    </label>
                  </div>

                  {formError && (
                    <div className="text-[11px] font-bold text-rose-500 mt-2 bg-rose-50 p-2 rounded-lg border border-rose-100">
                      ⚠ {formError}
                    </div>
                  )}

                  {/* Apply Action trigger */}
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 py-3 text-xs font-bold text-white shadow-md shadow-rose-200 transition-all hover:brightness-105 active:scale-95 flex items-center justify-center space-x-2"
                    id="submit-apply-action"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>체험단 무료 신청 전송</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
