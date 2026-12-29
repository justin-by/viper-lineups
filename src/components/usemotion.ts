import { useEffect, useState } from 'react';

const STORAGE_KEY = 'viper-lineups-motion';

const systemPrefersMotion = () => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const readChoice = () => {
    try {
        return window.localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
};

// Animations follow the device setting until someone uses the switch in the menu.
// The result is stored on <html> so that the CSS can use it too.
export const motionIsOn = () => {
    const choice = readChoice();
    return choice ? choice === 'on' : systemPrefersMotion();
};

const apply = (on: boolean) => {
    document.documentElement.dataset.motion = on ? 'on' : 'off';
};

apply(motionIsOn());

export const useMotionSwitch = (): [boolean, () => void] => {
    const [on, setOn] = useState(motionIsOn);

    useEffect(() => apply(on), [on]);

    const toggle = () => {
        try {
            window.localStorage.setItem(STORAGE_KEY, on ? 'off' : 'on');
        } catch {
            // Private windows can block storage, so the choice lasts until reload
        }
        setOn(!on);
    };

    return [on, toggle];
};
