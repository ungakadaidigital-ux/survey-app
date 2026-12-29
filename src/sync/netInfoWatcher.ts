import NetInfo from "@react-native-community/netinfo";

export function watchConnectivity(onOnline: () => void): () => void {
  let wasOffline = false;
  const unsubscribe = NetInfo.addEventListener((state) => {
    const isOnline = Boolean(state.isConnected && state.isInternetReachable !== false);
    if (isOnline && wasOffline) {
      onOnline();
    }
    wasOffline = !isOnline;
  });
  return unsubscribe;
}

export async function isOnlineNow(): Promise<boolean> {
  const state = await NetInfo.fetch();
  return Boolean(state.isConnected && state.isInternetReachable !== false);
}
