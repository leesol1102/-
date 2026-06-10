/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Campaign, CampaignApplication, ApplicationState } from "../types";
import { Shield, Layers, Users, FileCheck, Check, Trash2, TrendingUp, Settings, ExternalLink, HelpCircle } from "lucide-react";

interface AdminPageProps {
  campaigns: Campaign[];
  applications: CampaignApplication[];
  pendingCampaigns: Omit<Campaign, "id" | "appliedCount" | "status" | "startDate">[];
  onApproveCampaign: (index: number) => void;
  onSelectBlogger: (applicationId: string, status: "선정완료" | "반려") => void;
  onApproveReview: (applicationId: string) => void;
  onDeleteCampaign: (campaignId: string) => void;
}

export default function AdminPage({
  campaigns,
  applications,
  pendingCampaigns,
  onApproveCampaign,
  onSelectBlogger,
  onApproveReview,
  onDeleteCampaign,
}: AdminPageProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "influencers" | "contracts" | "campaigns">("dashboard");

  // Multi stats variables
  const totalBloggerApplies = applications.length;
  const underReviewApplies = applications.filter((a) => a.status === "신청완료" || a.status === "선정대기").length;
  const checkReviewQueue = applications.filter((a) => a.status === "리뷰제출" || a.status === "검수중").length;
  const totalCompletedReviews = applications.filter((a) => a.status === "완료").length;

  const reviewCompletionRate = totalBloggerApplies > 0 
    ? Math.round((totalCompletedReviews / totalBloggerApplies) * 100) 
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="admin-page-main-view">
      {/* Visual Top Bar Alert */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-gradient-to-r from-slate-900 to-indigo-950 p-6 rounded-3xl text-white mb-8 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 bg-indigo-500/10 border border-indigo-400/20 text-indigo-400 rounded-xl flex items-center justify-center">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-sans text-lg font-bold">리블리 관리자 통합 대시보드</h2>
            <span className="text-[10px] text-gray-300 font-mono">Platform Admin Engine Mode [Active]</span>
          </div>
        </div>
        
        {/* Navigation Tabs for Administrator */}
        <div className="flex flex-wrap gap-1.5 mt-4 sm:mt-0 bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700/50">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activeTab === "dashboard" ? "bg-white text-indigo-950" : "text-gray-300 hover:text-white"
            }`}
            id="admin-tab-dash"
          >
            통계 및 승인큐
          </button>
          <button
            onClick={() => setActiveTab("influencers")}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all relative ${
              activeTab === "influencers" ? "bg-white text-indigo-950" : "text-gray-300 hover:text-white"
            }`}
            id="admin-tab-inf"
          >
            <span>블로거 선정 심사</span>
            {underReviewApplies > 0 && (
              <span className="absolute -top-1 right-0 h-4.5 w-4.5 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse border border-white">
                {underReviewApplies}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("contracts")}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all relative ${
              activeTab === "contracts" ? "bg-white text-indigo-950" : "text-gray-300 hover:text-white"
            }`}
            id="admin-tab-contracts"
          >
            <span>리뷰 최종 검출</span>
            {checkReviewQueue > 0 && (
              <span className="absolute -top-1 right-0 h-4.5 w-4.5 rounded-full bg-amber-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse border border-white">
                {checkReviewQueue}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("campaigns")}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activeTab === "campaigns" ? "bg-white text-indigo-950" : "text-gray-300 hover:text-white"
            }`}
            id="admin-tab-camps"
          >
            업체 공고 전체 제어
          </button>
        </div>
      </div>

      {/* --------------------------------------------------------------------------------- */}
      {/* 1. Dashboard Tab */}
      {/* --------------------------------------------------------------------------------- */}
      {activeTab === "dashboard" && (
        <div className="space-y-8" id="admin-dashboard-tab">
          {/* Main system states tracker */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-500 text-xs font-bold font-sans">총 체험단 신청자 수</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-3xl font-extrabold text-slate-900 font-mono">{totalBloggerApplies}명</span>
                <span className="text-[10px] text-rose-500 font-bold bg-rose-50 px-2 py-0.5 rounded-md leading-normal">
                  +15% 신장
                </span>
              </div>
            </div>

            <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-500 text-xs font-bold font-sans">선정 대기 중 리블러</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-3xl font-extrabold text-slate-900 font-mono">{underReviewApplies}명</span>
                <span className="text-[10px] text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                  심사 시급
                </span>
              </div>
            </div>

            <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-500 text-xs font-bold">리뷰 제출 검수 큐</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-3xl font-extrabold text-indigo-600 font-mono">{checkReviewQueue}건</span>
                <span className="text-[10px] text-indigo-500 font-bold bg-indigo-50 px-2 py-0.5 rounded-md animate-pulse">
                  등록완료
                </span>
              </div>
            </div>

            <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-500 text-xs font-bold">캠페인 완료율</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-3xl font-extrabold text-emerald-600 font-mono">{reviewCompletionRate}%</span>
                <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                  매출 선순환
                </span>
              </div>
            </div>
          </div>

          {/* Advertiser Request Approval Queue */}
          <div className="bg-white border border-gray-150 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-6">
              <div>
                <h3 className="font-sans text-base font-extrabold text-slate-950 flex items-center space-x-1.5">
                  <span className="w-1.5 h-4 bg-indigo-500 rounded-full" />
                  <span>광고주 신규 캠페인 등록 승인 큐</span>
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  가점 광고주들이 직접 요청 작성하여 임시 접수된 캠페인 목록입니다. 승인 시 바로 블로거 캠페인 전체 찾기에 배포 게시됩니다.
                </p>
              </div>
              <span className="bg-slate-100 text-slate-800 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider font-mono">
                PENDING: {pendingCampaigns.length}
              </span>
            </div>

            {pendingCampaigns.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-gray-150 rounded-2xl">
                <FileCheck className="h-9 w-9 text-gray-300 mb-2" />
                <h4 className="font-bold text-xs text-gray-800">대기 중인 신규 광고 요청이 현재 없습니다.</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">광고주 역할 탭에서 자유롭게 새로운 가게 가맹 정보를 추가하여 이곳 승인 루프를 실험해 볼 수 있습니다.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {pendingCampaigns.map((camp, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between py-4 first:pt-0 last:pb-0 gap-4">
                    <div className="flex items-start space-x-3.5">
                      <div className="h-10 w-10 shrink-0 bg-rose-50 text-rose-500 flex items-center justify-center font-bold text-xs rounded-lg">
                        {camp.category}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-gray-800">{camp.title}</h4>
                        <p className="text-xs text-gray-400 mt-1">식품: {camp.companyName} | 제공 혜택: <strong className="text-rose-500 font-semibold">{camp.benefit}</strong></p>
                      </div>
                    </div>

                    <button
                      onClick={() => onApproveCampaign(idx)}
                      className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-105 font-bold text-xs text-white px-4 py-2.5 shadow-sm transition active:scale-95 text-center"
                      id={`approve-camp-btn-${idx}`}
                    >
                      즉시 무료 승인 & 공고 발행
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------------- */}
      {/* 2. Influencers Selection Tab */}
      {/* --------------------------------------------------------------------------------- */}
      {activeTab === "influencers" && (
        <div className="bg-white border border-gray-150 rounded-3xl p-6 shadow-sm" id="admin-influencers-tab">
          <div className="pb-3 border-b border-gray-100 mb-6 font-sans">
            <h3 className="text-base font-extrabold text-slate-950 flex items-center space-x-1.5">
              <Users className="h-4.5 w-4.5 text-indigo-500" />
              <span>실시간 블로거 매칭 심사 엔진</span>
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              맛집 체험을 지원한 블로거들의 정보, 예상 일 방문자 피드백, 신청 포부를 검토하고 한 클릭으로 선정/반려를 결정합니다.
            </p>
          </div>

          {applications.filter((a) => a.status === "신청완료" || a.status === "선정대기").length === 0 ? (
            <div className="flex flex-col items-center justify-center p-16 text-center border-2 border-dashed border-gray-150 rounded-2xl">
              <Users className="h-10 w-10 text-gray-300 mb-3" />
              <h4 className="font-bold text-gray-800 text-sm">현재 심사 대기 중인 체험단 신청서가 존재하지 않습니다.</h4>
              <p className="text-xs text-gray-400 mt-1">블로거가 캠페인 찾기 탭에서 새로운 혜택 신청서를 접수하면 이곳에 즉시 출력됩니다!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {applications.filter((a) => a.status === "신청완료" || a.status === "선정대기").map((app) => (
                <div 
                  key={app.id} 
                  className="bg-gray-50 rounded-2xl p-5 border border-gray-200/50 flex flex-col justify-between"
                  id={`review-app-row-${app.id}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-gray-100 gap-4 mb-4">
                    <div>
                      <span className="rounded bg-rose-100 text-[10px] font-extrabold text-rose-700 px-2 py-0.5 mr-2">
                        {app.campaignCategory}
                      </span>
                      <strong className="text-xs text-gray-500 font-medium">캠페인: {app.campaignTitle}</strong>
                      <h4 className="font-sans text-base font-extrabold text-gray-800 mt-1 inline-block mr-2">
                        지망 블로거: {app.bloggerName}
                      </h4>
                      <span className="text-xs font-bold text-rose-500 bg-rose-50 px-2 py-0.5 border border-rose-100 rounded">
                        일 방문수: {app.visitors}명
                      </span>
                    </div>

                    {/* Selection Controls */}
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => {
                          onSelectBlogger(app.id, "선정완료");
                          alert("블로거가 합격되어 선정 완료 공고 및 알림톡이 모킹 발송되었습니다.");
                        }}
                        className="rounded-xl bg-emerald-500 hover:bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition"
                        id={`approve-blogger-${app.id}`}
                      >
                        선정 완료 (합격)
                      </button>
                      <button
                        onClick={() => {
                          onSelectBlogger(app.id, "반려");
                          alert("해당 체험 신청건이 아쉽게 반려 처리되었습니다.");
                        }}
                        className="rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-900 px-3.5 py-2 text-xs font-bold transition"
                        id={`reject-blogger-${app.id}`}
                      >
                        반려 처리
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-medium text-gray-600">
                    <div>
                      <span className="text-gray-400 block text-[10px] font-bold">네이버 블로그 링크</span>
                      <a 
                        href={app.blogUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-indigo-600 underline font-mono inline-flex items-center space-x-1"
                      >
                        <span>웹포스팅 바로가기</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px] font-bold">기본 연락정보</span>
                      <span className="font-mono">{app.bloggerPhone} / {app.bloggerEmail}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px] font-bold">체험 지망포부</span>
                      <span className="text-gray-700 italic">"{app.reason || "비어있음"}"</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* --------------------------------------------------------------------------------- */}
      {/* 3. Review Approval Queue Tab */}
      {/* --------------------------------------------------------------------------------- */}
      {activeTab === "contracts" && (
        <div className="bg-white border border-gray-150 rounded-3xl p-6 shadow-sm" id="admin-contracts-tab">
          <div className="pb-3 border-b border-gray-100 mb-6">
            <h3 className="font-sans text-base font-extrabold text-slate-950 flex items-center space-x-1.5">
              <FileCheck className="h-4.5 w-4.5 text-indigo-500" />
              <span>작성 리뷰 콘텐츠 정밀 검수진행 관제판</span>
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              선정된 인플루언서들이 가점 방문 후 정성스레 작성하여 제출한 모형 블로그 URL 게시글들입니다. 검수 완료 시 정산 및 최종 완료 처리됩니다.
            </p>
          </div>

          {applications.filter((a) => a.status === "리뷰제출" || a.status === "검수중").length === 0 ? (
            <div className="flex flex-col items-center justify-center p-16 text-center border-2 border-dashed border-gray-150 rounded-2xl">
              <FileCheck className="h-10 w-10 text-gray-300 mb-3" />
              <h4 className="font-bold text-gray-800 text-sm font-sans">최근에 검수 도장을 요구받은 글이 없습니다.</h4>
              <p className="text-xs text-gray-400 mt-1">블로거가 검수대기 탭에서 외부 링크를 제출하면 실시간으로 유입됩니다.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {applications.filter((a) => a.status === "리뷰제출" || a.status === "검수중").map((app) => (
                <div key={app.id} className="flex flex-col sm:flex-row sm:items-center justify-between py-5 first:pt-0 last:pb-0 gap-4">
                  <div>
                    <span className="bg-emerald-50 text-emerald-800 text-[9px] font-extrabold px-2 py-0.5 border border-emerald-200 rounded">
                      포스팅 검리 요구
                    </span>
                    <h4 className="text-sm font-extrabold text-gray-800 mt-1.5">[캠페인] {app.campaignTitle}</h4>
                    <div className="flex flex-wrap items-center gap-3.5 text-xs text-gray-500 mt-1 font-mono">
                      <span>블로거명: <strong>{app.bloggerName}</strong></span>
                      {app.visitDate && <span>방문 일자: {app.visitDate}</span>}
                      {app.reviewUrl && (
                        <a 
                          href={app.reviewUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-indigo-600 underline font-semibold inline-flex items-center space-x-0.5"
                        >
                          <span>작성된 네이버 블로그 콘텐츠 관람</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onApproveReview(app.id);
                      alert("리뷰 검수가 무사 통과되어 최종 [완료] 정산 상태에 편입되었습니다!");
                    }}
                    className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-105 font-bold text-xs text-white px-4 py-2.5 shadow-sm active:scale-95 transition text-center shrink-0"
                    id={`approve-review-btn-${app.id}`}
                  >
                    포스팅 검수 무사통과 완료
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* --------------------------------------------------------------------------------- */}
      {/* 4. Campaigns Management Panel */}
      {/* --------------------------------------------------------------------------------- */}
      {activeTab === "campaigns" && (
        <div className="bg-white border border-gray-150 rounded-3xl p-6 shadow-sm" id="admin-campaigns-panel">
          <div className="pb-3 border-b border-gray-100 mb-6">
            <h3 className="font-sans text-base font-extrabold text-slate-950 flex items-center space-x-1.5">
              <Layers className="h-4.5 w-4.5 text-indigo-500" />
              <span>공고중인 라이브 캠페인 파괴 및 편집권한</span>
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              현재 시스템 상에서 구동 및 배포되고 있는 모든 공고들을 삭제 제어하고 인프라에서 수거합니다.
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {campaigns.map((camp) => (
              <div key={camp.id} className="flex flex-col sm:flex-row sm:items-center justify-between py-4 first:pt-0 last:pb-0 gap-4">
                <div className="flex items-center space-x-3.5">
                  <span className="text-xs font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100 shrink-0 uppercase">
                    {camp.category}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm text-gray-800 leading-tight">{camp.title}</h4>
                    <p className="text-[11px] text-gray-400 mt-1">가점명: {camp.companyName} | 혜택: {camp.benefit}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (confirm("안전 관리 경고: 정말 이 활성 공고를 리블리 플랫폼에서 영구 파기하시겠습니까?")) {
                      onDeleteCampaign(camp.id);
                    }
                  }}
                  className="rounded-xl bg-rose-50 border border-rose-200 text-rose-600 font-bold text-xs p-2.5 hover:bg-rose-100 hover:text-rose-700 leading-normal inline-flex items-center gap-1.5 shrink-0"
                  id={`delete-camp-btn-${camp.id}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>공고 영구 회수</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
