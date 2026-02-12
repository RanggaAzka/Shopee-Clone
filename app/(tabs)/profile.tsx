import { router } from 'expo-router';
import {
    BadgePercent,
    Coins,
    CreditCard,
    MessageCircle,
    Package,
    RotateCcw,
    Settings,
    ShoppingCart,
    Star,
    Ticket,
    Truck,
    Wallet
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    Image,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type productsType = {
    id: number;
    image: string;
    price: number;
    category: string;
    description: string;
};

export default function Profile() {
    const [data, setData] = useState<productsType[]>([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(result => setData(result));
    }, []);

    return (
        <ScrollView contentContainerStyle={{
            paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
            backgroundColor: '#f5f5f5',
        }}>

            {/* ================= HEADER PROFILE ================= */}
            <View style={{ backgroundColor: '#ee4d2d', padding: 16 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}>Profile</Text>
                    <View style={{ flexDirection: 'row', gap: 16 }}>
                        <TouchableOpacity>
                            <Settings size={22} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <ShoppingCart size={22} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <MessageCircle size={22} color="#fff" />
                        </TouchableOpacity>

                    </View>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16 }}>
                    <Image
                        source={{ uri: 'https://i.pravatar.cc/100' }}
                        style={{ width: 56, height: 56, borderRadius: 28 }}
                    />
                    <View style={{ marginLeft: 12 }}>
                        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
                            Reza Ada Di Arab
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                            <View
                                style={{
                                    backgroundColor: '#fff',
                                    borderRadius: 12,
                                    paddingHorizontal: 8,
                                    paddingVertical: 2,
                                }}
                            >
                                <Text style={{ fontSize: 11, color: '#ee4d2d', fontWeight: '600' }}>
                                    Silver Member
                                </Text>
                            </View>
                            <Text style={{ color: '#fff', marginLeft: 10, fontSize: 12 }}>
                                Pengikut 3
                            </Text>
                            <Text style={{ color: '#fff', marginLeft: 10, fontSize: 12 }}>
                                Mengikuti 10
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* ================= PESANAN SAYA ================= */}
            <View
                style={{
                    backgroundColor: '#fff',
                    marginTop: 12,
                    paddingVertical: 16,
                }}
            >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 }}>
                    <Text style={{ fontWeight: '600', fontSize: 14 }}>Pesanan Saya</Text>
                    <TouchableOpacity>
                        <Text style={{ color: '#ee4d2d', fontSize: 13 }}>Lihat Riwayat</Text>
                    </TouchableOpacity>

                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 16,
                        paddingHorizontal: 16,
                    }}
                >
                    {[
                        { icon: <CreditCard size={22} color="#ee4d2d" />, label: 'Belum Bayar' },
                        { icon: <Package size={22} color="#ee4d2d" />, label: 'Dikemas' },
                        { icon: <Truck size={22} color="#ee4d2d" />, label: 'Dikirim' },
                        { icon: <Star size={22} color="#ee4d2d" />, label: 'Beri Penilaian' },
                        { icon: <RotateCcw size={22} color="#ee4d2d" />, label: 'Pengembalian' },
                    ].map((item, index) => (
                        <View key={index} style={{ alignItems: 'center', width: '20%' }}>
                            {item.icon}
                            <Text style={{ fontSize: 11, marginTop: 6, textAlign: 'center', color: '#555' }}>
                                {item.label}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* ================= MY WALLET ================= */}
            <View
                style={{
                    backgroundColor: '#fff',
                    marginTop: 12,
                    paddingVertical: 16,
                }}
            >
                <Text style={{ fontWeight: '600', fontSize: 14, paddingHorizontal: 16 }}>
                    Dompet Saya
                </Text>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 16,
                        paddingHorizontal: 16,
                    }}
                >
                    {[
                        { icon: <Wallet size={22} color="#ee4d2d" />, label: 'ShopeePay', value: 'Rp0' },
                        { icon: <Coins size={22} color="#ee4d2d" />, label: 'Koin Shopee', value: '0' },
                        { icon: <BadgePercent size={22} color="#ee4d2d" />, label: 'SPayLater', value: 'Aktif' },
                        { icon: <Ticket size={22} color="#ee4d2d" />, label: 'Voucher', value: 'Gunakan' },
                    ].map((item, index) => (
                        <View key={index} style={{ alignItems: 'center', width: '25%' }}>
                            {item.icon}
                            <Text style={{ fontSize: 11, marginTop: 6, color: '#555' }}>
                                {item.label}
                            </Text>
                            <Text style={{ fontSize: 11, color: '#ee4d2d', marginTop: 2 }}>
                                {item.value}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* ================= BELI LAGI ================= */}
            <View
                style={{
                    backgroundColor: '#fff',
                    marginTop: 12,
                    padding: 16,
                }}
            >
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginBottom: 12,
                    }}
                >
                    <Text style={{ fontWeight: '600', fontSize: 14 }}>Beli Lagi</Text>
                    <TouchableOpacity>
                        <Text style={{ color: '#ee4d2d', fontSize: 13 }}>Lihat Semua</Text>
                    </TouchableOpacity>

                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                    }}
                >
                    {data.slice(0, 6).map((products) => (
                        <Pressable
                            key={products.id}
                            onPress={() =>
                                router.push({
                                    pathname: "/detailproduct",
                                    params: { product: JSON.stringify(products) },
                                })
                            }
                            style={{ width: '48%' }}
                        >
                            <View
                                style={{
                                    backgroundColor: '#fff',
                                    borderRadius: 6,
                                    marginBottom: 12,
                                    overflow: 'hidden',
                                    borderWidth: 1,
                                    borderColor: '#eee',
                                }}
                            >
                                {/* Image */}
                                <View
                                    style={{
                                        backgroundColor: '#fafafa',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: 10,
                                    }}
                                >
                                    <Image
                                        source={{ uri: products.image }}
                                        style={{
                                            width: 110,
                                            height: 110,
                                            resizeMode: 'contain',
                                        }}
                                    />
                                </View>

                                {/* Info */}
                                <View style={{ padding: 10 }}>
                                    <Text
                                        style={{
                                            fontSize: 11,
                                            color: '#999',
                                            marginBottom: 4,
                                            textTransform: 'capitalize',
                                        }}
                                    >
                                        {products.category}
                                    </Text>

                                    <Text
                                        style={{
                                            fontSize: 15,
                                            fontWeight: 'bold',
                                            color: '#ee4d2d',
                                            marginBottom: 6,
                                        }}
                                    >
                                        ${products.price}
                                    </Text>

                                    <Text
                                        style={{
                                            fontSize: 12,
                                            color: '#555',
                                            lineHeight: 16,
                                        }}
                                        numberOfLines={2}
                                    >
                                        {products.description}
                                    </Text>
                                </View>
                            </View>
                        </Pressable>
                    ))}
                </View>
            </View>

        </ScrollView>
    );
}
