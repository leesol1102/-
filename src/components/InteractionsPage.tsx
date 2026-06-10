/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { tarotCardPool, cpaCampaignsList } from "../data";
import { TarotCard, PersonalDiagnosis, StylingRequest } from "../types";
import { Sparkles, Compass, HelpCircle, Copy, BarChart2, Zap, ArrowRight, User, Check, RefreshCw } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface InteractionsPageProps {
  onSuggestCampaignCategory: (category: "뷰티" | "맛집" | "카페" | "제품" | "문화/전시" | "숙박") => void;
}

export default function InteractionsPage({ onSuggestCampaignCategory }: InteractionsPageProps) {
  const [activeSubTab, setActiveSubTab] = useState<"tarot" | "color" | "styling" | "cpa">("tarot");

  // -------------------------------------------------------------
  // 1. AI Tarot States & Logics
  // -------------------------------------------------------------
  const [tarotQuestion, setTarotQuestion] = useState("");
  const [selectedTarotCards, setSelectedTarotCards] = useState<TarotCard[]>([]);
  const [tarotReadingResult, setTarotReadingResult] = useState("");
  const [tarotLoading, setTarotLoading] = useState(false);

  const handleSelectTarotCard = (card: TarotCard) => {
    if (selectedTarotCards.find((c) => c.id === card.id)) {
      // Deselect
      setSelectedTarotCards(selectedTarotCards.filter((c) => c.id !== card.id));
    } else {
      if (selectedTarotCards.length >= 3) {
        alert("타로 카드는 과거, 현재, 미래를 파악할 수 있는 최대 3장만 뽑으실 수 있습니다.");
        return;
      }
      setSelectedTarotCards([...selectedTarotCards, card]);
    }
  };

  const handleRequestTarot = async () => {
    if (!tarotQuestion.trim()) {
      alert("연애, 사업, 금전 등 마음에 품은 질문 사항을 고민 작성란에 적어주세요.");
      return;
    }
    if (selectedTarotCards.length < 3) {
      alert("타로 카드 3장을 다 뽑으셔야 신비로운 세 꼭지 리딩을 받으실 수 있습니다.");
      return;
    }

    setTarotLoading(true);
    setTarotReadingResult("");
    try {
      // Map randomly major positions
      const mappedCards = selectedTarotCards.map((card, idx) => ({
        name: card.name,
        koreanName: card.koreanName,
        position: idx === 0 ? "과거(Past)" : idx === 1 ? "현재(Present)" : "미래(Future)",
        isUpright: Math.random() > 0.3 // upright vs reversed
      }));

      const res = await fetch("/api/ai/tarot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: tarotQuestion, selectedCards: mappedCards })
      });
      const data = await res.json();
      setTarotReadingResult(data.result || "오류가 발생했습니다.");
    } catch (e: any) {
      setTarotReadingResult(`타로 리딩 도중 에러가 발생했습니다: ${e.message}`);
    } finally {
      setTarotLoading(false);
    }
  };

  const handleResetTarot = () => {
    setSelectedTarotCards([]);
    setTarotReadingResult("");
    setTarotQuestion("");
  };

  // -------------------------------------------------------------
  // 2. AI Personal Color States & Logics
  // -------------------------------------------------------------
  const [personalDiagnosis, setPersonalDiagnosis] = useState<PersonalDiagnosis>({
    skinColor: "cool-pink",
    skinSun: "burned-red",
    eyeColor: "brown-soft",
    hairColor: "black-dark",
    veinColor: "blue-cool",
    jewelry: "silver",
    lipstick: "cherry-rose"
  });
  const [personalResult, setPersonalResult] = useState("");
  const [personalLoading, setPersonalLoading] = useState(false);

  const handleRequestPersonal = async () => {
    setPersonalLoading(true);
    setPersonalResult("");
    try {
      const res = await fetch("/api/ai/personal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questions: personalDiagnosis })
      });
      const data = await res.json();
      setPersonalResult(data.result || "오류가 발생했습니다.");
    } catch (e: any) {
      setPersonalResult(`진단 리포팅 전송 에러: ${e.message}`);
    } finally {
      setPersonalLoading(false);
    }
  };

  // -------------------------------------------------------------
  // 3. AI Styling Diagnosis States & Logics
  // -------------------------------------------------------------
  const [styleGender, setStyleGender] = useState<"male" | "female">("female");
  const [styleBodyShape, setStyleBodyShape] = useState("Hourglass / 모래시계형");
  const [styleConcerns, setStyleConcerns] = useState("");
  const [styleDesired, setStyleDesired] = useState("캐주얼 미니멀");
  const [stylingResult, setStylingResult] = useState("");
  const [stylingLoading, setStylingLoading] = useState(false);

  const handleRequestStyling = async () => {
    setStylingLoading(true);
    setStylingResult("");
    try {
      const res = await fetch("/api/ai/styling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gender: styleGender,
          bodyShape: styleBodyShape,
          concerns: styleConcerns,
          desiredStyle: styleDesired
        })
      });
      const data = await res.json();
      setStylingResult(data.result || "오류가 발생했습니다.");
    } catch (e: any) {
      setStylingResult(`스타일 처방전 발도중 오류: ${e.message}`);
    } finally {
      setStylingLoading(false);
    }
  };

  // -------------------------------------------------------------
  // 4. CPA Affiliate Simulation States & Logics
  // -------------------------------------------------------------
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [cpaStats, setCpaStats] = useState<{ [key: string]: { clicks: number; convs: number; money: number } }>({
    "cpa-1": { clicks: 12, convs: 2, money: 7000 },
    "cpa-2": { clicks: 8, convs: 1, money: 5000 }
  });

  const handleCopyLink = (campaignId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(campaignId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSimulateCpaTraffic = (campaignId: string, payoutAmount: number) => {
    const isConv = Math.random() > 0.65; // 35% conversion probability inside simulator
    setCpaStats((prev) => {
      const current = prev[campaignId] || { clicks: 0, convs: 0, money: 0 };
      const nextClicks = current.clicks + 1;
      const nextConvs = current.convs + (isConv ? 1 : 0);
      const nextMoney = current.money + (isConv ? payoutAmount : 0);
      return {
        ...prev,
        [campaignId]: { clicks: nextClicks, convs: nextConvs, money: nextMoney }
      };
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="ai-hub-main-container">
      {/* Visual Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl flex items-center space-x-2">
          <Sparkles className="h-6 w-6 text-indigo-600 animate-pulse" />
          <span>AI 진단실 & CPA 제휴 센터</span>
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          블로거의 신나는 AI 놀이터! 타로 운세, 컬러 스펙트럼 분석 및 체형 교정 코디 보고서와 고지 불문 CPA 현금 마케팅이 결합됩니다.
        </p>
      </div>

      {/* Internal Subtabs Navigation */}
      <div className="flex border-b border-gray-200 mb-8" id="ai-hub-internal-subtabs">
        <button
          onClick={() => setActiveSubTab("tarot")}
          className={`border-b-2 py-3 px-4 font-extrabold text-sm transition-all flex items-center space-x-1.5 ${
            activeSubTab === "tarot" ? "border-indigo-600 text-indigo-700" : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
          id="ai-control-tarot"
        >
          <span>🔮 신비의 AI 타로 운세</span>
        </button>
        <button
          onClick={() => setActiveSubTab("color")}
          className={`border-b-2 py-3 px-4 font-extrabold text-sm transition-all flex items-center space-x-1.5 ${
            activeSubTab === "color" ? "border-indigo-600 text-indigo-700" : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
          id="ai-control-color"
        >
          <span>🎨 AI 퍼스널 컬러 진단</span>
        </button>
        <button
          onClick={() => setActiveSubTab("styling")}
          className={`border-b-2 py-3 px-4 font-extrabold text-sm transition-all flex items-center space-x-1.5 ${
            activeSubTab === "styling" ? "border-indigo-600 text-indigo-700" : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
          id="ai-control-styling"
        >
          <span>🕴 AI 체형 맞춤 코디 처방</span>
        </button>
        <button
          onClick={() => setActiveSubTab("cpa")}
          className={`border-b-2 py-3 px-4 font-extrabold text-sm transition-all flex items-center space-x-1.5 ${
            activeSubTab === "cpa" ? "border-indigo-600 text-indigo-700" : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
          id="ai-control-cpa"
        >
          <span>💰 CPA 부수입 수익 센터</span>
        </button>
      </div>

      {/* --------------------------------------------------------------------------------- */}
      {/* TAB 1: AI Tarot Mystic Board */}
      {/* --------------------------------------------------------------------------------- */}
      {activeSubTab === "tarot" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="view-section-tarot">
          {/* Controls Side */}
          <div className="lg:col-span- così lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-white/5 shadow-xl">
            <h3 className="font-sans text-base font-extrabold text-indigo-300 flex items-center space-x-2 mb-4">
              <span>🔮 신비의 마법 타로 제어 대시보드</span>
            </h3>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-2">
                  마음에 품은 어떤 형태의 질문도 좋습니다:
                </label>
                <input
                  type="text"
                  required
                  value={tarotQuestion}
                  onChange={(e) => setTarotQuestion(e.target.value)}
                  placeholder="예: 이번 주가 새로 시작한 성안길 네이버 맛집 노출이 잘 될까요?"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs sm:text-sm focus:border-indigo-400 focus:outline-none placeholder-gray-500 font-medium"
                />
              </div>

              {/* Status information */}
              <div className="text-[11px] text-indigo-200 bg-indigo-900/40 p-3 rounded-xl border border-indigo-550/20 leading-relaxed font-medium">
                우측의 메이저 아르카나 타로 카드 중, 신중하게 <strong className="text-white font-extrabold">3장(과거, 현재, 미래)</strong>을 골라 터치해 주세요. 
              </div>

              {/* Reset trigger */}
              <div className="flex space-x-3 pt-3 border-t border-white/10">
                <button
                  onClick={handleRequestTarot}
                  disabled={tarotLoading}
                  className="flex-1 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-500 hover:brightness-105 font-bold text-xs sm:text-sm py-3.5 text-center transition-all disabled:opacity-50 flex items-center justify-center space-x-2 shrink-0 active:scale-95"
                  id="tarot-query-btn"
                >
                  {tarotLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>운명의 영험 분석을 돌리는 중...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
                      <span>정성껏 AI 릴리스 리딩 청구</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleResetTarot}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs"
                  title="타로 초기화"
                >
                  <RefreshCw className="h-4 w-4 text-gray-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Cards interactive board */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {tarotReadingResult ? (
              <div className="bg-gradient-to-b from-gray-50 to-indigo-50/20 border border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm">
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 border border-indigo-200 rounded-md">
                  릴리스의 무사 판독전 보고서
                </span>
                <div className="markdown-body text-xs sm:text-sm mt-4 text-gray-700 leading-relaxed max-h-[450px] overflow-y-auto pr-2">
                  <ReactMarkdown>{tarotReadingResult}</ReactMarkdown>
                </div>
                <button
                  onClick={handleResetTarot}
                  className="w-full bg-slate-900 text-white rounded-xl py-3 text-xs font-bold mt-6 shadow hover:bg-slate-800 transition"
                >
                  신비의 타로 운세 다시 뽑기
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-gray-500">
                    선정 카드: <strong className="text-indigo-600 font-extrabold">{selectedTarotCards.length} / 3장</strong>
                  </span>
                  <span className="text-[10px] font-semibold text-gray-400">메이저 아르카나 셀렉션 팩</span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3.5" id="tarot-card-deck">
                  {tarotCardPool.map((card) => {
                    const isSelected = !!selectedTarotCards.find((c) => c.id === card.id);
                    const selectedIndex = selectedTarotCards.findIndex((c) => c.id === card.id);

                    return (
                      <div
                        key={card.id}
                        onClick={() => handleSelectTarotCard(card)}
                        className={`aspect-[2/3] rounded-xl border p-3 flex flex-col justify-between cursor-pointer select-none relative transition-all ${
                          isSelected
                            ? "border-pink-500 bg-gradient-to-b from-pink-50/30 to-rose-50/20 shadow-md scale-105"
                            : "border-gray-200 bg-white hover:border-indigo-400 hover:shadow-sm"
                        }`}
                        id={`tarot-selectable-${card.id}`}
                      >
                        {/* Selected Index Bubble marker */}
                        {isSelected && (
                          <span className="absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full bg-pink-500 border-2 border-white text-[10px] text-white flex items-center justify-center font-bold">
                            {selectedIndex === 0 ? "과거" : selectedIndex === 1 ? "현재" : "미래"}
                          </span>
                        )}

                        <div className="text-2xl self-center pt-2">{card.image}</div>
                        <div>
                          <strong className="block text-[11px] text-slate-800 leading-tight text-center">{card.koreanName}</strong>
                          <span className="block text-[8px] text-gray-400 text-center font-mono leading-none">{card.name}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------------- */}
      {/* TAB 2: AI Personal Color Quiz & prescription */}
      {/* --------------------------------------------------------------------------------- */}
      {activeSubTab === "color" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="view-section-personal-color">
          {/* Questions Side */}
          <div className="lg:col-span-5 bg-white border border-gray-150 rounded-3xl p-6 shadow-sm">
            <h3 className="font-sans text-base font-extrabold text-slate-900 border-b border-gray-100 pb-3 mb-5 flex items-center space-x-1.5">
              <span>🎨 퍼스널 컬러 자가 검진표</span>
            </h3>

            <div className="space-y-4">
              {/* Question 1: Skin */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1.5">1. 실제 관찰되는 귀하의 피부 톤 색상</label>
                <select
                  value={personalDiagnosis.skinColor}
                  onChange={(e) => setPersonalDiagnosis({ ...personalDiagnosis, skinColor: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:ring-rose-400 focus:outline-none font-medium text-gray-700"
                >
                  <option value="cool-pink">푸른 홍조가 도는 맑은 쿨톤 핑크빛</option>
                  <option value="warm-peach">오렌지 골드 베이스의 건강한 웜톤 복숭아빛</option>
                  <option value="yellow-neutral">살짝 노란색 혹은 상아색이 비치는 뉴트럴 베이지</option>
                  <option value="dark-olive">구릿빛 또는 올리브 정경의 깊은 윤기 피부</option>
                </select>
              </div>

              {/* Question 2: Sun */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1.5">2. 강한 햇볕 아래 오랫동안 노출되었을 때</label>
                <select
                  value={personalDiagnosis.skinSun}
                  onChange={(e) => setPersonalDiagnosis({ ...personalDiagnosis, skinSun: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:ring-rose-400 focus:outline-none font-medium text-gray-700"
                >
                  <option value="burned-red">빨갛게 익어 화끈거리고 따갑기만 하고 이내 복구된다</option>
                  <option value="tanned-bronze">빨개지지 않고 차분하고 고르게 갈색 구릿빛으로 태닝된다</option>
                  <option value="mixed-gray">약간 익은 뒤 서서히 잿빛 얼룩 톤으로 변색된다</option>
                </select>
              </div>

              {/* Question 3: Vein */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1.5">3. 손목 안쪽 혈관 비침</label>
                <select
                  value={personalDiagnosis.veinColor}
                  onChange={(e) => setPersonalDiagnosis({ ...personalDiagnosis, veinColor: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:ring-rose-400 focus:outline-none font-medium text-gray-700"
                >
                  <option value="blue-cool">푸른색(파랑/보라) 비침 비중이 극도로 높다</option>
                  <option value="green-warm">초록빛(청록/에메랄드)을 선연하게 비춘다</option>
                  <option value="mixed-net">양쪽 요소를 혼재하며 분간하기 까다롭다</option>
                </select>
              </div>

              {/* Question 4: Jewelry */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1.5">4. 주얼리 골드와 실버 중 안색이 사는 쪽</label>
                <select
                  value={personalDiagnosis.jewelry}
                  onChange={(e) => setPersonalDiagnosis({ ...personalDiagnosis, jewelry: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:ring-rose-400 focus:outline-none font-medium text-gray-700"
                >
                  <option value="silver">청량한 백금(실버)이 안색을 한 톤 정화해 준다</option>
                  <option value="gold">포근한 순금(골드) 또는 로즈골드가 우아하게 감싸준다</option>
                  <option value="both-fine">양쪽 모두 튀거나 이질적인 전조 없이 잘 녹아든다</option>
                </select>
              </div>

              <button
                onClick={handleRequestPersonal}
                disabled={personalLoading}
                className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-3.5 font-sans flex items-center justify-center space-x-2 shrink-0 active:scale-95 disabled:opacity-50"
                id="personal-submit-btn"
              >
                {personalLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>AI 수현이 스칼렛 컬러 판독 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-rose-400" />
                    <span>자가 컬러 스펙트럼 처방전 요청</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Report prescription side */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {personalResult ? (
              <div className="bg-gradient-to-tr from-rose-50/30 via-white to-indigo-50/10 border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-md">
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded border border-rose-100 uppercase">
                  AI Personal Color Prescription Report
                </span>
                
                <div className="markdown-body text-xs sm:text-sm mt-5 text-gray-700 leading-relaxed max-h-[400px] overflow-y-auto pr-2">
                  <ReactMarkdown>{personalResult}</ReactMarkdown>
                </div>

                {/* Campaign Suggestion Linkage */}
                <div className="border-t border-gray-150 mt-6 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-xs text-gray-800 mb-0.5">매칭도 상위 추천체험단</h4>
                    <p className="text-[10px] text-gray-400">귀하의 톤에 부합하는 가경동 프라이빗 고급 에스테틱 스킨케어에 당장 참여하세요!</p>
                  </div>
                  <button
                    onClick={() => onSuggestCampaignCategory("뷰티")}
                    className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 bg-gradient shadow-md font-bold text-xs flex items-center gap-1 shrink-0"
                    id="color-matching-campaigns-btn"
                  >
                    <span>매칭 뷰티 체험단 보기</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-150 rounded-3xl p-16 text-center h-full">
                <Compass className="h-12 w-12 text-gray-300 mb-3 animate-spin duration-1000" />
                <h4 className="font-bold text-gray-800 text-sm">컬러 진단 리포트가 아직 생성되지 않았습니다.</h4>
                <p className="text-xs text-gray-400 mt-1 max-w-xs">
                  좌측의 자가 진단 문답 질문서에 답을 체크하신 후 처방 조회를 요청하시면 Gemini AI 마스터의 리포트가 실시간 출력됩니다.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------------- */}
      {/* TAB 3: Body Type Styling Specialist */}
      {/* --------------------------------------------------------------------------------- */}
      {activeSubTab === "styling" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="view-section-body-styling">
          {/* Form Side */}
          <div className="lg:col-span-5 bg-white border border-gray-150 rounded-3xl p-6 shadow-sm">
            <h3 className="font-sans text-base font-extrabold text-slate-900 border-b border-gray-100 pb-3 mb-5 flex items-center space-x-1.5">
              <span>🕴 체형 스타일링 지침서 의뢰</span>
            </h3>

            <div className="space-y-4">
              {/* Gender selector */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1.5">성별 구분</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => {
                      setStyleGender("female");
                      setStyleBodyShape("Hourglass / 모래시계형");
                    }}
                    className={`flex-1 rounded-xl py-2 text-xs font-bold border transition ${
                      styleGender === "female"
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-gray-500 border-gray-200"
                    }`}
                  >
                    여성 (Female)
                  </button>
                  <button
                    onClick={() => {
                      setStyleGender("male");
                      setStyleBodyShape("Rectangle / 직사각형형");
                    }}
                    className={`flex-1 rounded-xl py-2 text-xs font-bold border transition ${
                      styleGender === "male"
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-gray-500 border-gray-200"
                    }`}
                  >
                    남성 (Male)
                  </button>
                </div>
              </div>

              {/* Body shape types */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1.5 font-sans">체형 유형 선택</label>
                <select
                  value={styleBodyShape}
                  onChange={(e) => setStyleBodyShape(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:ring-rose-400 focus:outline-none font-medium text-gray-700"
                >
                  {styleGender === "female" ? (
                    <>
                      <option value="Hourglass / 모래시계형">모래시계형 (가슴, 엉덩이 볼륨이 있고 허리가 잘록)</option>
                      <option value="Rectangle / 직사각형형">직사각형형 (바스트 슬림하며 허리와 바디 굴곡 평평)</option>
                      <option value="Inverted Triangle / 역삼각형형">역삼각형형 (상체/어깨 비율이 넓고 골반이 협소)</option>
                      <option value="Pear / 삼각형-서양배형">삼각형/서양배형 (상체는 가녀리고 둔부/허벅지가 발달)</option>
                      <option value="Apple / 둥근 관절형">둥근 관절형/사과형 (복부와 가슴 중심에 무게 중심이 있음)</option>
                    </>
                  ) : (
                    <>
                      <option value="Rectangle / 직사각형형">직사각형형 (어깨에서 골반이 수평 라인으로 하방)</option>
                      <option value="Oval / 타원 구형">타원형/동글형 (몸 중심 상체 배 둘레가 둥근 형태)</option>
                      <option value="Inverted Triangle / 역삼각형형">역삼각형형 (선명한 어깨 프레임 대비 미골이 슬림)</option>
                      <option value="Triangle / 정삼각형형">정삼각형형 (상체 대비 장골이나 한 체형 비율이 편향)</option>
                    </>
                  )}
                </select>
              </div>

              {/* Concerns */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1">
                  유독 보완하고 싶은 단점이나 승패 요소 기재
                </label>
                <input
                  type="text"
                  value={styleConcerns}
                  onChange={(e) => setStyleConcerns(e.target.value)}
                  placeholder="예: 어깨가 너무 도드라지지 않게 하고 짧은 목 보완 원함"
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:outline-none placeholder-gray-300 font-medium text-gray-700"
                />
              </div>

              {/* Styles */}
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1.5">선호 무드 및 패션 지향점</label>
                <select
                  value={styleDesired}
                  onChange={(e) => setStyleDesired(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:ring-rose-400 focus:outline-none font-medium text-gray-700"
                >
                  <option value="미니멀 캐주얼">군더더기 없는 미니멀 캐주얼</option>
                  <option value="스트릿 힙 & 오버피팅">크리에이터 지향 비주얼 스트릿 힙</option>
                  <option value="댄디 비즈니스 & 정장포멀">세련되고 지적인 댄디 포멀</option>
                  <option value="러블리 로맨틱">아늑하고 감각적인 유기적 페미닌 러블리</option>
                </select>
              </div>

              <button
                onClick={handleRequestStyling}
                disabled={stylingLoading}
                className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-3.5 font-sans flex items-center justify-center space-x-2 shrink-0 active:scale-95 disabled:opacity-50"
                id="styling-submit-btn"
              >
                {stylingLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>AI 올리비아가 옷장 코디 리폼 처방 기획 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-purple-400" />
                    <span>체형 보딩 매거진 처방지 발급</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {stylingResult ? (
              <div className="bg-gradient-to-tr from-purple-50/10 via-white to-gray-50 border border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm">
                <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded inline-block uppercase">
                  Styling Consultant Prescriptive Guide
                </span>

                <div className="markdown-body text-xs sm:text-sm mt-5 text-gray-700 leading-relaxed max-h-[400px] overflow-y-auto pr-2">
                  <ReactMarkdown>{stylingResult}</ReactMarkdown>
                </div>

                {/* Campaign linkage */}
                <div className="border-t border-gray-150 mt-6 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-xs text-gray-800 mb-0.5">연계 체험단 추천 영역</h4>
                    <p className="text-[10px] text-gray-400">의류 및 피팅 제품 무료 배송 체험단을 통해 보정룩 포스팅에 기여하세요!</p>
                  </div>
                  <button
                    onClick={() => onSuggestCampaignCategory("제품")}
                    className="rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:brightness-105 text-white px-4 py-2 shadow-md font-bold text-xs flex items-center gap-1 shrink-0"
                  >
                    <span>물품 체험 캠페인 가기</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-150 rounded-3xl p-16 text-center h-full">
                <User className="h-12 w-12 text-gray-300 mb-3" />
                <h4 className="font-bold text-gray-800 text-sm">코디 비주얼 처방서가 준비 중입니다.</h4>
                <p className="text-xs text-gray-400 mt-1 max-w-xs">
                  성별 구분 및 체형 실루엣을 입력하고 처방 단추를 클릭해 주세요.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------------- */}
      {/* TAB 4: CPA Affiliate Operations */}
      {/* --------------------------------------------------------------------------------- */}
      {activeSubTab === "cpa" && (
        <div className="space-y-8" id="view-section-cpa-leads">
          {/* Introduction block */}
          <div className="bg-gradient-to-r from-slate-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-lg">
            <div className="relative z-10">
              <span className="text-xs font-bold text-rose-400 bg-rose-500/15 px-2.5 py-1 rounded-md mb-2 inline-block border border-rose-500/20">
                LIVELY CPA REVENUE ACCUMULATION
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-2">고의성 없는 건당 정산, 리블리 CPA 제휴 머니</h3>
              <p className="text-xs sm:text-sm text-gray-300 max-w-xl leading-relaxed font-normal">
                단순 매장 방문 체험을 넘어, 블로그 포스팅 하단에 귀하의 수익 제약 링크를 삽입하세요. 
                링크 유입 가입이 생길 때마다 수십만 원의 고수익 부수입이 자동 적립 정산됩니다. 아래 툴에서 유도 트래픽을 가상으로 시뮬레이션해 보세요!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Live Campaign Grid List */}
            <div className="lg:col-span-8 space-y-4" id="cpa-program-catalog">
              {cpaCampaignsList.map((cpa) => (
                <div key={cpa.id} className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm space-y-4" id={`cpa-item-${cpa.id}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 gap-4">
                    <div>
                      <span className="rounded bg-indigo-50 text-[10px] font-bold text-indigo-700 px-2 py-0.5 border border-indigo-150">
                        {cpa.category}
                      </span>
                      <h4 className="font-sans text-sm font-extrabold text-gray-800 mt-2 leading-tight">
                        {cpa.title}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1">의뢰 광고주: {cpa.advertiser}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-bold text-gray-400">전환 정산금액</span>
                      <p className="font-mono font-extrabold text-sm sm:text-base text-rose-500">{cpa.payout}</p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed font-medium">💡 가이드: {cpa.guide}</p>

                  <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200 text-xs font-mono select-all flex items-center justify-between gap-4 overflow-hidden text-ellipsis">
                    <span className="text-[10px] text-gray-600 truncate">{cpa.trackingLink}</span>
                    <button
                      onClick={() => handleCopyLink(cpa.id, cpa.trackingLink)}
                      className="bg-white border border-gray-300 hover:bg-gray-100 px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-700 flex items-center gap-1 shrink-0"
                    >
                      {copiedId === cpa.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-700">복사 완료</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>링크 복사</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Simulator buttons */}
                  <div className="flex flex-wrap items-center justify-between pt-2 border-t border-gray-50 text-xs">
                    <span className="text-gray-400 font-medium">{cpa.totalStats}</span>
                    
                    <button
                      onClick={() => handleSimulateCpaTraffic(cpa.id, cpa.id === "cpa-1" ? 3500 : 5000)}
                      className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-[11px] px-3.5 py-2 inline-flex items-center gap-1 animate-pulse"
                      id={`simulate-cpa-${cpa.id}`}
                    >
                      <Zap className="h-3.5 w-3.5 text-yellow-500" />
                      <span>포스팅 조회 클릭 발생 가상 시뮬레이션</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Simulated Live conversion dashboard */}
            <div className="lg:col-span-4 bg-gray-50 rounded-3xl p-6 border border-gray-200/50 h-fit space-y-5" id="cpa-statistics-side">
              <h3 className="font-sans text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5 border-b border-gray-200 pb-2.5">
                <BarChart2 className="h-4 w-4 text-indigo-500" />
                <span>시뮬레이터 내 CPA 예상 부수입 정산기</span>
              </h3>

              <div className="space-y-4">
                {Object.keys(cpaStats).map((key) => {
                  const stat = cpaStats[key];
                  const details = cpaCampaignsList.find((c) => c.id === key);
                  if (!details) return null;

                  return (
                    <div key={key} className="bg-white border border-gray-150 p-4 rounded-xl shadow-sm text-xs space-y-2">
                      <div className="font-bold text-gray-700 truncate text-[11px]">{details.title}</div>
                      <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono font-medium">
                        <div className="bg-gray-50 py-1 rounded">
                          <span className="block text-gray-400">클릭수</span>
                          <strong className="text-gray-800">{stat.clicks}회</strong>
                        </div>
                        <div className="bg-gray-50 py-1 rounded">
                          <span className="block text-gray-400">등록 전환</span>
                          <strong className="text-emerald-600">{stat.convs}건</strong>
                        </div>
                        <div className="bg-gray-50 py-1 rounded">
                          <span className="block text-gray-400">누적 수금</span>
                          <strong className="text-rose-500">{stat.money.toLocaleString()}원</strong>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="bg-indigo-900 rounded-2xl p-4 text-white text-center shadow-inner">
                  <span className="block text-[10px] text-indigo-200 font-bold uppercase tracking-wider">나의 총 적립 예상금</span>
                  <p className="text-xl sm:text-2xl font-mono font-extrabold text-yellow-300 mt-1">
                    {Object.values(cpaStats).reduce((acc, current) => acc + current.money, 0).toLocaleString()}원
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
