import { ImageSourcePropType } from 'react-native';

export type PhotoSlide = {
  num: string;
  photo: ImageSourcePropType;
  text: string;
  tilt: number; // stamp rotation in degrees
  side: 'left' | 'right';
};

export const title = 'Дашенька —\nона моя булочка???';

export const slides: PhotoSlide[] = [
  {
    num: '01',
    photo: require('../assets/photos/01.jpg'),
    text: 'да, точно булочка!\nя уже даже и сказал, что мечтаю с тобой жениться',
    tilt: -3,
    side: 'left',
  },
  {
    num: '02',
    photo: require('../assets/photos/02.jpg'),
    text: 'а ещё ты очень красивая',
    tilt: 2.5,
    side: 'right',
  },
  {
    num: '03',
    photo: require('../assets/photos/03.jpg'),
    text: 'кайфово с тобой проводить время вместе',
    tilt: -2,
    side: 'left',
  },
  {
    num: '04',
    photo: require('../assets/photos/04.jpg'),
    text: 'ты вообще-то ещё\nкошка-демон',
    tilt: 3,
    side: 'right',
  },
  {
    num: '05',
    photo: require('../assets/photos/05.jpg'),
    text: 'ну и ты оооочень заботливая и добрая,\nи супер-мама',
    tilt: -2.5,
    side: 'left',
  },
  {
    num: '06',
    photo: require('../assets/photos/06.jpg'),
    text: 'давай уже закажем покушать',
    tilt: 2,
    side: 'right',
  },
];
