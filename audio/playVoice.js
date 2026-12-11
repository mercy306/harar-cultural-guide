import { Image, Platform } from 'react-native';
import { Audio as ExpoAudio } from 'expo-av';

let activeWebAudio = null;
let activeNativeSound = null;

/**
 * Turns a Metro asset module (require(...)) into a playable URI.
 */
export function resolveAssetUri(moduleRef) {
  if (!moduleRef) return null;
  if (typeof moduleRef === 'string') return moduleRef;

  if (typeof moduleRef === 'object' && typeof moduleRef.uri === 'string') {
    return moduleRef.uri;
  }

  try {
    const resolved = Image.resolveAssetSource(moduleRef);
    if (resolved && typeof resolved.uri === 'string') return resolved.uri;
  } catch {
    // Ignore and fall through.
  }

  return null;
}

export function stopVoice() {
  if (activeWebAudio) {
    try {
      activeWebAudio.pause();
      activeWebAudio.currentTime = 0;
    } catch {
      // Ignore.
    }
    activeWebAudio = null;
  }

  if (activeNativeSound) {
    const sound = activeNativeSound;
    activeNativeSound = null;
    sound.stopAsync().catch(() => {});
    sound.unloadAsync().catch(() => {});
  }
}

/**
 * Plays a real human recording. Returns true when playback started.
 *
 * @param {string} source - HTTPS URL, blob URL, or resolved asset URI.
 * @param {{ onEnd?: () => void, onError?: () => void }} handlers
 */
export async function playVoiceSource(source, handlers = {}) {
  const { onEnd, onError } = handlers;
  stopVoice();

  if (!source) return false;

  if (Platform.OS === 'web') {
    if (typeof Audio === 'undefined') {
      onError?.();
      return false;
    }

    return new Promise((resolve) => {
      let audio;
      try {
        audio = new Audio(source);
      } catch {
        onError?.();
        resolve(false);
        return;
      }

      activeWebAudio = audio;
      audio.onended = () => {
        if (activeWebAudio === audio) activeWebAudio = null;
        onEnd?.();
      };
      audio.onerror = () => {
        if (activeWebAudio === audio) activeWebAudio = null;
        onError?.();
        resolve(false);
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => resolve(true)).catch(() => {
          if (activeWebAudio === audio) activeWebAudio = null;
          onError?.();
          resolve(false);
        });
      } else {
        resolve(true);
      }
    });
  }

  try {
    const { sound } = await ExpoAudio.Sound.createAsync({ uri: source }, { shouldPlay: true });
    activeNativeSound = sound;
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.didJustFinish) {
        sound.unloadAsync().catch(() => {});
        if (activeNativeSound === sound) activeNativeSound = null;
        onEnd?.();
      }
    });
    return true;
  } catch {
    onError?.();
    return false;
  }
}
