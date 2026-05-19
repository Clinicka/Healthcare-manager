import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

export async function initNativeShell() {
  if (!Capacitor.isNativePlatform()) return;

  try {
    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setBackgroundColor({ color: '#1976d2' });
  } catch {
    // Status bar APIs unavailable in some simulators
  }

  try {
    await SplashScreen.hide();
  } catch {
    // ignore
  }
}
