import type {ReactNode} from 'react';
import Main from "@/module/main";
import {Provider} from "react-redux";
import {store} from "@/store/core.ts";

const App = (): ReactNode => {
    return (
        <Provider store={store}>
            <Main/>
        </Provider>
    );
};

export default App;
