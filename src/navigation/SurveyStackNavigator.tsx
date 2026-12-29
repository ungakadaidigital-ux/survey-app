import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { EnumeratorSetupScreen } from "@/screens/EnumeratorSetupScreen";
import { ConsentScreen } from "@/screens/ConsentScreen";
import { BasicInfoScreen } from "@/screens/BasicInfoScreen";
import { FamilyAidScreen } from "@/screens/FamilyAidScreen";
import { HousingScreen } from "@/screens/HousingScreen";
import { EconomicScreen } from "@/screens/EconomicScreen";
import { SchoolSocialScreen } from "@/screens/SchoolSocialScreen";
import { IssuesScreen } from "@/screens/IssuesScreen";
import { ReviewScreen } from "@/screens/ReviewScreen";
import { SuccessScreen } from "@/screens/SuccessScreen";
import { SyncStatusScreen } from "@/screens/SyncStatusScreen";

export type SurveyStackParamList = {
  EnumeratorSetup: undefined;
  Consent: undefined;
  BasicInfo: undefined;
  FamilyAid: undefined;
  Housing: undefined;
  Economic: undefined;
  SchoolSocial: undefined;
  Issues: undefined;
  Review: undefined;
  Success: undefined;
  SyncStatus: undefined;
};

const Stack = createNativeStackNavigator<SurveyStackParamList>();

export function SurveyStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="EnumeratorSetup">
      <Stack.Screen name="EnumeratorSetup" component={EnumeratorSetupScreen} />
      <Stack.Screen name="Consent" component={ConsentScreen} />
      <Stack.Screen name="BasicInfo" component={BasicInfoScreen} />
      <Stack.Screen name="FamilyAid" component={FamilyAidScreen} />
      <Stack.Screen name="Housing" component={HousingScreen} />
      <Stack.Screen name="Economic" component={EconomicScreen} />
      <Stack.Screen name="SchoolSocial" component={SchoolSocialScreen} />
      <Stack.Screen name="Issues" component={IssuesScreen} />
      <Stack.Screen name="Review" component={ReviewScreen} />
      <Stack.Screen name="Success" component={SuccessScreen} />
      <Stack.Screen name="SyncStatus" component={SyncStatusScreen} />
    </Stack.Navigator>
  );
}
