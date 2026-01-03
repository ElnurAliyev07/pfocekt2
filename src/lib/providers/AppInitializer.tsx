'use client';
import { ReactNode, useEffect } from 'react';
import { useSettingsStore } from '../store/useSettingsStore';
import { SiteSettings } from '../types/core.type';
import { User } from '../types/user.type';
import useAuthStore from '../store/useAuthStore';

interface Props {
  children: ReactNode;
  setting: SiteSettings;
  user: User | null;
  token: string | undefined;
}

export function AppInitializer({ children, setting, user, token }: Props) {
  const {setSetting} = useSettingsStore();
  const {setUser} = useAuthStore();

  useEffect(() => {
    setSetting(setting);
  }, [setSetting]);

  useEffect(() => {
    if (token) {
      setUser(user);
    }
  }, [setUser, user, token]);

  return <>{children}</>;
}
