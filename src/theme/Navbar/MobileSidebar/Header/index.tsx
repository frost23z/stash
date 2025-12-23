import GitHubUrl from '@site/src/components/GitHubUrl'
import NavbarLogo from '@theme/Navbar/Logo'
import { type ReactNode } from 'react'

export default function NavbarMobileSidebarHeader(): ReactNode {
    return (
        <div className="navbar-sidebar__brand">
            <NavbarLogo />
            <GitHubUrl owner="frost23z" repo="stash" variant="sidebar" />
        </div>
    )
}
