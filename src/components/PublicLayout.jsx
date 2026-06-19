import Navbar from './Navbar'
import Footer from './Footer'

const PublicLayout = ({ children, dark = false }) => (
  <div className={`min-h-screen flex flex-col ${dark ? 'bg-[#0c1117] text-white' : 'bg-white text-slate-900'}`}>
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer dark={dark} />
  </div>
)

export default PublicLayout
