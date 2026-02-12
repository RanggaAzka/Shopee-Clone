import { Bell, Gift, Truck } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

const tabs = ['Semua', 'Promo', 'Pesanan', 'Sistem'];

const notificationsData = [
  {
    id: 1,
    type: 'Promo',
    title: 'Flash Sale 2.2!',
    message: 'Diskon hingga 90% khusus hari ini. Jangan sampai ketinggalan!',
    time: '2 jam lalu',
    icon: Gift,
    unread: true,
  },
  {
    id: 2,
    type: 'Pesanan',
    title: 'Pesananmu sedang dikirim',
    message: 'Pesanan #INV123456 sedang dalam perjalanan.',
    time: '5 jam lalu',
    icon: Truck,
    unread: true,
  },
  {
    id: 3,
    type: 'Sistem',
    title: 'Keamanan Akun',
    message: 'Kami mendeteksi login dari perangkat baru.',
    time: 'Kemarin',
    icon: Bell,
    unread: false,
  },
  {
    id: 4,
    type: 'Promo',
    title: 'Voucher Gratis Ongkir',
    message: 'Gunakan voucher ini sebelum masa berlaku habis!',
    time: '2 hari lalu',
    icon: Gift,
    unread: false,
  },
];

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('Semua');

  const filteredNotifications =
    activeTab === 'Semua'
      ? notificationsData
      : notificationsData.filter((item) => item.type === activeTab);

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: '#ee4d2d',
          paddingTop:
            Platform.OS === 'ios'
              ? 50
              : (StatusBar.currentHeight ?? 24) + 12,
          paddingBottom: 12,
          paddingHorizontal: 16,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700', textAlign: 'center' }}>
          Notifikasi
        </Text>
      </View>

      {/* Tabs */}
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: '#fff',
          borderBottomWidth: 0.5,
          borderColor: '#eee',
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                flex: 1,
                alignItems: 'center',
                paddingVertical: 12,
                borderBottomWidth: isActive ? 2 : 0,
                borderColor: '#ee4d2d',
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: isActive ? '700' : '500',
                  color: isActive ? '#ee4d2d' : '#777',
                }}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Notification List */}
      <ScrollView>
        {filteredNotifications.map((item) => {
          const Icon = item.icon;
          return (
            <TouchableOpacity
              key={item.id}
              style={{
                backgroundColor: '#fff',
                padding: 14,
                borderBottomWidth: 0.5,
                borderColor: '#eee',
                flexDirection: 'row',
                alignItems: 'flex-start',
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: '#fff3ee',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}
              >
                <Icon size={20} color="#ee4d2d" />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: item.unread ? '700' : '500',
                    color: '#222',
                  }}
                >
                  {item.title}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: '#666',
                    marginTop: 4,
                    lineHeight: 16,
                  }}
                  numberOfLines={2}
                >
                  {item.message}
                </Text>
                <Text style={{ fontSize: 11, color: '#999', marginTop: 6 }}>
                  {item.time}
                </Text>
              </View>

              {item.unread && (
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#ee4d2d',
                    marginLeft: 8,
                    marginTop: 6,
                  }}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
