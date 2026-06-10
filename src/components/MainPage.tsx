/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Campaign, UserSession } from "../types";
import { ArrowRight, Sparkles, Compass, UserCheck, PlusCircle, Award } from "lucide-react";
import { motion } from "motion/react";

interface MainPageProps {
  onNavigate: (tab: string) => void;
  featuredCampaigns: Campaign[];
  session: UserSession;
  onOpenLoginModal: () => void;
}

// Category helpers to map categories to the exact "Vibrant Palette" styling
const getCategoryStyles = (category: string) => {
  switch (category) {
    case "맛집":
      return {
        badgeBg: "bg-[#FFF0F0] text-brand-coral border-brand-border",
        hoverBorder: "hover:border-brand-coral",
        accentText: "text-brand-coral"
      };
    case "카페":
    case "디저트2":
    case "디저트":
      return {
        badgeBg: "bg-[#FFF5E6] text-[#D35400] border-[#FFE7A3]",
        hoverBorder: "hover:border-brand-orange",
        accentText: "text-brand-orange"
      };
    case "뷰티":
      return {
        badgeBg: "bg-[#F0FFF4] text-brand-green border-[#D1F2D9]",
        hoverBorder: "hover:border-brand-green",
        accentText: "text-brand-green"
      };
    default: // 문화, 기타
      return {
        badgeBg: "bg-[#F0F7FF] text-brand-blue border-[#D1E8FF]",
        hoverBorder: "hover:border-brand-blue",
        accentText: "text-brand-blue"
      };
  }
};

export default function MainPage({ onNavigate, featuredCampaigns, session, onOpenLoginModal }: MainPageProps) {
  const handleMyPageBtn = () => {
    if (!session.isLoggedIn) {
      onOpenLoginModal();
    } else {
      onNavigate("mypage");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12" id="main-page-container">
      {/* Hero Section with Vibrant coral gradients */}
      <div className="relative overflow-hidden rounded-3xl bg-brand-dark text-white p-8 md:p-16 mb-12 shadow-xl shadow-brand-coral/5">
        <div className="absolute top-0 right-0 bg-gradient-to-l from-brand-coral/15 to-brand-orange/5 w-full h-full pointer-events-none" />
        <div className="relative max-w-2xl z-10">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-1.5 rounded-full bg-brand-coral/10 border border-brand-coral/20 px-3.5 py-1 mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-coral" />
            <span className="text-xs font-bold text-[#FFF0F0]">청주 로컬 & 전국 매칭 1위 체험 플랫폼</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4"
          >
            우리 동네 맛집, 카페, 뷰티를 <br/>
            <span className="bg-gradient-to-r from-brand-coral via-[#FF8552] to-brand-orange bg-clip-text text-transparent">
              진정성 있는 일상 리뷰
            </span>
            로 연결합니다
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8"
          >
            리블리(Reevely)는 지역 소상공인과 감성 트렌드 블로거를 정밀 매칭하는 공간입니다. 
            단순 유입을 넘어 진정성과 정성 가득한 경험을 발행해 보세요.
          </motion.p>

          {/* Call To Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button
               onClick={() => onNavigate("campaigns")}
               className="inline-flex items-center space-x-2 rounded-2xl bg-[#FF6B6B] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-100 transition-all hover:brightness-105 active:scale-95 cursor-pointer border border-[#FF6B6B]"
               id="hero-btn-campaigns"
            >
              <Compass className="h-4 w-4" />
              <span>체험단 신청하기</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
               onClick={() => onNavigate("advertiser-register")}
               className="inline-flex items-center space-x-2 rounded-2xl bg-white/10 border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/15 cursor-pointer"
               id="hero-btn-register"
            >
              <PlusCircle className="h-4 w-4 text-brand-orange" />
              <span>업체 등록 문의</span>
            </button>
            <button
               onClick={handleMyPageBtn}
               className="inline-flex items-center space-x-2 rounded-2xl bg-slate-800 border border-slate-700 px-6 py-3.5 text-sm font-bold text-gray-300 transition-all hover:bg-slate-750 cursor-pointer"
               id="hero-btn-mypage"
            >
              <UserCheck className="h-4 w-4 text-brand-blue" />
              <span>내 신청 현황 보기</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Visual Statistics Dashboard Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 bg-white rounded-3xl border-2 border-brand-border p-8 text-center shadow-sm" id="cumulative-stats-bar">
        <div>
          <span className="block text-3xl font-black text-brand-dark">128개</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">누적 활성 캠페인</span>
        </div>
        <div className="border-y sm:border-y-0 sm:border-x border-brand-border py-4 sm:py-0">
          <span className="block text-3xl font-black text-brand-coral">540건+</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">포스팅된 블로그 리뷰</span>
        </div>
        <div>
          <span className="block text-3xl font-black text-brand-indigo">2,342명</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">가입 인플루언서</span>
        </div>
      </div>

      {/* Special Engagement: AI Playground Box with custom vibrant palette */}
      <div className="bg-gradient-to-r from-brand-indigo via-indigo-950 to-brand-dark rounded-3xl p-8 text-white mb-16 shadow-xl relative overflow-hidden" id="ai-playground-intro">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-white/5 opacity-50 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-indigo-300 bg-[#F0F2FF]/20 px-2.5 py-1 rounded-md mb-3 inline-block border border-brand-indigo/30">
              LIVELY AI PLAYGROUND
            </span>
            <h3 className="text-2xl font-black mb-2 italic">블로거 유입 폭발! AI 진단 & 운세 체험 ✨</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              나에게 꼭 맞는 찰떡 퍼스널 컬러 진단, 고민을 타개해 줄 타로 운세 리딩과 체형별 맞춤 스타일링 추천까지!
              재미있는 AI 놀이터를 체험하고, 바로 관련 패션/뷰티 체험단에 매칭 신청해 보세요.
            </p>
          </div>
          <button
            onClick={() => onNavigate("ai-hub")}
            className="bg-[#FF6B6B] text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-red-500/20 flex items-center space-x-1.5 hover:brightness-105 shrink-0 transition-transform active:scale-95 cursor-pointer"
            id="main-go-ai-btn"
          >
            <Sparkles className="h-4 w-4 text-white animate-spin-slow" />
            <span>AI 진단실 입장하기</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Highlight Featured Campaign Slots */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-black text-brand-dark tracking-tight sm:text-2xl">
              실시간 인기 추천 캠페인 ✨
            </h2>
            <p className="text-xs text-gray-400">리블리 회원들이 적극 도전 중인 프리미엄 로컬 체험 단수입니다.</p>
          </div>
          <button
             onClick={() => onNavigate("campaigns")}
             className="text-xs font-bold text-brand-coral hover:text-brand-orange inline-flex items-center space-x-1 cursor-pointer"
             id="main-see-all-campaigns"
          >
            <span>전체 캠페인 ({featuredCampaigns.length}) 보기</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCampaigns.slice(0, 3).map((camp) => {
            const style = getCategoryStyles(camp.category);
            return (
              <div 
                key={camp.id}
                className={`group overflow-hidden rounded-3xl border-2 border-brand-border bg-white shadow-sm transition-all ${style.hoverBorder} hover:shadow-md cursor-pointer`}
                onClick={() => onNavigate(`detail-${camp.id}`)}
                id={`featured-card-${camp.id}`}
              >
                <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
                  <img 
                    src={camp.thumbnail} 
                    alt={camp.title} 
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className={`absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-black border ${style.badgeBg}`}>
                    {camp.category}
                  </span>
                  <span className={`absolute right-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white shadow-sm ${
                    camp.status === "모집중" ? "bg-brand-green" : camp.status === "마감임박" ? "bg-brand-coral" : "bg-gray-500"
                  }`}>
                    {camp.status}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                    <span className={`font-bold ${style.accentText}`}>{camp.region}</span>
                    <span className="font-medium font-mono">마감일: {camp.endDate}</span>
                  </div>
                  <h4 className="font-sans text-sm font-bold text-brand-dark line-clamp-1 group-hover:text-brand-coral mb-2">
                    {camp.title}
                  </h4>
                  <p className="text-xs text-brand-dark/70 mb-4 bg-brand-bg px-3 py-1.5 rounded-lg border border-brand-border/60 font-mono">제공: {camp.benefit}</p>
                  <div className="flex items-center justify-between border-t border-brand-border pt-3 text-xs">
                    <span className="text-gray-400 font-medium">모집 인원: <strong className="text-brand-dark font-extrabold">{camp.recruitsCount}명</strong></span>
                    <span className="text-brand-coral font-bold bg-[#FFF0F0] px-2 py-0.5 rounded-md">현재 {camp.appliedCount}명 신청 중</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Sustainable Revenue Model Breakdown for Businesses */}
      <div className="border-2 border-brand-border bg-white rounded-3xl p-8 shadow-sm">
        <div className="text-center max-w-xl mx-auto mb-10">
          <Award className="h-8 w-8 text-brand-coral mx-auto mb-2" />
          <h3 className="text-xl font-black text-brand-dark">광고주를 위한 리블리 투명 수익 모델</h3>
          <p className="text-xs text-gray-400 mt-1">대량 광고 대행 수수료 거품을 제거하고 합리적인 옵션을 바탕으로 업체의 단골 고객을 형성합니다.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-brand-bg/40 rounded-2xl p-5 border border-brand-border hover:border-brand-coral transition-colors">
            <span className="text-xs font-bold text-[#D35400]">OPTION 01</span>
            <h4 className="font-bold text-sm text-brand-dark mt-1 mb-2">건당 단발성 배포</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-semibold">캠페인 1건 등록 및 선정 제어당 저렴한 3만원 안팎 수수료로 독립 배포</p>
          </div>
          <div className="bg-gradient-to-b from-[#FFF0F0]/60 to-white rounded-2xl p-5 border-2 border-brand-border hover:border-brand-coral transition-colors">
            <span className="text-xs font-bold text-brand-coral">OPTION 02</span>
            <h4 className="font-bold text-sm text-brand-dark mt-1 mb-2">월 정기 구독형</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-sans font-semibold">월 10만원 정기 결제 시 매달 4건의 자유로운 캠페인 등재 무제한 선정</p>
          </div>
          <div className="bg-brand-bg/40 rounded-2xl p-5 border border-brand-border hover:border-brand-coral transition-colors">
            <span className="text-xs font-bold text-[#27AE60]">OPTION 03</span>
            <h4 className="font-bold text-sm text-brand-dark mt-1 mb-2">성과 달성 리워드형</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-semibold font-sans">리뷰 블로그가 작성 완료되어 네이버 검수를 온전히 통과한 건당 수수료 정산</p>
          </div>
          <div className="bg-brand-bg/40 rounded-2xl p-5 border border-brand-border hover:border-brand-coral transition-colors">
            <span className="text-xs font-bold text-brand-blue">OPTION 04</span>
            <h4 className="font-bold text-sm text-brand-dark mt-1 mb-2">프리미엄 최상단 노출</h4>
            <p className="text-xs text-gray-400 leading-relaxed font-semibold font-sans">리블리 메인 핵심 배너 영역에 7일간 노출하여 경쟁사 대비 4배 높은 신청 전환</p>
          </div>
        </div>
      </div>
    </div>
  );
}
