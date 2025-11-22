import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import DiceRoller from '../components/DiceRoller';
import SkillItem from '../components/SkillItem';
import api from '../api';
import { Form, Input, Button, Card, Tabs, Row, Col, Typography, Checkbox, message, Modal, List } from 'antd';
import { SaveOutlined, ThunderboltOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { TextArea } = Input;

const SheetEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useLanguage();
    const isNew = id === 'new';
    const [form] = Form.useForm();

    const [sheet, setSheet] = useState({
        name: '',
        description: '',
        aspects: { highConcept: '', trouble: '', aspect3: '', aspect4: '', aspect5: '' },
        skills: { 'Great (+4)': [], 'Good (+3)': [], 'Fair (+2)': [], 'Average (+1)': [] },
        stunts: { description: '' },
        extras: { description: '' },
        inventory: { description: '' },
        equipment: { description: '' },
        stress: { physical: {}, mental: {} },
        consequences: { mild: '', moderate: '', severe: '' }
    });

    const [newSkill, setNewSkill] = useState('');

    useEffect(() => {
        if (!isNew) {
            const fetchSheet = async () => {
                try {
                    const response = await api.get(`/sheets/${id}`);
                    const data = response.data;
                    // Ensure skills are arrays
                    const parsedSkills = {};
                    ['Great (+4)', 'Good (+3)', 'Fair (+2)', 'Average (+1)'].forEach(level => {
                        // Handle legacy string format or array format
                        let skillsAtLevel = data.skills[level] || [];
                        if (typeof skillsAtLevel === 'string') {
                            skillsAtLevel = skillsAtLevel.split(',').map(s => s.trim()).filter(s => s);
                        }
                        parsedSkills[level] = skillsAtLevel;
                    });

                    const loadedSheet = {
                        ...data,
                        skills: parsedSkills,
                        aspects: data.aspects || { highConcept: '', trouble: '', aspect3: '', aspect4: '', aspect5: '' },
                        stunts: data.stunts || { description: '' },
                        extras: data.extras || { description: '' },
                        inventory: data.inventory || { description: '' },
                        equipment: data.equipment || { description: '' },
                        stress: data.stress || { physical: {}, mental: {} },
                        consequences: data.consequences || { mild: '', moderate: '', severe: '' }
                    };
                    setSheet(loadedSheet);
                    form.setFieldsValue(loadedSheet);
                } catch (error) {
                    console.error("Failed to fetch sheet", error);
                    message.error("Failed to load sheet");
                }
            };
            fetchSheet();
        } else {
            form.setFieldsValue(sheet);
        }
    }, [id, isNew, form]);

    const handleSave = async () => {
        try {
            const values = await form.validateFields();
            const sheetData = {
                ...sheet,
                ...values,
                aspects: sheet.aspects,
                stunts: sheet.stunts,
                extras: sheet.extras,
                inventory: sheet.inventory,
                equipment: sheet.equipment,
                skills: sheet.skills,
                stress: sheet.stress,
                consequences: sheet.consequences
            };

            if (isNew) {
                await api.post('/sheets/', sheetData);
                message.success(t('sheetSaved') || 'Sheet created successfully');
            } else {
                await api.put(`/sheets/${id}`, sheetData);
                message.success(t('sheetSaved') || 'Sheet updated successfully');
            }
            navigate('/');
        } catch (error) {
            console.error("Failed to save sheet", error);
            message.error("Failed to save sheet");
        }
    };

    const handleDeleteSkill = (level, skillToDelete) => {
        setSheet(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [level]: prev.skills[level].filter(s => s !== skillToDelete)
            }
        }));
    };

    const handleRollSkill = (skillName, levelValue) => {
        const rolls = Array.from({ length: 4 }, () => Math.floor(Math.random() * 3) - 1);
        const rollTotal = rolls.reduce((a, b) => a + b, 0);
        const total = rollTotal + levelValue;

        Modal.info({
            title: `Rolling ${skillName}`,
            content: (
                <div style={{ textAlign: 'center' }}>
                    <div className="dice-display" style={{ justifyContent: 'center', marginBottom: 16 }}>
                        {rolls.map((r, i) => (
                            <span key={i} className="die" style={{ display: 'inline-flex' }}>
                                {r === 1 ? '+' : r === -1 ? '-' : '\u00A0'}
                            </span>
                        ))}
                    </div>
                    <p>Dice Total: {rollTotal > 0 ? `+${rollTotal}` : rollTotal}</p>
                    <p>Skill Level: {levelValue > 0 ? `+${levelValue}` : levelValue}</p>
                    <Title level={3}>Result: {total > 0 ? `+${total}` : total}</Title>
                </div>
            ),
            icon: <ThunderboltOutlined style={{ color: '#faad14' }} />,
            width: 400
        });
    };

    const skillLevels = [
        { label: 'Great (+4)', value: 4 },
        { label: 'Good (+3)', value: 3 },
        { label: 'Fair (+2)', value: 2 },
        { label: 'Average (+1)', value: 1 }
    ];

    const items = [
        {
            key: '1',
            label: t('general') || 'General',
            children: (
                <>
                    <Form.Item name="name" label={t('sheetName')} rules={[{ required: true, message: t('sheetNameRequired') || 'Please input sheet name!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="description" label={t('description')}>
                        <TextArea rows={4} />
                    </Form.Item>
                </>
            ),
        },
        {
            key: '2',
            label: t('aspects') || 'Aspects',
            children: (
                <>
                    <Form.Item label={t('highConcept')}>
                        <Input value={sheet.aspects.highConcept} onChange={(e) => setSheet({ ...sheet, aspects: { ...sheet.aspects, highConcept: e.target.value } })} />
                    </Form.Item>
                    <Form.Item label={t('trouble')}>
                        <Input value={sheet.aspects.trouble} onChange={(e) => setSheet({ ...sheet, aspects: { ...sheet.aspects, trouble: e.target.value } })} />
                    </Form.Item>
                    <Form.Item label="Aspect 3">
                        <Input value={sheet.aspects.aspect3} onChange={(e) => setSheet({ ...sheet, aspects: { ...sheet.aspects, aspect3: e.target.value } })} />
                    </Form.Item>
                    <Form.Item label="Aspect 4">
                        <Input value={sheet.aspects.aspect4} onChange={(e) => setSheet({ ...sheet, aspects: { ...sheet.aspects, aspect4: e.target.value } })} />
                    </Form.Item>
                    <Form.Item label="Aspect 5">
                        <Input value={sheet.aspects.aspect5} onChange={(e) => setSheet({ ...sheet, aspects: { ...sheet.aspects, aspect5: e.target.value } })} />
                    </Form.Item>
                </>
            ),
        },
        {
            key: '3',
            label: t('skills') || 'Skills',
            children: (
                <Row gutter={[16, 16]}>
                    {skillLevels.map(({ label, value }) => (
                        <Col span={24} md={12} key={label}>
                            <Card title={label} size="small">
                                <div style={{ display: 'flex', marginBottom: 10 }}>
                                    <Input
                                        placeholder="Add skill..."
                                        onPressEnter={(e) => {
                                            if (e.target.value) {
                                                const val = e.target.value;
                                                setSheet(prev => ({
                                                    ...prev,
                                                    skills: {
                                                        ...prev.skills,
                                                        [label]: [...(prev.skills[label] || []), val]
                                                    }
                                                }));
                                                e.target.value = '';
                                            }
                                        }}
                                    />
                                </div>
                                <List
                                    size="small"
                                    dataSource={sheet.skills[label] || []}
                                    renderItem={(skill) => (
                                        <SkillItem
                                            name={skill}
                                            level={value}
                                            onRoll={handleRollSkill}
                                            onDelete={() => handleDeleteSkill(label, skill)}
                                        />
                                    )}
                                />
                            </Card>
                        </Col>
                    ))}
                </Row>
            ),
        },
        {
            key: '4',
            label: t('stunts') || 'Stunts',
            children: (
                <Form.Item label={t('stunts')}>
                    <TextArea
                        rows={6}
                        value={sheet.stunts.description}
                        onChange={(e) => setSheet({ ...sheet, stunts: { ...sheet.stunts, description: e.target.value } })}
                    />
                </Form.Item>
            )
        },
        {
            key: '5',
            label: t('stressConsequences') || 'Stress & Consequences',
            children: (
                <Row gutter={16}>
                    <Col span={12}>
                        <Card title={t('physicalStress')} size="small">
                            {[1, 2, 3, 4].map(box => (
                                <Checkbox
                                    key={`phys-${box}`}
                                    checked={sheet.stress?.physical?.[box] || false}
                                    onChange={(e) => setSheet({ ...sheet, stress: { ...sheet.stress, physical: { ...sheet.stress.physical, [box]: e.target.checked } } })}
                                >
                                    {box}
                                </Checkbox>
                            ))}
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card title={t('mentalStress')} size="small">
                            {[1, 2, 3, 4].map(box => (
                                <Checkbox
                                    key={`ment-${box}`}
                                    checked={sheet.stress?.mental?.[box] || false}
                                    onChange={(e) => setSheet({ ...sheet, stress: { ...sheet.stress, mental: { ...sheet.stress.mental, [box]: e.target.checked } } })}
                                >
                                    {box}
                                </Checkbox>
                            ))}
                        </Card>
                    </Col>
                    <Col span={24} style={{ marginTop: 16 }}>
                        <Card title="Consequences" size="small">
                            <Form.Item label={`${t('mild')} (2)`}>
                                <Input value={sheet.consequences?.mild} onChange={(e) => setSheet({ ...sheet, consequences: { ...sheet.consequences, mild: e.target.value } })} />
                            </Form.Item>
                            <Form.Item label={`${t('moderate')} (4)`}>
                                <Input value={sheet.consequences?.moderate} onChange={(e) => setSheet({ ...sheet, consequences: { ...sheet.consequences, moderate: e.target.value } })} />
                            </Form.Item>
                            <Form.Item label={`${t('severe')} (6)`}>
                                <Input value={sheet.consequences?.severe} onChange={(e) => setSheet({ ...sheet, consequences: { ...sheet.consequences, severe: e.target.value } })} />
                            </Form.Item>
                        </Card>
                    </Col>
                </Row>
            )
        },
        {
            key: '6',
            label: t('extras') || 'Extras',
            children: (
                <Form.Item label={t('extras')}>
                    <TextArea
                        rows={6}
                        value={sheet.extras.description}
                        onChange={(e) => setSheet({ ...sheet, extras: { ...sheet.extras, description: e.target.value } })}
                    />
                </Form.Item>
            )
        },
        {
            key: '7',
            label: t('inventory') || 'Inventory',
            children: (
                <Form.Item label={t('inventory')}>
                    <TextArea
                        rows={6}
                        value={sheet.inventory.description}
                        onChange={(e) => setSheet({ ...sheet, inventory: { ...sheet.inventory, description: e.target.value } })}
                    />
                </Form.Item>
            )
        },
        {
            key: '8',
            label: t('equipment') || 'Equipment',
            children: (
                <Form.Item label={t('equipment')}>
                    <TextArea
                        rows={6}
                        value={sheet.equipment.description}
                        onChange={(e) => setSheet({ ...sheet, equipment: { ...sheet.equipment, description: e.target.value } })}
                    />
                </Form.Item>
            )
        }
    ];

    return (
        <div className="editor-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <Title level={2}>{isNew ? t('createNewSheet') : t('edit')}</Title>
                <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
                    {t('save')}
                </Button>
            </div>

            <Form form={form} layout="vertical">
                <Tabs defaultActiveKey="1" items={items} />
            </Form>

            <div style={{ marginTop: 24 }}>
                <DiceRoller />
            </div>
        </div>
    );
};

export default SheetEditor;
