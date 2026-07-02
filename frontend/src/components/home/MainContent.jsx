import IonIcon from '../IonIcon';

export default function MainContent() {
  return (
    <>
{/*- MAIN*/}

  <main>

    {/*- BANNER*/}

    <div className="banner">

      <div className="container">

        <div className="slider-container has-scrollbar">

          <div className="slider-item">

            <img src="/assets/images/bannerSindhi.png" alt="women's latest fashion sale" className="banner-img" />

            <div className="banner-content">

              <p className="banner-subtitle">Trending item</p>

              <h2 className="banner-title">Ajrak & Embroidered Fashion</h2>

              <p className="banner-text">
                starting at $ <b>20</b>.00
              </p>

              <a href="#" className="banner-btn">Shop now</a>

            </div>

          </div>

          <div className="slider-item">

            <img src="/assets/images/nomi.png" alt="modern sunglasses" className="banner-img" />

            <div className="banner-content">

              <p className="banner-subtitle">Authentic Sindhi Handicrafts</p>

              <h2 className="banner-title">Sindhi Bags & Clutches</h2>

              <p className="banner-text">
                starting at $ <b>15</b>.00
              </p>

              <a href="#" className="banner-btn">Shop now</a>

            </div>

          </div>

          <div className="slider-item">

            <img src="/assets/images/nimiiii.png" alt="new fashion summer sale" className="banner-img" />

            <div className="banner-content">

              <p className="banner-subtitle">Sale Offer</p>

              <h2 className="banner-title">Sindhi Handicrafts Mega Sale</h2>

              <p className="banner-text">
                starting at $ <b>29</b>.99
              </p>

              <a href="#" className="banner-btn">Shop now</a>

            </div>

          </div>

        </div>

      </div>

    </div>





    {/*- CATEGORY*/}

    <div className="category">

      <div className="container">

        <div className="category-item-container has-scrollbar">

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/new.png" alt="dress & frock" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Dress & frock</h3>

                <p className="category-item-amount">(53)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/sindhi_topi.png" alt="winter wear" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Sindhi Topi & Ajrak</h3>

                <p className="category-item-amount">(58)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/bracelet.png" alt="glasses & lens" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Bracelets</h3>

                <p className="category-item-amount">(68)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/coty.png" alt="shorts & jeans" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Waistcoat</h3>

                <p className="category-item-amount">(84)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/bangles.png" alt="t-shirts" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Bangles</h3>

                <p className="category-item-amount">(35)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/coat-ajrak.png" alt="jacket" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Ajrak-Pattern Coat</h3>

                <p className="category-item-amount">(16)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/phol-sandel.png" alt="watch" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Hand Made Sandel</h3>

                <p className="category-item-amount">(27)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

          <div className="category-item">

            <div className="category-img-box">
              <img src="/assets/images/icons/ajrak.jpg" alt="hat & caps" width="30" />
            </div>

            <div className="category-content-box">

              <div className="category-content-flex">
                <h3 className="category-item-title">Ajrak</h3>

                <p className="category-item-amount">(39)</p>
              </div>

              <a href="#" className="category-btn">Show all</a>

            </div>

          </div>

        </div>

      </div>

    </div>





    {/*- PRODUCT*/}

    <div className="product-container">

      <div className="container">


        {/*- SIDEBAR*/}

        <div className="sidebar  has-scrollbar" data-mobile-menu>

          <div className="sidebar-category">

            <div className="sidebar-top">
              <h2 className="sidebar-title">Category</h2>

              <button className="sidebar-close-btn" data-mobile-menu-close-btn>
                <IonIcon name="close-outline"></IonIcon>
              </button>
            </div>

            <ul className="sidebar-menu-category-list">

              <li className="sidebar-menu-category">

                <button className="sidebar-accordion-menu" data-accordion-btn>

                  <div className="menu-title-flex">
                    <img src="/assets/images/icons/dress.svg" alt="clothes" width="20" height="20"
                      className="menu-title-img" />

                    <p className="menu-title">Clothes</p>
                  </div>

                  <div>
                    <IonIcon name="add-outline" className="add-icon"></IonIcon>
                    <IonIcon name="remove-outline" className="remove-icon"></IonIcon>
                  </div>

                </button>

                <ul className="sidebar-submenu-category-list" data-accordion>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Shirt</p>
                      <data value="300" className="stock" title="Available Stock">300</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">shorts & jeans</p>
                      <data value="60" className="stock" title="Available Stock">60</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">jacket</p>
                      <data value="50" className="stock" title="Available Stock">50</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">dress & frock</p>
                      <data value="87" className="stock" title="Available Stock">87</data>
                    </a>
                  </li>

                </ul>

              </li>

              <li className="sidebar-menu-category">

                <button className="sidebar-accordion-menu" data-accordion-btn>

                  <div className="menu-title-flex">
                    <img src="/assets/images/icons/shoes.svg" alt="footwear" className="menu-title-img" width="20"
                      height="20" />

                    <p className="menu-title">Footwear</p>
                  </div>

                  <div>
                    <IonIcon name="add-outline" className="add-icon"></IonIcon>
                    <IonIcon name="remove-outline" className="remove-icon"></IonIcon>
                  </div>

                </button>

                <ul className="sidebar-submenu-category-list" data-accordion>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Sports</p>
                      <data value="45" className="stock" title="Available Stock">45</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Formal</p>
                      <data value="75" className="stock" title="Available Stock">75</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Casual</p>
                      <data value="35" className="stock" title="Available Stock">35</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Safety Shoes</p>
                      <data value="26" className="stock" title="Available Stock">26</data>
                    </a>
                  </li>

                </ul>

              </li>

              <li className="sidebar-menu-category">

                <button className="sidebar-accordion-menu" data-accordion-btn>

                  <div className="menu-title-flex">
                    <img src="/assets/images/icons/jewelry.svg" alt="clothes" className="menu-title-img" width="20"
                      height="20" />

                    <p className="menu-title">Jewelry</p>
                  </div>

                  <div>
                    <IonIcon name="add-outline" className="add-icon"></IonIcon>
                    <IonIcon name="remove-outline" className="remove-icon"></IonIcon>
                  </div>

                </button>

                <ul className="sidebar-submenu-category-list" data-accordion>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Earrings</p>
                      <data value="46" className="stock" title="Available Stock">46</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Couple Rings</p>
                      <data value="73" className="stock" title="Available Stock">73</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Necklace</p>
                      <data value="61" className="stock" title="Available Stock">61</data>
                    </a>
                  </li>

                </ul>

              </li>

              <li className="sidebar-menu-category">

                <button className="sidebar-accordion-menu" data-accordion-btn>

                  <div className="menu-title-flex">
                    <img src="/assets/images/icons/perfume.svg" alt="perfume" className="menu-title-img" width="20"
                      height="20" />

                    <p className="menu-title">Perfume</p>
                  </div>

                  <div>
                    <IonIcon name="add-outline" className="add-icon"></IonIcon>
                    <IonIcon name="remove-outline" className="remove-icon"></IonIcon>
                  </div>

                </button>

                <ul className="sidebar-submenu-category-list" data-accordion>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Clothes Perfume</p>
                      <data value="12" className="stock" title="Available Stock">12 pcs</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Deodorant</p>
                      <data value="60" className="stock" title="Available Stock">60 pcs</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">jacket</p>
                      <data value="50" className="stock" title="Available Stock">50 pcs</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">dress & frock</p>
                      <data value="87" className="stock" title="Available Stock">87 pcs</data>
                    </a>
                  </li>

                </ul>

              </li>

              <li className="sidebar-menu-category">

                <button className="sidebar-accordion-menu" data-accordion-btn>

                  <div className="menu-title-flex">
                    <img src="/assets/images/icons/cosmetics.svg" alt="cosmetics" className="menu-title-img" width="20"
                      height="20" />

                    <p className="menu-title">Cosmetics</p>
                  </div>

                  <div>
                    <IonIcon name="add-outline" className="add-icon"></IonIcon>
                    <IonIcon name="remove-outline" className="remove-icon"></IonIcon>
                  </div>

                </button>

                <ul className="sidebar-submenu-category-list" data-accordion>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Shampoo</p>
                      <data value="68" className="stock" title="Available Stock">68</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Sunscreen</p>
                      <data value="46" className="stock" title="Available Stock">46</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Body Wash</p>
                      <data value="79" className="stock" title="Available Stock">79</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Makeup Kit</p>
                      <data value="23" className="stock" title="Available Stock">23</data>
                    </a>
                  </li>

                </ul>

              </li>

              <li className="sidebar-menu-category">

                <button className="sidebar-accordion-menu" data-accordion-btn>

                  <div className="menu-title-flex">
                    <img src="/assets/images/icons/glasses.svg" alt="glasses" className="menu-title-img" width="20"
                      height="20" />

                    <p className="menu-title">Glasses</p>
                  </div>

                  <div>
                    <IonIcon name="add-outline" className="add-icon"></IonIcon>
                    <IonIcon name="remove-outline" className="remove-icon"></IonIcon>
                  </div>

                </button>

                <ul className="sidebar-submenu-category-list" data-accordion>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Sunglasses</p>
                      <data value="50" className="stock" title="Available Stock">50</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Lenses</p>
                      <data value="48" className="stock" title="Available Stock">48</data>
                    </a>
                  </li>

                </ul>

              </li>

              <li className="sidebar-menu-category">

                <button className="sidebar-accordion-menu" data-accordion-btn>

                  <div className="menu-title-flex">
                    <img src="/assets/images/icons/bag.svg" alt="bags" className="menu-title-img" width="20" height="20" />

                    <p className="menu-title">Bags</p>
                  </div>

                  <div>
                    <IonIcon name="add-outline" className="add-icon"></IonIcon>
                    <IonIcon name="remove-outline" className="remove-icon"></IonIcon>
                  </div>

                </button>

                <ul className="sidebar-submenu-category-list" data-accordion>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Shopping Bag</p>
                      <data value="62" className="stock" title="Available Stock">62</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Gym Backpack</p>
                      <data value="35" className="stock" title="Available Stock">35</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Purse</p>
                      <data value="80" className="stock" title="Available Stock">80</data>
                    </a>
                  </li>

                  <li className="sidebar-submenu-category">
                    <a href="#" className="sidebar-submenu-title">
                      <p className="product-name">Wallet</p>
                      <data value="75" className="stock" title="Available Stock">75</data>
                    </a>
                  </li>

                </ul>

              </li>

            </ul>

          </div>

          <div className="product-showcase">

            <h3 className="showcase-heading">best sellers</h3>

            <div className="showcase-wrapper">

              <div className="showcase-container">

                <div className="showcase">

                  <a href="#" className="showcase-img-box">
                    <img src="/assets/images/products/topi-1.png" alt="baby fabric shoes" width="75" height="75"
                      className="showcase-img" />
                  </a>

                  <div className="showcase-content">

                    <a href="#">
                      <h4 className="showcase-title">Hala Special</h4>
                    </a>

                    <div className="showcase-rating">
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                    </div>

                    <div className="price-box">
                      <del>$5.00</del>
                      <p className="price">$4.00</p>
                    </div>

                  </div>

                </div>

                <div className="showcase">

                  <a href="#" className="showcase-img-box">
                    <img src="/assets/images/products/ajrak-1.png" alt="Ajrak" className="showcase-img"
                      width="75" height="75" />
                  </a>

                  <div className="showcase-content">

                    <a href="#">
                      <h4 className="showcase-title">Ajrak</h4>
                    </a>
                    <div className="showcase-rating">
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star-half-outline"></IonIcon>
                    </div>

                    <div className="price-box">
                      <del>$17.00</del>
                      <p className="price">$7.00</p>
                    </div>

                  </div>

                </div>

                <div className="showcase">

                  <a href="#" className="showcase-img-box">
                    <img src="/assets/images/products/combo+ajrak+topi.png" alt="combo" className="showcase-img" width="75"
                      height="75" />
                  </a>

                  <div className="showcase-content">

                    <a href="#">
                      <h4 className="showcase-title">Buy One get One Free</h4>
                    </a>
                    <div className="showcase-rating">
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star-half-outline"></IonIcon>
                    </div>

                    <div className="price-box">
                      <del>$5.00</del>
                      <p className="price">$3.00</p>
                    </div>

                  </div>

                </div>

                <div className="showcase">

                  <a href="#" className="showcase-img-box">
                    <img src="/assets/images/products/bags.png" alt="hand made baggs" className="showcase-img" width="75"
                      height="75" />
                  </a>

                  <div className="showcase-content">

                    <a href="#">
                      <h4 className="showcase-title">Hand-Made Bags</h4>
                    </a>
                    <div className="showcase-rating">
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                    </div>

                    <div className="price-box">
                      <del>$15.00</del>
                      <p className="price">$12.00</p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>



        <div className="product-box">

          {/*- PRODUCT MINIMAL*/}

          <div className="product-minimal">

            <div className="product-showcase">

              <h2 className="title">New Arrivals</h2>

              <div className="showcase-wrapper has-scrollbar">

                <div className="showcase-container">

                  <div className="showcase">

                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/sandel-1.png" alt="relaxed short full sleeve t-shirt" width="70" className="showcase-img" />
                    </a>

                    <div className="showcase-content">

                      <a href="#">
                        <h4 className="showcase-title">Narozi</h4>
                      </a>

                      <a href="#" className="showcase-category">Shoes</a>

                      <div className="price-box">
                        <p className="price">$45.00</p>
                        <del>$12.00</del>
                      </div>

                    </div>

                  </div>

                  <div className="showcase">
                  
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/balachi-sandel.png" alt="girls pink embro design top" className="showcase-img" width="70" />
                    </a>
                  
                    <div className="showcase-content">
                  
                      <a href="#">
                        <h4 className="showcase-title">Balochi Chappal/Sandel</h4>
                      </a>
                  
                      <a href="#" className="showcase-category">Shoes</a>
                  
                      <div className="price-box">
                        <p className="price">$61.00</p>
                        <del>$9.00</del>
                      </div>
                  
                    </div>
                  
                  </div>

                  <div className="showcase">
                  
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/phol-sandel.png" alt="black floral wrap midi skirt" className="showcase-img"
                        width="70" />
                    </a>
                  
                    <div className="showcase-content">
                  
                      <a href="#">
                        <h4 className="showcase-title">Hand-Made Phol sandel</h4>
                      </a>
                  
                      <a href="#" className="showcase-category">Shoes</a>
                  
                      <div className="price-box">
                        <p className="price">$76.00</p>
                        <del>$25.00</del>
                      </div>
                  
                    </div>
                  
                  </div>

                  <div className="showcase">
                  
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/kheri.png" alt="Kheri-jpg" className="showcase-img"
                        width="70" />
                    </a>
                  
                    <div className="showcase-content">
                  
                      <a href="#">
                        <h4 className="showcase-title">Kheri</h4>
                      </a>
                  
                      <a href="#" className="showcase-category">Shoes</a>
                  
                      <div className="price-box">
                        <p className="price">$68.00</p>
                        <del>$31.00</del>
                      </div>
                  
                    </div>
                  
                  </div>

                </div>

                <div className="showcase-container">
                
                  <div className="showcase">
                
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/sindhi-ajrak-turban-dastar-pagdi.png" alt="Turbane" className="showcase-img"
                        width="70" />
                    </a>
                
                    <div className="showcase-content">
                
                      <a href="#">
                        <h4 className="showcase-title">Sindhi-Ajrak Turbane Royal</h4>
                      </a>
                
                      <a href="#" className="showcase-category">Winter wear</a>
                
                      <div className="price-box">
                        <p className="price">$61.00</p>
                        <del>$11.00</del>
                      </div>
                
                    </div>
                
                  </div>
                
                  <div className="showcase">
                
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/jacket-1.jpg" alt="mens winter leathers jackets" className="showcase-img"
                        width="70" />
                    </a>
                
                    <div className="showcase-content">
                
                      <a href="#">
                        <h4 className="showcase-title">Mens Winter Leathers Jackets</h4>
                      </a>
                
                      <a href="#" className="showcase-category">Winter wear</a>
                
                      <div className="price-box">
                        <p className="price">$32.00</p>
                        <del>$20.00</del>
                      </div>
                
                    </div>
                
                  </div>
                
                  <div className="showcase">
                
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/jacket-3.jpg" alt="mens winter leathers jackets" className="showcase-img"
                        width="70" />
                    </a>
                
                    <div className="showcase-content">
                
                      <a href="#">
                        <h4 className="showcase-title">Mens Winter Leathers Jackets</h4>
                      </a>
                
                      <a href="#" className="showcase-category">Jackets</a>
                
                      <div className="price-box">
                        <p className="price">$50.00</p>
                        <del>$25.00</del>
                      </div>
                
                    </div>
                
                  </div>
                
                  <div className="showcase">
                
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/shorts-1.jpg" alt="better basics french terry sweatshorts" className="showcase-img"
                        width="70" />
                    </a>
                
                    <div className="showcase-content">
                
                      <a href="#">
                        <h4 className="showcase-title">Better Basics French Terry Sweatshorts</h4>
                      </a>
                
                      <a href="#" className="showcase-category">Shorts</a>
                
                      <div className="price-box">
                        <p className="price">$20.00</p>
                        <del>$10.00</del>
                      </div>
                
                    </div>
                
                  </div>
                
                </div>

              </div>

            </div>

            <div className="product-showcase">
            
              <h2 className="title">Trending</h2>
            
              <div className="showcase-wrapper  has-scrollbar">
            
                <div className="showcase-container">
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/sindhi-ajrak-turban-dastar-pagdi.png" alt="Turbane" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Sindhi-Ajrak Turbane Royal</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Culture</a>
            
                      <div className="price-box">
                        <p className="price">$49.00</p>
                        <del>$15.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/bosky.png" alt="sindhi patkp" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Boski Sindhi Patko</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Culture</a>
            
                      <div className="price-box">
                        <p className="price">$78.00</p>
                        <del>$36.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/pure-vintage.png" alt="womens party wear shoes" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Pure Woolen Sindhi Cap</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Culture</a>
            
                      <div className="price-box">
                        <p className="price">$94.00</p>
                        <del>$42.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/ajrak-2.jpg" alt="sports claw women's shoes" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Royal Sindhi Ajrak</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Culture</a>
            
                      <div className="price-box">
                        <p className="price">$54.00</p>
                        <del>$65.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                </div>
            
              </div>
            
            </div>

            <div className="product-showcase">
            
              <h2 className="title">Handicrafts</h2>
            
              <div className="showcase-wrapper  has-scrollbar">
            
                <div className="showcase-container">
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/jhola.png" alt="pocket watch leather pouch" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Traditional Wooden Style Sindhi Jhola</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Watches</a>
            
                      <div className="price-box">
                        <p className="price">$50.00</p>
                        <del>$34.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/plate.png" alt="silver deer heart necklace" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Hand-Made Plate</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Jewellery</a>
            
                      <div className="price-box">
                        <p className="price">$84.00</p>
                        <del>$30.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/chair.png" alt="titan 100 ml womens perfume" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Hand-Made Chair</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Perfume</a>
            
                      <div className="price-box">
                        <p className="price">$42.00</p>
                        <del>$10.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                  <div className="showcase">
            
                    <a href="#" className="showcase-img-box">
                      <img src="/assets/images/products/charpaye.png" alt="men's leather reversible belt" className="showcase-img"
                        width="70" />
                    </a>
            
                    <div className="showcase-content">
            
                      <a href="#">
                        <h4 className="showcase-title">Hand-Made Charpaye</h4>
                      </a>
            
                      <a href="#" className="showcase-category">Belt</a>
            
                      <div className="price-box">
                        <p className="price">$24.00</p>
                        <del>$10.00</del>
                      </div>
            
                    </div>
            
                  </div>
            
                </div>
            
              </div>
            
            </div>

          </div>



          {/*- PRODUCT FEATURED*/}

          <div className="product-featured">

            <h2 className="title">Deal of the day</h2>

            <div className="showcase-wrapper has-scrollbar">

              <div className="showcase-container">

                <div className="showcase">
                  
                  <div className="showcase-banner">
                    <img src="/assets/images/products/cat.jpg" alt="coat" className="showcase-img" />
                  </div>

                  <div className="showcase-content">
                    
                    <div className="showcase-rating">
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star-outline"></IonIcon>
                      <IonIcon name="star-outline"></IonIcon>
                    </div>

                    <a href="#">
                      <h3 className="showcase-title">Full sleeve Coat Sindhi</h3>
                    </a>

                    <p className="showcase-desc">
                      Lorem ipsum dolor sit amet consectetur Lorem ipsum
                      dolor dolor sit amet consectetur Lorem ipsum dolor
                    </p>

                    <div className="price-box">
                      <p className="price">$150.00</p>

                      <del>$200.00</del>
                    </div>

                    <button className="add-cart-btn">add to cart</button>

                    <div className="showcase-status">
                      <div className="wrapper">
                        <p>
                          already sold: <b>20</b>
                        </p>

                        <p>
                          available: <b>40</b>
                        </p>
                      </div>

                      <div className="showcase-status-bar"></div>
                    </div>

                    <div className="countdown-box">

                      <p className="countdown-desc">
                        Hurry Up! Offer ends in:
                      </p>

                      <div className="countdown">

                        <div className="countdown-content">

                          <p className="display-number">360</p>

                          <p className="display-text">Days</p>

                        </div>

                        <div className="countdown-content">
                          <p className="display-number">24</p>
                          <p className="display-text">Hours</p>
                        </div>

                        <div className="countdown-content">
                          <p className="display-number">59</p>
                          <p className="display-text">Min</p>
                        </div>

                        <div className="countdown-content">
                          <p className="display-number">00</p>
                          <p className="display-text">Sec</p>
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

              <div className="showcase-container">
              
                <div className="showcase">
              
                  <div className="showcase-banner">
                    <img src="/assets/images/products/jewellery-1.jpg" alt="Rose Gold diamonds Earring" className="showcase-img" />
                  </div>
              
                  <div className="showcase-content">
              
                    <div className="showcase-rating">
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star"></IonIcon>
                      <IonIcon name="star-outline"></IonIcon>
                      <IonIcon name="star-outline"></IonIcon>
                    </div>
              
                    <h3 className="showcase-title">
                      <a href="#" className="showcase-title">Rose Gold diamonds Earring</a>
                    </h3>
              
                    <p className="showcase-desc">
                      Lorem ipsum dolor sit amet consectetur Lorem ipsum
                      dolor dolor sit amet consectetur Lorem ipsum dolor
                    </p>
              
                    <div className="price-box">
                      <p className="price">$1990.00</p>
                      <del>$2000.00</del>
                    </div>
              
                    <button className="add-cart-btn">add to cart</button>
              
                    <div className="showcase-status">
                      <div className="wrapper">
                        <p> already sold: <b>15</b> </p>
              
                        <p> available: <b>40</b> </p>
                      </div>
              
                      <div className="showcase-status-bar"></div>
                    </div>
              
                    <div className="countdown-box">
              
                      <p className="countdown-desc">Hurry Up! Offer ends in:</p>
              
                      <div className="countdown">
                        <div className="countdown-content">
                          <p className="display-number">360</p>
                          <p className="display-text">Days</p>
                        </div>
              
                        <div className="countdown-content">
                          <p className="display-number">24</p>
                          <p className="display-text">Hours</p>
                        </div>
              
                        <div className="countdown-content">
                          <p className="display-number">59</p>
                          <p className="display-text">Min</p>
                        </div>
              
                        <div className="countdown-content">
                          <p className="display-number">00</p>
                          <p className="display-text">Sec</p>
                        </div>
                      </div>
              
                    </div>
              
                  </div>
              
                </div>
              
              </div>

            </div>

          </div>



          {/*- PRODUCT GRID*/}

          <div className="product-main">

            <h2 className="title">New Products</h2>

            <div className="product-grid">

              <div className="showcase">

                <div className="showcase-banner">

                  <img src="/assets/images/products/sandel-1-1.png" alt="Mens Winter Leathers Jackets" width="300" className="product-img default" />
                  <img src="/assets/images/products/sandel-2-2.png" alt="Mens Winter Leathers Jackets" width="300" className="product-img hover" />

                  <p className="showcase-badge">15%</p>

                  <div className="showcase-actions">

                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>

                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>

                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>

                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>

                  </div>

                </div>

                <div className="showcase-content">

                  <a href="#" className="showcase-category">Sandel</a>

                  <a href="#">
                    <h3 className="showcase-title">Balachi Chappal/Sandel</h3>
                  </a>

                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>

                  <div className="price-box">
                    <p className="price">$48.00</p>
                    <del>$75.00</del>
                  </div>

                </div>

              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/sindhi-shwal-2.png" alt="Pure Garment Dyed Cotton Shirt" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/sindhi-shawal1.png" alt="Pure Garment Dyed Cotton Shirt" className="product-img hover"
                    width="300" />
              
                  <p className="showcase-badge angle black">sale</p>
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">shirt</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Sindhi Shawal Ajrak</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$45.00</p>
                    <del>$56.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/waiscoat.png" alt="MEN Yarn Fleece Full-Zip Jacket" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/waiscoat2.png" alt="MEN Yarn Fleece Full-Zip Jacket" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Jacket</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Waistcoat Sindhi Ajrak</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$58.00</p>
                    <del>$65.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/moor.png" alt="Black Floral Wrap Midi Skirt" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/moor-2.png" alt="Black Floral Wrap Midi Skirt" className="product-img hover"
                    width="300" />
              
                  <p className="showcase-badge angle pink">new</p>
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">culture</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Moor for Ghot</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$25.00</p>
                    <del>$35.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/patko2.png" alt="Casual Men's Brown shoes" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/patko.png" alt="Casual Men's Brown shoes" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">casual</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Sindhi Boski Patko</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$99.00</p>
                    <del>$105.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/floara.png" alt="Pocket Watch Leather Pouch" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/flora2.png" alt="Pocket Watch Leather Pouch" className="product-img hover"
                    width="300" />
              
                  <p className="showcase-badge angle black">sale</p>
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Shoes</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Floral Sandel</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$150.00</p>
                    <del>$170.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/bracelet.png" alt="Smart watche Vital Plus" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/bracelet-2.png" alt="Smart watche Vital Plus" className="product-img hover" width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Bracelets</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Bracelets</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$100.00</p>
                    <del>$120.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/earring-2.png" alt="Womens Party Wear Shoes" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/earning.png" alt="Womens Party Wear Shoes" className="product-img hover"
                    width="300" />
              
                  <p className="showcase-badge angle black">sale</p>
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Fashion</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Womens Hand-Made Earrings</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$25.00</p>
                    <del>$30.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/rily.png" alt="Mens Winter Leathers Jackets" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/rily-2.png" alt="Mens Winter Leathers Jackets" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Traditional</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Rily/BedSheet</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$32.00</p>
                    <del>$45.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/sofa1.png" alt="Trekking & Running Shoes - black" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/sofa2.png" alt="Trekking & Running Shoes - black" className="product-img hover"
                    width="300" />
              
                  <p className="showcase-badge angle black">sale</p>
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Hand-Made</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Sofa Caution</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$58.00</p>
                    <del>$64.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/pilow.png" alt="Men's Leather Formal Wear shoes" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/pilow2.png" alt="Men's Leather Formal Wear shoes" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Traditional</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Recetangular Pillow</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$50.00</p>
                    <del>$65.00</del>
                  </div>
              
                </div>
              
              </div>
              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/phol.png" alt="Men's Leather Formal Wear shoes" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/phol2.png" alt="Men's Leather Formal Wear shoes" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Traditional</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Phol Sandel</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$50.00</p>
                    <del>$65.00</del>
                  </div>
              
                </div>
              
              </div>
              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/blue-ajrak.png" alt="Men's Leather Formal Wear shoes" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/blue-ajrak2.png" alt="Men's Leather Formal Wear shoes" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Traditional</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Blue Special Ajrak</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$50.00</p>
                    <del>$65.00</del>
                  </div>
              
                </div>
              
              </div>
              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/fan.png" alt="Men's Leather Formal Wear shoes" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/fan2.png" alt="Men's Leather Formal Wear shoes" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Traditional</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Traditional Hand held Fan</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$50.00</p>
                    <del>$65.00</del>
                  </div>
              
                </div>
              
              </div>
              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/bangel.png" alt="Men's Leather Formal Wear shoes" className="product-img default"
                    width="300" />
                  <img src="/assets/images/products/bangel2.png" alt="Men's Leather Formal Wear shoes" className="product-img hover"
                    width="300" />
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Traditional</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Red & White Bangels</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$50.00</p>
                    <del>$65.00</del>
                  </div>
              
                </div>
              
              </div>

              <div className="showcase">
              
                <div className="showcase-banner">
                  <img src="/assets/images/products/bag.png" alt="Better Basics French Terry Sweatshorts"
                    className="product-img default" width="300" />
                  <img src="/assets/images/products/bag2.png" alt="Better Basics French Terry Sweatshorts"
                    className="product-img hover" width="300" />
              
                  <p className="showcase-badge angle black">sale</p>
              
                  <div className="showcase-actions">
                    <button className="btn-action">
                      <IonIcon name="heart-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="eye-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="repeat-outline"></IonIcon>
                    </button>
              
                    <button className="btn-action">
                      <IonIcon name="bag-add-outline"></IonIcon>
                    </button>
                  </div>
                </div>
              
                <div className="showcase-content">
                  <a href="#" className="showcase-category">Fashion</a>
              
                  <h3>
                    <a href="#" className="showcase-title">Hand-Made Sindhi Bag</a>
                  </h3>
              
                  <div className="showcase-rating">
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                    <IonIcon name="star-outline"></IonIcon>
                  </div>
              
                  <div className="price-box">
                    <p className="price">$78.00</p>
                    <del>$85.00</del>
                  </div>
              
                </div>
              
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>





    {/*- TESTIMONIALS, CTA & SERVICE*/}

    <div>

      <div className="container">

        <div className="testimonials-box">

          {/*- TESTIMONIALS*/}

          <div className="testimonial">

            <h2 className="title">testimonial</h2>

            <div className="testimonial-card">

              <img src="/assets/images/QadirBux.jpeg" alt="alan doe" className="testimonial-banner" width="80" height="80" />

              <p className="testimonial-name">Sindh Cultural Mart</p>

              <p className="testimonial-title">CEO & Founder Invision</p>

              <img src="/assets/images/icons/quotes.svg" alt="quotation" className="quotation-img" width="26" />

              <p className="testimonial-desc">
                SindhiMart aims to be the trusted hub for authentic Sindhi handicrafts, bringing unique cultural products to the world. Our goal is to preserve heritage while offering customers distinctive, high-quality items that celebrate Sindhi identity.
              </p>

            </div>

          </div>



          {/*- CTA*/}

          <div className="cta-container">

         <video src="/assets/images/video.mp4" 
       alt="summer collection" 
       className="cta-banner" 
       autoplay 
       muted 
       loop>
</video>

            <a href="#" className="cta-content">

              <p className="discount">25% Discount</p>

              <h2 className="cta-title">Culture Day in December</h2>

              <p className="cta-text">Starting @ $10</p>

              <button className="cta-btn">Shop now</button>

            </a>

          </div>



          {/*- SERVICE*/}

          <div className="service">

            <h2 className="title">Our Services</h2>

            <div className="service-container">

              <a href="#" className="service-item">

                <div className="service-icon">
                  <IonIcon name="boat-outline"></IonIcon>
                </div>

                <div className="service-content">

                  <h3 className="service-title">Worldwide Delivery</h3>
                  <p className="service-desc">For Order Over $100</p>

                </div>

              </a>

              <a href="#" className="service-item">
              
                <div className="service-icon">
                  <IonIcon name="rocket-outline"></IonIcon>
                </div>
              
                <div className="service-content">
              
                  <h3 className="service-title">Next Day delivery</h3>
                  <p className="service-desc">Hyderabad Orders Only</p>
              
                </div>
              
              </a>

              <a href="#" className="service-item">
              
                <div className="service-icon">
                  <IonIcon name="call-outline"></IonIcon>
                </div>
              
                <div className="service-content">
              
                  <h3 className="service-title">Best Online Support</h3>
                  <p className="service-desc">Hours: 8AM - 11PM</p>
              
                </div>
              
              </a>

              <a href="#" className="service-item">
              
                <div className="service-icon">
                  <IonIcon name="arrow-undo-outline"></IonIcon>
                </div>
              
                <div className="service-content">
              
                  <h3 className="service-title">Return Policy</h3>
                  <p className="service-desc">Easy & Free Return</p>
              
                </div>
              
              </a>

              <a href="#" className="service-item">
              
                <div className="service-icon">
                  <IonIcon name="ticket-outline"></IonIcon>
                </div>
              
                <div className="service-content">
              
                  <h3 className="service-title">30% money back</h3>
                  <p className="service-desc">For Order Over $100</p>
              
                </div>
              
              </a>

            </div>

          </div>

        </div>

      </div>

    </div>





    {/*- BLOG*/}

    <div className="blog">

      <div className="container">

        <div className="blog-container has-scrollbar">

          <div className="blog-card">

            <a href="#">
              <img src="/assets/images/blo-sindhi1.jpg" width="300" className="blog-banner" />
            </a>

            <div className="blog-content">

              <a href="#" className="blog-category">Handicrafts</a>

              <a href="#">
                <h3 className="blog-title">Hard work stitched in every thread, carved in every craft</h3>
              </a>

              <p className="blog-meta">
                By <cite>Mr Qadir</cite> / <time dateTime="2026-01-01">jan 01, 2026</time>
              </p>

            </div>

          </div>

          <div className="blog-card">
          
            <a href="#">
              <img src="/assets/images/blo-sindhi2.jpg" 
                className="blog-banner" width="300" />
            </a>
          
            <div className="blog-content">
          
              <a href="#" className="blog-category">Clothes</a>
          
              <h3>
                <a href="#" className="blog-title">Her Hands Weave History — The Rilli of Sindh</a>
              </h3>
          
              <p className="blog-meta">
                By <cite>Mr Ibrar</cite> / <time dateTime="2025-01-18">Jan 18, 2025</time>
              </p>
          
            </div>
          
          </div>

          <div className="blog-card">
          
            <a href="#">
              <img src="/assets/images/blo-sindhi3.jpg" 
                className="blog-banner" width="300" />
            </a>
          
            <div className="blog-content">
          
              <a href="#" className="blog-category">Culture</a>
          
              <h3>
                <a href="#" className="blog-title">Our Culture, Our Identity — This Is Pakistan.</a>
              </h3>
          
              <p className="blog-meta">
                By <cite>Rizwan</cite> / <time dateTime="2022-02-10">Feb 10, 2022</time>
              </p>
          
            </div>
          
          </div>

          <div className="blog-card">
          
            <a href="#">
              <img src="/assets/images/blo-sindhi4.webp" 
                className="blog-banner" width="300" />
            </a>
          
            <div className="blog-content">
          
              <a href="#" className="blog-category">handicrafts</a>
          
              <h3>
                <a href="#" className="blog-title">Furniture Forged by Hands, Not Machines,Handicrafts Sindh Pakistan</a>
              </h3>
          
              <p className="blog-meta">
                By <cite>Mr M Mithal</cite> / <time dateTime="2025-08-08">August 08, 2025</time>
              </p>
          
            </div>
          
          </div>

        </div>

      </div>

    </div>

  </main>
    </>
  );
}
