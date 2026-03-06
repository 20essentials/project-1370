import { useState, useEffect, useMemo } from 'react';

export function useRandomUserImage() {
  const defaultImage = 'https://avatars.githubusercontent.com/u/202185400?v=4';
  const [image, setImage] = useState(defaultImage);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await fetch('https://randomuser.me/api/');
        if (!res.ok) throw new Error('Error fetching user');
        const data = await res.json();
        const userImage = data?.results?.[0]?.picture?.large;
        setImage(userImage || defaultImage);
      } catch {
        setImage(defaultImage);
      }
    };

    fetchImage();
  }, []);

  const memoizedImage = useMemo(() => image, [image]);

  return memoizedImage;
}
