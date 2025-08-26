import Sectionleft from "./Sectionleft"
import Sectionright from "./Sectionright"
import Boxcart from "./boxcart"
import Allpro from './allprod.jsx'
import Company from './roundicon.jsx'
import '../static/section.css'
import Footer from './footers.jsx'

const Section = () => {
    return (
        <div>
            <main className="sech-main">
                <div className="sech-main-left"><Sectionleft /></div>
                <div className="sech-main-righ"><Sectionright /></div>
            </main>
            <box className="cart-box">
                <Boxcart />
            </box>
            <div className="all-cato">
                <Allpro />
            </div>
            <div className="roll">
                <Company />
            </div>
            <div className="footer">
                 <Footer />
            </div>
        </div>
    )
}

export default Section
