import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  useSearchParams,
} from "react-router-dom";

import MediaSlot from "../components/MediaSlot";
import ScrollReveal from "../components/ScrollReveal";

import {
  galleryEvents,
  galleryImages,
  type GalleryEventSlug,
} from "../data/gallery";


type GalleryFilter = GalleryEventSlug | "all";

const filters: Array<{
  slug: GalleryFilter;
  title: string;
}> = [
  {
    slug: "all",
    title: "ALL",
  },
  ...galleryEvents,
];


function Gallery() {

  const [
    searchParams,
    setSearchParams,
  ] = useSearchParams();

  const eventParam =
    searchParams.get("event");

  const activeEvent: GalleryFilter =
    galleryEvents.some(
      (event) => event.slug === eventParam
    )
      ? (eventParam as GalleryEventSlug)
      : "all";


  const filteredImages =
    activeEvent === "all"
      ? galleryImages
      : galleryImages.filter(
          (image) => image.eventSlug === activeEvent
        );


  const [
    lightboxIndex,
    setLightboxIndex,
  ] = useState<number | null>(null);


  useEffect(() => {
    setLightboxIndex(null);
  }, [activeEvent]);


  const lightboxOpen =
    lightboxIndex !== null;


  const selectedImage =
    lightboxIndex !== null
      ? filteredImages[
          lightboxIndex
        ]
      : null;


  function closeLightbox() {
    setLightboxIndex(null);
  }


  function previousImage() {

    setLightboxIndex(
      (current) => {

        if (
          current === null ||
          filteredImages.length === 0
        ) {
          return null;
        }

        return (
          current -
          1 +
          filteredImages.length
        ) %
          filteredImages.length;

      }
    );

  }


  function nextImage() {

    setLightboxIndex(
      (current) => {

        if (
          current === null ||
          filteredImages.length === 0
        ) {
          return null;
        }

        return (
          current +
          1
        ) %
          filteredImages.length;

      }
    );

  }


  useEffect(() => {

    if (!lightboxOpen) {
      return;
    }


    const oldOverflow =
      document.body.style
        .overflow;


    document.body.style
      .overflow = "hidden";


    const handleKey =
      (
        event:
          KeyboardEvent
      ) => {

        if (
          event.key ===
          "Escape"
        ) {
          closeLightbox();
        }


        if (
          event.key ===
          "ArrowLeft"
        ) {
          previousImage();
        }


        if (
          event.key ===
          "ArrowRight"
        ) {
          nextImage();
        }

      };


    window.addEventListener(
      "keydown",
      handleKey
    );


    return () => {

      document.body.style
        .overflow =
        oldOverflow;


      window.removeEventListener(
        "keydown",
        handleKey
      );

    };

  }, [
    lightboxOpen,
    filteredImages.length,
  ]);


  function changeEvent(
    slug: GalleryFilter
  ) {

    setLightboxIndex(
      null
    );

    const nextSearchParams =
      new URLSearchParams(searchParams);

    if (slug === "all") {
      nextSearchParams.delete("event");
    } else {
      nextSearchParams.set("event", slug);
    }

    setSearchParams(nextSearchParams);

  }


  return (

    <div className="inner-page gallery-page">


      {/* HEADER */}

      <section className="gallery-compact-header">

        <span>
          MESA GALLERY
        </span>


        <h1>

          THE WORK.

          <br />

          THE PEOPLE.

          <br />


          <em>
            THE MEMORIES.
          </em>

        </h1>

      </section>



      {/* FILTERS */}

      <section className="gallery-filters-final">

        <ScrollReveal>

          <div className="gallery-filter-row">

            {filters.map(
              (
                filter
              ) => (

                <button

                  key={
                    filter.slug
                  }

                  type="button"

                  className={
                    activeEvent ===
                    filter.slug
                      ? "active"
                      : ""
                  }

                  onClick={() =>
                    changeEvent(
                      filter.slug
                    )
                  }

                >

                  {
                    filter.title
                  }

                </button>

              )
            )}

          </div>

        </ScrollReveal>

      </section>



      {/* GALLERY GRID */}

      <section className="gallery-page-section">

        <ScrollReveal>

          <div className="gallery-page-grid-final gallery-page-grid">


            {filteredImages.map(
              (
                image,
                index
              ) => (

                <article

                  key={
                    image.src
                  }

                  role="button"

                  tabIndex={0}

                  aria-label={`Open ${image.title}`}

                  className={`gallery-page-item gallery-page-item-${index + 1}`}


                  onClick={() =>
                    setLightboxIndex(
                      index
                    )
                  }


                  onKeyDown={(
                    event
                  ) => {

                    if (
                      event.key ===
                        "Enter" ||
                      event.key ===
                        " "
                    ) {

                      event.preventDefault();


                      setLightboxIndex(
                        index
                      );

                    }

                  }}

                >


                  <MediaSlot

                    src={
                      image.src
                    }

                    alt={
                      image.title
                    }

                    label={`MESA ${
                      index + 1
                    }`}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"

                  />


                  <div>

                    <span>

                      {String(
                        index + 1
                      ).padStart(
                        2,
                        "0"
                      )}

                    </span>


                    <strong>

                      {
                        image.title
                      }

                    </strong>

                  </div>


                </article>

              )
            )}


          </div>

        </ScrollReveal>

      </section>



      {/* LIGHTBOX */}

      {
        lightboxOpen &&
        lightboxIndex !== null &&
        selectedImage && (

          <div

            className="mesa-gallery-lightbox"

            role="dialog"

            aria-modal="true"

            aria-label={
              selectedImage.title
            }

            onClick={
              closeLightbox
            }

          >


            <button

              type="button"

              className="mesa-lightbox-close"

              aria-label="Close photo"

              onClick={
                closeLightbox
              }

            >

              <X size={24} />

            </button>



            {
              filteredImages.length >
              1 && (

                <button

                  type="button"

                  className="mesa-lightbox-arrow mesa-lightbox-prev"

                  aria-label="Previous photo"

                  onClick={(
                    event
                  ) => {

                    event.stopPropagation();

                    previousImage();

                  }}

                >

                  <ChevronLeft
                    size={30}
                  />

                </button>

              )
            }



            <div

              className="mesa-lightbox-content"

              onClick={(
                event
              ) =>
                event.stopPropagation()
              }

            >


              <img

                src={
                  selectedImage.src
                }

                alt={
                  selectedImage.title
                }

              />


              <div className="mesa-lightbox-caption">

                <span>

                  {String(
                    lightboxIndex +
                      1
                  ).padStart(
                    2,
                    "0"
                  )}

                  {" / "}

                  {String(
                    filteredImages.length
                  ).padStart(
                    2,
                    "0"
                  )}

                </span>


                <strong>

                  {
                    selectedImage.title
                  }

                </strong>

              </div>


            </div>



            {
              filteredImages.length >
              1 && (

                <button

                  type="button"

                  className="mesa-lightbox-arrow mesa-lightbox-next"

                  aria-label="Next photo"

                  onClick={(
                    event
                  ) => {

                    event.stopPropagation();

                    nextImage();

                  }}

                >

                  <ChevronRight
                    size={30}
                  />

                </button>

              )
            }


          </div>

        )
      }


    </div>

  );

}


export default Gallery;
