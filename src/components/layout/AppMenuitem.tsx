import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CSSTransition } from 'react-transition-group';
import { Ripple } from 'primereact/ripple';
import { classNames } from 'primereact/utils';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '../../store';
import { setActiveMenu } from '../../store/slices/menuSlice';
import type{ AppMenuItemProps } from '../../types';

const AppMenuitem: React.FC<AppMenuItemProps> = (props) => {
    const location = useLocation();
    const dispatch = useDispatch();
    const activeMenu = useSelector((state: RootState) => state.menu.activeMenu);

    const { item, parentKey, index } = props;
    const key = parentKey ? `${parentKey}-${index}` : String(index);

    const isActiveRoute = item?.to && location.pathname === item.to;
    const active = activeMenu === key || activeMenu.startsWith(`${key}-`);

    const onRouteChange = (url: string) => {
        if (item?.to && item.to === url) {
            dispatch(setActiveMenu(key));
        }
    };

    useEffect(() => {
        onRouteChange(location.pathname);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname]);

    const itemClick = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        if (item?.disabled) {
            event.preventDefault();
            return;
        }

        if (item?.command) {
            item.command({ originalEvent: event, item });
        }

        if (item?.items) {
            dispatch(setActiveMenu(active ? (parentKey as string) : key));
        } else {
            dispatch(setActiveMenu(key));
        }
    };

    const subMenu =
        item?.items &&
        item.visible !== false && (
            <CSSTransition
                timeout={{ enter: 1000, exit: 450 }}
                classNames="layout-submenu"
                in={props.root ? true : active}
                unmountOnExit
            >
                <ul>
                    {item.items.map((child, i) => (
                        <AppMenuitem
                            item={child}
                            index={i}
                            className={child.badgeClass}
                            parentKey={key}
                            key={child.label}
                        />
                    ))}
                </ul>
            </CSSTransition>
        );

    return (
        <li className={classNames({ 'layout-root-menuitem': props.root, 'active-menuitem': active })}>
            {props.root && item?.visible !== false && (
                <div className="layout-menuitem-root-text">{item.label}</div>
            )}

            {/* Non-router link (with children or external URL) */}
            {(!item?.to || item.items) && item?.visible !== false ? (
                <a
                    href={item.url}
                    onClick={(e) => itemClick(e)}
                    className={classNames(item.class, 'p-ripple')}
                    target={item.target}
                    tabIndex={0}
                >
                    <i className={classNames('layout-menuitem-icon', item.icon)}></i>
                    <span className="layout-menuitem-text">{item.label}</span>
                    {item.items && <i className="pi pi-fw pi-angle-down layout-submenu-toggler"></i>}
                    <Ripple />
                </a>
            ) : null}

            {/* Router link (NavLink for SPA navigation) */}
            {item?.to && !item.items && item?.visible !== false ? (
                <NavLink
                    to={item.to}
                    target={item.target}
                    onClick={(e) => itemClick(e)}
                    className={({ isActive }) =>
                        classNames(item.class, 'p-ripple', { 'active-route': isActive })
                    }
                    tabIndex={0}
                >
                    <i className={classNames('layout-menuitem-icon', item.icon)}></i>
                    <span className="layout-menuitem-text">{item.label}</span>
                    <Ripple />
                </NavLink>
            ) : null}

            {subMenu}
        </li>
    );
};

export default AppMenuitem;
