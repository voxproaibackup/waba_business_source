import React, { useState, useMemo } from "react";
import { SearchOutlined, UserOutlined, PhoneOutlined, MessageOutlined } from "@ant-design/icons";
import { Avatar, Empty, Typography, Card, Badge } from "antd";

const { Text, Title } = Typography;

const ContactList = ({
  selectedAgent,
  selectedContact,
  setSelectedContact,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Handle case when no agent is selected
  if (!selectedAgent) {
    return (
      <div style={{
        width: 400,
        background: '#fff',
        borderRight: '1px solid #f0f0f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        height: 'calc(100vh - 200px)'
      }}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <Text type="secondary" style={{ fontSize: '15px' }}>
              Select an agent to view their contacts
            </Text>
          }
        />
      </div>
    );
  }

  const filteredContacts = useMemo(() => {
    if (!selectedAgent?.contacts || selectedAgent.contacts.length === 0) {
      return [];
    }
    return selectedAgent.contacts.filter((contact) => {
      const matchesSearch =
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (contact.email && contact.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (contact.phone && contact.phone.includes(searchTerm));
      return matchesSearch;
    });
  }, [selectedAgent?.contacts, searchTerm]);

  return (
    <div style={{
      width: 400,
      background: '#fff',
      borderRight: '1px solid #f0f0f0',
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 200px)'
    }}>
      {/* Modern Header Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px',
        borderRadius: '0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Avatar
              size={56}
              src={selectedAgent.avatar}
              icon={<UserOutlined />}
              style={{
                border: '3px solid rgba(255,255,255,0.3)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: -2,
              right: -2,
              width: 18,
              height: 18,
              borderRadius: '50%',
              border: '3px solid #fff',
              background: selectedAgent.status === "online" ? '#52c41a' :
                          selectedAgent.status === "busy" ? '#ff4d4f' :
                          selectedAgent.status === "away" ? '#faad14' : '#d9d9d9',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Title level={5} style={{ color: '#fff', margin: 0, marginBottom: '4px' }}>
              {selectedAgent.name}
            </Title>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                padding: '2px 10px',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                borderRadius: '12px',
                fontSize: '12px',
                color: '#fff',
                fontWeight: 500
              }}>
                {selectedAgent.department}
              </span>
              <span style={{
                padding: '2px 10px',
                background: 'rgba(255, 255, 255, 0.25)',
                borderRadius: '12px',
                fontSize: '11px',
                color: '#fff',
                textTransform: 'capitalize'
              }}>
                {selectedAgent.status}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '12px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>
              {selectedAgent.totalContacts}
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
              Total Contacts
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>
              {selectedAgent.activeChats}
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
              Active Chats
            </div>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div style={{ padding: '16px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
        <div style={{ position: 'relative' }}>
          <SearchOutlined style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#8c8c8c',
            fontSize: '16px'
          }} />
          <input
            type="text"
            placeholder="Search contacts by name, email or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              paddingLeft: 40,
              paddingRight: 16,
              paddingTop: 10,
              paddingBottom: 10,
              background: '#fff',
              border: '1px solid #d9d9d9',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              transition: 'all 0.3s'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#25D366';
              e.target.style.boxShadow = '0 0 0 2px rgba(37, 211, 102, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#d9d9d9';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
      </div>

      {/* Contact List */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '8px'
      }}
      className="thin-scrollbar"
      >
        {filteredContacts.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredContacts.map((contact) => (
              <Card
                key={contact.id}
                size="small"
                hoverable
                onClick={() => setSelectedContact(contact)}
                style={{
                  cursor: 'pointer',
                  borderRadius: '10px',
                  border: selectedContact?.id === contact.id
                    ? '2px solid #25D366'
                    : '1px solid #e8e8e8',
                  background: selectedContact?.id === contact.id
                    ? 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)'
                    : '#fff',
                  transition: 'all 0.3s ease',
                  boxShadow: selectedContact?.id === contact.id
                    ? '0 4px 12px rgba(37, 211, 102, 0.15)'
                    : '0 1px 3px rgba(0,0,0,0.05)'
                }}
                bodyStyle={{ padding: '12px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {/* Avatar with Status Badge */}
                  <div style={{ position: 'relative' }}>
                    <Avatar
                      size={44}
                      src={contact.avatar}
                      icon={<UserOutlined />}
                      style={{
                        border: '2px solid #fff',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: -2,
                      right: -2,
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      border: '2px solid #fff',
                      background: contact.status === "active" ? '#52c41a' :
                                contact.status === "away" ? '#faad14' : '#d9d9d9',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }} />
                  </div>

                  {/* Contact Details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '4px' }}>
                      <Text strong style={{ fontSize: '14px', color: '#262626' }}>
                        {contact.name}
                      </Text>
                      {contact.unreadCount > 0 && (
                        <Badge
                          count={contact.unreadCount}
                          style={{
                            background: '#52c41a',
                            boxShadow: '0 2px 4px rgba(82, 196, 26, 0.3)'
                          }}
                        />
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                      <PhoneOutlined style={{ fontSize: '12px', color: '#8c8c8c' }} />
                      <Text style={{ fontSize: '12px', color: '#595959' }}>
                        {contact.phone}
                      </Text>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MessageOutlined style={{ fontSize: '12px', color: '#8c8c8c' }} />
                        <Text style={{ fontSize: '12px', color: '#595959' }}>
                          {contact.totalMessages} messages
                        </Text>
                      </div>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontWeight: 500,
                        textTransform: 'capitalize',
                        background: contact.status === "active" ? '#f6ffed' :
                                   contact.status === "inactive" ? '#fafafa' : '#fff7e6',
                        color: contact.status === "active" ? '#52c41a' :
                              contact.status === "inactive" ? '#8c8c8c' : '#fa8c16',
                        border: `1px solid ${
                          contact.status === "active" ? '#b7eb8f' :
                          contact.status === "inactive" ? '#d9d9d9' : '#ffd591'
                        }`
                      }}>
                        {contact.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <UserOutlined style={{ fontSize: 48, color: '#d9d9d9', marginBottom: 16 }} />
            <Title level={5} style={{ color: '#8c8c8c', marginBottom: '8px' }}>
              No contacts found
            </Title>
            <Text type="secondary">
              {searchTerm ? 'Try adjusting your search terms' : 'This agent has no contacts yet'}
            </Text>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactList;
