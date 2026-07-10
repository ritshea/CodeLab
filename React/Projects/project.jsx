import React, { useEffect, createContext, useContext } from 'react';

const ThemeContext = createContext('dark');
export function Panel() {
    const theme = useContext(ThemeContext);
    useEffect(() => {
        console.log(`Applied theme: ${theme}`);
    }, [theme]);
    return <div className={`panel-${theme}`}>Content</div>;
}