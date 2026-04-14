import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("./layouts/auth-layout.tsx", [
        index("./routes/login.tsx"),
        route("/register", "./routes/register.tsx"),
    ]),
    layout("./layouts/home-layout.tsx", [
        route("/home", "./routes/home.tsx"),
    ])
] satisfies RouteConfig;
