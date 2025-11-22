import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const DiceRoller = () => {
    const [history, setHistory] = useState([]);
    const { t } = useLanguage();

    const rollDice = () => {
        const rolls = Array.from({ length: 4 }, () => Math.floor(Math.random() * 3) - 1);
        const total = rolls.reduce((a, b) => a + b, 0);
        const result = {
            rolls,
            total,
            timestamp: new Date().toLocaleTimeString()
        };
        setHistory([result, ...history]);
    };

    const clearHistory = () => {
        setHistory([]);
    };

    const renderDie = (val) => {
        if (val === -1) return '-';
        if (val === 0) return ' ';
        if (val === 1) return '+';
    };

    return (
        <div className="dice-roller">
            <h3>{t('diceRoller')}</h3>
            <button onClick={rollDice} className="roll-btn">{t('roll')}</button>

            {history.length > 0 && (
                <div className="last-roll">
                    <div className="dice-display">
                        {history[0].rolls.map((r, i) => (
                            <span key={i} className="die">{renderDie(r)}</span>
                        ))}
                    </div>
                    <div className="total-display">{t('total')}: {history[0].total}</div>
                </div>
            )}

            <div className="history-section">
                <h4>{t('history')} <button onClick={clearHistory} className="clear-btn">x</button></h4>
                <ul className="history-list">
                    {history.map((h, i) => (
                        <li key={i}>
                            <span className="timestamp">{h.timestamp}</span>:
                            [{h.rolls.map(renderDie).join('')}] =
                            <strong>{h.total > 0 ? `+${h.total}` : h.total}</strong>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default DiceRoller;
