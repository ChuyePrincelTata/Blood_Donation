export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  MapSearch: undefined;
  // Add other screen types as you create them
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}