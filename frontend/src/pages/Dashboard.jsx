import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { Card, Button, Row, Col, Typography, Modal, Empty, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ExclamationCircleOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { confirm } = Modal;

const Dashboard = () => {
    const [sheets, setSheets] = useState([]);
    const [loading, setLoading] = useState(true);
    const { t } = useLanguage();

    useEffect(() => {
        const fetchSheets = async () => {
            try {
                const response = await api.get('/sheets/');
                setSheets(response.data);
            } catch (error) {
                console.error("Failed to fetch sheets", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSheets();
    }, []);

    const showDeleteConfirm = (id) => {
        confirm({
            title: t('confirmDelete') || 'Are you sure delete this sheet?',
            icon: <ExclamationCircleOutlined />,
            content: 'This action cannot be undone.',
            okText: t('yes') || 'Yes',
            okType: 'danger',
            cancelText: t('no') || 'No',
            onOk() {
                handleDelete(id);
            },
        });
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/sheets/${id}`);
            setSheets(sheets.filter(sheet => sheet.id !== id));
        } catch (error) {
            console.error("Failed to delete sheet", error);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: 50 }}><Spin size="large" /></div>;

    return (
        <div className="dashboard-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <Title level={2} style={{ margin: 0 }}>{t('mySheets') || 'My Character Sheets'}</Title>
                <Link to="/sheet/new">
                    <Button type="primary" icon={<PlusOutlined />}>
                        {t('createNewSheet')}
                    </Button>
                </Link>
            </div>

            {sheets.length === 0 ? (
                <Empty description={t('noSheets') || "No character sheets found. Create one!"} />
            ) : (
                <Row gutter={[16, 16]}>
                    {sheets.map(sheet => (
                        <Col xs={24} sm={12} md={8} lg={6} key={sheet.id}>
                            <Card
                                title={sheet.name}
                                actions={[
                                    <Link to={`/sheet/${sheet.id}`} key="edit"><EditOutlined /></Link>,
                                    <DeleteOutlined key="delete" onClick={() => showDeleteConfirm(sheet.id)} style={{ color: 'red' }} />
                                ]}
                                hoverable
                            >
                                <Paragraph ellipsis={{ rows: 3, expandable: false, symbol: 'more' }}>
                                    {sheet.description || <i>No description</i>}
                                </Paragraph>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default Dashboard;
