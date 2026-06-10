/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { UserRole, UserSession } from "../types";
import { Sparkles, Layers, User, Settings, LogOut, CheckCircle, Ticket } from "lucide-react";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  session: UserSession;
  onSwitchRole: (role: UserRole) => void;
  onLogout: () => void;
  onOpenLoginModal: () => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  session,
  onSwitchRole,
  onLogout,
  onOpenLoginModal,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-brand-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo and App Title */}
        <div 
          className="flex cursor-pointer items-center space-x-2 animate-fade-in"
          onClick={() => setCurrentTab("main")}
          id="header-logo-container"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-coral to-brand-orange text-white shadow-lg shadow-red-100">
            <Sparkles className="h-5.5 w-5.5 animate-pulse" />
          </div>
          <h1 className="text-2xl font-black text-brand-coral tracking-tighter" id="brand-logo-title">
            리<span className="text-brand-orange">블리</span>
          </h1>
          <span className="hidden text-[10px] font-black text-brand-coral bg-[#FFF0F0] px-2.5 py-0.5 rounded-full border border-brand-border sm:inline-block">
            체험단 🎨
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-1.5">
          <button
            onClick={() => setCurrentTab("main")}
            className={`px-3 py-2 text-sm font-bold rounded-xl transition-all ${
              currentTab === "main" ? "text-brand-coral bg-[#FFF0F0]" : "text-gray-500 hover:text-brand-coral hover:bg-brand-bg"
            }`}
            id="nav-tab-main"
          >
            홈
          </button>
          <button
            onClick={() => setCurrentTab("campaigns")}
            className={`px-3 py-2 text-sm font-bold rounded-xl transition-all ${
              currentTab === "campaigns" ? "text-brand-coral bg-[#FFF0F0]" : "text-gray-500 hover:text-brand-coral hover:bg-brand-bg"
            }`}
            id="nav-tab-campaigns"
          >
            캠페인 찾기
          </button>
          <button
            onClick={() => setCurrentTab("ai-hub")}
            className={`px-3 py-2 text-sm font-bold rounded-xl transition-all flex items-center space-x-1 ${
              currentTab === "ai-hub" ? "text-brand-indigo bg-[#F0F2FF]" : "text-gray-500 hover:text-brand-indigo hover:bg-brand-bg"
            }`}
            id="nav-tab-ai-hub"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-indigo animate-spin-slow" />
            <span>AI 진단 & CPA 센터</span>
          </button>
          <button
            onClick={() => setCurrentTab("portfolio")}
            className={`px-3 py-2 text-sm font-bold rounded-xl transition-all ${
              currentTab === "portfolio" ? "text-brand-coral bg-[#FFF0F0]" : "text-gray-500 hover:text-brand-coral hover:bg-brand-bg"
            }`}
            id="nav-tab-portfolio"
          >
            체험 후기
          </button>
          <button
            onClick={() => setCurrentTab("advertiser-register")}
            className={`px-3 py-2 text-sm font-bold rounded-xl transition-all ${
              currentTab === "advertiser-register" ? "text-brand-coral bg-[#FFF0F0]" : "text-gray-500 hover:text-brand-coral hover:bg-brand-bg"
            }`}
            id="nav-tab-advertiser"
          >
            업체 광고 등록
          </button>
        </nav>

        {/* Simulator role actions & Session info */}
        <div className="flex items-center space-x-3">
          {/* Quick Role Select Simulation Badge */}
          <div className="hidden sm:flex items-center space-x-1 rounded-2xl bg-white p-1 border-2 border-brand-border">
            <span className="text-[10px] font-black text-gray-400 uppercase px-2">시뮬레이터</span>
            <button
              onClick={() => {
                onSwitchRole(UserRole.BLOGGER);
                setCurrentTab("main");
              }}
              className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
                session.role === UserRole.BLOGGER
                  ? "bg-[#FFF0F0] text-brand-coral shadow-sm font-black"
                  : "text-gray-400 hover:text-brand-dark"
              }`}
              id="switch-role-blogger"
            >
              블로거
            </button>
            <button
              onClick={() => {
                onSwitchRole(UserRole.ADVERTISER);
                setCurrentTab("advertiser-register");
              }}
              className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
                session.role === UserRole.ADVERTISER
                  ? "bg-[#FFF0F0] text-brand-coral shadow-sm font-black"
                  : "text-gray-400 hover:text-brand-dark"
              }`}
              id="switch-role-advertiser"
            >
              광고주
            </button>
            <button
              onClick={() => {
                onSwitchRole(UserRole.ADMIN);
                setCurrentTab("admin");
              }}
              className={`rounded-xl px-2.5 py-1 text-[11px] font-bold transition-all ${
                session.role === UserRole.ADMIN
                  ? "bg-[#F0F2FF] text-brand-indigo shadow-sm font-black"
                  : "text-gray-400 hover:text-brand-dark"
              }`}
              id="switch-role-admin"
            >
              관리자
            </button>
          </div>

          {/* Interactive Navigation Menu for Current Role */}
          {session.isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  if (session.role === UserRole.ADMIN) {
                    setCurrentTab("admin");
                  } else {
                    setCurrentTab("mypage");
                  }
                }}
                className="flex items-center space-x-1.5 rounded-full border border-brand-border bg-white px-3 py-1.5 text-xs font-bold text-gray-700 shadow-sm hover:border-brand-coral hover:bg-[#FFF9E6]"
                id="header-profile-btn"
              >
                <User className="h-3.5 w-3.5 text-brand-coral" />
                <span className="hidden lg:inline">{session.username}</span>
                <span className="text-[10px] bg-[#FFF0F0] text-brand-coral px-1.5 py-0.2 rounded-md ml-1 inline-block font-black">
                  {session.role === UserRole.BLOGGER ? "블로거" : session.role === UserRole.ADVERTISER ? "광고주" : "관리자"}
                </span>
              </button>
              
              <button
                onClick={onLogout}
                className="rounded-xl p-2 text-gray-400 hover:bg-[#FFF0F0] hover:text-brand-coral"
                title="로그아웃"
                id="header-logout-btn"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="rounded-xl bg-[#FF6B6B] text-white text-xs font-bold px-5 py-2 shadow-lg shadow-red-100 transition-transform active:scale-95 hover:brightness-105"
              id="header-login-btn"
            >
              로그인 / 가입
            </button>
          )}
        </div>
      </div>

      {/* Mobile Tab bar helper */}
      <div className="flex border-t border-brand-border md:hidden bg-[#FFF9F6] px-2 py-1 justify-around">
        <button
          onClick={() => setCurrentTab("main")}
          className={`flex-1 py-1 px-2 text-center text-xs font-bold rounded transition-colors ${
            currentTab === "main" ? "text-brand-coral bg-white shadow-sm" : "text-gray-500"
          }`}
          id="mobile-tab-main"
        >
          홈
        </button>
        <button
          onClick={() => setCurrentTab("campaigns")}
          className={`flex-1 py-1 px-2 text-center text-xs font-bold rounded transition-colors ${
            currentTab === "campaigns" ? "text-brand-coral bg-white shadow-sm" : "text-gray-500"
          }`}
          id="mobile-tab-campaigns"
        >
          캠페인목록
        </button>
        <button
          onClick={() => setCurrentTab("ai-hub")}
          className={`flex-1 py-1 px-2 text-center text-xs font-bold rounded transition-colors ${
            currentTab === "ai-hub" ? "text-brand-indigo bg-white shadow-sm" : "text-gray-500"
          }`}
          id="mobile-tab-aihub"
        >
          AI 진단/CPA
        </button>
        <button
          onClick={() => setCurrentTab("portfolio")}
          className={`flex-1 py-1 px-2 text-center text-xs font-bold rounded transition-colors ${
            currentTab === "portfolio" ? "text-brand-coral bg-white shadow-sm" : "text-gray-500"
          }`}
          id="mobile-tab-portfolio"
        >
          후기
        </button>
        {session.isLoggedIn && (
          <button
            onClick={() => setCurrentTab(session.role === UserRole.ADMIN ? "admin" : "mypage")}
            className={`flex-1 py-1 px-2 text-center text-xs font-bold rounded transition-colors ${
              currentTab === "mypage" || currentTab === "admin" ? "text-brand-coral bg-white shadow-sm" : "text-gray-500"
            }`}
            id="mobile-tab-mypage"
          >
            마이/어드민
          </button>
        )}
      </div>
    </header>
  );
}
