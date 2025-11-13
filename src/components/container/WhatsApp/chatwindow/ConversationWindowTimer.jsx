import React, { useState, useEffect } from 'react';
import { Badge, Tooltip } from 'antd';
import { ClockCircleOutlined, WarningOutlined } from '@ant-design/icons';

/**
 * ConversationWindowTimer Component
 *
 * Displays the remaining time in the 24-hour WhatsApp conversation window.
 * Shows real-time countdown and billing warnings.
 *
 * @param {Object} contact - Contact object containing last message timestamp
 */
const ConversationWindowTimer = ({ contact }) => {
  const [timeStatus, setTimeStatus] = useState('');
  const [isExpired, setIsExpired] = useState(false);
  const [hoursRemaining, setHoursRemaining] = useState(24);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const lastMessageTime = contact?.last_message_at || contact?.last_message_timestamp || contact?.lastMessageAt;

      if (!lastMessageTime) {
        // No previous messages
        setTimeStatus('No messages yet');
        setIsExpired(false);
        setHoursRemaining(24);
        setShowWarning(false);
        return;
      }

      const now = new Date();
      const lastMessage = new Date(lastMessageTime);
      const hoursSinceLastMessage = (now - lastMessage) / (1000 * 60 * 60);
      const remaining = Math.max(0, 24 - hoursSinceLastMessage);

      setHoursRemaining(remaining);
      setShowWarning(remaining < 2 && remaining > 0); // Warning when < 2 hours

      if (remaining <= 0) {
        setTimeStatus('Expired - Template Required');
        setIsExpired(true);
      } else {
        const hours = Math.floor(remaining);
        const minutes = Math.floor((remaining - hours) * 60);

        if (hours === 0) {
          setTimeStatus(`${minutes}m remaining`);
        } else {
          setTimeStatus(`${hours}h ${minutes}m remaining`);
        }
        setIsExpired(false);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [contact?.last_message_at, contact?.last_message_timestamp, contact?.lastMessageAt]);

  // Don't show anything if no contact selected
  if (!contact) {
    return null;
  }

  return (
    <div
      style={{
        padding: '10px 14px',
        background: isExpired
          ? 'linear-gradient(135deg, #fff2e8 0%, #ffe7ba 100%)'
          : showWarning
          ? 'linear-gradient(135deg, #fff9e6 0%, #ffe58f 100%)'
          : 'linear-gradient(135deg, #f6ffed 0%, #d9f7be 100%)',
        borderLeft: `4px solid ${isExpired ? '#fa8c16' : showWarning ? '#faad14' : '#52c41a'}`,
        borderRadius: '8px',
        marginBottom: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isExpired ? (
            <WarningOutlined style={{ fontSize: 16, color: '#fa8c16' }} />
          ) : (
            <ClockCircleOutlined style={{ fontSize: 16, color: showWarning ? '#faad14' : '#52c41a' }} />
          )}
          <span style={{ fontSize: 12, color: '#666', fontWeight: 500 }}>
            Conversation Window
          </span>
        </div>

        <Tooltip
          title={
            isExpired
              ? 'The 24-hour window has expired. You must use a pre-approved template. Template messages will incur charges.'
              : showWarning
              ? 'Conversation window is about to expire. Send messages now to avoid using templates.'
              : 'You can send free messages within this window.'
          }
        >
          <Badge
            status={isExpired ? 'error' : showWarning ? 'warning' : 'success'}
            text=""
          />
        </Tooltip>
      </div>

      <div
        style={{
          fontSize: 14,
          fontWeight: 'bold',
          color: isExpired ? '#fa8c16' : showWarning ? '#faad14' : '#52c41a',
          marginTop: 4,
        }}
      >
        {timeStatus}
      </div>

      {isExpired && (
        <div
          style={{
            fontSize: 11,
            color: '#ff4d4f',
            marginTop: 6,
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <WarningOutlined style={{ fontSize: 11 }} />
          Template messages will incur charges
        </div>
      )}

      {showWarning && !isExpired && (
        <div
          style={{
            fontSize: 11,
            color: '#faad14',
            marginTop: 6,
            fontWeight: 500,
          }}
        >
          ⚠️ Window expiring soon - send messages now!
        </div>
      )}

      {/* Visual progress bar */}
      <div
        style={{
          marginTop: 8,
          height: 4,
          background: '#f0f0f0',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(hoursRemaining / 24) * 100}%`,
            background: isExpired
              ? '#fa8c16'
              : showWarning
              ? '#faad14'
              : 'linear-gradient(90deg, #52c41a 0%, #95de64 100%)',
            transition: 'width 1s ease',
          }}
        />
      </div>
    </div>
  );
};

export default ConversationWindowTimer;
