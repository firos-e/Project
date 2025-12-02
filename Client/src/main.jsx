import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Main_Routes from './Main_Routes/Main_Routes';
import { DropdownProvider } from './Contexts/DropdownContext/DropContext.jsx';



createRoot(document.getElementById('root')).render(
   <BrowserRouter>
        <DropdownProvider>
            <Main_Routes />
        </DropdownProvider>
    </BrowserRouter>
)
