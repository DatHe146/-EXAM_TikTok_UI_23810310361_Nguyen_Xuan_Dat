import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, Image, Dimensions, TouchableOpacity, 
  Modal, FlatList, TextInput, KeyboardAvoidingView, Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// --- DỮ LIỆU MẪU ---
const followingVideo = {
  id: '1',
  user: '@karennne',
  caption: '#avicii #wflove\n🎵 Avicii - Waiting For Love (ft. ...)',
  likes: '4445',
  comments: '64',
  bgImage: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1000&auto=format&fit=crop',
  avatar: 'https://i.pravatar.cc/150?img=47'
};

const forYouVideo = {
  id: '2',
  user: '@craig_love',
  caption: 'The most satisfying Job #fyp #satisfying #roadmarking\n🎵 Roddy Roundicch - The Rou...',
  likes: '328.7K',
  comments: '578',
  bgImage: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f92e?q=80&w=1000&auto=format&fit=crop',
  avatar: 'https://i.pravatar.cc/150?img=11'
};

const dummyComments = [
  { id: '1', name: 'martini_rond', time: '22h', text: 'How neatly I write the date in my book', likes: '8098', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: '2', name: 'maxjacobson', time: '22h', text: 'Now that\'s a skill very talented', likes: '8098', avatar: 'https://i.pravatar.cc/150?img=13' },
  { id: '3', name: 'zackjohn', time: '22h', text: 'Doing this would make me so anxious', likes: '8098', avatar: 'https://i.pravatar.cc/150?img=14' },
];

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<'following' | 'foryou'>('foryou');
  const [isCommentVisible, setCommentVisible] = useState(false);

  const currentVideo = activeTab === 'following' ? followingVideo : forYouVideo;

  return (
    <View style={styles.container}>
      {/* 1. NỀN VIDEO */}
      <Image source={{ uri: currentVideo.bgImage }} style={styles.videoBackground} />
      <View style={styles.darkOverlay} />

      <SafeAreaView style={styles.safeArea}>
        {/* 2. TOP TABS (Following | For You) */}
        <View style={styles.topTabs}>
          <TouchableOpacity onPress={() => setActiveTab('following')}>
            <Text style={[styles.tabText, activeTab === 'following' && styles.activeTabText]}>Following</Text>
          </TouchableOpacity>
          <Text style={styles.tabSeparator}> | </Text>
          <TouchableOpacity onPress={() => setActiveTab('foryou')}>
            <Text style={[styles.tabText, activeTab === 'foryou' && styles.activeTabText]}>For You</Text>
          </TouchableOpacity>
        </View>

        {/* 3. NỘI DUNG OVERLAY TRÊN VIDEO */}
        <View style={styles.contentOverlay}>
          {/* Cột trái: Thông tin bài viết */}
          <View style={styles.bottomInfo}>
            <Text style={styles.userName}>{currentVideo.user}</Text>
            <Text style={styles.caption}>{currentVideo.caption}</Text>
          </View>

          {/* Cột phải: Các nút tương tác */}
          <View style={styles.rightButtons}>
            <View style={styles.avatarContainer}>
              <Image source={{ uri: currentVideo.avatar }} style={styles.avatar} />
              <View style={styles.followButton}>
                <Ionicons name="add" size={12} color="#fff" />
              </View>
            </View>

            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="heart" size={35} color="#fff" />
              <Text style={styles.actionText}>{currentVideo.likes}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={() => setCommentVisible(true)}>
              <FontAwesome name="commenting" size={35} color="#fff" />
              <Text style={styles.actionText}>{currentVideo.comments}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <FontAwesome name="share" size={35} color="#fff" />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>

            <View style={styles.musicDisc}>
              <Image source={{ uri: currentVideo.avatar }} style={styles.discImage} />
            </View>
          </View>
        </View>
      </SafeAreaView>

      {/* 4. MÀN HÌNH COMMENTS (Modal trượt từ dưới lên) */}
      <Modal visible={isCommentVisible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.commentContainer}>
            {/* Header Comment */}
            <View style={styles.commentHeader}>
              <Text style={styles.commentCount}>{currentVideo.comments} comments</Text>
              <TouchableOpacity onPress={() => setCommentVisible(false)} style={styles.closeComment}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            {/* List Comment */}
            <FlatList
              data={dummyComments}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <View style={styles.commentItem}>
                  <Image source={{ uri: item.avatar }} style={styles.commentAvatar} />
                  <View style={styles.commentContent}>
                    <Text style={styles.commentName}>{item.name}</Text>
                    <Text style={styles.commentText}>{item.text} <Text style={styles.commentTime}>{item.time}</Text></Text>
                  </View>
                  <View style={styles.commentLike}>
                    <Ionicons name="heart-outline" size={20} color="#888" />
                    <Text style={styles.commentLikeCount}>{item.likes}</Text>
                  </View>
                </View>
              )}
            />

            {/* Input Comment */}
            <View style={styles.commentInputContainer}>
              <TextInput placeholder="Add comment..." style={styles.commentInput} placeholderTextColor="#888" />
              <View style={styles.inputIcons}>
                <Ionicons name="at" size={24} color="#000" style={{ marginRight: 15 }} />
                <Ionicons name="happy-outline" size={24} color="#000" />
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  videoBackground: { width: '100%', height: '100%', position: 'absolute' },
  darkOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.2)' },
  safeArea: { flex: 1 },
  
  // Top Tabs
  topTabs: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  tabText: { fontSize: 18, color: 'rgba(255,255,255,0.6)', fontWeight: '600' },
  activeTabText: { color: '#fff', fontWeight: 'bold' },
  tabSeparator: { color: 'rgba(255,255,255,0.4)', fontSize: 18, marginHorizontal: 10 },

  // Overlay Content (Bottom & Right)
  contentOverlay: { flex: 1, flexDirection: 'row', paddingBottom: 70 }, // 70px để tránh Bottom Tab
  bottomInfo: { flex: 1, justifyContent: 'flex-end', paddingLeft: 15, paddingBottom: 20 },
  userName: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  caption: { color: '#fff', fontSize: 14, lineHeight: 20 },
  
  // Right Icons
  rightButtons: { width: 70, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 20 },
  avatarContainer: { marginBottom: 25, alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, borderWidth: 1, borderColor: '#fff' },
  followButton: { position: 'absolute', bottom: -8, backgroundColor: '#EF2B50', borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  actionButton: { alignItems: 'center', marginBottom: 25 },
  actionText: { color: '#fff', marginTop: 5, fontSize: 12, fontWeight: '500' },
  musicDisc: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  discImage: { width: 30, height: 30, borderRadius: 15 },

  // Modal Comments
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  commentContainer: { backgroundColor: '#fff', height: height * 0.65, borderTopLeftRadius: 15, borderTopRightRadius: 15 },
  commentHeader: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  commentCount: { fontSize: 16, fontWeight: 'bold' },
  closeComment: { position: 'absolute', right: 15 },
  commentItem: { flexDirection: 'row', padding: 15 },
  commentAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 15 },
  commentContent: { flex: 1 },
  commentName: { color: '#666', fontSize: 13, fontWeight: 'bold', marginBottom: 5 },
  commentText: { color: '#000', fontSize: 14, lineHeight: 20 },
  commentTime: { color: '#999', fontSize: 12 },
  commentLike: { alignItems: 'center', marginLeft: 10 },
  commentLikeCount: { color: '#888', fontSize: 12, marginTop: 2 },
  commentInputContainer: { flexDirection: 'row', alignItems: 'center', padding: 15, borderTopWidth: 1, borderTopColor: '#eee', backgroundColor: '#fff' },
  commentInput: { flex: 1, backgroundColor: '#f5f5f5', borderRadius: 20, paddingHorizontal: 15, height: 40, marginRight: 15 },
  inputIcons: { flexDirection: 'row' }
});