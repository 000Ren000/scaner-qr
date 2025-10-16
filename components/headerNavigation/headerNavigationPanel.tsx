import {Image, Pressable, View, StyleSheet, Dimensions} from "react-native";
import {Router, useRouter} from "expo-router";
import {ReactElement} from "react";
import {useSafeAreaInsets} from "react-native-safe-area-context";

interface IHeaderNavigationPanelProps {
  backLink?: string | null | undefined;
  isUseCamera?: boolean;
}

const { width } = Dimensions.get('window')

export default function HeaderNavigationPanel({ backLink,  isUseCamera = true}: IHeaderNavigationPanelProps):ReactElement {
  const router = useRouter()
  const saveArea = useSafeAreaInsets()

  const styles = StyleSheet.create({
    container: {
      top: saveArea.top,
      paddingRight:20,
      paddingLeft: 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
      height: 50,
      width:width,
      position: 'absolute',
      zIndex: 1,
    },
    backButton: {
      width: 32,
      height: 32,
      justifyContent: 'center',
      alignItems: 'center',
    }
  })


  return (
    <View style={styles.container}>
      <Pressable onPress={() => onBack(router, backLink)} >
        <Image source={require('../../assets/images/BackArrow.png')} style={styles.backButton}/>
      </Pressable>

      { isUseCamera &&
      <Pressable onPress={() => router.navigate('/camera')} >
        <Image source={require('../../assets/images/MiniCamera.png')} style={styles.backButton}/>
      </Pressable>
      }

    </View>
  )
}

const onBack = (router:Router, backLink:string | undefined | null) => {

  if (backLink && typeof backLink === 'string' && backLink.trim().length > 0) {
    // router.navigate(backLink);
    router.dismissAll()
  } else {
    router.back();
  }
}

