import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DetailsScreen from '../screens/DetailsScreen';
import FormScreen from '../screens/FormScreen';
import HistoryScreen from '../screens/HistoryScreen';

export type RootStackParamList = {
  History: undefined;
  Form: { calculationId?: string } | undefined;
  Details: { calculationId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="History"
        screenOptions={{
          contentStyle: { backgroundColor: '#140820' },
          headerStyle: { backgroundColor: '#140820' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '800' },
        }}
      >
        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Form"
          component={FormScreen}
          options={({ route }) => ({
            title: route.params?.calculationId
              ? 'Editar cálculo'
              : 'Novo cálculo',
          })}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: 'Detalhes' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
