import  styles from '../globals.css'
import Header from '../../../components/Header'
import SideBar from '../../../components/Sidebar'


export default function Layout({ children }) {
  return (
      <>
      <Header />
      <div style={{display:'flex'}}>
      <SideBar/>
      {children}
      </div>
      </>
  )
}
