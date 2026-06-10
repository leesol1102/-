/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { bloggerReviews } from "../data";
import { MessageSquareText, Star, Award, ExternalLink, Calendar } from "lucide-react";

export default function PortfolioReviewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6" id="portfolio-main-container">
      {/* Visual Top Banner */}
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
          생생한 실제 블로거 성공 후기
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          리블리 플랫폼을 거쳐 무사 배정받은 블로거들이 가맹점에 남긴 진심 어린 검수 완료 체험 리뷰 아카이브입니다.
        </p>
      </div>

      {/* Grid review posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="portfolio-reviews-grid">
        {bloggerReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white border border-gray-150 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-6 hover:shadow-md transition cursor-pointer"
            id={`portfolio-item-${rev.id}`}
          >
            {/* Review Thumbnail image */}
            <div className="md:w-1/3 aspect-video md:aspect-square rounded-2xl bg-gray-100 overflow-hidden shrink-0">
              <img
                src={rev.imageUrl}
                alt={rev.title}
                className="h-full w-full object-cover transition-transform hover:scale-105 duration-300"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Review Content breakdown */}
            <div className="flex-1 flex flex-col justify-between" id={`portfolio-details-${rev.id}`}>
              <div>
                <div className="flex flex-wrap items-center justify-between text-[11px] text-gray-400 mb-2.5">
                  <span className="font-extrabold text-rose-500 bg-rose-50 rounded border border-rose-100 px-2 py-0.5">
                    {rev.campaignTitle}
                  </span>
                  <div className="flex items-center space-x-1.5 font-sans text-rose-500 mt-1 sm:mt-0 font-bold">
                    <Award className="h-4 w-4" />
                    <span>활동 완료</span>
                  </div>
                </div>

                <h3 className="font-sans text-sm sm:text-base font-extrabold text-slate-800 line-clamp-2 leading-snug mb-2 hover:text-rose-600">
                  {rev.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed font-medium">
                  {rev.excerpt}
                </p>
              </div>

              {/* Lower segment info */}
              <div className="border-t border-gray-50 pt-4 mt-4 flex items-center justify-between text-xs font-sans">
                <div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold">참가 크리에이터</span>
                  <strong className="text-gray-700">{rev.bloggerName}</strong>
                </div>

                {/* Stars and real redirect URL link */}
                <div className="text-right">
                  <div className="flex gap-0.5 justify-end text-amber-400 mb-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <a
                    href={rev.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 underline inline-flex items-center space-x-0.5"
                  >
                    <span>블로그 원본글 구경</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
