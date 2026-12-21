import PreviewedLink from "./PreviewedLink";
import NavTabs from "./NavTabs";

export function Header() {
  return (
    <div className="mt-40 font-mono justify-center flex flex-col items-center container">
      <details className="group text-center max-w-prose mx-auto mb-8">
        <summary className="cursor-pointer hover:underline group-open:underline underline-offset-8 decoration-dashed decoration-muted-foreground ease-in-out outline-offset-4 focus-visible:outline-accent">
          Temiloluwa Olushola &mdash;{" "}
          <span className="text-muted-foreground">
            an engineer that loves design
          </span>
        </summary>

        <div className="mt-12 lg:mt-8 lg:leading-relaxed md:text-center text-pretty space-y-10 lg:space-y-6">
          <p>
            I’m currently the founding engineer at{" "}
            <PreviewedLink href="https://materialdifference.earth">
              Material Difference
            </PreviewedLink>
            , and we are building AI and software for the mining industry.
            Before that, I was a Senior Frontend Engineer at{" "}
            <PreviewedLink
              href="https://www.transitionzero.org"
              asset="/images/TransitionZero.jpeg"
            >
              TransitionZero
            </PreviewedLink>
            , where we built a no-code platform for{" "}
            <PreviewedLink
              href="https://transitionzero.org/products/scenario-builder"
              asset="https://res.cloudinary.com/jtolushola/video/upload/v1757309961/portfolio/Site_demo_130825_-_surface_xia01g.mp4"
            >
              energy systems modelling
            </PreviewedLink>
            . I also contributed to the development of{" "}
            <PreviewedLink
              href="https://solar.transitionzero.org/"
              asset="https://res.cloudinary.com/jtolushola/video/upload/v1757310937/portfolio/tz-sam-new_ufq5kl.mp4"
            >
              Solar Asset Mapper
            </PreviewedLink>
            , a planetary-scale dataset of medium to large-scale solar power
            plants.
          </p>

          <p>
            My interests and passions lie in the intersection of design,
            engineering and AI. As a result, I have a Master’s degree in AI, led
            design on the first versions of both Scenario Builder and Solar
            Asset Mapper, and am exploring/tinkering on projects where my
            skills, knowledge and experience across design, engineering and AI
            are applied.
          </p>

          <p>
            Outside of my work-related passions, I’m a gym rat, music lover, car
            enthusiast,{" "}
            <PreviewedLink
              href="https://en.wikipedia.org/wiki/Outdoor_recreation"
              asset="/images/wissahickon.JPG"
            >
              outdoorsy
            </PreviewedLink>{" "}
            type and most importantly, a child of God. This site is my little
            home on the internet.
          </p>
          <p>
            Thanks for stopping by, feel free to reach out to me on{" "}
            <a href="https://linkedin.com/in/jtolushola" target="_blank">
              LinkedIn
            </a>{" "}
            or{" "}
            <a href="mailto:johntemiloluwa.o@gmail.com" target="_blank">
              email
            </a>
            . Cheers!
          </p>
        </div>
      </details>
      <NavTabs />
    </div>
  );
}

export default Header;
