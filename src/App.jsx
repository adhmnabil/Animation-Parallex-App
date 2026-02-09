import Hero from './sections/Hero'
import Taste from './sections/Taste'
import Quality from './sections/Quality'
import Parallax from './sections/Parallax'
import SmoothScroll from './SmoothScroll'

const App = () => {
  return (
    <>
      <SmoothScroll>
        <Hero />
        <Taste />
        <Quality />
        <Parallax />
      </SmoothScroll>
    </>
  )
}

export default App