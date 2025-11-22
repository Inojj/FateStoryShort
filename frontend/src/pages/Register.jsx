import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Register = () => {
    const { register } = useContext(AuthContext);
    const { t } = useLanguage();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            await register(values.username, values.password);
            navigate('/');
        } catch (error) {
            message.error(t('registrationFailed') || 'Registration failed');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5' }}>
            <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Title level={2}>{t('register')}</Title>
                </div>
                <Form
                    name="register"
                    onFinish={onFinish}
                    size="large"
                >
                    <Form.Item
                        name="username"
                        rules={[
                            { required: true, message: t('usernameRequired') || 'Please input your Username!' }
                        ]}
                    >
                        <Input prefix={<UserOutlined />} placeholder={t('username') || 'Username'} />
                    </Form.Item>
                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: t('passwordRequired') || 'Please input your Password!' }]}
                    >
                        <Input.Password prefix={<LockOutlined />} placeholder={t('password')} />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            {t('register')}
                        </Button>
                    </Form.Item>
                    <div style={{ textAlign: 'center' }}>
                        <Text>{t('alreadyHaveAccount')} <Link to="/login">{t('login')}</Link></Text>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default Register;
