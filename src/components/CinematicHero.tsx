import {
  ArrowDown,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

import {
  useEffect,
  useRef,
  useState,
} from "react";


const HERO_POSTER =
  "https://res.cloudinary.com/dejkj4mzq/video/upload/so_2,q_auto:best/v1790491842/mesa-hero.jpg";

const HERO_VIDEO =
  "https://res.cloudinary.com/dejkj4mzq/video/upload/v1790491842/mesa-hero.mp4";


const MESA_LOGO =
  "https://res.cloudinary.com/dejkj4mzq/image/upload/f_auto,q_auto/v1790509612/mesa-logo.png";


function CinematicHero() {

  const videoRef =
    useRef<HTMLVideoElement>(
      null
    );


  const [
    videoFailed,
    setVideoFailed,
  ] = useState(false);


  const [
    paused,
    setPaused,
  ] = useState(false);


  const [
    muted,
    setMuted,
  ] = useState(true);


  /* ======================================================
     LOGO FLIES TO THE NEXT SECTION ON SCROLL
  ====================================================== */

  const logoRef =
    useRef<HTMLImageElement>(null);


  useEffect(() => {

    const logo = logoRef.current;
    const target = document.querySelector<HTMLImageElement>(
      ".home-mesa-mark img"
    );

    if (!logo || !target) {
      return;
    }

    const media = window.matchMedia(
      "(min-width: 701px) and (prefers-reduced-motion: no-preference)"
    );

    /* A copy on <body> so neither section can clip it mid-flight */
    const flyer = document.createElement("img");
    flyer.src = logo.src;
    flyer.alt = "";
    flyer.className = "mesa-logo-flyer";
    document.body.appendChild(flyer);

    let frame = 0;
    let progress = -1;

    /* Layout position in the page, ignoring the scroll-reveal transform */
    function pagePosition(element: HTMLElement) {
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = element;

      while (node) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }

      return { x, y };
    }

    /* "start" = in the hero, "flying" = copy, "end" = in the next section */
    function show(stage: "start" | "flying" | "end") {
      logo!.style.visibility = stage === "start" ? "" : "hidden";
      target!.style.visibility = stage === "end" ? "" : "hidden";
      flyer.style.display = stage === "flying" ? "block" : "none";
    }

    function render() {

      frame = 0;

      /* offsetWidth is 0 while the hero logo is hidden by CSS */
      if (!media.matches || !logo!.offsetWidth || !target!.offsetWidth) {
        logo!.style.visibility = "";
        target!.style.visibility = "";
        flyer.style.display = "none";
        progress = -1;
        return;
      }

      const scrollY = window.scrollY;
      const end = pagePosition(target!);

      /* Lands when the destination reaches the middle of the screen */
      const landing = Math.max(
        1,
        end.y + target!.offsetHeight / 2 - window.innerHeight / 2
      );

      const goal = Math.min(1, Math.max(0, scrollY / landing));

      progress =
        progress < 0 || Math.abs(goal - progress) < 0.001
          ? goal
          : progress + (goal - progress) * 0.14;

      if (progress === 0) {
        show("start");
      } else if (progress === 1) {
        show("end");
      } else {
        const start = logo!.getBoundingClientRect();

        const mix = (from: number, to: number) =>
          from + (to - from) * progress;

        const x = mix(start.left, end.x);
        const y =
          mix(start.top + scrollY, end.y - landing) -
          Math.max(0, scrollY - landing);

        flyer.style.width = `${target!.offsetWidth}px`;
        flyer.style.transform =
          `translate3d(${x}px, ${y}px, 0) ` +
          `scale(${mix(start.width / target!.offsetWidth, 1)})`;

        show("flying");
      }

      if (progress !== goal) {
        schedule();
      }

    }

    function schedule() {
      if (!frame) {
        frame = window.requestAnimationFrame(render);
      }
    }

    render();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    logo.addEventListener("load", schedule);
    target.addEventListener("load", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      logo.removeEventListener("load", schedule);
      target.removeEventListener("load", schedule);
      logo.style.visibility = "";
      target.style.visibility = "";
      flyer.remove();
    };

  }, []);


  /* ======================================================
     VIDEO PLAY / PAUSE
  ====================================================== */

  function toggleVideo() {

    const video =
      videoRef.current;


    if (!video) {
      return;
    }


    if (video.paused) {

      void video.play();

      setPaused(false);

    } else {

      video.pause();

      setPaused(true);

    }

  }


  /* ======================================================
     VIDEO SOUND
  ====================================================== */

  function toggleSound() {

    const video =
      videoRef.current;


    if (!video) {
      return;
    }


    const next =
      !muted;


    video.muted =
      next;


    setMuted(
      next
    );

  }


  return (

    <section className="cinematic-hero">


      {/* ==================================================
          HERO VIDEO
      ================================================== */}

      <div className="cinematic-media">

        {!videoFailed ? (

          <video

            ref={
              videoRef
            }

            autoPlay

            muted

            loop

            playsInline

            preload="metadata"

            poster={HERO_POSTER}

            onError={() =>
              setVideoFailed(
                true
              )
            }

          >



            <source

              src={HERO_VIDEO}

              type="video/mp4"

            />

          </video>

        ) : (

          <div className="video-fallback">

            <Play
              size={30}
            />

            <strong>
              MESA FILM
            </strong>

          </div>

        )}


        <div className="cinematic-shade" />

      </div>


      {/* ==================================================
          PCCOE LOGO
      ================================================== */}

      <div className="hero-college hero-college-logo-only">

        <img

          src="https://res.cloudinary.com/dejkj4mzq/image/upload/f_auto,q_auto/v1790509612/pccoe-logo.png"

          alt="PCCOE"

        />

      </div>


      {/* ==================================================
          MAIN MESA HERO IDENTITY
      ================================================== */}

      <div className="hero-identity">

        <img

          ref={logoRef}

          src={MESA_LOGO}

          alt="MESA PCCOE"

        />


        <h1 className="hero-leaders-title">

          LEADERS OF

          <br />

          <em>
            TOMORROW.
          </em>

        </h1>

      </div>


      {/* ==================================================
          STUDENT MANIFESTO
      ================================================== */}

      <div className="student-manifesto">

        <small>
          MESA IS
        </small>


        <strong>

          FOR THE STUDENTS

          <br />

          BY THE STUDENTS

        </strong>

      </div>


      {/* ==================================================
          VIDEO CONTROLS
      ================================================== */}

      {!videoFailed && (

        <div className="cinematic-controls">

          <button

            type="button"

            onClick={
              toggleVideo
            }

            aria-label={
              paused
                ? "Play video"
                : "Pause video"
            }

          >

            {paused ? (

              <Play
                size={15}
              />

            ) : (

              <Pause
                size={15}
              />

            )}

          </button>


          <button

            type="button"

            onClick={
              toggleSound
            }

            aria-label={
              muted
                ? "Unmute video"
                : "Mute video"
            }

          >

            {muted ? (

              <VolumeX
                size={15}
              />

            ) : (

              <Volume2
                size={15}
              />

            )}

          </button>


          <span>

            <i />

            MESA / FILM

          </span>

        </div>

      )}


      {/* ==================================================
          DISCOVER
      ================================================== */}

      <a

        href="#mesa-intro"

        className="cinematic-scroll"

      >

        DISCOVER MESA

        <ArrowDown
          size={15}
        />

      </a>


      {/* ==================================================
          TICKER
      ================================================== */}

      <div className="hero-ticker">

        <div>

          {[
            "FOR THE STUDENTS",
            "BY THE STUDENTS",
            "DESIGN",
            "BUILD",
            "TEST",
            "ITERATE",
            "LEAD",
            "IMPACT",
            "FOR THE STUDENTS",
            "BY THE STUDENTS",
            "DESIGN",
            "BUILD",
            "TEST",
            "IMPACT",
          ].map(
            (
              item,
              index
            ) => (

              <span

                key={
                  `${item}-${index}`
                }

              >

                {
                  item
                }

                <i />

              </span>

            )
          )}

        </div>

      </div>


    </section>

  );

}


export default CinematicHero;