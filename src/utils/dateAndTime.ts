/* eslint-disable radix */
export const dateAndTime = (dateString: string | Date) => {
  let date = new Date();
  if (typeof dateString === 'string') {
    const tmpDate = dateString.split('-');
    date.setDate(parseInt(tmpDate[0]));
    date.setFullYear(parseInt(tmpDate[2]));
    date.setMonth(parseInt(tmpDate[1]));
  } else {
    date = new Date(dateString);
  }


  //utc to ist
  date.setHours(date.getHours() + 5);
  date.setMinutes(date.getMinutes() + 30);
  const month =
    (date.getMonth() + 1).toString().length <= 1
      ? '0' + (date.getMonth() + 1)
      : date.getMonth() + 1;

  const dt =
    date.getDate().toString().length <= 1
      ? '0' + date.getDate()
      : date.getDate();
  return `${date.getFullYear()}-${month}-${dt}`;
};

export const getTodayAndYesterday = (radix?: number) => {
  const obj = {
    today: new Date(),
    yesterDay: new Date(),
  };
  obj.yesterDay.setDate(obj.yesterDay.getDate() - (radix || 1));
  obj.today.setDate(obj.today.getDate() + 1);
  return obj;
};

export function formatAMPM(d: Date) {
  const date = new Date(d); 
  //utc to ist
  date.setHours(date.getHours() + 5);
  date.setMinutes(date.getMinutes() + 30);
  let hours = date.getHours();
  let minutes: any = date.getMinutes();
  let ampm = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  minutes = minutes < 10 ? '0' + minutes : minutes;
  const strTime = hours + ':' + minutes + ' ' + ampm;
  return strTime;
}
export const getTime = (dateString: string) => {
  const d = new Date(dateString);
  return formatAMPM(d);
};
