export const formatSlotTime = (value: string) => value.slice(11, 16);

export const formatSlotDuration = (start: string, end: string) => {
  const minutes = (new Date(end).getTime() - new Date(start).getTime()) / 60000;
  return `${minutes} минут сеанс`;
};
