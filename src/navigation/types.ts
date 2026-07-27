import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type FilterType = 'category' | 'deity' | 'language' | 'difficulty';

export type RootStackParamList = {
  Tabs: undefined;
  Search: { initialQuery?: string } | undefined;
  Prayer: { id: string };
  Browse: { type: FilterType; value: string };
};

export type StackProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;
