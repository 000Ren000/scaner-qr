import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  GestureResponderEvent
} from "react-native"
import {LinearGradient} from 'expo-linear-gradient'
import * as SplashScreen from 'expo-splash-screen'
import {myColors} from '../utils/myColors'
import {useRouter} from "expo-router";
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {useEffect} from "react";

const {height, width} = Dimensions.get('window')

export default function App() {

  const router = useRouter()

  const handlePress = (event: GestureResponderEvent) => {
    router.navigate('/camera')
  }

  return (
    <SafeAreaProvider>
      <LinearGradient
        colors={myColors.bgGradient}
        style={styles.background}
      >
        <Text style={styles.title}>Проверка кода маркировки</Text>

        <View style={styles.containerInfo}>
          <Text style={styles.text}>
            Отсканируйте код для получения информации по продукту
          </Text>
          <Image source={require('../assets/images/qr.png')} style={styles.qrImage}/>
        </View>

        <Pressable onPress={handlePress} style={styles.button}>
          <Image source={require('../assets/images/camera.png')} style={styles.cameraImage}/>
        </Pressable>
      </LinearGradient>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    height: height,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#E9F6F7",
  },
  title: {
    marginTop: 94,
    fontSize: 36,
    fontWeight: 'bold',
    fontFamily: 'RobotoBold',
    textAlign: 'center',
    color: myColors.bgButton,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'RobotoRegular',
    textAlign: 'center',
    paddingLeft: 26,
    paddingRight: 26,
    color: myColors.textColor,
  },
  button: {
    width: 112,
    height: 112,
    backgroundColor: myColors.bgButton,
    borderRadius: 100,
    marginBottom: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraImage: {
    width: 64,
    height: 64,
  },
  qrImage: {
    width: 80,
    height: 80,
  },
  containerInfo: {
    width: width - 80,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: myColors.bgWhite,
    paddingTop: 30,
    paddingBottom: 30,
    gap: 20,
  }
})
