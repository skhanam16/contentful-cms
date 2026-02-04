import coding from '../assets/coding.svg'

const Hero = () => {
  return <section className="hero">
    <div className="hero-center">
        <div className="hero-title">
            <h1>Contentful CMS</h1>
            <p>Cold-pressed poutine echo park neutra activated charcoal ennui vaporware pour-over YOLO. Chartreuse williamsburg celiac leggings flannel. Vexillologist deep v chia, hella marxism live-edge JOMO blog farm-to-table solarpunk lumbersexual cardigan. Woke jean shorts lumbersexual, tumeric brunch swag tousled grailed mlkshk letterpress disrupt.</p>
        </div>
        <div className="image-container">
         
            <img src={coding} alt="Women and browser" />

        </div>

    </div>

  </section>
}
export default Hero;