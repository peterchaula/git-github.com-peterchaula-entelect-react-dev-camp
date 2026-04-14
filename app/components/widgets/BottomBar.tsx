import { HiHome, HiOutlineShoppingCart, HiOutlineUser, HiPlay, HiShoppingCart, HiUser } from "react-icons/hi";
import { MdHome, MdOutlineHome, MdOutlineHomeMax, MdOutlineSubscriptions, MdSubscriptions } from "react-icons/md";
import { NavLink } from "react-router";

const links = [
    {to: "/home", label: "Home", icon: MdOutlineHome},
    {to: "/subscriptions", label: "Subscriptions", icon: MdOutlineSubscriptions},
    {to: "/cart", label: "Cart", icon: HiOutlineShoppingCart},
    {to: "/my-account", label: "My Account", icon: HiOutlineUser},
];

export default function BottomBar() {
    return (<nav className="fixed bottom-0 left-0 md:lefth-1/3 right-0 z-50 flex h-16 items-center justify-around border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-4 text-xs font-medium transition-colors ${
              isActive
                ? "text-blue-600 dark:text-blue-400"
                : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }`
          }
        >
          <Icon className="h-6 w-6" />
          {label}
        </NavLink>
      ))}
    </nav>)
}