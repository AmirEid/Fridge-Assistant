import { useState } from 'react';

// Provides simple boolean flags and side-effect hooks 
// to drive immediate splash overlays during app bootstrap loops.

export default function useShowWelcome() {
    const [showWelcome, setShowWelcome] = useState(true);

    const hideWelcome = () => {
        setShowWelcome(false);
    };

    return { showWelcome, hideWelcome };
}