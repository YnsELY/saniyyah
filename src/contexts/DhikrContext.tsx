import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dhikr, ScheduledTime } from '../types';
import { dhikrData } from '../data/dhikrData';

interface DhikrContextType {
  dhikrs: Dhikr[];
  completeDhikr: (id: string) => void;
  resetDhikr: (id: string) => void;
  updateDhikrSchedule: (id: string, times: ScheduledTime[]) => void;
  getTodayDhikrs: () => Dhikr[];
  getCompletedCount: () => number;
}

const DhikrContext = createContext<DhikrContextType | undefined>(undefined);

const STORAGE_KEY = 'dhikrs-data';

export const DhikrProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [dhikrs, setDhikrs] = useState<Dhikr[]>(dhikrData);

  useEffect(() => {
    loadDhikrs();
  }, []);

  useEffect(() => {
    saveDhikrs();
  }, [dhikrs]);

  const loadDhikrs = async () => {
    try {
      const savedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // Merge saved data with default data to get any new dhikrs
        const mergedData = dhikrData.map(defaultDhikr => {
          const savedDhikr = parsedData.find((d: Dhikr) => d.id === defaultDhikr.id);
          return savedDhikr || defaultDhikr;
        });
        setDhikrs(mergedData);
      }
    } catch (error) {
      console.error('Error loading dhikrs:', error);
    }
  };

  const saveDhikrs = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dhikrs));
    } catch (error) {
      console.error('Error saving dhikrs:', error);
    }
  };

  const completeDhikr = (id: string) => {
    setDhikrs(prev =>
      prev.map(dhikr =>
        dhikr.id === id
          ? { ...dhikr, isCompleted: true, lastCompletedDate: new Date().toISOString() }
          : dhikr
      )
    );
  };

  const resetDhikr = (id: string) => {
    setDhikrs(prev =>
      prev.map(dhikr =>
        dhikr.id === id ? { ...dhikr, isCompleted: false } : dhikr
      )
    );
  };

  const updateDhikrSchedule = (id: string, times: ScheduledTime[]) => {
    setDhikrs(prev =>
      prev.map(dhikr =>
        dhikr.id === id ? { ...dhikr, scheduledTimes: times } : dhikr
      )
    );
  };

  const getTodayDhikrs = () => {
    const today = new Date().toISOString().split('T')[0];
    const currentHour = new Date().getHours();

    return dhikrs.filter(dhikr => {
      // Check if it has scheduled times
      if (dhikr.scheduledTimes && dhikr.scheduledTimes.length > 0) {
        return dhikr.scheduledTimes.some(time => time.enabled);
      }

      // For morning/evening dhikrs without specific times
      if (dhikr.category === 'morning' && currentHour >= 5 && currentHour < 12) {
        return true;
      }
      if (dhikr.category === 'evening' && currentHour >= 17 && currentHour < 22) {
        return true;
      }

      return false;
    });
  };

  const getCompletedCount = () => {
    const today = new Date().toISOString().split('T')[0];
    return dhikrs.filter(dhikr => {
      if (!dhikr.isCompleted || !dhikr.lastCompletedDate) return false;
      const completedDate = dhikr.lastCompletedDate.split('T')[0];
      return completedDate === today;
    }).length;
  };

  return (
    <DhikrContext.Provider
      value={{
        dhikrs,
        completeDhikr,
        resetDhikr,
        updateDhikrSchedule,
        getTodayDhikrs,
        getCompletedCount,
      }}
    >
      {children}
    </DhikrContext.Provider>
  );
};

export const useDhikr = (): DhikrContextType => {
  const context = useContext(DhikrContext);
  if (!context) {
    throw new Error('useDhikr must be used within a DhikrProvider');
  }
  return context;
};
