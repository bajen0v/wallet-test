import React, { useEffect, useRef, useState } from 'react';
import { NAV_BUTTONS } from './constants';

export const Navigation: React.FC = () => {
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const navRef = useRef<HTMLElement>(null);

    const handleNavClick = (e: React.MouseEvent<HTMLLIElement>) => {
        e.stopPropagation();
        setActiveMenu(null);
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setActiveMenu(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    return (
        <nav ref={navRef} onClick={handleNavClick}>
            <ul className="bottom-nav">
                {NAV_BUTTONS.map(el => {
                    const handleClickItemMenu = (e: React.MouseEvent<HTMLLIElement>) => {
                        e.stopPropagation();
                        setActiveMenu(el.name);
                    }
                    return (
                        <li key={el.icon} className={`nav-item ${activeMenu === el.name ? 'nav-item_block-active' : ''}`} onClick={handleClickItemMenu}>
                            <span className="icon">{el.icon}</span>
                            <span className={`${activeMenu === el.name ? 'nav-item_active' : ''}`}>{el.name}</span>
                        </li>

                    )
                })}

            </ul>
        </nav>
    );
};
