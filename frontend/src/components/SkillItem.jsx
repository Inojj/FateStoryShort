import React from 'react';
import { Button, Tag, Tooltip } from 'antd';
import { DeleteOutlined, ThunderboltOutlined } from '@ant-design/icons';

const SkillItem = ({ name, level, onRoll, onDelete }) => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <Tooltip title="Click to roll">
                <Button
                    type="default"
                    icon={<ThunderboltOutlined />}
                    onClick={() => onRoll(name, level)}
                    style={{ flex: 1, textAlign: 'left', justifyContent: 'flex-start' }}
                >
                    {name} ({level > 0 ? `+${level}` : level})
                </Button>
            </Tooltip>
            <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => onDelete(name)}
                style={{ marginLeft: 8 }}
            />
        </div>
    );
};

export default SkillItem;
