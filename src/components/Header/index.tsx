import React, { useState, useCallback } from "react";
import { NotificationIcon } from "@shopify/polaris-icons";
import logoUrl from "../../assets/logo.png";
import avatar from "../../assets/avatar.png";
import { TopBar, ActionList, Icon, Frame, Text } from "@shopify/polaris";
import { ArrowLeftIcon, QuestionCircleIcon } from "@shopify/polaris-icons";

const Header: React.FC = () => {
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isSecondaryMenuOpen, setIsSecondaryMenuOpen] = useState(false);
    const [isSearchActive, setIsSearchActive] = useState(false);
    const [searchValue, setSearchValue] = useState("");

    const toggleIsUserMenuOpen = useCallback(() => setIsUserMenuOpen((isUserMenuOpen) => !isUserMenuOpen), []);

    const toggleIsSecondaryMenuOpen = useCallback(
        () => setIsSecondaryMenuOpen((isSecondaryMenuOpen) => !isSecondaryMenuOpen),
        []
    );

    const handleSearchResultsDismiss = useCallback(() => {
        setIsSearchActive(false);
        setSearchValue("");
    }, []);

    const handleSearchChange = useCallback((value: string) => {
        setSearchValue(value);
        setIsSearchActive(value.length > 0);
    }, []);

    const handleNavigationToggle = useCallback(() => {
        console.log("toggle navigation visibility");
    }, []);

    const logo = {
        topBarSource: logoUrl,
        width: 86,
        url: "#",
        accessibilityLabel: "Shopify"
    };

    const userMenuMarkup = (
        <TopBar.UserMenu
            actions={[
                {
                    items: [{ content: "Back to Shopify", icon: ArrowLeftIcon }]
                },
                {
                    items: [{ content: "Community forums" }]
                }
            ]}
            name="Stellar Interiors"
            initials="D"
            open={isUserMenuOpen}
            onToggle={toggleIsUserMenuOpen}
            avatar={avatar}
        />
    );

    const searchResultsMarkup = (
        <ActionList items={[{ content: "Shopify help center" }, { content: "Community forums" }]} />
    );

    const searchFieldMarkup = (
        <TopBar.SearchField onChange={handleSearchChange} value={searchValue} placeholder="Search" showFocusBorder />
    );

    const secondaryMenuMarkup = (
        <TopBar.Menu
            activatorContent={
                <span>
                    <Icon source={QuestionCircleIcon} />
                    <Text as="span" visuallyHidden>
                        Secondary menu
                    </Text>
                </span>
            }
            open={isSecondaryMenuOpen}
            onOpen={toggleIsSecondaryMenuOpen}
            onClose={toggleIsSecondaryMenuOpen}
            actions={[
                {
                    items: [{ content: "Community forums" }]
                }
            ]}
        />
    );

    const topBarMarkup = (
        <TopBar
            showNavigationToggle
            userMenu={userMenuMarkup}
            secondaryMenu={secondaryMenuMarkup}
            searchResultsVisible={isSearchActive}
            searchField={searchFieldMarkup}
            searchResults={searchResultsMarkup}
            onSearchResultsDismiss={handleSearchResultsDismiss}
            onNavigationToggle={handleNavigationToggle}
        />
    );

    return (
        <div style={{ height: "250px" }}>
            <Frame topBar={topBarMarkup} logo={logo} />
        </div>
    );
};

export default Header;
