import React, { useContext } from 'react';
import { Layout, Menu, Button, theme } from 'antd';
import { LogoutOutlined, UserOutlined, PlusOutlined, HomeOutlined } from '@ant-design/icons';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const { Header, Content, Footer } = Layout;

const MainLayout = ({ children }) => {
    const { user, logout } = useContext(AuthContext);
    const { t } = useLanguage();
    const navigate = useNavigate();
    const location = useLocation();
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        {
            key: '/',
            icon: <HomeOutlined />,
            label: <Link to="/">{t('welcome')}</Link>,
        },
        {
            key: 'create',
            icon: <PlusOutlined />,
            label: <Link to="/sheet/new">{t('createNewSheet')}</Link>,
        },
    ];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold', marginRight: '20px' }}>
                    Fate Story Short
                </div>
                {user && (
                    <Menu
                        theme="dark"
                        mode="horizontal"
                        selectedKeys={[location.pathname]}
                        items={menuItems}
                        style={{ flex: 1, minWidth: 0 }}
                    />
                )}
                {user && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: 'rgba(255,255,255,0.65)' }}><UserOutlined /> {user.email}</span>
                        <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout} style={{ color: 'white' }}>
                            {t('logout')}
                        </Button>
                    </div>
                )}
            </Header>
            <Content style={{ padding: '0 48px', marginTop: '24px' }}>
                <div
                    style={{
                        background: colorBgContainer,
                        minHeight: 280,
                        padding: 24,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    {children}
                </div>
            </Content>
            <Footer style={{ textAlign: 'center' }}>
                Fate Story Short ©{new Date().getFullYear()} Created with Ant Design
            </Footer>
        </Layout>
    );
};

export default MainLayout;
