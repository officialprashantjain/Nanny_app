import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Colors } from "../constants/colors";
import { Fonts } from "../constants/fonts";

// Try to import expo-video safely
let VideoView, useVideoPlayer;
try {
  const ExpoVideo = require("expo-video");
  VideoView = ExpoVideo.VideoView;
  useVideoPlayer = ExpoVideo.useVideoPlayer;
} catch (e) {
  console.warn("Expo Video module not found or failed to load:", e);
}

import { S3_BASE_URL } from "../constants/config";

const { width } = Dimensions.get("window");

const SPEED_OPTIONS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

export default function CustomVideoPlayer({ style, videoUrl, poster }) {
  // If expo-video is missing, show a fallback
  if (!VideoView || !useVideoPlayer) {
    return (
      <View style={[styles.container, style, styles.fallbackContainer]}>
        <Ionicons name="videocam-off-outline" size={40} color={Colors.white} />
        <Text style={styles.fallbackText}>
          Video player unavailable.{"\n"}Please rebuild the app to link native
          modules.
        </Text>
      </View>
    );
  }

  let finalVideoUrl = videoUrl;
  if (finalVideoUrl && !finalVideoUrl.startsWith('http')) {
    finalVideoUrl = `${S3_BASE_URL}${finalVideoUrl}`;
  }

  let player;
  try {
    player = useVideoPlayer(finalVideoUrl || "", (player) => {
      player.loop = true;
      if (finalVideoUrl) player.play();
    });
  } catch (e) {
    return (
      <View style={[styles.container, style, styles.fallbackContainer]}>
        <Ionicons name="alert-circle-outline" size={40} color={Colors.white} />
        <Text style={styles.fallbackText}>
          Failed to initialize video player.
        </Text>
      </View>
    );
  }

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);

  useEffect(() => {
    if (!player) return;

    const subscription = player.addListener("play", () => setIsPlaying(true));
    const subscription2 = player.addListener("pause", () =>
      setIsPlaying(false),
    );

    const interval = setInterval(() => {
      if (player) {
        setCurrentTime(player.currentTime);
        if (duration === 0 && player.duration > 0) {
          setDuration(player.duration);
        }
      }
    }, 500);

    return () => {
      subscription.remove();
      subscription2.remove();
      clearInterval(interval);
    };
  }, [player, duration]);

  const togglePlay = () => {
    if (!player) return;
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      videoRef.current.enterFullscreen();
    }
  };

  const handleSpeedChange = (speed) => {
    if (!player) return;
    player.playbackRate = speed;
    setPlaybackSpeed(speed);
    setShowSettings(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (event) => {
    if (!player) return;
    const { locationX } = event.nativeEvent;
    const seekTo = (locationX / (width - 40)) * duration;
    player.currentTime = seekTo;
  };

  return (
    <View style={[styles.container, style]}>
      <VideoView
        ref={videoRef}
        style={styles.video}
        player={player}
        allowsFullscreen
        allowsPictureInPicture={false}
        nativeControls={false}
      />

      {(!isPlaying || !videoUrl) && poster && (
        <Image
          source={{ uri: poster }}
          style={[StyleSheet.absoluteFill, { borderRadius: 14 }]}
          contentFit="cover"
        />
      )}

      <View style={styles.overlay}>
        <TouchableOpacity style={styles.playPauseBtn} onPress={togglePlay}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={40}
            color={Colors.white}
          />
        </TouchableOpacity>

        <View style={styles.controls}>
          {/* Track row: progress bar + settings + fullscreen + total duration */}
          <View style={styles.trackRow}>
            <TouchableOpacity
              style={styles.progressBarBg}
              activeOpacity={1}
              onPress={handleSeek}
            >
              <View
                style={[styles.progressBarFill, { width: `${progress}%` }]}
              />
            </TouchableOpacity>

            {/* Settings button */}
            <TouchableOpacity
              onPress={() => setShowSettings(true)}
              style={styles.iconBtn}
            >
              <Ionicons
                name="settings-outline"
                size={18}
                color={Colors.white}
              />
            </TouchableOpacity>

            {/* Fullscreen button */}
            <TouchableOpacity onPress={handleFullscreen} style={styles.iconBtn}>
              <Ionicons name="expand-outline" size={18} color={Colors.white} />
            </TouchableOpacity>
          </View>

          {/* Time row: current on left, total on right */}
          <View style={styles.bottomRow}>
            <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        </View>
      </View>

      {/* Settings panel - inside video, absolutely positioned */}
      {showSettings && (
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={() => setShowSettings(false)}
        >
          <View style={styles.settingsPanel}>
            <Text style={styles.settingsTitle}>Playback Speed</Text>
            {SPEED_OPTIONS.map((speed) => (
              <TouchableOpacity
                key={speed}
                style={[
                  styles.speedOption,
                  playbackSpeed === speed && styles.speedOptionActive,
                ]}
                onPress={() => handleSpeedChange(speed)}
              >
                <Text
                  style={[
                    styles.speedOptionText,
                    playbackSpeed === speed && styles.speedOptionTextActive,
                  ]}
                >
                  {speed === 1.0 ? "Normal (1x)" : `${speed}x`}
                </Text>
                {playbackSpeed === speed && (
                  <Ionicons name="checkmark" size={16} color={Colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width,
    height: 220,
    backgroundColor: "#000",
    overflow: "hidden",
    position: "relative",
  },
  video: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  playPauseBtn: {
    backgroundColor: "rgba(0,0,0,0.4)",
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  controls: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 14,
    paddingBottom: 10,
    paddingTop: 6,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  trackRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  progressBarBg: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    marginBottom: 8,
    marginTop: 6,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timeText: {
    color: Colors.white,
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  rightBtns: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  speedBadge: {
    color: Colors.white,
    fontSize: 11,
    fontFamily: Fonts.regular,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  iconBtn: {
    padding: 2,
  },
  // Settings Modal
  modalBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingBottom: 100,
    paddingRight: 20,
  },
  settingsPanel: {
    position: "absolute",
    bottom: 50,
    right: 10,
    backgroundColor: "#1C1C1E",
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 14,
    minWidth: 180,
    zIndex: 999,
  },
  settingsTitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 11,
    fontFamily: Fonts.regular,
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 4,
  },
  speedOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  speedOptionActive: {
    // subtle highlight
  },
  speedOptionText: {
    color: Colors.white,
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  speedOptionTextActive: {
    color: Colors.primary,
    fontWeight: "700",
  },
  fallbackContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  fallbackText: {
    color: Colors.white,
    textAlign: "center",
    fontFamily: Fonts.regular,
    marginTop: 10,
    fontSize: 13,
  },
});
