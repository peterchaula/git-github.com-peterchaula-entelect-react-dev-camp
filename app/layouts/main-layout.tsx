import { Outlet } from "react-router";

export function RootLayout() {
    return <html>
        <body>
            <Outlet />
        </body>
    </html>
}