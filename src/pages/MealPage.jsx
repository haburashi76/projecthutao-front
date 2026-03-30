import { useEffect, useState } from 'react';
import axios from 'axios';

const MealPage = () => {
    const today = new Date();
    const [viewDate, setViewDate] = useState({
        year: today.getFullYear(),
        month: String(today.getMonth() + 1).padStart(2, '0')
    });
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);

    const getDaysInMonth = (year, month) => new Date(year, month, 0).getDate();
    const getFirstDayOfMonth = (year, month) => new Date(year, month - 1, 1).getDay();

    const [selectedMeal, setSelectedMeal] = useState(null);

    const fetchMeal = async () => {
        setLoading(true);
        try {
            const url = `${process.env.REACT_APP_SERVER_LINK}/meal/${viewDate.year}/${viewDate.month}`;
            const res = await axios.get(url);
            if (Array.isArray(res.data)) {
                setMeals(res.data);
            }
        } catch (error) {
            console.error("급식 로딩 실패:", error);
            setMeals([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMeal();
    }, [viewDate]);

    const getMealForDay = (day) => {
        if (!Array.isArray(meals)) return null;

        const dateStr = `${viewDate.year}${viewDate.month}${String(day).padStart(2, '0')}`;
        return meals.find(item => item.MLSV_YMD === dateStr);
    };

    const daysInMonth = getDaysInMonth(viewDate.year, parseInt(viewDate.month));
    const firstDay = getFirstDayOfMonth(viewDate.year, parseInt(viewDate.month));
    const calendarDays = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

    return (
        <div style={containerStyle}>
            <div style={calendarCardStyle}>
                <h2 style={titleStyle}>월간 급식 식단표</h2>

                <div style={controlGroupStyle}>
                    <div style={yearInputWrapperStyle}>
                        <input
                            type="number"
                            value={viewDate.year}
                            onChange={(e) => setViewDate({ ...viewDate, year: e.target.value })}
                            style={yearInputStyle}
                        />
                        <span style={unitTextStyle}>년</span>
                    </div>
                    <select
                        value={parseInt(viewDate.month)}
                        onChange={(e) => setViewDate({ ...viewDate, month: String(e.target.value).padStart(2, '0') })}
                        style={monthSelectStyle}
                    >
                        {[1,2,3,4,5,6,7,8,9,10,11,12].map(m => (
                            <option key={m} value={m}>{m}월</option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div style={statusTextStyle}>식단을 짜는 중...</div>
                ) : (
                    <div style={calendarGridStyle}>
                        {['일', '월', '화', '수', '목', '금', '토'].map(d => (
                            <div key={d} style={dayHeaderStyle}>{d}</div>
                        ))}
                        {calendarDays.map((day, idx) => {
                            const meal = day ? getMealForDay(day) : null;

                            const dayOfWeek = idx % 7;

                            const isToday = day &&
                                new Date().getFullYear() === parseInt(viewDate.year) &&
                                (new Date().getMonth() + 1) === parseInt(viewDate.month) &&
                                new Date().getDate() === day;

                            const getDayColor = () => {
                                if (dayOfWeek === 0) return '#c7162e';
                                if (dayOfWeek === 6) return '#2516c7';
                                return '#939598';
                            };

                            return (
                                <div
                                    key={idx}
                                    onClick={() => meal && setSelectedMeal(meal)}
                                    style={{
                                        ...dayCellStyle,
                                        border: isToday ? '2px solid #6E717F' : '1px solid #1A1E26',
                                        backgroundColor: isToday ? '#1A1E26' : (day ? '#080900' : 'transparent'),
                                        cursor: meal ? 'pointer' : 'default',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <span style={{
                                        ...dayNumStyle,
                                        color: getDayColor(),
                                        fontWeight: 'bold'
                                    }}>
                                        {day}
                                    </span>

                                    <div style={mealContentStyle}>
                                        {meal ? meal.DDISH_NM.replace(/\([0-9.]+\)/g, "").split('<br/>')[0] + "..." : ""}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {selectedMeal && (
                <div style={modalOverlayStyle} onClick={() => setSelectedMeal(null)}>
                    <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                            <h3 style={{
                                color: '#939598',
                                margin: 0,
                                fontSize: '24px',
                                fontWeight: 'bold'
                            }}>
                                {selectedMeal.MLSV_YMD.slice(4, 6)}월 {selectedMeal.MLSV_YMD.slice(6, 8)}일
                            </h3>
                            <span style={kcalBadgeStyle}>{selectedMeal.CAL_INFO}</span>
                        </div>

                        <div style={{
                            backgroundColor: '#080900',
                            padding: '20px',
                            borderRadius: '16px',
                            marginBottom: '20px',
                            textAlign: 'left'
                        }}>
                            <div style={sectionLabelStyle}>오늘의 식단</div>
                            <div style={{ color: '#BFBFBF', lineHeight: '1.8', fontSize: '18px' }}>
                                {selectedMeal.DDISH_NM
                                    .replace(/\([0-9.]+\)/g, "")
                                    .replaceAll("GH", "")
                                    .replaceAll("(g)", "")
                                    .split('<br/>').map((menu, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                                            <span style={{ color: '#4D94FF', marginRight: '8px' }}>•</span>
                                            {menu.trim()}
                                        </div>
                                    ))
                                }
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                            <div style={infoBoxStyle}>
                                <div style={sectionLabelStyle}>영양 정보</div>
                                <div style={infoContentStyle}>
                                    {selectedMeal.NTR_INFO.split('<br/>').slice(0, 4).map((n, i) => (
                                        <div key={i}>{n.split(':')[0]}: {n.split(':')[1]}</div>
                                    ))}
                                </div>
                            </div>
                            <div style={infoBoxStyle}>
                                <div style={sectionLabelStyle}>원산지 요약</div>
                                <div style={infoContentStyle}>
                                    {selectedMeal.ORPLC_INFO.split('<br/>').slice(0, 4).map((o, i) => (
                                        <div key={i}>{o}</div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => setSelectedMeal(null)}
                            style={closeButtonStyle}
                        >
                            닫기
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const containerStyle = {
    backgroundColor: '#0a101a',
    padding: '20px',
    height: '10000px',
};
const calendarCardStyle = { backgroundColor: '#1A1E26', borderRadius: '24px', padding: '20px', maxWidth: '800px', margin: '0 auto', border: '3px solid #343A40' };
const titleStyle = { textAlign: 'center', color: '#939598', marginBottom: '10px', fontSize: '2.5rem' , marginTop: '0px' };

const controlGroupStyle = { display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px'};
const yearInputStyle = {
    backgroundColor: '#080900',
    color: '#939598',
    padding: '10px',
    borderRadius: '8px',
    width: '100px',
    textAlign: 'center',
    fontSize: '1.2rem',
    border: 'none'
};
const monthSelectStyle = {
    backgroundColor: '#080900',
    color: '#939598',
    border: '3px solid #343A40',
    padding: '8px',
    borderRadius: '8px',
    cursor: 'pointer'
};

const calendarGridStyle = { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px' };
const dayHeaderStyle = { textAlign: 'center', padding: '10px 0', color: '#6E717F', fontWeight: 'bold', fontSize: '0.9rem' };

const dayCellStyle = {
    minHeight: '80px', padding: '5px', borderRadius: '8px', position: 'relative',
    display: 'flex', flexDirection: 'column', overflow: 'hidden'
};

const dayNumStyle = { fontSize: '0.8rem', color: '#939598', marginBottom: '4px' };
const mealContentStyle = {
    fontSize: '0.65rem',
    color: '#CFCFCF',
    lineHeight: '1.2',
    wordBreak: 'break-all',
};
const statusTextStyle = { textAlign: 'center', padding: '40px', color: '#6E717F' };

const yearInputWrapperStyle = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#080900',
    border: '3px solid #343A40',
    borderRadius: '8px',
    paddingRight: '15px'
};

const unitTextStyle = {
    color: '#939598',
    fontSize: '1.2rem',
    marginLeft: '10px',
    userSelect: 'none',
    textAlign: 'right',
};

const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
};
const modalContentStyle = {
    backgroundColor: '#1A1E26',
    padding: '25px',
    borderRadius: '20px',
    border: '2px solid #343A40',
    maxWidth: '350px',
    width: '90%',
    color: '#fff'
};

const kcalBadgeStyle = {
    backgroundColor: '#343A40',
    color: '#4D94FF',
    padding: '4px 12px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: 'bold'
};

const sectionLabelStyle = {
    color: '#6E717F',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '10px',
    letterSpacing: '0.5px',
    textTransform: 'uppercase'
};

const infoBoxStyle = {
    backgroundColor: '#1f232b',
    padding: '12px',
    borderRadius: '12px',
    textAlign: 'left'
};

const infoContentStyle = {
    color: '#939598',
    fontSize: '11px',
    lineHeight: '1.5'
};

const closeButtonStyle = {
    width: '100%',
    padding: '12px',
    cursor: 'pointer',
    backgroundColor: '#343A40',
    borderRadius: '12px',
    border: "none",
    color: '#E0E0E0',
    fontWeight: 'bold',
    fontSize: '16px',
    transition: 'all 0.2s'
};

export default MealPage;