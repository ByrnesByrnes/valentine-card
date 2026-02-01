import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ConfigProvider } from "antd";
import "antd/dist/reset.css";
import { appTheme } from "./components/theme/theme.ts";

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<ConfigProvider theme={appTheme}>
			<App />
		</ConfigProvider>
	</StrictMode>,
);
