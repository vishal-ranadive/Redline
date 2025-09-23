import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export const useTheme = () => {
    const { theme } = useSelector((state: RootState) => state.layout.layoutConfig);

    useEffect(() => {
        // Load the initial theme
        import(`primereact/resources/themes/${theme}/theme.css`)
            .then(() => {
                console.log(`Theme loaded: ${theme}`);
            })
            .catch((error) => {
                console.error(`Failed to load theme: ${theme}`, error);
            });
    }, [theme]);

    return theme;
};