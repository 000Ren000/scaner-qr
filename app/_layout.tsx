import { useEffect} from 'react'
import {useFonts} from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import {Stack} from "expo-router";

export default function MainPage (): React.ReactElement | null {

  const [loaded, error] = useFonts({
    'RobotoRegular': require('../assets/fonts/Roboto/Roboto-Regular.ttf'),
    'RobotoBold': require('../assets/fonts/Roboto/Roboto-Bold.ttf'),
    'RobotoLight': require('../assets/fonts/Roboto/Roboto-Light.ttf'),
  })

  useEffect(() => {
    if (loaded) {
      SplashScreen.hide();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <Stack screenOptions={{headerShown: false}} />;
}
