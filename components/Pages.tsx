import React from 'react';
import PageLayout from './PageLayout';
import { 
  CheckCircleIcon, 
  DocumentTextIcon,
  ClipboardDocumentCheckIcon,
  ShieldCheckIcon,
  BuildingOffice2Icon,
  CameraIcon,
  EyeIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import droneImage from '../assets/Drone.png';

// --- Page 1: Cover Page ---
export const CoverPage = () => (
  <div className="bg-gradient-to-br from-sky-900 via-sky-800 to-sky-900 shadow-2xl print:shadow-none aspect-a4 relative flex flex-col overflow-hidden text-white page-break w-full mx-auto mb-8 print:mb-0 print:m-0">
    
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-20 left-10 w-40 h-40 border-2 border-white rounded-full"></div>
      <div className="absolute top-40 right-20 w-32 h-32 border border-white rounded-full"></div>
      <div className="absolute bottom-40 left-20 w-24 h-24 border border-white rounded-full"></div>
      <div className="absolute bottom-20 right-40 w-48 h-48 border-2 border-white rounded-full"></div>
    </div>

    {/* Drone Icon Pattern */}
    <div className="absolute top-32 right-16 opacity-20">
      <svg className="w-48 h-48 text-white" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="8" />
        <circle cx="20" cy="20" r="6" />
        <circle cx="80" cy="20" r="6" />
        <circle cx="20" cy="80" r="6" />
        <circle cx="80" cy="80" r="6" />
        <line x1="50" y1="50" x2="20" y2="20" stroke="currentColor" strokeWidth="2" />
        <line x1="50" y1="50" x2="80" y2="20" stroke="currentColor" strokeWidth="2" />
        <line x1="50" y1="50" x2="20" y2="80" stroke="currentColor" strokeWidth="2" />
        <line x1="50" y1="50" x2="80" y2="80" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>

    {/* Content */}
    <div className="relative z-10 flex flex-col h-full p-12 justify-between">
      
      {/* Top Badge */}
      <div className="flex justify-center">
        <div className="bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20">
          <span className="text-sm tracking-wider font-medium">항공안전법 제48조에 따른 사업등록</span>
        </div>
      </div>

      {/* Main Title Section */}
      <div className="flex-grow flex flex-col justify-center items-center text-center py-12">
        
        {/* Icon */}
        <div className="mb-8">
          <div className="w-36 h-36 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border-2 border-white/30 p-4">
            <img src={droneImage} alt="드론" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl font-bold mb-4 tracking-tight">
          초경량비행장치사용사업
        </h1>
        <h2 className="text-5xl font-black mb-8 tracking-wide">
          등록 안내
        </h2>
        
        {/* Divider */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-16 h-px bg-white/40"></div>
          <div className="w-3 h-3 border-2 border-white/60 rotate-45 mx-4"></div>
          <div className="w-16 h-px bg-white/40"></div>
        </div>

        {/* Subtitle */}
        <p className="text-xl text-sky-200 max-w-md leading-relaxed">
          시설물 안전진단을 위한<br />
          드론 활용 사업자등록 필요성 및 절차
        </p>
      </div>

      {/* Bottom Section */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-4 text-sky-300 text-sm">
          <span>촬영</span>
          <span className="w-1 h-1 bg-sky-300 rounded-full"></span>
          <span>관측</span>
          <span className="w-1 h-1 bg-sky-300 rounded-full"></span>
          <span>측량</span>
        </div>
      </div>

    </div>

    {/* Decorative border */}
    <div className="absolute top-6 left-6 right-6 bottom-6 border border-white/20 pointer-events-none rounded-lg"></div>
  </div>
);

// --- Page 2: Purpose of Registration ---
export const PagePurpose = () => (
  <PageLayout pageNumber={1}>
    <div className="space-y-5 h-full flex flex-col justify-between">
      
      {/* Section Title */}
      <div className="border-b-2 border-sky-700 pb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-sky-700 flex items-center justify-center">
            <span className="text-white font-bold text-lg">1</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">초경량비행장치사용사업 등록의 목적</h2>
        </div>
      </div>

      {/* Background Context */}
      <section className="bg-gradient-to-r from-sky-50 to-blue-50 p-5 rounded-lg border border-sky-200">
        <h3 className="font-bold text-sky-900 mb-3 flex items-center">
          <BuildingOffice2Icon className="w-5 h-5 mr-2" />
          서울특별시 시설물 안전점검 동영상 기록관리
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed text-justify break-keep">
          서울특별시에서는 <span className="text-sky-700 font-semibold">2025년도부터</span> 시설물 안전진단 사업 관련하여, <span className="text-sky-700 font-semibold">도로시설물 안전점검 등 동영상 기록관리 표준매뉴얼</span>을 작성하여 배포하고 있으며, 
          교량·터널 기록관리 적용 후 타 시설물로 확대 추진 예정입니다.
        </p>
      </section>

      {/* Process Flow */}
      <section>
        <h3 className="font-bold text-gray-900 mb-2 flex items-center">
          <ClipboardDocumentCheckIcon className="w-5 h-5 mr-2 text-sky-700" />
          촬영 절차
        </h3>
        <p className="text-xs text-gray-600 mb-2 break-keep">
          전문기관의 촬영 계획 수립 후 관리 주체의 검토 및 승인을 거쳐 진행
        </p>
        <div className="flex items-stretch gap-0">
          {/* 절차 라벨 - 세로 쓰기 (글자 정방향) */}
          <div className="flex items-center justify-center bg-sky-600 text-white rounded-l-lg min-w-[2.25rem] py-2">
            <span className="text-sm font-bold tracking-wide" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>절차</span>
          </div>
          {/* 플로우 박스들 */}
          <div className="flex flex-1 items-stretch gap-1 bg-gray-50 rounded-r-lg p-2 overflow-x-auto">
            {[
              { title: "착수시\n사진·동영상\n촬영계획서 수립", titleSmall: "(과업내용서 명시)", party: "전문기관" },
              { title: "사진·동영상 촬영계획서 검토 (용역감독)", titleSmall: null, party: "관리주체" },
              { title: "촬영계획서 승인 (용역감독 승인)", titleSmall: null, party: "관리주체" },
              { title: "촬영 시행\n및 제출", titleSmall: null, party: "전문기관→관리" },
              { title: "전문가 검토\n및 조치", titleSmall: null, party: "관리주체" },
            ].map((item, idx) => (
              <React.Fragment key={idx}>
                <div className="flex flex-col flex-1 min-w-[4.5rem] shrink-0 rounded-lg border border-gray-300 bg-white overflow-hidden">
                  <div className="flex-1 flex items-center justify-center text-center p-1.5 min-h-[2.5rem] border-b border-gray-200">
                    {item.titleSmall != null ? (
                      <span className="text-xs text-gray-800 leading-snug break-keep whitespace-pre-line">
                        {item.title}
                        {"\n"}
                        <span className="text-[10px]">{item.titleSmall}</span>
                      </span>
                    ) : (
                      <span className="text-xs text-gray-800 leading-snug break-keep whitespace-pre-line">{item.title}</span>
                    )}
                  </div>
                  <div className="bg-sky-100 border-t border-sky-200 px-1.5 py-1 text-center">
                    <span className="text-xs font-medium text-sky-800 break-keep">{item.party}</span>
                  </div>
                </div>
                {idx < 4 && (
                  <div className="flex items-center justify-center shrink-0 self-center">
                    <svg className="w-4 h-4 text-sky-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        <ul className="mt-2 text-xs text-gray-600 space-y-0.5 break-keep list-disc list-inside">
          <li>촬영계획서 주요내용 : 촬영개요, 금회촬영장비, 촬영방안, 촬영경로, 조직도, 수행기간 등</li>
          <li>전문가 검토: 시설안전자문단 등 활용하여 사진 및 동영상 촬영 결과 검토</li>
        </ul>
      </section>

      {/* Why Drone is Needed */}
      <section className="bg-amber-50 p-5 rounded-lg border-l-4 border-amber-500">
        <h3 className="font-bold text-amber-900 mb-3 flex items-center">
          <CameraIcon className="w-5 h-5 mr-2" />
          드론 활용의 필요성
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed text-justify break-keep">
          스마트폰으로 모든 부재를 촬영하기에는 <span className="text-amber-700 font-semibold">물리적 한계</span>가 있습니다. 
          특히 교량 하부, 터널 상부, 고소 구조물 등 접근이 어려운 부위의 경우 <span className="text-amber-700 font-semibold">드론을 활용한 촬영 방안</span>이 제시되고 있습니다.
        </p>
      </section>

      {/* Legal Requirements */}
      <section>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center">
          <ShieldCheckIcon className="w-5 h-5 mr-2 text-sky-700" />
          영리 목적 드론 운용 시 법적 준수사항
        </h3>
        <div className="bg-red-50 p-5 rounded-lg border border-red-200">
          <p className="text-sm text-gray-700 leading-relaxed text-justify mb-4 break-keep">
            드론을 조종하여 촬영물을 만들기 위해서는 관련 법규를 참고해야 하며, <span className="text-red-700 font-bold">안전진단이라는 영리행위를 목적으로 하는 사업체</span>에서 과업 수행 시 
            반드시 이러한 준수사항을 지켜야 합니다.
          </p>
          <div className="bg-white p-4 rounded border border-red-100">
            <p className="text-sm font-bold text-red-800 mb-2">관련 법규:</p>
            <ul className="text-xs text-gray-700 space-y-1.5">
              <li className="flex items-start">
                <CheckCircleIcon className="w-4 h-4 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="break-keep"><span className="font-semibold">항공안전법 제48조</span> - 초경량비행장치사용사업의 등록</span>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="w-4 h-4 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="break-keep"><span className="font-semibold">항공안전법 시행규칙 제306조</span> - 초경량비행장치사용사업 등록기준</span>
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="w-4 h-4 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                <span className="break-keep"><span className="font-semibold">항공사업법 제125조</span> - 초경량비행장치 조종자 증명</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="bg-sky-700 text-white p-5 rounded-lg">
        <p className="text-sm leading-relaxed text-center font-medium break-keep">
          따라서, 시설물 안전진단 사업 수행을 위해서는<br />
          <span className="text-lg font-bold">「초경량비행장치사용사업 등록」</span>이 필요합니다.
        </p>
      </section>
    </div>
  </PageLayout>
);

// --- Page 3: Business Name and Scope ---
export const PageBusinessScope = () => (
  <PageLayout pageNumber={2}>
    <div className="space-y-5 h-full flex flex-col justify-between">
      
      {/* Section Title */}
      <div className="border-b-2 border-sky-700 pb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-sky-700 flex items-center justify-center">
            <span className="text-white font-bold text-lg">2</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">사업자 등록증에 기재되는 정식 명칭</h2>
        </div>
      </div>

      {/* 2.1 Official Business Name */}
      <section>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center">
          <DocumentTextIcon className="w-5 h-5 mr-2 text-sky-700" />
          2.1 정식 사업명
        </h3>
        <div className="bg-gradient-to-r from-sky-600 to-sky-700 p-5 rounded-lg text-white text-center">
          <p className="text-2xl font-black tracking-wide mb-2">
            "초경량비행장치사용사업"
          </p>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded inline-block">
            <p className="text-sm">
              <span className="font-semibold">사업범위:</span> &nbsp;
              ☑ 촬영 &nbsp; ☑ 관측 &nbsp; ☑ 측량 &nbsp; ☐ 교육 &nbsp; ☐ 농업지원 &nbsp; ☑ 기타
            </p>
          </div>
        </div>
      </section>

      {/* 2.2 Business Scope Details */}
      <section>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center">
          <ClipboardDocumentCheckIcon className="w-5 h-5 mr-2 text-sky-700" />
          2.2 사업 범위
        </h3>
        <p className="text-sm text-gray-600 mb-3 break-keep">
          초경량비행장치사용사업 내에서 선택 가능한 주요 사업 범위(중복 선택 가능)는 다음과 같습니다:
        </p>
        
        <div className="space-y-2">
          {[
            {
              icon: CameraIcon,
              title: "촬영",
              desc: "무인비행장치에 설치된 카메라 등을 이용하여 사진, 동영상 등을 촬영하여 제공하는 사업",
              checked: true
            },
            {
              icon: EyeIcon,
              title: "관측",
              desc: "무인비행장치에 설치된 관측장비 등을 이용하여 관측된 결과물을 제공하는 사업",
              checked: true
            },
            {
              icon: GlobeAltIcon,
              title: "측량",
              desc: "무인비행장치에 설치된 측량장비 등을 이용하여 측량된 결과물을 제공하는 사업",
              checked: true
            },
            {
              icon: ClipboardDocumentCheckIcon,
              title: "기타(안전점검 등)",
              desc: "무인비행장치를 이용하여 촬영·관측·측량에 해당하지 않는 시설물 안전점검, 시설물 상태 확인 등 기타 업무를 수행하여 결과물을 제공하는 사업",
              checked: true
            },
          ].map((item, idx) => (
            <div key={idx} className={`flex items-start p-3 rounded-lg border-2 ${item.checked ? 'border-sky-500 bg-sky-50' : 'border-gray-200 bg-gray-50'}`}>
              <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center mr-3 flex-shrink-0">
                <item.icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center mb-0.5">
                  <span className="font-bold text-gray-900 mr-2 text-sm">{idx + 1}. {item.title}</span>
                  {item.checked && (
                    <CheckCircleIcon className="w-4 h-4 text-sky-600" />
                  )}
                </div>
                <p className="text-xs text-gray-600 leading-relaxed break-keep">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 2.3 Difference */}
      <section>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center">
          <BuildingOffice2Icon className="w-5 h-5 mr-2 text-sky-700" />
          2.3 세무서 사업자등록증과의 차이
        </h3>
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <p className="text-sm text-gray-700 leading-relaxed mb-3 break-keep">
            <span className="text-red-700 font-bold">중요!</span> 지방항공청에서 발급하는 <span className="font-semibold">초경량비행장치사용사업 등록증</span>과 
            세무서에서 발급하는 <span className="font-semibold">사업자등록증</span>은 <span className="text-red-700 font-bold">별도의 서류</span>입니다.
          </p>
          
          <div className="overflow-hidden border border-gray-300 rounded">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-center font-bold border-b border-r border-gray-300">구분</th>
                  <th className="p-2 text-center font-bold border-b border-r border-gray-300 break-keep">세무서 사업자등록증<br/>(본회 법인사업자 등록증)</th>
                  <th className="p-2 text-center font-bold border-b border-gray-300 break-keep">지방항공청 사업자등록증</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="p-2 text-center font-medium border-b border-r border-gray-300">발급기관</td>
                  <td className="p-2 text-center border-b border-r border-gray-300">세무서</td>
                  <td className="p-2 text-center border-b border-gray-300 text-sky-700 font-semibold">지방항공청</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 text-center font-medium border-b border-r border-gray-300">목적</td>
                  <td className="p-2 text-center border-b border-r border-gray-300">세금 관리</td>
                  <td className="p-2 text-center border-b border-gray-300 text-sky-700 font-semibold">드론 사업 허가</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-2 text-center font-medium border-b border-r border-gray-300">번호 형식</td>
                  <td className="p-2 text-center border-b border-r border-gray-300 break-keep">사업자등록번호 (10자리)</td>
                  <td className="p-2 text-center border-b border-gray-300 break-keep">초경량비행장치사용사업 등록번호</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-2 text-center font-medium border-r border-gray-300 break-keep">취득 소요시간</td>
                  <td className="p-2 text-center border-r border-gray-300">1~2일</td>
                  <td className="p-2 text-center text-red-600 font-semibold">2~3주</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <p className="text-sm text-red-600 mt-3 font-medium text-center break-keep">
            ⚠️ 두 등록증 모두 영리 활동을 위해 필수입니다.
          </p>
        </div>
      </section>
    </div>
  </PageLayout>
);

// --- Page 4: Registration Process Overview ---
export const PageProcessOverview = () => (
  <PageLayout pageNumber={3}>
    <div className="space-y-4 h-full flex flex-col justify-between">
      
      {/* Section Title */}
      <div className="border-b-2 border-sky-700 pb-2">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-sky-700 flex items-center justify-center">
            <span className="text-white font-bold">3</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900">사업자 등록 절차</h2>
        </div>
      </div>

      {/* Process Overview */}
      <section className="bg-gradient-to-r from-sky-50 to-blue-50 p-4 rounded-lg border border-sky-200">
        <h3 className="font-bold text-sky-900 mb-3 text-center text-sm">3.1 전체 등록 프로세스 일정</h3>
        <div className="grid grid-cols-3 gap-3 text-xs">
          {[
            { step: "사전 준비", time: "1~2일" },
            { step: "드론 기체 신고", time: "4일" },
            { step: "드론 보험 가입", time: "1~3일" },
            { step: "사용사업 등록 신청", time: "1일" },
            { step: "지방항공청 검토", time: "1~2주" },
            { step: "등록증 발급", time: "최대 30일" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center bg-white p-3 rounded-lg shadow-sm border border-sky-200 h-24 justify-center">
              <div className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold mb-1.5 text-sm">
                {idx + 1}
              </div>
              <span className="font-semibold text-gray-800 text-center leading-tight break-keep text-xs">{item.step}</span>
              <span className="text-sky-600 mt-1 font-medium">{item.time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Step 1 */}
      <section>
        <div className="flex items-center mb-2">
          <div className="w-6 h-6 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-xs mr-2">1</div>
          <h3 className="font-bold text-gray-900 text-sm">1단계: 사전 준비 (1~2일)</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
            <p className="font-semibold text-gray-800 text-xs mb-1.5">결격사유 확인</p>
            <ul className="text-xs text-gray-600 space-y-0.5">
              <li className="break-keep">• 피성년후견인 여부</li>
              <li className="break-keep">• 파산선고 미복권자 여부</li>
              <li className="break-keep">• 항공사업법령 위반 이력</li>
            </ul>
            <p className="text-xs text-sky-600 mt-1.5 break-keep">확인: drone.onestop.go.kr</p>
          </div>
          
          <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
            <p className="font-semibold text-gray-800 text-xs mb-1.5">필수 요구사항</p>
            <ul className="text-xs text-gray-600 space-y-0.5">
              <li className="break-keep">• 자본금: <span className="font-semibold text-red-600">(25kg 이하 면제 / 초과 시 3천만원)</span></li>
              <li className="break-keep">• 조종자증명서  <span className="font-semibold text-red-600">(배터리 포함 자체중량 12kg 이하 사용 시 제외)</span></li>
              <li className="break-keep">• 드론 기체 1대 이상</li>
              <li className="break-keep">• 제3자 책임보험 가입</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Step 2-3 */}
      <section className="grid grid-cols-2 gap-2">
        <div>
          <div className="flex items-center mb-1.5">
            <div className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-xs mr-1.5">2</div>
            <h3 className="font-bold text-gray-900 text-xs break-keep">2단계: 드론 기체 신고</h3>
          </div>
          <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200">
            <p className="text-xs text-gray-700 mb-1.5 break-keep">초경량비행장치 기체 신고 (2종 기체 기준 7일 이내)</p>
            <div className="space-y-1.5 text-xs text-gray-600">
              <p className="font-semibold text-amber-900 break-keep">25kg 이하 (2종)</p>
              <ul className="space-y-0.5">
                <li className="break-keep">• 드론원스탑 온라인 신고</li>
                <li className="break-keep">• 안전성인증: 면제</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div>
          <div className="flex items-center mb-1.5">
            <div className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-xs mr-1.5">3</div>
            <h3 className="font-bold text-gray-900 text-xs break-keep">3단계: 드론 보험 가입</h3>
          </div>
          <div className="bg-green-50 p-2.5 rounded-lg border border-green-200">
            <p className="text-xs text-gray-700 mb-1.5 break-keep">제3자 책임보험 필수 가입</p>
            <ul className="text-xs text-gray-600 space-y-0.5">
              <li className="break-keep">• 대인: <span className="font-semibold"><span className="font-semibold text-red-600">최소 1억 5천 이상 가입(의무)</span></span></li>
              <li className="break-keep">• 대물: <span className="font-semibold"><span className="font-semibold text-red-600">사고당 2천만원 이상 가입(의무)</span></span></li>
              <li className="break-keep">• 소요시간: 1~3일</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Reference */}
      <section className="bg-sky-700 text-white p-3 rounded-lg">
        <p className="text-center text-xs font-medium break-keep">
          📋 드론원스탑 민원포털: <span className="font-bold">https://drone.onestop.go.kr</span><br />
          📞 한국교통안전공단 상담: <span className="font-bold">1544-8105</span>
        </p>
      </section>
    </div>
  </PageLayout>
);

// --- Page 5: Registration Application & Review ---
export const PageRegistrationApplication = () => (
  <PageLayout pageNumber={4}>
    <div className="space-y-3 h-full flex flex-col justify-between">
      
      {/* Section Title */}
      <div className="border-b-2 border-sky-700 pb-2">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-sky-700 flex items-center justify-center">
            <span className="text-white font-bold">3</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900">사업자 등록 절차 (계속)</h2>
        </div>
      </div>

      {/* Step 4: Application */}
      <section>
        <div className="flex items-center mb-2">
          <div className="w-6 h-6 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-xs mr-2">4</div>
          <h3 className="font-bold text-gray-900 text-sm break-keep">4단계: 사용사업 등록 신청</h3>
        </div>
        
        <div className="bg-sky-50 p-3 rounded-lg border border-sky-200">
          <p className="font-semibold text-sky-900 mb-2 text-xs break-keep">온라인 신청 절차 (드론원스탑 포털)</p>
          <div className="grid grid-cols-3 gap-1.5 text-xs mb-2">
            {[
              "1. 로그인",
              "2. 민원신청 메뉴 선택",
              "3. 신청서 작성",
              "4. 필수 서류 업로드",
              "5. 정부수입인지 등록 (1만원)",
              "6. 최종 확인 및 제출",
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-1.5 rounded border border-sky-200 text-center">
                <span className="text-gray-700 break-keep">{step}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-white p-2 rounded border border-sky-200">
            <p className="font-semibold text-gray-800 text-xs mb-1.5 break-keep">필수 제출 서류:</p>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-gray-600">
              <div className="space-y-0.5">
                <p className="break-keep">☑ 사업계획서</p>
                <p className="break-keep">☑ 신고증명서</p>
                <p className="break-keep">☑ 조종자증명서</p>
                <p className="break-keep">☑ 보험증권</p>
              </div>
              <div className="space-y-0.5">
                <p className="break-keep">☑ 자본금 증명서 (25kg 초과 시)</p>
                <p className="break-keep">☑ 부동산 사용증명 (해당 시)</p>
                <p className="break-keep">☑ 법인등기부등본 (해당 시)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 5: Review */}
      <section>
        <div className="flex items-center mb-2">
          <div className="w-6 h-6 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-xs mr-2">5</div>
          <h3 className="font-bold text-gray-900 text-sm break-keep">5단계: 지방항공청 검토 (1~2주)</h3>
        </div>
        
        <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
          <div className="overflow-hidden border border-gray-300 rounded mb-2">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-1.5 text-left font-bold border-b border-r border-gray-300 break-keep">단계</th>
                  <th className="p-1.5 text-center font-bold border-b border-r border-gray-300 break-keep">소요시간</th>
                  <th className="p-1.5 text-center font-bold border-b border-gray-300 break-keep">담당</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="p-1.5 border-b border-r border-gray-300 break-keep">접수 및 1차 검토</td>
                  <td className="p-1.5 text-center border-b border-r border-gray-300">3~5일</td>
                  <td className="p-1.5 text-center border-b border-gray-300 break-keep">지방항공청 민원담당</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-1.5 border-b border-r border-gray-300 break-keep">미흡사항 보정 요청</td>
                  <td className="p-1.5 text-center border-b border-r border-gray-300">1~2일</td>
                  <td className="p-1.5 text-center border-b border-gray-300 break-keep">지방항공청</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-1.5 border-b border-r border-gray-300 break-keep">신청자 보정 제출</td>
                  <td className="p-1.5 text-center border-b border-r border-gray-300 text-red-600 font-semibold">7일 이내</td>
                  <td className="p-1.5 text-center border-b border-gray-300 break-keep">신청자</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-1.5 border-r border-gray-300 break-keep">2차 최종 심사</td>
                  <td className="p-1.5 text-center border-r border-gray-300">3~5일</td>
                  <td className="p-1.5 text-center border-gray-300 break-keep">지방항공청 심의위원회</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="bg-red-50 p-2 rounded border border-red-200">
            <p className="text-xs text-red-700 font-medium break-keep">
              ⚠️ <span className="font-bold">보정 요청 시 7일 이내 제출하지 않으면 신청이 반려될 수 있습니다.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Step 6: Final Approval */}
      <section>
        <div className="flex items-center mb-2">
          <div className="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-xs mr-2">6</div>
          <h3 className="font-bold text-gray-900 text-sm break-keep">6단계: 등록증 발급 (최대 30일)</h3>
        </div>
        
        <div className="bg-green-50 p-2.5 rounded-lg border border-green-200">
          <div className="grid grid-cols-2 gap-3 mb-2">
            <div>
              <p className="font-semibold text-green-900 text-xs mb-1 break-keep">승인 결정</p>
              <ul className="text-xs text-gray-600 space-y-0.5">
                <li className="break-keep">• 민원처리기한: 근무일 기준 30일</li>
                <li className="break-keep">• 승인 통보: 이메일 + 우편</li>
                <li className="break-keep">• 등록증 발급: 승인 후 2~3일</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-green-900 text-xs mb-1 break-keep">등록증 수령</p>
              <ul className="text-xs text-gray-600 space-y-0.5">
                <li className="break-keep">• 온라인: 드론원스탑 다운로드 (PDF)</li>
                <li className="break-keep">• 우편: 등기우편 발송 (3~5일)</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white p-2 rounded border border-green-200">
            <p className="font-semibold text-green-800 text-xs mb-1 break-keep">영업 개시 조건:</p>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-gray-600">
              <p className="break-keep">☑ 초경량비행장치사용사업 등록증 획득</p>
              <p className="break-keep">☑ 사업자등록증 (세무서) 획득</p>
              <p className="break-keep">☑ 드론 보험 유효 기간 확인</p>
              <p className="break-keep">☑ 조종자증명서 유효기간 확인</p>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Box */}
      <section className="bg-sky-700 text-white p-3 rounded-lg">
        <p className="text-center text-xs break-keep">
          <span className="font-bold text-base">전체 예상 소요기간: 약 8~10주</span><br />
          <span className="text-sky-200">* 보정 요청 및 추가 심사 시 기간이 연장될 수 있습니다.</span>
        </p>
      </section>
    </div>
  </PageLayout>
);

// --- Page 6: Post-Registration Management ---
export const PagePostRegistration = () => (
  <PageLayout pageNumber={5}>
    <div className="space-y-5 h-full flex flex-col justify-between">
      
      {/* Section Title */}
      <div className="border-b-2 border-sky-700 pb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-sky-700 flex items-center justify-center">
            <span className="text-white font-bold text-lg">4</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">등록 후 관리사항</h2>
        </div>
      </div>

      {/* Management Items */}
      <section>
        <p className="text-sm text-gray-600 mb-4 break-keep">
          사업자 등록 후에는 다음 사항을 지속적으로 관리해야 합니다:
        </p>
        
        <div className="overflow-hidden border-2 border-gray-300 rounded-lg">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-sky-600 text-white">
                <th className="p-3 text-left font-bold border-b border-r border-sky-500 w-1/4">항목</th>
                <th className="p-3 text-center font-bold border-b border-r border-sky-500 w-1/6">주기</th>
                <th className="p-3 text-left font-bold border-b border-sky-500">조치사항</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white">
                <td className="p-3 font-semibold border-b border-r border-gray-300 text-sky-800">보험 갱신</td>
                <td className="p-3 text-center border-b border-r border-gray-300 font-medium">연 1회</td>
                <td className="p-3 border-b border-gray-300 text-gray-700">만료 30일 전 갱신 신청</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 font-semibold border-b border-r border-gray-300 text-sky-800">조종자증명서 갱신</td>
                <td className="p-3 text-center border-b border-r border-gray-300 font-medium">2년마다</td>
                <td className="p-3 border-b border-gray-300 text-gray-700">만료 전 재시험 또는 갱신교육 이수</td>
              </tr>
              <tr className="bg-white">
                <td className="p-3 font-semibold border-b border-r border-gray-300 text-sky-800">기체 정기점검</td>
                <td className="p-3 text-center border-b border-r border-gray-300 font-medium">50시간 비행<br/><span className="text-xs">또는 연 1회</span></td>
                <td className="p-3 border-b border-gray-300 text-gray-700">전문가 점검 및 기록 보관</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-3 font-semibold border-r border-gray-300 text-sky-800">변경 신고</td>
                <td className="p-3 text-center border-r border-gray-300 font-medium">수시</td>
                <td className="p-3 border-gray-300 text-gray-700">사업소 변경, 대표자 변경 등 <span className="text-red-600 font-semibold">30일 이내</span> 신고</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Important Notes */}
      <section>
        <h3 className="font-bold text-gray-900 mb-3 flex items-center">
          <ShieldCheckIcon className="w-5 h-5 mr-2 text-amber-600" />
          주의사항
        </h3>
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 space-y-3">
          <div className="flex items-start">
            <span className="text-amber-600 font-bold mr-2">1.</span>
            <p className="text-sm text-gray-700">
              보험이 만료된 상태에서 사업을 수행하면 <span className="text-red-600 font-semibold">법적 제재</span>를 받을 수 있습니다.
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-amber-600 font-bold mr-2">2.</span>
            <p className="text-sm text-gray-700">
              조종자증명서 없이 드론을 조종하여 영리활동을 하면 <span className="text-red-600 font-semibold">항공안전법 위반</span>에 해당합니다.
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-amber-600 font-bold mr-2">3.</span>
            <p className="text-sm text-gray-700">
              비행 금지구역 또는 제한구역에서의 비행 시 <span className="text-red-600 font-semibold">특별비행승인</span>을 별도로 받아야 합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="bg-gradient-to-r from-sky-600 to-sky-700 text-white p-6 rounded-lg">
        <h3 className="font-bold text-lg mb-4 text-left">📞 문의 및 지원</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-left">
            <p className="font-semibold mb-2">드론원스탑 민원포털</p>
            <p className="text-sky-200">https://drone.onestop.go.kr</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-left">
            <p className="font-semibold mb-2">한국교통안전공단</p>
            <p className="text-sky-200">☎ 1544-8105</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-left">
            <p className="font-semibold mb-2">서울지방항공청</p>
            <p className="text-sky-200">☎ 02-2669-6279</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-left">
            <p className="font-semibold mb-2">항공안전기술원</p>
            <p className="text-sky-200">☎ 032-727-5800</p>
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="text-center py-2">
        <p className="text-sm text-gray-500 italic">
          "안전한 드론 운용으로 시설물 안전진단의 품질을 높이겠습니다."
        </p>
      </section>
    </div>
  </PageLayout>
);

