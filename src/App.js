
import { useState } from "react";
import Header from "./components/header";
import Menu from "./components/menu";
import Categories from "./components/categories";
import { BrowserRouter, useLocation } from "react-router-dom";
import AppRoutes from "./routes/route";
import { UserStorage } from "./context/userContext";


const authPages = ['/login', '/cadastro'];

function Layout() {
  const [openMenu, setOpenMenu] = useState(false);
  const {pathname} = useLocation();

  if (authPages.includes(pathname)) {
    return <AppRoutes/>;
  }

  return (
    <div className="App">
      <Header openMenu = {openMenu} setOpenMenu={setOpenMenu}/>
      <Categories openMenu={openMenu}/>
      <div style = {{width: '100%', display: 'flex'}}> 
        <Menu openMenu = {openMenu}/>
        <div
          style={{
            width: '100%',
            padding: '50px 70px',
            boxSizing: 'border-box',
          }}
        >
          <AppRoutes/>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <UserStorage>
      <BrowserRouter>
        <Layout/>
      </BrowserRouter>
    </UserStorage>
  )
}

export default App;