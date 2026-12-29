import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SurveyFormProvider } from "@/state/SurveyFormContext";
import { SurveyStackNavigator } from "@/navigation/SurveyStackNavigator";
import { watchConnectivity } from "@/sync/netInfoWatcher";
import { syncNow } from "@/sync/SyncManager";

export default function App() {
  useEffect(() => {
    // Sync trigger #1: connectivity transitions offline -> online
    const unsubscribe = watchConnectivity(() => {
      syncNow().catch(() => {});
    });
    // Sync trigger #2: app opens (covers "coordinator opens app the next morning
    // back in network range" — more reliable in practice than background fetch)
    syncNow().catch(() => {});
    return unsubscribe;
  }, []);

  return (
    <SurveyFormProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <SurveyStackNavigator />
      </NavigationContainer>
    </SurveyFormProvider>
  );
}
