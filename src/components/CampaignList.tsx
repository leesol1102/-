/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Campaign, CampaignCategory, CampaignStatus } from "../types";
import { Search, MapPin, Grid, Layers, Clock, Check, Users } from "lucide-react";

interface CampaignListProps {
  campaigns: Campaign[];
  onSelectCampaign: (campaign: Campaign) => void;
  onNavigateToDetail: (campaignId: string) => void;
}

const CATEGORIES: (CampaignCategory | "전체")[] = [
  "전체", "맛집", "카페", "뷰티", "숙박", "제품", "문화/전시", "헬스/운동", "지역 체험"
];

const REGIONS = [
  "전체", "청주 전체", "청주 상당구", "청주 흥덕구", "청주 청원구", "전국 배송"
];

export default function CampaignList({ campaigns, onNavigateToDetail }: CampaignListProps) {
  const [selectedCategory, setSelectedCategory] = useState<CampaignCategory | "전체">("전체");
  const [selectedRegion, setSelectedRegion] = useState<string>("전체");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<CampaignStatus | "전체">("전체");

  // Filtering Logic
  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((camp) => {
      // Category Filter
      if (selectedCategory !== "전체" && camp.category !== selectedCategory) {
        return false;
      }

      // Region Filter
      if (selectedRegion !== "전체") {
        if (selectedRegion === "청주 전체") {
          if (!camp.region.includes("청주")) return false;
        } else if (selectedRegion === "전국 배송") {
          if (camp.region !== "전국 배송" && camp.region !== "전국 택배") return false;
        } else {
          if (!camp.region.includes(selectedRegion)) return false;
        }
      }

      // Search Query Filter (Title or Benefit or CompanyName)
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const combinedText = `${camp.title} ${camp.benefit} ${camp.companyName} ${camp.description}`.toLowerCase();
        if (!combinedText.includes(query)) {
          return false;
        }
      }

      // Status Filter
      if (selectedStatus !== "전체" && camp.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [campaigns, selectedCategory, selectedRegion, searchQuery, selectedStatus]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="campaign-list-container">
      {/* Title Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
          실시간 캠페인 모집 목록
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          현재 선정 심사가 진행 중이거나 추가 신청을 받고 있는 로컬 & 전역 혜택 리스트입니다.
        </p>
      </div>

      {/* Filter Layout Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar Filters */}
        <div className="lg:col-span-1 space-y-6 bg-gray-50/50 p-6 rounded-2xl border border-gray-150/50 h-fit" id="filter-sidebar">
          {/* Search Box */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              키워드 검색
            </label>
            <div className="relative rounded-xl shadow-sm">
              <input
                type="text"
                placeholder="가게명, 혜택, 단어 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-gray-800 placeholder-gray-400 focus:border-rose-500 focus:outline-none"
                id="search-input"
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Region Tabs */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              체험 가능 지역
            </label>
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    selectedRegion === reg
                      ? "bg-rose-500 border-rose-500 text-white shadow-sm"
                      : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                  id={`filter-region-${reg.replace(" ", "-")}`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Status Selection */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              모집 상태
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-800 focus:border-rose-500 focus:outline-none"
              id="status-select-filter"
            >
              <option value="전체">전체 상태</option>
              <option value="모집중">모집중</option>
              <option value="마감임박">마감임박</option>
              <option value="선정완료">선정완료</option>
              <option value="리뷰작성중">리뷰작성중</option>
            </select>
          </div>
        </div>

        {/* Right Campaign Catalog */}
        <div className="lg:col-span-3 space-y-6">
          {/* Category Top Banner */}
          <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-2 scrollbar-none" id="category-tabs-bar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-extrabold rounded-full transition-all shrink-0 ${
                  selectedCategory === cat
                    ? "bg-slate-900 text-white shadow-md shadow-slate-950/10"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                id={`filter-category-${cat.replace("/", "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Catalog Count helper */}
          <div className="flex items-center justify-between text-xs text-gray-400 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-100">
            <span>
              필터 결과: <strong>{filteredCampaigns.length}개</strong>의 배포 캠페인이 매칭되었습니다.
            </span>
            <div className="flex items-center space-x-1.5 font-sans">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-600 font-bold">인기순 정렬</span>
            </div>
          </div>

          {/* Grid Layout of Campaigns */}
          {filteredCampaigns.length === 0 ? (
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl p-16 text-center">
              <Layers className="h-10 w-10 text-gray-300 mb-3" />
              <h4 className="font-bold text-gray-800 text-sm">해당 조건에 매칭되는 체험단이 없습니다.</h4>
              <p className="text-xs text-gray-400 mt-1 max-w-xs">진인 다른 키워드를 입력하시거나, 카테고리 필터를 변경해 주세요.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="campaigns-grid-container">
              {filteredCampaigns.map((camp) => (
                <div
                  key={camp.id}
                  onClick={() => onNavigateToDetail(camp.id)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-150/60 bg-white shadow-sm transition-all hover:shadow-md cursor-pointer"
                  id={`camp-card-${camp.id}`}
                >
                  {/* Card Header Media */}
                  <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
                    <img
                      src={camp.thumbnail}
                      alt={camp.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute left-3 top-3 flex gap-1 items-center">
                      <span className="rounded-lg bg-slate-900/85 backdrop-blur-sm px-2 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                        {camp.category}
                      </span>
                    </div>
                    <span className={`absolute right-3 top-3 rounded-lg px-2 py-1 text-[10px] font-bold text-white shadow-sm ${
                      camp.status === "모집중" ? "bg-emerald-500" : camp.status === "마감임박" ? "bg-rose-500" : "bg-gray-500"
                    }`}>
                      {camp.status}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-1 p-5 justify-between">
                    <div>
                      {/* Location & Meta info */}
                      <div className="flex items-center space-x-1 text-[11px] font-semibold text-rose-500 mb-2">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>[{camp.region}] {camp.companyName}</span>
                      </div>

                      {/* Main Title */}
                      <h3 className="font-sans text-sm font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-rose-600 mb-2">
                        {camp.title}
                      </h3>

                      {/* Benefit */}
                      <div className="bg-rose-50/50 rounded-lg p-2.5 border border-rose-100/30 mb-4 text-xs font-medium text-slate-700">
                        🎁 {camp.benefit}
                      </div>
                    </div>

                    {/* Stats & Recruit Counters */}
                    <div className="border-t border-gray-50 pt-3">
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span className="flex items-center space-x-1">
                          <Users className="h-3 w-3 text-slate-400" />
                          <span>모집 {camp.recruitsCount}명</span>
                        </span>
                        <span className="text-gray-500">마감: <strong className="text-gray-700 font-mono">{camp.endDate}</strong></span>
                      </div>

                      {/* Progress representation */}
                      <div className="mt-2.5 flex items-center justify-between text-xs bg-gray-50 rounded-lg px-2 py-1 text-rose-600 font-bold border border-gray-100">
                        <span>현재 실시간 신청자</span>
                        <span>{camp.appliedCount}명</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
