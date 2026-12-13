import { Outlet } from "react-router";

import Header from "@/components/Header/Header";

import styles from "./Layout.module.scss";

function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <Outlet />
    </div>
  );
}

export default Layout;
