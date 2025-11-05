import {APP_DEFAULTS, MENU_TABS} from '../data/global';

export const getNavTabs = () => {
  return MENU_TABS.filter(t => t.usable.includes(APP_DEFAULTS.usable));
};
