import { useVideoPlayer, VideoView } from 'expo-video';
import { Heart, MessageCircle, Plus, Share2, ShoppingBag } from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';

const { height, width } = Dimensions.get('window');

const reelsData = [
  {
    id: 1,
    video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    title: 'Tas keren harga murah!',
    shop: 'Toko Fashion Murah',
    avatar: 'https://i.pravatar.cc/100?img=1',
    product: {
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
      price: '$109.95',
      name: 'Fjallraven Backpack',
    },
  },
  {
    id: 2,
    video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    title: 'Jam elegan buat harian',
    shop: 'Jam Premium Store',
    avatar: 'https://i.pravatar.cc/100?img=2',
    product: {
      image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg',
      price: '$99.99',
      name: 'Mens Casual Watch',
    },
  },
];


// ================== ITEM COMPONENT ==================
function ReelItem({ item }: { item: typeof reelsData[number] }) {
  const [isLiked, setIsLiked] = useState(false);

  const player = useVideoPlayer(item.video, (player) => {
    player.loop = true;
    player.play();
  });

  return (
    <View style={{ height, width, backgroundColor: '#000' }}>
      {/* Video */}
      <VideoView
        style={{ height, width }}
        player={player}
        allowsFullscreen={false}
        allowsPictureInPicture={false}
      />

      {/* Overlay UI */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          padding: 16,
        }}
      >
        {/* Product Card */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            padding: 10,
            marginBottom: 12,
          }}
        >
          <Image
            source={{ uri: item.product.image }}
            style={{ width: 48, height: 48, borderRadius: 8 }}
          />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ fontSize: 12, fontWeight: '600' }} numberOfLines={1}>
              {item.product.name}
            </Text>
            <Text style={{ fontSize: 13, fontWeight: '700', color: '#ee4d2d', marginTop: 2 }}>
              {item.product.price}
            </Text>
          </View>
          <TouchableOpacity
            style={{
              backgroundColor: '#ee4d2d',
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 20,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>
              Beli
            </Text>
          </TouchableOpacity>
        </View>

        {/* Title & Shop */}
        <View style={{ marginBottom: 85 }}>
          <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600' }}>
            {item.title}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <Image
              source={{ uri: item.avatar }}
              style={{ width: 36, height: 36, borderRadius: 18 }}
            />
            <Text style={{ color: '#fff', marginLeft: 8, fontSize: 13 }}>
              {item.shop}
            </Text>
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: '#fff',
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 16,
                marginLeft: 10,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 12 }}>Follow</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Right Action Buttons */}
      <View
        style={{
          position: 'absolute',
          right: 12,
          bottom: 280,
          alignItems: 'center',
        }}
      >
        <TouchableOpacity
          onPress={() => setIsLiked((prev) => !prev)}
          style={{ marginBottom: 4, alignItems: 'center' }}
        >
          <Heart
            size={28}
            color={isLiked ? '#ff2d55' : '#fff'}
            fill={isLiked ? '#ff2d55' : 'none'}
          />
          <Text style={{ color: '#fff', fontSize: 12, marginTop: 4 }}>
            {isLiked ? 1 : 0}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={{ marginBottom: 20 }}>
          <MessageCircle size={28} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={{ marginBottom: 20 }}>
          <Share2 size={28} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity>
          <ShoppingBag size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Add Button */}
      <View
        style={{
          position: 'absolute',
          top: 50,
          right: 16,
          backgroundColor: '#ee4d2d',
          borderRadius: 20,
          padding: 8,
        }}
      >
        <Plus size={20} color="#fff" />
      </View>
    </View>
  );
}

// ================== MAIN COMPONENT ==================
export default function ReelsShopee() {
  return (
    <FlatList
      data={reelsData}
      keyExtractor={(item) => item.id.toString()}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      snapToInterval={height}
      decelerationRate="fast"
      renderItem={({ item }) => <ReelItem item={item} />}
    />
  );
}
