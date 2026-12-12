
import  React  from 'react'
import Helmet from '../Components/Helmet/Helmet';
import CommonSection from '../Page/Commonsection'
import { Container, Row, Col } from 'reactstrap'
import products from '../assets/fake_data/Product'
import Productcart from './Category/Productcart'
import { useState } from 'react'
import ReactPaginate from 'react-paginate';

function Allfood() {

    const [searchTerm, setSearchTerm] = useState(''); 
    // const [productData, setProductData] = useState(products);

    const [pageNumber, setPageNumber] = useState(0) 
    const productPerPage = 8; 
    const visitedPage = pageNumber * productPerPage; 
    const displayPage = products.slice(visitedPage, visitedPage + productPerPage) 

    const pageCount = Math.ceil(products.length / productPerPage) 
    const changePage = ({selected}) =>
       { setPageNumber(selected)
      }
  
  return (
    <Helmet title='Allfoods'>
      <CommonSection title="All Foods"></CommonSection>

      <section>
        <Container>
          <Row>
            <Col lg='6' md='6' sm='6'>
              <div className='search__widget d-flex align-items-center justify-content-between w-50'>
                <input type='text' placeholder="I'm looking for....." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}></input>
                <span>
                  <i className="ri-search-line"></i>
                </span>
              </div>
            </Col>

            <Col lg='6' md='6' sm='6' className='mb-5'>
              <div className='sorting__widget text-end'>
                <select className='w-50'>
                  <option>Default</option>
                  <option value="ascending">Alphabetically, A-Z</option>
                  <option value="descending">Alphabetically, Z-A</option>
                  <option value="high-price">High Price</option>
                  <option value="low-price">Low Price</option>
                </select>
              </div>
            </Col>

           { displayPage.filter((item) =>
             { if (searchTerm === '') 
             { return item; } 
             if (item.title.toLowerCase().includes(searchTerm.toLowerCase())) 
             { return item; } 
             }).map((item) => 
             { return <Col lg='3' md='4' sm='6' xs='6' key={item.id} className='mb-4'> 
             <Productcart item={item}></Productcart>
              </Col> }) }

            <div>
              
              {/* <div>
                <ReactPaginate
                  pageCount={pageCount}
                  onPageChange={changePage}
                  previousLabel="Prev"
                  nextLabel="Next"
                  containerClassName="paginationBttns"
                />
              </div> */}

            </div>
          </Row>
        </Container>
      </section>
    </Helmet>
  )
}

export default Allfood;