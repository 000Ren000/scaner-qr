import { ColorValue } from "react-native";

interface IMyColors {
  bgButton: string;
  bgWhite: string;
  textColor: string;
  bgGradient: [ColorValue, ColorValue, ...ColorValue[]];
}

export const myColors: IMyColors = {
  bgButton: '#9F0303',
  bgWhite: '#FFF5DE',
  textColor: '#8C5B5B',
  bgGradient: ['#FFF4DB', '#FFAE00'],
}
