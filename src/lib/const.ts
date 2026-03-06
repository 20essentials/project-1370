export const PERSON_1 = {
  author: 'Person 1',
  image: 'https://avatars.githubusercontent.com/u/169840036?v=4'
};

export const PERSON_2 = {
  author: 'Person 2',
  image: 'https://avatars.githubusercontent.com/u/202185400?v=4'
};

export function getCurrentTime(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  return `${hours}:${minutes}`;
}