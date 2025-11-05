export const minutesConvertor = (seconds: number) => {
  let minutes: any = Math.floor(seconds / 60);
  let formattedSeconds: any = seconds - minutes * 60;
  if (formattedSeconds.toString().length === 1) {
    formattedSeconds = '0' + formattedSeconds.toString();
  }

  if (minutes.toString().length === 1) {
    minutes = '0' + minutes.toString();
  }

  return `${minutes}:${formattedSeconds}`;
};

export const getDayDate = (data: string) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
  const date = new Date(data);

  return {day: days[date.getDay()], date: date.getDate()};
};
export const getDate = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const date = new Date();
  return `${days[date.getDay()]}, ${date.getDate()} ${
    monthNames[date.getMonth()]
  } '${date.getFullYear()}`;
};

export const secondsToHms = (d: number) => {
  d = Number(d);
  const h = Math.floor(d / 3600);
  const m = Math.floor((d % 3600) / 60);

  return h.toString() + '.' + m;
};
