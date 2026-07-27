import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

/** Typed navigation for any screen (including those nested inside the tabs). */
export function useNav() {
  return useNavigation<NativeStackNavigationProp<RootStackParamList>>();
}
