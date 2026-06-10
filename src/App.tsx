/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserRole, UserSession, Campaign, CampaignApplication } from "./types";
import { initialCampaigns } from "./data";
import Header from "./components/Header";
import MainPage from "./components/MainPage";
import CampaignList from "./components/CampaignList";
import CampaignDetailPage from "./components/CampaignDetailPage";
import AdvertiserRegisterPage from "./components/AdvertiserRegisterPage";
import MyPage from "./components/MyPage";
import AdminPage from "./components/AdminPage";
import InteractionsPage from "./components/InteractionsPage";
import PortfolioReviewsPage from "./components/PortfolioReviewsPage";
import { LogIn, Key, Sparkles, X, Mail } from "lucide-react";

export default function App() {
  // Navigation Routing Tab State
  // "main" | "campaigns" | "ai-hub" | "portfolio" | "advertiser-register" | "mypage" | "admin" | "detail-{campId}"
  const [currentTab, setCurrentTab] = useState<string>("main");

  // User Authentication State
  const [session, setSession] = useState<UserSession>({
    isLoggedIn: true, // Default logged-in for frictionless demo simulation
    role: UserRole.BLOGGER,
    username: "체리블라썸",
    email: "cherry@naver.com",
    phone: "010-1234-5678",
    blogUrl: "https://blog.naver.com/cherry_bloom",
    visitors: 250,
    region: "청주 상당구",
    interests: ["카페", "맛집"]
  });

  // Database States
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  
  const [applications, setApplications] = useState<CampaignApplication[]>([
    {
      id: "app-1",
      campaignId: "camp-1",
      campaignTitle: "청주 성안길 골목 감성 카페 '멜로우 블러썸' 디저트&음료 2인 시식단",
      campaignBenefit: "음료 2잔 + 수제 스콘 1개 + 조각 케이크 1개 무료 제공",
      campaignCategory: "카페",
      campaignThumbnail: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop",
      bloggerName: "체리블라썸",
      bloggerPhone: "010-1234-5678",
      bloggerEmail: "cherry@naver.com",
      blogUrl: "https://blog.naver.com/cherry_bloom",
      region: "청주 상당구",
      interests: ["카페", "맛집"],
      visitors: 250,
      reason: "평소 성안길에 새로 오픈한 유럽식 베이커리 멜로우 블러썸 입풍이 자자해서 꼭 가보고 싶었습니다. 꼼꼼히 인스타그램 감성의 사진들을 잔뜩 촬영해서 정성스러운 인지도 포스팅을 발행할게요!",
      p_agreement: true,
      status: "선정대기"
    },
    {
      id: "app-2",
      campaignId: "camp-2",
      campaignTitle: "청주 복대동 지웰시티 화로구이 '육즙의미학' 명품 짚불 삼겹살 체험단",
      campaignBenefit: "짚불 숙성 삼겹살 3인분 + 김치찌개 + 냉면 식사권 (6만원 상당)",
      campaignCategory: "맛집",
      campaignThumbnail: "https://images.unsplash.com/photo-1432139548538-414e858db415?q=80&w=600&auto=format&fit=crop",
      bloggerName: "체리블라썸",
      bloggerPhone: "010-1234-5678",
      bloggerEmail: "cherry@naver.com",
      blogUrl: "https://blog.naver.com/cherry_bloom",
      region: "청주 상당구",
      interests: ["카페", "맛집"],
      visitors: 250,
      reason: "삼겹살에 인생 바친 숙련된 크리에이터입니다. 구워주는 화로 맛집의 특징과 가을 보양 감성을 잘 연출하겠습니다.",
      p_agreement: true,
      status: "체험진행" // Lets users easily experience links post & verification
    }
  ]);

  const [pendingCampaigns, setPendingCampaigns] = useState<Omit<Campaign, "id" | "appliedCount" | "status" | "startDate">[]>([
    {
      title: "청주 율량동 수제 프리미엄 수제 화덕 피자 '파올로' 무료 시식회",
      companyName: "파올로 피제리아",
      category: "맛집",
      region: "청주 청원구",
      benefit: "수제 마르게리따 피자 1판 + 라자냐 + 탄산음료 2회제공 식사권 (5만원 상당)",
      thumbnail: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
      recruitsCount: 6,
      endDate: "2026.06.30",
      reviewDeadline: "방문 후 5일 이내 작성",
      visitPeriod: "2026.07.01 ~ 2026.07.15",
      blogCondition: "네이버 블로그 일 방문수 150명 이상 및 성실 리뷰 작성자",
      reviewMission: [
        "화덕 속에서 직접 도우 구워 지는 모습 씬 스팟 촬영", 
        "청주 율량동 맛집, 율량동 화덕피자 하이라이팅 필수"
      ],
      description: "율량동 골동품 거리 한복판에 자리잡은 정통 나폴리피자 명가입니다. 수제 숙성 치즈의 풍미가 예술적인 경험을 리뷰해 주세요."
    }
  ]);

  // Modals States
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginName, setLoginName] = useState("");

  // -------------------------------------------------------------
  // Event Handlers for Global States
  // -------------------------------------------------------------

  const handleSwitchRole = (role: UserRole) => {
    let username = "체리블라썸";
    let email = "cherry@naver.com";
    if (role === UserRole.ADVERTISER) {
      username = "성안길 사장님";
      email = "owner@lively.co.kr";
    } else if (role === UserRole.ADMIN) {
      username = "총괄어드민";
      email = "admin@reevely.co.kr";
    }

    setSession({
      isLoggedIn: true,
      role,
      username,
      email,
      phone: "010-1234-5678",
      blogUrl: role === UserRole.BLOGGER ? "https://blog.naver.com/cherry_bloom" : undefined,
      visitors: role === UserRole.BLOGGER ? 250 : undefined
    });
  };

  const handleLogout = () => {
    setSession({
      isLoggedIn: false,
      role: UserRole.BLOGGER,
      username: "",
      email: ""
    });
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginName) return;

    setSession({
      isLoggedIn: true,
      role: UserRole.BLOGGER,
      username: loginName,
      email: loginEmail,
      phone: "010-5555-5555",
      blogUrl: `https://blog.naver.com/${loginEmail.split("@")[0]}`,
      visitors: Math.floor(Math.random() * 300) + 100
    });
    setLoginModalOpen(false);
    setCurrentTab("main");
  };

  // Blogger Applies Campaign
  const handleApplyCampaign = (appData: any) => {
    // Generate unique application ID
    const newAppId = `app-${Date.now()}`;
    const targetCampaign = campaigns.find((c) => c.id === appData.campaignId);

    if (!targetCampaign) return;

    const newApplication: CampaignApplication = {
      id: newAppId,
      campaignId: appData.campaignId,
      campaignTitle: targetCampaign.title,
      campaignBenefit: targetCampaign.benefit,
      campaignCategory: targetCampaign.category,
      campaignThumbnail: targetCampaign.thumbnail,
      bloggerName: appData.bloggerName,
      bloggerPhone: appData.bloggerPhone,
      bloggerEmail: appData.bloggerEmail,
      blogUrl: appData.blogUrl,
      instagramUrl: appData.instagramUrl,
      region: appData.region || "청주 상당구",
      interests: appData.interests || ["맛집"],
      visitors: appData.visitors || 100,
      reason: appData.reason,
      p_agreement: appData.p_agreement,
      status: "신청완료"
    };

    // Update States
    setApplications([newApplication, ...applications]);
    
    // Increment count on matching campaign
    setCampaigns(
      campaigns.map((camp) =>
        camp.id === appData.campaignId
          ? { ...camp, appliedCount: camp.appliedCount + 1 }
          : camp
      )
    );

    // Dynamic transition to mypage to see results
    setTimeout(() => {
      setCurrentTab("mypage");
    }, 1200);
  };

  // Advertiser Registers Campaign
  const handleRegisterCampaign = (newCamp: any) => {
    setPendingCampaigns([newCamp, ...pendingCampaigns]);
  };

  // Admin approves Advertiser's draft campaign and publishes to live list
  const handleApproveCampaign = (index: number) => {
    const draft = pendingCampaigns[index];
    if (!draft) return;

    const freshLiveCampaign: Campaign = {
      ...draft,
      id: `camp-live-${Date.now()}`,
      appliedCount: 0,
      status: "모집중",
      startDate: "2026.06.10"
    };

    setCampaigns([freshLiveCampaign, ...campaigns]);
    setPendingCampaigns(pendingCampaigns.filter((_, i) => i !== index));
    alert("캠페인이 성공적으로 승인되어 대외 체험단 모집 전단으로 배포되었습니다!");
  };

  // Admin approves blogger selection
  const handleSelectBlogger = (applicationId: string, selectionStatus: "선정완료" | "반려") => {
    setApplications(
      applications.map((app) =>
        app.id === applicationId
          ? { ...app, status: selectionStatus === "선정완료" ? "선정완료" : "반려" }
          : app
      )
    );
  };

  // Blogger Subscribes Review URL & Visited Details
  const handleSubmitReview = (applicationId: string, reviewUrl: string, visitDate: string) => {
    setApplications(
      applications.map((app) =>
        app.id === applicationId
          ? { ...app, status: "리뷰제출", reviewUrl, visitDate }
          : app
      )
    );
    alert("축하합니다! 리뷰 포스팅의 운영팀 검수 절차가 시작되었습니다. 빠르면 10분 내에 수동 승인됩니다.");
  };

  // Admin Inspects and approves submitted review url
  const handleApproveReview = (applicationId: string) => {
    setApplications(
      applications.map((app) =>
        app.id === applicationId
          ? { ...app, status: "완료" }
          : app
      )
    );
  };

  // Admin deletes campaign
  const handleDeleteCampaign = (campaignId: string) => {
    setCampaigns(campaigns.filter((c) => c.id !== campaignId));
  };

  // Dynamic Suggestion Linkage from AI Hub
  const handleSuggestCampaignCategory = (categoryFilter: string) => {
    // Jump to campaign tab with preset or focus on campaign
    setCurrentTab("campaigns");
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col font-sans text-brand-dark" id="lively-root-stage">
      {/* Dynamic Header Layout */}
      <Header
        currentTab={currentTab}
        setCurrentTab={(tab) => setCurrentTab(tab)}
        session={session}
        onSwitchRole={handleSwitchRole}
        onLogout={handleLogout}
        onOpenLoginModal={() => setLoginModalOpen(true)}
      />

      {/* Main routing area */}
      <main className="flex-1">
        {currentTab === "main" && (
          <MainPage
            onNavigate={(tab) => setCurrentTab(tab)}
            featuredCampaigns={campaigns}
            session={session}
            onOpenLoginModal={() => setLoginModalOpen(true)}
          />
        )}

        {currentTab === "campaigns" && (
          <CampaignList
            campaigns={campaigns}
            onSelectCampaign={(camp) => setCurrentTab(`detail-${camp.id}`)}
            onNavigateToDetail={(id) => setCurrentTab(`detail-${id}`)}
          />
        )}

        {currentTab === "ai-hub" && (
          <InteractionsPage
            onSuggestCampaignCategory={handleSuggestCampaignCategory}
          />
        )}

        {currentTab === "portfolio" && <PortfolioReviewsPage />}

        {currentTab === "advertiser-register" && (
          <AdvertiserRegisterPage
            onRegisterCampaign={handleRegisterCampaign}
            onNavigateToCampaigns={() => setCurrentTab("campaigns")}
          />
        )}

        {currentTab === "mypage" && (
          <MyPage
            applications={applications}
            onSubmitReview={handleSubmitReview}
          />
        )}

        {currentTab === "admin" && (
          <AdminPage
            campaigns={campaigns}
            applications={applications}
            pendingCampaigns={pendingCampaigns}
            onApproveCampaign={handleApproveCampaign}
            onSelectBlogger={handleSelectBlogger}
            onApproveReview={handleApproveReview}
            onDeleteCampaign={handleDeleteCampaign}
          />
        )}

        {/* Dynamic Detail route matches */}
        {currentTab.startsWith("detail-") && (() => {
          const id = currentTab.replace("detail-", "");
          const currentCampaign = campaigns.find((c) => c.id === id);
          if (!currentCampaign) {
            return (
              <div className="text-center py-16">
                <p>존재하지 않는 캠페인이거나 수거된 공고입니다.</p>
                <button onClick={() => setCurrentTab("campaigns")} className="text-rose-500 font-bold mt-2">
                  돌아가기
                </button>
              </div>
            );
          }
          const alreadyAppliedOnCurrent = !!applications.find(
            (app) => app.campaignId === currentCampaign.id && app.bloggerName === session.username
          );

          return (
            <CampaignDetailPage
              campaign={currentCampaign}
              session={session}
              onApply={handleApplyCampaign}
              onBack={() => setCurrentTab("campaigns")}
              onOpenLoginModal={() => setLoginModalOpen(true)}
              alreadyApplied={alreadyAppliedOnCurrent}
            />
          );
        })()}
      </main>

      {/* Aesthetic Footer */}
      <footer className="border-t-2 border-brand-border bg-white py-12 text-center text-xs text-gray-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Sub statistics bar matching design HTML */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-brand-border pb-6 mb-6 text-[11px] font-bold uppercase tracking-wider text-gray-500 gap-4">
            <div className="flex flex-wrap justify-center gap-6 italic">
              <span>Accumulated Campaigns: 1,284</span>
              <span>Verified Reviews: 5,492</span>
              <span>Active Bloggers: 12,042</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-brand-coral">CPA PROGRAM ACTIVE</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-coral opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-coral"></span>
              </span>
            </div>
          </div>

          <p className="font-extrabold text-sm text-brand-dark tracking-tight mb-2">Reevely - 리블리 체험단</p>
          <p className="max-w-md mx-auto text-[11px] leading-relaxed mb-6 font-medium text-gray-500">
            리블리는 충북 청주 로컬 스마트 상권 활성화를 수호하고, 트렌디 블로거 및 뷰티 인플루언서와 소상공인을 매칭하는 정식 에이전시 매니저 서비스입니다.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-[10px] uppercase font-bold text-gray-400 mb-6">
            <span>사업자등록번호: 312-85-120x9</span>
            <span className="hover:text-brand-coral cursor-pointer">중개 플랫폼 이용약관</span>
            <span className="hover:text-brand-coral cursor-pointer">개인정보보호방침</span>
            <span className="hover:text-brand-coral cursor-pointer">운영 정책 관리</span>
          </div>
          <p className="text-[10px] font-mono leading-none text-gray-400">© 2026 Reevely Inc. All rights reserved.</p>
        </div>
      </footer>

      {/* Sign up / Login Simulated Modal */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm" id="auth-modal-overlay">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl relative" id="auth-modal">
            <button
              onClick={() => setLoginModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto h-11 w-11 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-3 border border-rose-100">
                <LogIn className="h-5 w-5" />
              </div>
              <h3 className="font-sans text-lg font-extrabold text-slate-900">리블러 회원가입 / 로그인</h3>
              <p className="text-xs text-gray-400 mt-1">이메일과 필명 입력만으로 3초 만에 퀵 가입하고 체험단을 시작하세요.</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">인증용 이메일 주소</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="example@naver.com"
                    className="w-full rounded-xl border border-gray-200 pl-9 pr-3 py-2 text-xs focus:ring-rose-450 focus:outline-none placeholder-gray-300 font-medium text-gray-700"
                  />
                  <Mail className="h-4 w-4 text-gray-350 absolute left-3 top-2.5" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">활동용 닉네임 (필명)</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="예: 초코블라썸"
                    className="w-full rounded-xl border border-gray-200 pl-9 pr-3 py-2 text-xs focus:ring-rose-450 focus:outline-none placeholder-gray-300 font-medium text-gray-700"
                  />
                  <Key className="h-4 w-4 text-gray-350 absolute left-3 top-2.5" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 py-3 text-xs font-bold text-white shadow-md shadow-rose-200 hover:brightness-105 active:scale-95 transition"
              >
                회원 연동 완료 및 로그인 실행
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

