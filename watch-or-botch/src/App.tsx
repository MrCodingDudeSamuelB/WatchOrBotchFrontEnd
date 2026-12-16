import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layouts";
import Home from "./components/Home";
import Details from "./components/Details";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/movies/:id" element={<Details />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
