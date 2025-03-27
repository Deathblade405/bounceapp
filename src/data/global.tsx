import {E_Routes} from './routes';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FeatherIcon from 'react-native-vector-icons/Feather';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

import React from 'react';

export const NAV_HEIGHT = 60;
export const DEFAULT_ICON_SIZE = 24;

export const Simulators = [
  {
    name: 'Sim 1',
    color: 'rgba(65, 142, 214, 1)',
    id: 'Simulator 1',
  },
  {
    name: 'Sim 2',
    id: 'Simulator 2',
    color: 'rgba(100, 224, 100, 1)',
  },
  {
    name: 'Sim 3',
    id: 'Simulator 3',
    color: 'rgba(255, 165, 0, 1)',
  },
];

export const DEFAULT_SNACK_TIME = 3000;

export const DEFAULT_SNACK_SUCCESS = 'green';
export const DEFAULT_SNACK_ERROR = 'red';

export const ONE_RIDE_TIME = 600;

export const MENU_TABS = [
  {
    name: 'shift',
    route: E_Routes.Attendance,
    usable: ['operator'],
    icon: (active: boolean) => (
      <MaterialIcon
        name="av-timer"
        size={DEFAULT_ICON_SIZE - 5}
        color={active ? 'rgba(65, 142, 214, 1)' : 'black'}
      />
    ),
  },
  {
    name: 'logs',
    route: E_Routes.Logs,
    usable: ['operator'],
    icon: (active: boolean) => (
      <FeatherIcon
        name="book"
        size={DEFAULT_ICON_SIZE - 5}
        color={active ? 'rgba(65, 142, 214, 1)' : 'black'}
      />
    ),
  },
  {
    name: 'score',
    route: E_Routes.scoreHome,
    usable: ['operator'],
    icon: (active: boolean) => (
      <AntDesign
        name="home"
        size={DEFAULT_ICON_SIZE - 5}
        color={active ? 'rgba(65, 142, 214, 1)' : 'black'}
      />
    ),
  },
  {
    name: 'register',
    route: E_Routes.registrationHome,
    usable: ['operator', 'reception'],
    icon: (active: boolean) => (
      <AntDesign
        name="user"
        size={DEFAULT_ICON_SIZE - 5}
        color={active ? 'rgba(65, 142, 214, 1)' : 'black'}
      />
    ),
  },

  {
    name: 'Lb',
    route: E_Routes.scoreLeaderboard,
    usable: ['operator', 'reception'],
    icon: (active: boolean) => (
      <MaterialIcon
        name="sports-score"
        size={DEFAULT_ICON_SIZE}
        color={active ? 'rgba(65, 142, 214, 1)' : 'black'}
      />
    ),
  },
  {
    name: 'User',
    usable: [],
    route: E_Routes.userHome,
    icon: (active: boolean) => (
      <AntDesign
        name="home"
        size={DEFAULT_ICON_SIZE}
        color={active ? 'rgba(65, 142, 214, 1)' : 'black'}
      />
    ),
  },
];

export const DEFAULT_SHIFT_HOURS = 14;

export const Assets = {
  defaultAv: {
    link: 'https://teho-app-assets.s3.ap-south-1.amazonaws.com/Group.png',
  },
  av1: {
    link: 'https://teho-app-assets.s3.ap-south-1.amazonaws.com/Ellipse+14.png',
  },
  av2: {
    link: 'https://teho-app-assets.s3.ap-south-1.amazonaws.com/Ellipse+15.png',
  },
  av3: {
    link: 'https://teho-app-assets.s3.ap-south-1.amazonaws.com/Ellipse+16.png',
  },
  av4: {
    link: 'https://teho-app-assets.s3.ap-south-1.amazonaws.com/Ellipse+17.png',
  },
  av5: {
    link: 'https://teho-app-assets.s3.ap-south-1.amazonaws.com/Ellipse+15.png',
  },
};

export const APP_DEFAULTS: {
  game: string;
  usable: 'operator' | 'reception';
} = {
  game: 'archery',
  usable: 'reception',
};

export const GameIcon = {
  bowling: {
    fileName: 'Group1.png',
    link: require('../../assets/gameIcons/Group1.png'),
  },
  gokarting: {
    fileName: 'Group2.png',
    link: require('../../assets/gameIcons/Group2.png'),
  },
  archery: {
    fileName: 'Group3.png',
    link: require('../../assets/gameIcons/Group3.png'),
  },
  simulator: {
    fileName: 'Group4.png',
    link: require('../../assets/gameIcons/Group4.png'),
  },
  shooting: {
    fileName: 'Group5.png',
    link: require('../../assets/gameIcons/Group5.png'),
  },
  lazertag: {
    fileName: 'Group6.svg',
    link: require('../../assets/gameIcons/Group6.png'),
  },
};
