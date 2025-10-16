import axios from 'axios'
import {CameraView, useCameraPermissions} from 'expo-camera'
import {Button, Dimensions, Pressable, StyleSheet, Text, View, ActivityIndicator} from 'react-native'
import {myColors} from "../utils/myColors";
import {LinearGradient} from "expo-linear-gradient";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import HeaderNavigationPanel from "../components/headerNavigation/headerNavigationPanel";
import {router, useRouter} from "expo-router";
import {useRef, useState} from "react";


export default function CameraPage() {
  const [permission, requestPermission] = useCameraPermissions()
  const saveArea = useSafeAreaInsets();
  const router = useRouter()
  const [scanned, setScanned] = useState(false)
  const isProcessing = useRef(false)
  const {height, width} = Dimensions.get('window')
  const screenHeigth = height + saveArea.top + saveArea.bottom

  const styles = StyleSheet.create({
    background: {
      flex: 1,
      height: screenHeigth,
      justifyContent: "flex-start",
      alignItems: "center",
      backgroundColor: "#E9F6F7",
      gap: 40
    },
    title: {
      marginTop: 94,
      fontSize: 36,
      fontWeight: 'bold',
      fontFamily: 'RobotoBold',
      textAlign: 'center',
      color: myColors.bgButton,
    },

    camera: {
      height: screenHeigth,
      width: width,
      justifyContent: "center",
      alignItems: "center",
    },
    button: {
      backgroundColor: myColors.bgButton,
      borderRadius: 16,
      padding: 20,

    },
    btnText: {
      color: myColors.bgWhite,
      fontSize: 18,
      fontFamily: 'RobotoBold'
    },
    borderCamera: {
      width: 200,
      height: 200,
      position: "absolute",
      top: (screenHeigth - 200) / 2,
      left: (width - 200) / 2,
      borderRadius: 16,
      borderWidth: 3,
      borderColor: myColors.bgWhite,
    },
    btnGalerey: {
      position: "absolute",
      alignSelf: "center",
      bottom: 20,
      backgroundColor: myColors.bgButton,
      borderRadius: 16,
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    bgLoading: {
      flex: 1,
      height: screenHeigth,
      width: width,
      position: 'absolute',
      backgroundColor: 'rgba(0,0,0,0.45)',
    },
    loading: {
      top: screenHeigth / 2 - 100
    }
  })

  const getQrData = (qrCode: string): void => {
    if (isProcessing.current) {
      return
    }
    setScanned(true)
    isProcessing.current = true
    const url = `https://mobile.api.crpt.ru/mobile/check?code=${qrCode}`
    axios.get(url)
      .then(resp => {
          const data = resp.data
        // console.log(data);
        router.push({
            pathname: '/vieInfo',
            params: {
              qrData: JSON.stringify(data),
            }
          })
        }
      ).catch(err => {
      console.log('Ошибка сканирования')
      setScanned(false)
      isProcessing.current = false
    })
  }

  if (!permission) {
    return <View/>
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <LinearGradient
        style={styles.background}
        colors={myColors.bgGradient}
      >
        <HeaderNavigationPanel backLink={'/'} isUseCamera={false}/>
        <Text style={styles.title}>Необходимо предоставить лдоступ к камере</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.btnText}> Предоставить разрешения</Text>
        </Pressable>
      </LinearGradient>
    )
  }

  return (

    <LinearGradient
      style={styles.background}
      colors={myColors.bgGradient}
    >
      <HeaderNavigationPanel backLink={'/'} isUseCamera={false}/>
      <CameraView
        style={styles.camera}
        facing={'back'}
        barcodeScannerSettings={{
          barcodeTypes: ['datamatrix'],
        }}
        onBarcodeScanned={scanned ? undefined : ({data}) => getQrData(data)}
      />
      <View style={styles.borderCamera}/>
      {/*<Pressable style={styles.btnGalerey} onPress={() => {*/}
      {/*  router.navigate('/vieInfo')*/}
      {/*}}>*/}
      {/*  <Text style={{*/}
      {/*    fontSize: 16,*/}
      {/*    fontWeight: 'regular',*/}
      {/*    fontFamily: 'RobotoRegular',*/}
      {/*    color: myColors.bgWhite,*/}
      {/*  }}>*/}
      {/*    Выбрать из галереи*/}
      {/*  </Text>*/}
      {/*</Pressable>*/}
      {
        isProcessing.current &&
        <View
          style={styles.bgLoading}>
          <ActivityIndicator
            size='large'
            color={myColors.bgWhite}
            style={styles.loading}
          />
        </View>
      }
    </LinearGradient>
  )
}




