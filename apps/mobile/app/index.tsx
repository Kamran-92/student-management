import { Text, View } from 'react-native';

import { useEnvironmentStore } from '../lib/store';

export default function Index() {
  const ready = useEnvironmentStore((state) => state.ready);
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-center text-xl font-semibold text-slate-900">
        {ready ? 'Educational Platform — Mobile Environment Ready' : 'Loading…'}
      </Text>
    </View>
  );
}
