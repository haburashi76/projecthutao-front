import { useState } from 'react';
import axios from 'axios';

const SchedulePage = () => {
    const [selectedGrade, setSelectedGrade] = useState("1");
    const [selectedClass, setSelectedClass] = useState("1");
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(false);

    const days = ['월', '화', '수', '목', '금'];
    const periods = [1, 2, 3, 4, 5, 6, 7, 8];

    const fetchSchedule = async () => {
        setLoading(true);
        try {
            const res =
                await axios.get(`${process.env.REACT_APP_SERVER_LINK}/schedule/${selectedGrade}/${selectedClass}`);

            setSchedule(res.data);
        } catch (error) {
            console.error("시간표 로딩 실패:", error);
            alert("시간표를 불러오는 중 오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };
    const getScheduleInfo = (dayIdx, period) => {
        if (!schedule || !schedule[dayIdx]) return null;
        return schedule[dayIdx].find(s => s.classTime === period) || null;
    };

    return (
        <div style={containerStyle}>
            <div style={mainCardStyle}>
                <h2 style={titleStyle}>구로고 시간표</h2>
                <p style={subTitleStyle}>
                    학년, 반을 선택하세요.
                </p>
                <div style={inputGroupStyle}>
                    <select
                        value={selectedGrade}
                        onChange={(e) => setSelectedGrade(e.target.value)}
                        style={selectStyle}
                    >
                        {[1, 2, 3].map(c => (
                            <option key={c} value={c}>{c}학년</option>
                        ))}
                    </select>
                </div>

                <div style={inputGroupStyle}>
                    <select
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        style={selectStyle}
                    >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(c => (
                            <option key={c} value={c}>{c}반</option>
                        ))}
                    </select>
                </div>

                <button onClick={fetchSchedule} style={buttonStyle}>
                    {loading ? "로딩 중..." : "조회하기"}
                </button>

                <div style={resultBoxStyle}>
                    <table style={tableStyle}>
                        <thead>
                        <tr>
                            <th style={{ ...headerCellStyle, width: '40px' }}></th>
                            {days.map(day => <th key={day} style={headerCellStyle}>{day}</th>)}
                        </tr>
                        </thead>
                        <tbody>
                        {periods.map(p => (
                            <tr key={p}>
                                <td style={periodColumnStyle}>{p}</td>
                                {days.map((_, dIdx) => {
                                    const info = getScheduleInfo(dIdx, p); // 데이터 호출
                                    return (
                                        <td key={dIdx} style={cellStyle}>
                                            {info && info.subject ? (
                                                <div style={contentWrapperStyle}>
                                                    <div style={subjectTextStyle}>{info.subject}</div>
                                                    {info.teacher && (
                                                        <div style={teacherTextStyle}>{info.teacher}</div>
                                                    )}
                                                </div>
                                            ) : ""}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const containerStyle = {
    backgroundColor: '#0a101a', minHeight: '84.1vh', padding: '20px', marginTop: '0px'
};
const mainCardStyle = {
    backgroundColor: '#1A1E26',
    borderRadius: '20px',
    padding: '25px',
    maxWidth: '774px',
    margin: '20px auto 0 auto',
    border: '3px solid #343A40',
};
const titleStyle = {
    color: '#939598',
    margin: '0px 0px -10px 0px',
    fontSize: '35px',
};
const subTitleStyle = {
    color: '#6E717F',
    fontSize: '1.2rem',
    marginBottom: '15px',
    fontWeight: 'bold' };
const inputGroupStyle = { display: 'flex', gap: '10px', marginBottom: '5px' };

const selectStyle = {
    flex: 2, backgroundColor: '#080900', color: '#939598', border: '3px solid #343A40',
    padding: '12px', borderRadius: '8px', outline: 'none', fontWeight: "bold",
    marginTop: '5px', fontSize: "1.0rem"
};
const buttonStyle = {
    flex: 4, backgroundColor: '#6E717F', border: '1px solid 343A40',
    padding: '9px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', width: '100%',
    fontSize: '1.2rem', marginTop: '9px', marginBottom: '20px',
};

const resultBoxStyle = {
    backgroundColor: '#343A40',
    borderRadius: '16px',
    padding: '1px',
    marginTop: '20px',
    border: '1px solid #1A1E26',
    width: '100%',
    boxSizing: 'border-box',
    overflowX: 'hidden'
};

const headerCellStyle = {
    padding: '10px 40px', color: '#939598',
    backgroundColor: '#080900', fontSize: '2.2rem', textAlign: 'center',
    minWidth: "8px", maxWidth: "8px",
}

const periodColumnStyle = {
    padding: '12px 0', color: '#6E717F', border: '1px solid #1A1E26',
    backgroundColor: '#1A1E26', width: '35px', textAlign: 'center', fontSize: '2rem', fontWeight: 'bold'
};
const cellStyle = {
    padding: '10px 2px', color: '#ffffff', border: '1px solid #1A1E26',
    fontSize: '1.2rem', fontWeight: 'bold', textAlign: 'center', height: '55px',
    wordBreak: 'keep-all'
};

const tableStyle = {
    width: '100%',
    borderSpacing: '2px',
    tableLayout: 'fixed',
};

const contentWrapperStyle = {
    flexDirection: 'column'
};

const subjectTextStyle = {
    color: '#ffffff',
    fontSize: '1.5rem',
};

const teacherTextStyle = {
    color: '#b3b3b3',
    fontSize: '1rem',
    fontWeight: 'normal'
};

export default SchedulePage;