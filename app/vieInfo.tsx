import {Dimensions, ScrollView, Pressable, StyleSheet, Text, View, Alert} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {myColors} from "../utils/myColors";
import HeaderNavigationPanel from "../components/headerNavigation/headerNavigationPanel";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {useRouter, useLocalSearchParams} from "expo-router";
import {ProductApiResponse, ProductData} from "../utils/dataInterface"
import { setStringAsync } from 'expo-clipboard'
import myFonts from "../utils/myFonts";

export default function VieInfo() {

  const saveArea = useSafeAreaInsets();
  const router = useRouter()
  const {qrData} = useLocalSearchParams<{ qrData: string }>();
  const data: ProductApiResponse | null = qrData ? JSON.parse(qrData) : null

  const {height, width} = Dimensions.get('window')
  const screenHeigth = height + saveArea.top + saveArea.bottom

  const productData: ProductData | null = data
    ? (data[`${data.category}Data` as keyof ProductApiResponse] as ProductData)
    : null;

  // useEffect(() => {setData(params as ProductApiResponse)}, [params])
  const styles = StyleSheet.create({
    background: {
      flex: 1,
      height: screenHeigth,
      justifyContent: "flex-start",
      alignItems: "center",
      backgroundColor: "#E9F6F7",
      gap: 20
    },
    title: {
      marginTop: 94,
      fontSize: 36,
      fontWeight: 'bold',
      fontFamily: myFonts.robotoBoldFont,
      textAlign: 'center',
      color: myColors.bgButton,
    },
    container: {
      width: width - 80,
      backgroundColor: myColors.bgWhite,
      borderRadius: 16,
      padding: 10,
      gap: 15,
      marginBottom: 15

    },
    containerRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 5
    },
    containerTitle: {
      color: myColors.textColor,
      fontSize: 20,
      fontWeight: 'bold',
      fontFamily: myFonts.robotoBoldFont,
      textAlign: 'center',
    },
    typeName: {
      fontFamily: myFonts.robotoLightFont,
      fontSize: 20,
      color: myColors.textColor,
    },
    typeCaption: {
      fontFamily: myFonts.robotoRegularFont,
      fontSize: 20,
      color: myColors.textColor,
      textAlign: 'center',
    },
    typeCaptionDop: {
      borderRadius: 16,
      paddingLeft: 15,
      paddingRight: 15
    }
  })

  if (!data || !data.checkResult) {
    return (
      <View style={styles.background}>
        <LinearGradient
          style={styles.background}
          colors={myColors.bgGradient}
        >
          <HeaderNavigationPanel backLink={'/'}/>
          <Text style={styles.title}>Информация о продукте</Text>

          {!(data?.checkResult) &&
            <ScrollView style={{borderRadius: 16, marginBottom:20}}>
              <View style={styles.container}>
                <Text style={styles.containerTitle}>Содержание QR</Text>
                <View style={{gap: 5}}>
                  <View style={styles.containerRow}>
                    <Text style={styles.typeName}>{JSON.stringify(data, null, 2)}</Text>
                  </View>
                </View>
              </View>

              <Pressable style={styles.container} onPress={() => copyCode(data?.code)} >
                <Text style={styles.containerTitle}>QR-Код</Text>
                <View style={{gap: 5}}>
                  <View style={styles.containerRow}>
                    <Text style={styles.typeName}>{data?.code}</Text>
                  </View>
                </View>
              </Pressable>

            </ScrollView>
          }
        </LinearGradient>
      </View>
    )
  }
  return (
    <View style={styles.background}>
      <LinearGradient
        style={styles.background}
        colors={myColors.bgGradient}
      >
        <HeaderNavigationPanel backLink={'/'} isUseCamera={false}/>
        <Text style={styles.title}>Информация о продукте</Text>

        <ScrollView style={{borderRadius: 16, marginBottom:20}}>
          <View style={styles.container}>
            <Text style={styles.containerTitle}>{data.productName}</Text>
            <View style={{gap: 5}}>
              <View style={styles.containerRow}>
                <Text style={styles.typeName}>Тип:</Text>
                <Text style={styles.typeCaption}>{getProductType(data.category)}</Text>
              </View>
              <View style={styles.containerRow}>
                <Text style={styles.typeName}>Статус:</Text>
                <Text
                  style={[styles.typeCaption, styles.typeCaptionDop, productData && {backgroundColor: getMarkingStatusDetails(productData.status).color}]}>{productData && getMarkingStatusDetails(productData.status).name}</Text>
              </View>
              <View style={styles.containerRow}>
                <Text
                  style={[styles.typeCaption, productData && {color: getMarkingStatusDetails(productData.status).color}]}>{productData && getMarkingStatusDetails(productData.status).description}</Text>
              </View>
            </View>
          </View>

          <View style={styles.container}>
            <Text style={styles.containerTitle}>Сроки годности</Text>
            <View style={{gap: 5}}>
              {productData &&
                <View>
                  <View style={styles.containerRow}>
                    <Text style={styles.typeName}>Годен до:</Text>
                    <Text
                      style={styles.typeCaption}>{new Date(productData.expirationDate).toLocaleDateString('ru-RU')}</Text>
                  </View>

                  <View style={styles.containerRow}>
                    <Text style={styles.typeName}>Осталось:</Text>
                    <Text
                      style={styles.typeCaption}>{`${calculateTimeRemaining(productData.expirationDate)} дней`}</Text>
                  </View>
                </View>
              }
            </View>

          </View>

          {productData?.status === 'RETIRED' &&

            <View style={styles.container}>
              <Text style={styles.containerTitle}>Информация о точке продажи</Text>
              <View style={{gap: 5}}>
                {data?.salePointData &&
                  <View>
                    <View style={styles.containerRow}>
                      <Text style={styles.typeName}>Магазин:</Text>
                      <Text style={styles.typeCaption}>{data.salePointData.storeName}</Text>
                    </View>
                    <View style={styles.containerRow}>
                      <Text style={styles.typeName}>Адрес:</Text>
                      <Text style={styles.typeCaption}>{data.salePointData.address}</Text>
                    </View>
                    <View style={styles.containerRow}>
                      <Text style={styles.typeName}>Дата продажи:</Text>
                      <Text style={styles.typeCaption}>{getDate(productData?.cisInfo.receiptDate ?? null)}</Text>
                    </View>
                  </View>
                }
              </View>
            </View>
}

          <Pressable style={styles.container} onPress={() => copyCode}>
            <Text style={styles.containerTitle}>QR-Код</Text>
            <View style={{gap: 5}}>
              <View style={styles.containerRow}>
                <Text style={styles.typeName}>{data?.code}</Text>
              </View>
            </View>
          </Pressable>
</ScrollView>

</LinearGradient>
</View>
)
}

const getProductType = (category: string): string => {
  switch (category) {
    case 'milk':
      return 'Молочная продукция';
    case 'water':
      return 'Упакованная вода';
    case 'softdrinks':
      return 'Безалкогольные напитки';
    case 'tobacco':
      return 'Табачная продукция';
    case 'footwear':
      return 'Обувь';
    case 'perfume':
      return 'Духи и туалетная вода';
    case 'tire':
      return 'Шины и покрышки';
    case 'photo':
      return 'Фотокамеры и лампы-вспышки';
    case 'fur':
      return 'Предметы одежды, принадлежности к одежде и прочие изделия из натурального меха';
    case 'beer':
      return 'Пиво и слабоалкогольные напитки';
    case 'bike':
      return 'Велосипеды и велосипедные рамы';
    case 'nutritional_supplements':
      return 'Биологически активные добавки к пище (БАД)';
    case 'medication':
      return 'Лекарственные препараты';
    default:
      return 'Неизвестный тип';
  }
}

const copyCode = (code: string | undefined ) => {
  if (!code) {return}
  setStringAsync(code).then(() => {
    Alert.alert('Копирование','Код скопирован в буфер обмена')
  })
}
const getDate = (selectDate: number | null) => {
  if (selectDate) {
    return new Date(selectDate).toLocaleDateString('ru-RU')
  }
  return null
}

/**
 * Описание одного статуса
 */
interface IMarkStatusDescription {
  name: string;
  description: string;
  color: string;
}

/**
 * Все возможные ключи статусов
 */
type MarkStatusKey =
  | "EMITTED"
  | "APPLIED"
  | "INTRODUCED"
  | "RETIRED"
  | "WRITTEN_OFF"
  | "DISAGGREGATION";

/**
 * Словарь статусов
 */
const statusDetails: Record<MarkStatusKey, IMarkStatusDescription> = {
  EMITTED: {
    name: "Эмитирован. Выпущен",
    description:
      "Код получен участником оборота, но еще не нанесен на товар (упаковку товара)",
    color: '#178bdd'
  },
  APPLIED: {
    name: "Эмитирован. Получен",
    description:
      "Код получен участником оборота и нанесен на товар (упаковку товара)",
    color: '#ddbc17'
  },
  INTRODUCED: {
    name: "В обороте",
    description:
      "Код введен в оборот и может быть отгружен контрагенту или продан по кассе",
    color: '#35b515'
  },
  RETIRED: {
    name: "Выбыл",
    description:
      "Код выведен из оборота по какой-то причине (продан по кассе, отгружен за пределы страны)",
    color: '#DD171B'
  },
  WRITTEN_OFF: {
    name: "Списан",
    description:
      "Код списан в системе мониторинга (утерян, поврежден, уничтожен и т.п.)",
    color: '#DD171B'
  },
  DISAGGREGATION: {
    name: "Расформирован",
    description:
      "Только для КИТУ (транспортная упаковка), АТК (агрегированный таможенный код) и набора (групповая упаковка)",
    color: '#DD171B'
  },
};


function getMarkingStatusDetails(status: string): IMarkStatusDescription {

  if (status in statusDetails) {
    return statusDetails[status as MarkStatusKey];
  }

  return {
    name: `Неизвестный статус: ${status}`,
    description: "Описание недоступно",
    color: 'gray'
  };
}

const calculateTimeRemaining = (expiryTime: string) => {
  const now = new Date();
  const expiry = new Date(expiryTime);

  const diffMs = expiry.getTime() - now.getTime();

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  return days
}
