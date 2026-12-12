
import headerCSS from './Header.module.css'

function Header() {
  return (
    <div className={`${headerCSS.header_wrapper} section`}>
        <div className={headerCSS.header_content}>
            <h3>Explore Your Life</h3>
            <h1>Enjoy Your Life<br /> and Go Explore </h1>
        </div>
        <div className={headerCSS.header_image}></div>
    </div>
  )
}

export default Header