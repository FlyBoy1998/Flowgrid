import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --color-primary: #6533CC;
    --color-primary-hover: #5131BB;
    --color-accent: #4D7BEE;
    --color-background: #F9F8FF;
    --color-surface: #FFFFFF;
    --color-surface-secondary: #F5F3FC;
    --color-border: #E8E6F0;
    --color-text-primary: #080A29;
    --color-text-secondary: #57566A;
    --color-text-muted: #89889B;
    --color-text-white: #f8f8f8;
    --color-succes: #2FB47A;
    --color-info: #329BEA;
    --color-warning: #F5C43B;
    --color-danger: #E05252;
    --color-pink: #E94D9B;

    --font-heading: 'Plus Jakarta Sans', sans-serif;
    --font-body: 'Inter', sans-serif;

    --rounded-sm: 6px;
    --rounded-md: 10px;
    --rounded-lg: 16px;

    --shadow-sm: 0 1px 2px rgba(8, 10, 41, 0.05);
    --shadow-md: 0 4px 12px rgba(8, 10, 41, 0.08);
    --shadow-lg: 0 8px 24px rgba(8, 10, 41, 0.12);

    --decoration-purple: #E3D5FF;
    --decoration-lavender: #D5C5FF;
    --decoration-blue: #D5DEFF;
    --decoration-opacity: 0.65;

    --nav-link-hover-bg: #e9e1ff;
    --nav-link-active-bg: #e9e1fc;
    --nav-link-active-color: #6533CC;
}

html {
    scrollbar-gutter: stable;
}

body {
    font-family: var(--font-body);
    background-color: var(--color-background);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-body);
}

.root-layout {
    padding: 0 8rem;
    min-height: 100vh;
    display: grid;
    grid-template-rows: auto 1fr;
}

.workspace-layout {
    display: grid;
    grid-template-columns: 10rem 1fr;
}

.navlink {
    text-decoration: none;
    padding: 8px 12px;
    border-radius: var(--rounded-md);
    font-weight: 700;
    transition: all 0.25s ease-out;
    color: var(--color-text-primary);

    &:hover,
    &:active {
        background-color: var(--nav-link-hover-bg);
        color: var(--nav-link-active-color);
    }
}

.navlink-active {
    background-color: var(--nav-link-active-bg);
    color: var(--nav-link-active-color);
}

.login {
    text-decoration: none;
    padding: 1rem;
    border: 2px solid var(--color-border);
    border-radius: var(--rounded-md);
    transition: background-color 0.25s ease-out;

    &:link,
    &:visited {
        color: var(--color-text-primary);
    }

    &:hover {
        background-color: var(--nav-link-hover-bg);
    }
}
`;

export default GlobalStyles;
