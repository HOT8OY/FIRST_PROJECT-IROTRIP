'use client'
import styles from './style.css';
import { useState } from 'react';
import Header from '../../components/Header';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation'

const PlanningPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDates, setSelectedDates] = useState([]);
  const [selectedCompanions, setSelectedCompanions] = useState([]);
  const [selectedThemes, setSelectedThemes] = useState([]);
  const [selectedSchedule, setSelectedSchedule] = useState('');
  const [showLoading, setShowLoading] = useState(false);
  const router = useRouter();
  const pathname = usePathname();


  // 페이지 1: 지역 선택
  const locations = [
    '서울', '부산', '대구', '인천',
    '광주', '대전', '울산', '세종',
    '경기', '강원', '충북', '충남',
    '전북', '전남', '경북', '경남',
    '제주'
  ];

  // 페이지 3: 동행자
  const companions = [
    '혼자서', '친구와', '배우자와',
    '연인과', '부모님과', '아이와',
    '반려견과', '반려묘와'
  ];

  // 페이지 4: 테마
  const themes = [
    '산', '바다', '문화·예술·역사',
    '축제', '액티비티·체험', '카페',
    '전통시장', '테마파크', '실내 여행지'
  ];

  // 페이지 5: 일정
  const schedules = [
    '여유로운 일정',
    '중간정도의 일정',
    '빡빡한 일정'
  ];

  // 달력 생성 (2025년 10월~12월)
  const generateCalendar = (year, month) => {
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();
    
    const days = [];
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handleLocationClick = (location) => {
    setSelectedLocation(location);
  };

  const handleDateClick = (date, month) => {
    const dateStr = `2025-${month}-${date}`;
    if (selectedDates.includes(dateStr)) {
      setSelectedDates(selectedDates.filter(d => d !== dateStr));
    } else {
      if (selectedDates.length >= 2) {
        const newDates = [selectedDates[1], dateStr];
        setSelectedDates(newDates);
      } else {
        setSelectedDates([...selectedDates, dateStr]);
      }
    }
  };

  const handleCompanionClick = (companion) => {
    if (selectedCompanions.includes(companion)) {
      setSelectedCompanions(selectedCompanions.filter(c => c !== companion));
    } else {
      if (selectedCompanions.length < 4) {
        setSelectedCompanions([...selectedCompanions, companion]);
      }
    }
  };

  const handleThemeClick = (theme) => {
    if (selectedThemes.includes(theme)) {
      setSelectedThemes(selectedThemes.filter(t => t !== theme));
    } else {
      if (selectedThemes.length < 4) {
        setSelectedThemes([...selectedThemes, theme]);
      }
    }
  };

  const handleScheduleClick = (schedule) => {
    setSelectedSchedule(schedule);
  };

  // 뒤로가기 버튼 기능
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  // 다음 버튼을 누를때 마다 currentStep에 +1
  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  }
  /**
   * '완료'버튼을 누를 때, 마지막 5단계 값까지 누적된 데이터를 객체로 수집,JSON파일화.
   * fetch를 이용하여 서버(임의의 주소)로 보냄.
   */
  const handleComplete = () => {
    // 1. 사용자에게 setShowLoading 화면을 출력
    setShowLoading(true);
    // 2. 모든 값을 객체로 수집
    const finalPlanData = {
      location: selectedLocation,
      dates: selectedDates,
      companions: selectedCompanions,
      themes: selectedThemes,
      schedule: selectedSchedule,
    };
    console.log('최종 전송될 여행 계획 데이터: ', finalPlanData);
  //   // [주석처리된건 정상적으로 작동할 경우 사용하는 코드입니다. 시연 중 사용하지 마세요]
  //   // 3. 서버로 데이터 전송
  //   fetch('http://localhost:4000/plan/', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json', },
  //     body: JSON.stringify(finalPlanData),
  //   })
  //   .then(response => {
  //     if (response.ok) {
  //       // 서버로부터 정상 응답을 받은 경우
  //       console.log('서버 전송 성공');
  //       window.location.href = '/planComplete';
  //     } else {
  //       // 서버가 에러 응답을 보낸 경우 (4xx, 5xx 등)
  //       throw new Error(`서버 응답 에러: ${response.status}`);
  //     }
  //   })
  //   .catch(err => {
  //     // 네트워크 오류 또는 서버 연결 실패
  //     console.error('전송에 실패하였습니다: ', err);
  //     setShowLoading(false); // 로딩 화면 제거
  //     alert('서버 전송에 실패했습니다. 다시 시도해주세요.');
  //   });
  // };
    // 3. 서버로 데이터 전송(서버에 회신 기능은 없기에, 회신은 기다리지 않음)
    fetch('http://localhost:4000/plan/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', },
      body: JSON.stringify(finalPlanData),
    }).catch(err => { // 전송에 실패하였을 경우 에러 메시지
      console.error('전송에 실패하였습니다: ', err);
    });
    // 위 과정이 완료되면 다음 페이지로 이동
    setTimeout(() => {
      window.location.href = '/planComplete';
    }, 4000);
  };

  // 각 page 별 조건을 채웠을 경우 next-button을 활성화 시키는 함수
  const isNextEnabled = () => {
    switch (currentStep) {
      case 1:
        return selectedLocation !== '';
      case 2:
        return selectedDates.length > 0;
      case 3:
        return selectedCompanions.length > 0;
      case 4:
        return selectedThemes.length > 0;
      case 5:
        return selectedSchedule !== '';
      default:
        return false;
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        <Header />
        <div className="content-area">
          {/* 페이지 1: 지역 선택 */}
          {currentStep === 1 && (
            <div className="step-container">
              <button className="back-button" onClick={handleBack}>
                <Image src="/planningImg/arrowBack.png" alt="back_button" width={30} height={30} />
              </button>
              <div className="progress">
                <Image src="/planningImg/progress1-5.png" alt="progress" width={200} height={56} />
              </div>
              <div className="step-header">
                <div className="icon-container">
                  <Image src="/planningImg/icon1.png" width={80} height={80} alt="luggage" className="step-icon" />
                </div>
                <h1 className="step-title">이번 여행 어디로 떠날까요?</h1>
                <p className="step-subtitle">여행 하고 싶은 도시를 선택해 주세요</p>
              </div>
              <div className="button-grid">
                {locations.map((location, idx) => (
                  <button
                    key={idx}
                    className={`selection-button ${selectedLocation === location ? 'selected' : ''}`}
                    onClick={() => handleLocationClick(location)}
                  >
                    {location}
                  </button>
                ))}
              </div>
              <button 
                className={`next-button ${isNextEnabled() ? '' : 'disabled'}`}
                onClick={handleNext}
                disabled={!isNextEnabled()}
              >
                다음
              </button>
            </div>
          )}

          {/* 페이지 2: 날짜 선택 */}
          {currentStep === 2 && (
            <div className="step-container">
              <button className="back-button" onClick={handleBack}>
                <Image src="/planningImg/arrowBack.png" alt="back_button" width={30} height={30} />
              </button>
              <div className="progress">
                <Image src="/planningImg/progress2-5.png" alt="progress" width={200} height={56} />
              </div>
              <div className="step-header">
                <div className="icon-container">
                  <Image src='/planningImg/icon2.png' alt="calendar" className="step-icon" width={80} height={80} />
                </div>
                <h1 className="step-title">여행 시작일과 종료일은 언제인가요?</h1>
                <p className="step-subtitle">시작일과 종료일을 선택해주세요</p>
              </div>
              <div className="calendar-container">
                {[10, 11, 12].map(month => (
                  <div key={month} className="calendar-month">
                    <h3 className="month-title">2025년 {month}월</h3>
                    <div className="calendar-grid">
                      <div className="day-header day-header-holiday">일</div>
                      <div className="day-header">월</div>
                      <div className="day-header">화</div>
                      <div className="day-header">수</div>
                      <div className="day-header">목</div>
                      <div className="day-header">금</div>
                      <div className="day-header day-header-holiday">토</div>
                      {generateCalendar(2025, month).map((day, idx) => (
                        <div
                          key={idx}
                          className={`calendar-day ${!day ? 'empty' : ''} ${
                            day && selectedDates.includes(`2025-${month}-${day}`) ? 'selected' : ''
                          }`}
                          onClick={() => day && handleDateClick(day, month)}
                        >
                          {day || ''}
                          {day && selectedDates.includes(`2025-${month}-${day}`) && selectedDates.indexOf(`2025-${month}-${day}`) === 0 && (
                            <span className="date-label">시작일</span>
                          )}
                          {day && selectedDates.includes(`2025-${month}-${day}`) && selectedDates.indexOf(`2025-${month}-${day}`) === 1 && (
                            <span className="date-label">종료일</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button 
                className={`next-button ${isNextEnabled() ? '' : 'disabled'}`}
                onClick={handleNext}
                disabled={!isNextEnabled()}
              >
                다음
              </button>
            </div>
          )}

          {/* 페이지 3: 동행자 선택 */}
          {currentStep === 3 && (
            <div className="step-container">
              <button className="back-button" onClick={handleBack}>
                <Image src="/planningImg/arrowBack.png" alt="back_button" width={30} height={30} />
              </button>
              <div className="progress">
                <Image src="/planningImg/progress3-5.png" alt="progress" width={200} height={56} />
              </div>
              <div className="step-header">
                <div className="icon-container">
                  <Image src="/planningImg/icon3.png" alt="people" className="step-icon" width={80} height={80} />
                </div>
                <h1 className="step-title">누구와 함께 떠날까요?</h1>
                <p className="step-subtitle">같이 여행을 떠날 인원을 골라주세요.</p>
                <p className="step-subtitle">중복 선택이 가능해요.</p>
              </div>
              <div className="button-grid3">
                {companions.map((companion, idx) => (
                  <button
                    key={idx}
                    className={`selection-button ${selectedCompanions.includes(companion) ? 'selected' : ''}`}
                    onClick={() => handleCompanionClick(companion)}
                  >
                    {companion}
                  </button>
                ))}
              </div>
              <button 
                className={`next-button ${isNextEnabled() ? '' : 'disabled'}`}
                onClick={handleNext}
                disabled={!isNextEnabled()}
              >
                다음
              </button>
            </div>
          )}

          {/* 페이지 4: 테마 선택 */}
          {currentStep === 4 && (
            <div className="step-container">
              <button className="back-button" onClick={handleBack}>
                <Image src="/planningImg/arrowBack.png" alt="back_button" width={30} height={30} />
              </button>
              <div className="progress">
                <Image src="/planningImg/progress4-5.png" alt="progress" width={200} height={56} />
              </div>
              <div className="step-header">
                <div className="icon-container">
                  <Image src="/planningImg/icon4.png" alt="tent" className="step-icon" width={80} height={80} />
                </div>
                <h1 className="step-title">어떤 테마의 여행을 하고싶은가요?</h1>
                <p className="step-subtitle">원하는 여행 테마를 선택해주세요.</p>
                <p className="step-subtitle">중복 선택이 가능하며 최대 4개까지 선택 가능해요.</p>
              </div>
              <div className="button-grid4">
                {themes.map((theme, idx) => (
                  <button
                    key={idx}
                    className={`selection-button ${selectedThemes.includes(theme) ? 'selected' : ''}`}
                    onClick={() => handleThemeClick(theme)}
                  >
                    {theme}
                  </button>
                ))}
              </div>
              <button 
                className={`next-button ${isNextEnabled() ? '' : 'disabled'}`}
                onClick={handleNext}
                disabled={!isNextEnabled()}
              >
                다음
              </button>
            </div>
          )}

          {/* 페이지 5: 일정 밀도 선택 */}
          {currentStep === 5 && (
            <div className="step-container">
              <button className="back-button" onClick={handleBack}>
                <Image src="/planningImg/arrowBack.png" alt="back_button" width={30} height={30} />
              </button>
              <div className="progress">
                <Image src="/planningImg/progress5-5.png" alt="progress" width={200} height={56} />
              </div>
              <div className="step-header">
                <div className="icon-container">
                  <Image src="/planningImg/icon5.png" alt="hourglass" className="step-icon" width={80} height={80} />
                </div>
                <h1 className="step-title">일정은 어떻게 짜고싶으신가요?</h1>
                <p className="step-subtitle">이제 마지막이에요. 선택해주신 스타일로 일정을 만들어드려요.</p>
              </div>
              <div className="button-grid5">
                {schedules.map((schedule, idx) => (
                  <button
                    key={idx}
                    className={`selection-button ${selectedSchedule === schedule ? 'selected' : ''}`}
                    onClick={() => handleScheduleClick(schedule)}
                  >
                    {schedule}
                  </button>
                ))}
              </div>
              <button 
                className={`next-button ${isNextEnabled() ? '' : 'disabled'}`}
                onClick={handleComplete}
                disabled={!isNextEnabled()}
              >
                완료
              </button>
            </div>
          )}

          {/* 로딩 화면 */}
          {showLoading && (
            <div className="loading-overlay">
              <div className="loading-content">
                <img justifyContent="center" src="/planningImg/iconTravel1.png" alt='loadingIcon' width={'100px'} height={'100px'}></img>
                <p>AI가 즐거운 여행을 만들어주고 있어요~</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PlanningPage;