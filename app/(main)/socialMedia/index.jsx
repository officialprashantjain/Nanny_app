import React, { useState, memo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { CustomImage as Image } from '../../../components/CustomImage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../constants/color';
import { fonts } from '../../../constants/font';
import { AntDesign, Ionicons, Feather, Entypo, FontAwesome } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withSequence, withTiming } from 'react-native-reanimated';


const { width } = Dimensions.get('window');

const DUMMY_POSTS = [
  {
    id: '1',
    user: {
      name: 'Dr. Sarah Wilson',
      avatar: require('../../../assets/icons/nanny-image.svg'),
      role: 'Pediatrician'
    },
    image: require('../../../assets/icons/post3.png'),
    likes: 124,
    comments: 18,
    shares: 5,
    imageRatio: 1,
    caption: 'Essential tips for your baby\'s first month. Remember to keep a consistent sleep schedule! 👶✨',
    time: '2 hours ago'
  },
  {
    id: '2',
    user: {
      name: 'Priya Sharma',
      avatar: require('../../../assets/icons/expert-image.svg'),
      role: 'Parent'
    },
    image: require('../../../assets/icons/post2.svg'),
    likes: 89,
    comments: 12,
    shares: 3,
    imageRatio: 1.5,
    caption: 'Finally tried the sensory play activities from the last webinar. The kids loved it! Highly recommend the course.',
    time: '5 hours ago'
  },
  {
    id: '3',
    user: {
      name: 'Dr. Sarah Wilson',
      avatar: require('../../../assets/icons/nanny-image.svg'),
      role: 'Pediatrician'
    },
    image: require('../../../assets/icons/post3.png'),
    likes: 124,
    comments: 18,
    shares: 5,
    imageRatio: 1,
    caption: 'Essential tips for your baby\'s first month. Remember to keep a consistent sleep schedule! 👶✨',
    time: '2 hours ago'
  },
];

const PostItem = memo(({ item, toggleLike }) => {
  const scale = useSharedValue(1);
  const [aspectRatio, setAspectRatio] = useState(item.imageRatio || 1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const handleLike = () => {
    toggleLike(item.id);
    scale.value = withSequence(
      withTiming(1.3, { duration: 300 }),
      withTiming(1, { duration: 300 })
    );
  };

  const lastTap = useSharedValue(0);
  const onDoubleTap = () => {
    const now = Date.now();
    if (now - lastTap.value < 300) {
      if (!item.isLiked) {
        handleLike();
      }
    }
    lastTap.value = now;
  };

  return (
    <View style={styles.postContainer}>
      <View style={styles.postHeader}>
        <View style={styles.userInfo}>
          <Image source={item.user.avatar} style={styles.avatar} contentFit="cover" />
          <View>
            <Text style={styles.userName}>{item.user.name}</Text>
            <Text style={styles.userRole}>{item.user.role} • {item.time}</Text>
          </View>
        </View>
        <View style={styles.topleftContaner}>
          {/* <TouchableOpacity>
            <Text>Follow</Text>
          </TouchableOpacity> */}
          
              <TouchableOpacity>
          <Entypo name="dots-three-vertical" size={20} color={colors.description} />
        </TouchableOpacity>
        </View>
        
    
      </View>

      <TouchableOpacity onPress={onDoubleTap} >
        <Image
          source={item.image}
          style={{ width: width, height: width / aspectRatio }}
          contentFit="cover"
          onLoad={(e) => {
            const { width: w, height: h } = e.source;
            setAspectRatio(w / h);
          }}
        />
      </TouchableOpacity>

      <View style={styles.actionSection}>
        <View style={styles.mainActions}>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={handleLike}
            activeOpacity={0.7}
          >
            <Animated.View style={animatedStyle}>
              <FontAwesome 
                name={item.isLiked ? "heart" : "heart-o"} 
                size={24} 
                color={item.isLiked ? colors.primary : colors.description} 
              />
            </Animated.View>
            <Text style={[styles.actionText, item.isLiked && { color: colors.primary }]}>{item.likes}</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="chatbubble-outline" size={24} color={colors.description} />
            <Text style={styles.actionText}>{item.comments}</Text>
          </TouchableOpacity> */}
          <TouchableOpacity style={styles.actionButton}>
            <Feather name="send" size={24} color={colors.description} />
             <Text style={styles.actionText}>{item.shares}</Text>
          </TouchableOpacity> 
        </View>
      </View>

      <View style={styles.contentSection}>
        <Text style={styles.captionText}>
          <Text style={styles.captionUser}>{item.user.name.split(' ')[0]} </Text>
          {item.caption}
        </Text>
      </View>
    </View>
  );
});

export default function SocialMediaFeed() {
  const [posts, setPosts] = useState(DUMMY_POSTS);

  const toggleLike = (postId) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ParentHub</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIconButton}>
            {/* <AntDesign name="plussquareo" size={24} color={colors.primary} /> */}
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIconButton}>
            <Ionicons name="notifications-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={posts}
        renderItem={({ item }) => <PostItem item={item} toggleLike={toggleLike} />}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedList}
        removeClippedSubviews={true}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={10}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colors.background,
  },
  topleftContaner:{
    gap:20,
        flexDirection: 'row',


  },
  headerTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconButton: {
    marginLeft: 20,
  },
  headerIcon: {
    width: 24,
    height: 24,
  },
  feedList: {
    paddingBottom: 80,
  },
  postContainer: {
    backgroundColor: colors.backgroundColor,
    marginBottom: 15,
    paddingBottom: 15,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  userName: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: '700',
    color: colors.description,
  },
  userRole: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
  },
  moreIcon: {
    width: 20,
    height: 20,
  },
  postImage: {
    width: width,
    height: width,
 aspectRatio: 1
  },
  actionSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  mainActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    width: 24,
    height: 24,
  },
  actionText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    marginLeft: 5,
    fontWeight: '500',
  },
  contentSection: {
    paddingHorizontal: 12,
  },
  likesText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.description,
    marginBottom: 5,
  },
  captionText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 20,
  },
  captionUser: {
    fontWeight: 'bold',
  },
});
