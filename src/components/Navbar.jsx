import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navItems = [
        { name: '홈', path: '/' },
        { name: '라이트', path: '/light' },
        { name: '커뮤니티', path: '/telling' }, // '썰'에서 '커뮤니티'로 변경
        { name: '시간표', path: '/schedule' },
        { name: '급식', path: '/meal' },
    ];

    return (
        <nav style={navContainerStyle}>
            {navItems.map((item) => (
                <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    style={{
                        ...buttonBaseStyle,
                        backgroundColor: isActive(item.path) ? '#6E717F' : 'transparent',
                        color: isActive(item.path) ? '#080900' : '#939598',
                    }}
                >
                    {item.name}
                </button>
            ))}
        </nav>
    );
};

const navContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    padding: '20px 10px',
    backgroundColor: '#0a101a',
    borderBottom: '4px solid #1A1E26',
};

const buttonBaseStyle = {
    padding: '20px 40px',
    borderRadius: '12px',
    border: '3px solid #343A40',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1.5rem',
    transition: 'all 0.2s ease-in-out',
    minWidth: '150px',
    maxWidth: '150px',
    textAlign: 'center',
    flex: 1,
    whiteSpace: 'nowrap',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
};

export default Navbar;