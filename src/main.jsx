import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import "./index.css";

import App from "./App.jsx";

import AuthContextProvider from "./Context/AuthContext.jsx";

import WatchlistProvider from "./Context/WatchlistContext.jsx";


// React Router
import { BrowserRouter } from "react-router-dom";



createRoot(document.getElementById("root"))

.render(


<BrowserRouter>


<AuthContextProvider>


<WatchlistProvider>


<App />


</WatchlistProvider>


</AuthContextProvider>


</BrowserRouter>


);