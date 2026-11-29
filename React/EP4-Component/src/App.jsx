
import Header from './component/Header'
import Footer from './component/Footer'
import { Content } from './component/Content';

function App() {  
let user= "Kesavan";
  return (
    <>
    <Header user={user}/>
    <Content/>
    <Footer user={user}/>
    </>
  )
}

export default App
