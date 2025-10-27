import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import Fa from "antd/locale/fa_IR";
import React from "react";

const ThemeProvider = ({ children }) => {
  return (
    <ConfigProvider
      direction="rtl"
      locale={Fa}
      theme={{
        components: {
          Menu: {
            iconSize: 16,
            itemColor: "#b8b8ff",
            itemHoverColor: "#b8b8ff",
            horizontalItemSelectedColor: "#b8b8ff",
            itemSelectedBg: "rgba(0, 0, 0, 0.1)",
            itemSelectedColor: "#b8b8ff",
            darkItemBg: "#b8b8ff",
            fontSize: 16,
          },

          Statistic: {
            contentFontSize: 16,
            titleFontSize: 12,
          },
          Input: {
            fontSize: 16,
          },
          Pagination: {
            itemBg: "#b8b8ff",
            itemActiveBg: "#b8dbff",
          },
          Collapse: {
            contentBg: "#b8dbff",
            colorText: "#b8b8ff",
            headerBg: "#b8dbff",
          },
          Table: {
            headerBg: "#b8dbff",
            headerColor: "#b8b8ff",
            rowHoverBg: "#b8b8ff",
          },
          Result: {
            colorTextHeading: "#b8b8ff",
            colorText: "#b8b8ff",
          },
        },
        token: {
          colorPrimary: "#34180e",
          colorError: "#ff4d4f",
          colorErrorHover: "#ff7875",
          colorInfo: "#1677ff",
          colorSuccess: "#52c41a",
          fontFamily: "var(--font-vazir)",
        },
      }}
    >
      <AntdRegistry>{children}</AntdRegistry>
    </ConfigProvider>
  );
};

export default ThemeProvider;
