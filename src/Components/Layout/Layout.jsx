import React from 'react'
import Header from '../Header/Header'
import Routers from '../../Routes/Routers'
import Footer from '../Footer/Footer'
import Carts from '../../Page/Category/Cart/Carts'
import { useSelector } from 'react-redux'

function Layout() {

  const showCart = useSelector((state) => state.cartUi.cartIsVisible);
  
  return (
    <div>

        <Header></Header>


          {showCart ? <Carts></Carts> : null}


        <div>
            <Routers></Routers>
        </div>

        <Footer></Footer>
    </div>
  )
}

export default Layout;