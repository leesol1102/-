/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CampaignApplication, ApplicationState } from "../types";
import { User, ShieldAlert, BadgeCheck, FileCheck, Check, Send, AlertCircle, Link } from "lucide-react";

interface MyPageProps {
  applications: CampaignApplication[];
  onSubmitReview: (applicationId: string, reviewUrl: string, visitDate: string) => void;
}

// Ordered states list for rendering step visualizer
const PIPELINE_STATES: ApplicationState[] = [
  "신청완료", "선정대기", "선정완료", "체험진행", "리뷰제출", "검수중", "완료"
];

export default function MyPage({ applications, onSubmitReview }: MyPageProps) {
  const [submittingAppId, setSubmittingAppId] = useState<string | null>(null);
  const [reviewUrl, setReviewUrl] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [errorText, setErrorText] = useState("");

  const handleOpenSubmitForm = (appId: string) => {
    setSubmittingAppId(appId);
    setReviewUrl("");
    setVisitDate("");
    setErrorText("");
  };

  const handleReviewSubmission = (e: React.FormEvent, appId: string) => {
    e.preventDefault();
    if (!reviewUrl || !visitDate) {
      setErrorText("방문 날짜 및 작성된 네이버 블로그 포스팅 리뷰 고유 링크를 정확히 작성해 주세요.");
      return;
    }
    onSubmitReview(appId, reviewUrl, visitDate);
    setSubmittingAppId(null);
  };

  // Stats calculation
  const completedCount = applications.filter((app) => app.status === "완료").length;
  const underReviewCount = applications.filter((app) => app.status === "선정대기").length;
  const activeCount = applications.filter((app) => ["선정완료", "체험진행"].includes(app.status)).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6" id="mypage-main-panel">
      {/* Visual profile dashboard card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center space-x-4 md:col-span-1 border-b md:border-b-0 md:border-r border-slate-800 pb-5 md:pb-0 md:pr-6 align-middle">
          <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold font-sans">
            R
          </div>
          <div>
            <h3 className="font-bold text-base sm:text-lg">파워블로거 리블러</h3>
            <span className="text-[11px] text-rose-400 bg-rose-500/10 px-2 py-0.5 border border-rose-500/20 rounded-full font-semibold">
              우수 파트너 등급
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 md:col-span-2 text-center" id="blogger-statistics">
          <div>
            <span className="block text-2xl font-extrabold text-rose-400 font-mono">{applications.length}건</span>
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">전체 신청수</span>
          </div>
          <div>
            <span className="block text-2xl font-extrabold text-indigo-400 font-mono">{activeCount}건</span>
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">진행중 체험단</span>
          </div>
          <div>
            <span className="block text-2xl font-extrabold text-emerald-400 font-mono">{completedCount}건</span>
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">완수 리뷰수</span>
          </div>
        </div>
      </div>

      {/* Safety alert - Penalty Board */}
      <div className="flex items-center justify-between border border-emerald-100 bg-emerald-50/50 rounded-2xl p-4 mb-8 text-xs sm:text-sm font-medium text-emerald-800">
        <div className="flex items-center space-x-2.5">
          <BadgeCheck className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>
            회원님의 현재 노쇼 패널티 점수는 <strong className="text-emerald-700">0점</strong>입니다. 삼진아웃 제재로부터 안전한 정직 등급입니다!
          </span>
        </div>
        <span className="hidden sm:inline-block bg-white text-emerald-700 px-3 py-1 font-bold rounded-lg text-xs shadow-sm shadow-emerald-100 uppercase">
          PERFECT PASS
        </span>
      </div>

      {/* User Session Applications tracker */}
      <div className="space-y-6">
        <div>
          <h3 className="font-sans text-lg font-extrabold text-gray-900 tracking-tight flex items-center space-x-2">
            <FileCheck className="h-5 w-5 text-rose-500" />
            <span>내 실시간 체험단 신청 내역</span>
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            신청부터 선정, 선발 완료 및 리뷰 업로더 검수 승인 단계를 투명하게 추적할 수 있습니다.
          </p>
        </div>

        {applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-150 rounded-3xl p-16 text-center">
            <AlertCircle className="h-10 w-10 text-gray-300 mb-3" />
            <h4 className="font-bold text-gray-800 text-sm">신청한 캠페인 내역이 아직 없습니다.</h4>
            <p className="text-xs text-gray-400 mt-1 max-w-xs">
              실시간 캠페인 찾기 메뉴에서 맘에 드는 청주 로컬 식당, 카페 혜택을 골라 무료 신청을 넣어보세요!
            </p>
          </div>
        ) : (
          <div className="space-y-6" id="applied-campaigns-timeline-list">
            {applications.map((app) => (
              <div
                key={app.id}
                className="bg-white border border-gray-150 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between"
                id={`app-track-card-${app.id}`}
              >
                {/* Upper info row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-4">
                  <div className="flex items-start space-x-3.5">
                    <img
                      src={app.campaignThumbnail}
                      alt={app.campaignTitle}
                      className="h-12 w-12 rounded-xl object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="rounded-md bg-rose-50 text-[10px] font-extrabold text-rose-600 px-2 py-0.5 border border-rose-100 mb-1 inline-block">
                        {app.campaignCategory}
                      </span>
                      <h4 className="font-bold text-sm text-gray-800 leading-tight">
                        {app.campaignTitle}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1 font-semibold text-indigo-600">혜택: {app.campaignBenefit}</p>
                    </div>
                  </div>

                  {/* Submission triggers */}
                  <div>
                    {["선정완료", "체험진행"].includes(app.status) && (
                      <button
                        onClick={() => handleOpenSubmitForm(app.id)}
                        className="w-full sm:w-auto rounded-lg bg-rose-500 hover:bg-rose-600 font-bold text-xs text-white px-4 py-2.5 shadow-sm shadow-rose-100 shrink-0 inline-flex items-center space-x-1.5"
                        id={`open-submit-review-${app.id}`}
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>리뷰 링크 등록하기</span>
                      </button>
                    )}
                    {app.status === "반려" && (
                      <span className="inline-block rounded-xl bg-orange-100 text-orange-850 px-3 py-1 font-bold text-xs">
                        미선정 반려
                      </span>
                    )}
                    {["리뷰제출", "검수중", "완료"].includes(app.status) && (
                      <div className="flex flex-col items-end gap-1">
                        <span className="inline-flex items-center space-x-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 font-bold text-xs">
                          <Check className="h-3.5 w-3.5" />
                          <span>{app.status === "완료" ? "포스팅 검수 완료됨" : "검수 심사 진행중"}</span>
                        </span>
                        {app.reviewUrl && (
                          <a
                            href={app.reviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-gray-500 hover:text-gray-800 underline inline-flex items-center space-x-0.5 mt-1"
                          >
                            <Link className="h-3 w-3" />
                            <span>제출된 링크 열기</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Stepper Pipeline visual representation */}
                <div className="pt-4 overflow-x-auto scrollbar-none" id={`application-stepper-${app.id}`}>
                  <div className="flex items-center justify-between min-w-[550px] px-2">
                    {PIPELINE_STATES.map((stateName, index) => {
                      // Status index in pipeline
                      const currentStatusIdx = PIPELINE_STATES.indexOf(app.status as ApplicationState);
                      const isCompletedStep = index <= currentStatusIdx && app.status !== "반려";
                      const isActiveStep = stateName === app.status;

                      return (
                        <div key={stateName} className="flex-1 flex flex-col items-center relative">
                          {/* Connection line helper */}
                          {index < PIPELINE_STATES.length - 1 && (
                            <div className={`absolute top-2.5 left-1/2 w-full h-[2px] z-0 ${
                              index < currentStatusIdx && app.status !== "반려" ? "bg-rose-500" : "bg-gray-100"
                            }`} />
                          )}

                          {/* Node Bullet */}
                          <div className={`h-6.5 w-6.5 rounded-full flex items-center justify-center z-1 border font-mono text-[10px] font-bold ${
                            isActiveStep 
                              ? "bg-slate-900 border-slate-900 text-white shadow-md scale-110"
                              : isCompletedStep
                              ? "bg-rose-500 border-rose-500 text-white"
                              : "bg-white border-gray-200 text-gray-400"
                          }`}>
                            {isCompletedStep && !isActiveStep ? "✓" : index + 1}
                          </div>

                          {/* State Name Label */}
                          <span className={`block text-[10px] font-extrabold mt-1.5 ${
                            isActiveStep ? "text-slate-900" : isCompletedStep ? "text-rose-600" : "text-gray-400"
                          }`}>
                            {stateName}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Expandable form to submit review links dynamically */}
                {submittingAppId === app.id && (
                  <form
                    onSubmit={(e) => handleReviewSubmission(e, app.id)}
                    className="mt-5 bg-gray-50 rounded-xl p-4 border border-gray-200/60 text-xs sm:text-sm text-gray-700 space-y-4"
                    id={`review-form-${app.id}`}
                  >
                    <div className="font-bold text-gray-800 text-xs">✍ 체험 완료 네이버 블로그 리뷰 제출 폼</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 mb-1">방문 날짜</label>
                        <input
                          type="date"
                          required
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-700 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 mb-1">네이버 블로그 리뷰 포스팅 URL</label>
                        <input
                          type="url"
                          required
                          value={reviewUrl}
                          placeholder="https://blog.naver.com/userId/..."
                          onChange={(e) => setReviewUrl(e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-750 focus:outline-none font-mono"
                        />
                      </div>
                    </div>

                    {errorText && (
                      <div className="text-[10px] font-bold text-rose-500 bg-rose-50 p-2 rounded border border-rose-100">
                        ⚠ {errorText}
                      </div>
                    )}

                    <div className="flex space-x-2 pt-2 border-t border-gray-100">
                      <button
                        type="submit"
                        className="rounded-lg bg-slate-900 hover:bg-slate-800 font-bold text-xs text-white px-3 py-1.5 shadow-sm"
                        id="submit-review-action"
                      >
                        체험 포스팅 접수 완료
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittingAppId(null)}
                        className="rounded-lg border border-gray-200 bg-white hover:bg-gray-100 font-bold text-xs text-gray-500 px-3 py-1.5"
                      >
                        취소
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
